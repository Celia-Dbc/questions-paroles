/* ============================================================
   LOGIQUE DU JEU — app.js
   Ce fichier gère les tirages, les parties et les historiques.
   Les textes et les questions se trouvent dans questions.js.
   L'apparence se modifie dans styles.css.
   ============================================================ */

(() => {
  // Raccourci pour retrouver un élément HTML grâce à son identifiant.
  const $ = (id) => document.getElementById(id);

  // Nom utilisé pour enregistrer les parties dans le navigateur.
  // Ne pas le modifier si vous souhaitez conserver les historiques.
  const STORAGE_KEY = "ecoutez-vous-vraiment-v1";

  // Modes de pioche : toutes, inédites ou déjà jouées.
  let mode = "all";
  let currentQuestion = null;
  let modalAction = "create";

  // Chargement des parties enregistrées.
  let database = loadDatabase();

  // ----------------------------------------------------------
  // 1. ENREGISTREMENT DES PARTIES
  // ----------------------------------------------------------

  function loadDatabase() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : { parties: [], active: null };
    } catch (error) {
      return { parties: [], active: null };
    }
  }

  function saveDatabase() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
  }

  // Création d'un identifiant unique pour chaque partie.
  function createId() {
    return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  // Récupération de la partie actuellement sélectionnée.
  function getActiveParty() {
    return database.parties.find((party) => party.id === database.active) || null;
  }

  // Création automatique d'une première partie si nécessaire.
  function ensurePartyExists() {
    if (database.parties.length === 0) {
      const firstParty = {
        id: createId(),
        name: "Ma première partie",
        played: [],
        created: Date.now()
      };

      database.parties.push(firstParty);
      database.active = firstParty.id;
      saveDatabase();
    }

    if (!getActiveParty()) {
      database.active = database.parties[0].id;
      saveDatabase();
    }
  }

  // Protection des textes affichés dans le HTML.
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  // ----------------------------------------------------------
  // 2. MISE À JOUR DE L'INTERFACE
  // ----------------------------------------------------------

  function render() {
    ensurePartyExists();
    const party = getActiveParty();

    // Liste des parties disponibles.
    $("partySelect").innerHTML = database.parties.map((item) => `
      <option value="${item.id}" ${item.id === party.id ? "selected" : ""}>
        ${escapeHTML(item.name)}
      </option>
    `).join("");

    // Nombre de questions jouées.
    const playedCount = party.played.length;

    $("stats").textContent =
      `${playedCount} question${playedCount > 1 ? "s" : ""} jouée${playedCount > 1 ? "s" : ""} sur ${window.QUESTIONS.length}`;

    $("questionCount").textContent = window.QUESTIONS.length;

    // Historique de la partie active.
    $("historySummary").textContent =
      `Historique de « ${party.name} » (${playedCount})`;

    $("historyList").innerHTML = party.played.slice().reverse().map((questionId) => {
      const question = window.QUESTIONS.find((item) => item.id === questionId);

      if (!question) return "";

      return `<li>
        <strong>${escapeHTML(question.question.split("\n")[0])}</strong>
        <small>${escapeHTML(question.title)} — ${escapeHTML(question.artist)}</small>
      </li>`;
    }).join("") || '<li class="empty">Aucune question jouée pour le moment.</li>';

    // Mise en évidence du mode de pioche sélectionné.
    document.querySelectorAll(".mode-btn").forEach((button) => {
      button.classList.toggle("active", button.dataset.mode === mode);
    });
  }

  // ----------------------------------------------------------
  // 3. RÉINITIALISATION DE LA CARTE DE JEU
  // ----------------------------------------------------------

  function resetQuestionCard() {
    currentQuestion = null;

    $("drawLabel").textContent = "À vous de jouer";
    $("question").textContent = "Piochez une question pour commencer.";

    // Au départ, seul le bouton de pioche est affiché.
    $("controls").innerHTML = `
  <button class="secondary" id="showSong">
    Afficher le titre et l’artiste
  </button>
  <button class="secondary" id="showAnswer">
    Afficher la réponse
  </button>
`;


    // Masquage des révélations et du bouton suivant.
    $("songReveal").classList.add("hidden");
    $("answerReveal").classList.add("hidden");
    $("nextControls").classList.add("hidden");

    // Le bouton de pioche lance une nouvelle question.
    $("draw").addEventListener("click", drawQuestion);
  }

  // ----------------------------------------------------------
  // 4. TIRAGE D'UNE QUESTION
  // ----------------------------------------------------------

  function drawQuestion() {
    const party = getActiveParty();
    let questionPool = window.QUESTIONS;

    // Filtrage selon le mode de pioche.
    if (mode === "new") {
      questionPool = questionPool.filter(
        (question) => !party.played.includes(question.id)
      );
    }

    if (mode === "played") {
      questionPool = questionPool.filter(
        (question) => party.played.includes(question.id)
      );
    }

    // Si aucune question ne correspond au mode choisi.
    if (questionPool.length === 0) {
      $("drawLabel").textContent = "Plus de questions disponibles";

      $("question").textContent = mode === "new"
        ? "Toutes les questions ont déjà été jouées dans cette partie."
        : "Aucune question dans cette catégorie pour le moment.";

      $("songReveal").classList.add("hidden");
      $("answerReveal").classList.add("hidden");
      $("nextControls").classList.add("hidden");

      $("controls").classList.remove("hidden");
      $("controls").innerHTML =
        '<button class="secondary" id="changeMode">Changer de mode</button>';

      $("changeMode").addEventListener("click", () => {
        mode = "all";
        render();
        resetQuestionCard();
      });

      return;
    }

    // Sélection aléatoire d'une question.
    const randomIndex = Math.floor(Math.random() * questionPool.length);
    currentQuestion = questionPool[randomIndex];

    // Enregistrement de la question dans l'historique de la partie.
    if (!party.played.includes(currentQuestion.id)) {
      party.played.push(currentQuestion.id);
      saveDatabase();
    }

    // Affichage de la nouvelle question.
    $("drawLabel").textContent = "À vous de jouer";
    $("question").textContent = currentQuestion.question;

    // Les deux boutons de révélation sont créés ensemble.
    // Ils restent visibles pendant toute la question.
    $("controls").classList.remove("hidden");

    $("controls").innerHTML = `
      <button class="secondary" id="showSong">
        Afficher le titre et l’artiste
      </button>
      <button class="primary" id="showAnswer">
        Afficher la réponse
      </button>
    `;

    // Connexion des boutons à leurs fonctions respectives.
    $("showSong").addEventListener("click", showSongAndArtist);
    $("showAnswer").addEventListener("click", showAnswer);

    // Réinitialisation des révélations précédentes.
    $("songReveal").classList.add("hidden");
    $("answerReveal").classList.add("hidden");

    // Le bouton suivant reste visible pendant la question.
    $("nextControls").classList.remove("hidden");

    // Mise à jour de l'historique et des statistiques.
    render();
  }

  // ----------------------------------------------------------
  // 5. RÉVÉLATION DU TITRE ET DE L'ARTISTE
  // ----------------------------------------------------------

  function showSongAndArtist() {
    if (!currentQuestion) return;

    $("songReveal").innerHTML = `
      <strong>${escapeHTML(currentQuestion.title)}</strong><br>
      ${escapeHTML(currentQuestion.artist)}
    `;

    $("songReveal").classList.remove("hidden");
  }

  // ----------------------------------------------------------
  // 6. RÉVÉLATION DE LA RÉPONSE
  // ----------------------------------------------------------

  function showAnswer() {
    if (!currentQuestion) return;

    // Affichage de la réponse sans masquer les autres boutons.
    $("answerReveal").textContent = currentQuestion.answer;
    $("answerReveal").classList.remove("hidden");
  }

  // ----------------------------------------------------------
  // 7. CRÉATION ET RENOMMAGE DES PARTIES
  // ----------------------------------------------------------

  function openPartyModal(action) {
    modalAction = action;

    $("modalTitle").textContent =
      action === "rename" ? "Renommer la partie" : "Nouvelle partie";

    $("partyName").value =
      action === "rename" ? getActiveParty().name : "";

    $("confirmModal").textContent =
      action === "rename" ? "Enregistrer" : "Créer";

    $("modalBack").classList.remove("hidden");
    $("partyName").focus();
  }

  function closePartyModal() {
    $("modalBack").classList.add("hidden");
  }

  function confirmPartyModal() {
    const name = $("partyName").value.trim();

    if (!name) {
      $("partyName").focus();
      return;
    }

    if (modalAction === "rename") {
      getActiveParty().name = name;
    } else {
      const newParty = {
        id: createId(),
        name,
        played: [],
        created: Date.now()
      };

      database.parties.push(newParty);
      database.active = newParty.id;
    }

    saveDatabase();
    closePartyModal();
    render();
    resetQuestionCard();
  }

  // ----------------------------------------------------------
  // 8. ÉVÉNEMENTS DES BOUTONS ET MENUS
  // ----------------------------------------------------------

  $("newParty").addEventListener("click", () => openPartyModal("create"));

  $("renameParty").addEventListener("click", () => openPartyModal("rename"));

  $("cancelModal").addEventListener("click", closePartyModal);

  $("confirmModal").addEventListener("click", confirmPartyModal);

  $("partyName").addEventListener("keydown", (event) => {
    if (event.key === "Enter") confirmPartyModal();
  });

  // Changement de partie.
  $("partySelect").addEventListener("change", (event) => {
    database.active = event.target.value;
    saveDatabase();
    render();
    resetQuestionCard();
  });

  // Réinitialisation de l'historique d'une partie.
  $("resetParty").addEventListener("click", () => {
    const party = getActiveParty();

    if (confirm(`Réinitialiser l’historique de « ${party.name} » ?`)) {
      party.played = [];
      saveDatabase();
      render();
      resetQuestionCard();
    }
  });

  // Suppression d'une partie.
  $("deleteParty").addEventListener("click", () => {
    const party = getActiveParty();

    if (!confirm(`Supprimer la partie « ${party.name} » et son historique ?`)) {
      return;
    }

    database.parties = database.parties.filter(
      (item) => item.id !== party.id
    );

    database.active = database.parties[0]?.id || null;

    saveDatabase();
    ensurePartyExists();
    render();
    resetQuestionCard();
  });

  // Changement du mode de pioche.
  document.querySelectorAll(".mode-btn").forEach((button) => {
    button.addEventListener("click", () => {
      mode = button.dataset.mode;
      render();
      resetQuestionCard();
    });
  });

  // Le bouton "Question suivante" tire une nouvelle question.
  $("nextDraw").addEventListener("click", drawQuestion);

  // ----------------------------------------------------------
  // 9. DÉMARRAGE DU JEU ET MODE HORS CONNEXION
  // ----------------------------------------------------------

  ensurePartyExists();
  render();
  resetQuestionCard();

  // Activation du service worker pour le jeu hors connexion.
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        console.warn("Le mode hors connexion n'a pas pu être activé.");
      });
    });
  }

})();
