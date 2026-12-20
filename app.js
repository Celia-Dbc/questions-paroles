/* ============================================================
   LOGIQUE DU JEU — app.js
   Ce fichier gère les tirages, les parties et les historiques.
   Les textes et les questions se trouvent dans questions.js.
   L'apparence se modifie dans styles.css.
   ============================================================ */

(() => {
  // Raccourci : au lieu d'écrire document.getElementById(...) à chaque fois,
  // on peut simplement écrire $("identifiant").
  const $ = (id) => document.getElementById(id);

  // Nom utilisé pour enregistrer les parties dans le navigateur.
  // Ne le changez pas si vous souhaitez conserver les historiques existants.
  const STORAGE_KEY = "ecoutez-vous-vraiment-v1";

  // mode : "all" = toutes, "new" = inédites, "played" = déjà jouées.
  let mode = "all";
  let currentQuestion = null;
  let modalAction = "create";

  // Les données des différentes parties sont chargées au démarrage.
  let database = loadDatabase();

  // ----------------------------------------------------------
  // 1. ENREGISTREMENT DES PARTIES
  // ----------------------------------------------------------

  function loadDatabase() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : { parties: [], active: null };
    } catch (error) {
      // Si les données enregistrées sont illisibles, on repart d'une base vide.
      return { parties: [], active: null };
    }
  }

  function saveDatabase() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
  }

  // Identifiant unique pour différencier les parties.
  function createId() {
    return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  // Renvoie la partie actuellement sélectionnée.
  function getActiveParty() {
    return database.parties.find((party) => party.id === database.active) || null;
  }

  // Garantit qu'il existe toujours au moins une partie.
  function ensurePartyExists() {
    if (database.parties.length === 0) {
      const firstParty = {
        id: createId(),
        name: "Ma première partie",
        played: [], // Liste des identifiants de questions déjà tirées.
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

  // Évite qu'un texte de question ou un nom contenant des caractères HTML
  // soit interprété comme du code dans la page.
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

    // Remplit la liste déroulante des parties.
    $("partySelect").innerHTML = database.parties.map((item) => `
      <option value="${item.id}" ${item.id === party.id ? "selected" : ""}>
        ${escapeHTML(item.name)}
      </option>
    `).join("");

    // Affiche le nombre de questions déjà tirées dans cette partie.
    const playedCount = party.played.length;
    $("stats").textContent = `${playedCount} question${playedCount > 1 ? "s" : ""} jouée${playedCount > 1 ? "s" : ""} sur ${window.QUESTIONS.length}`;
    $("questionCount").textContent = window.QUESTIONS.length;

    // Affiche l'historique du plus récent au plus ancien.
    $("historySummary").textContent = `Historique de « ${party.name} » (${playedCount})`;
    $("historyList").innerHTML = party.played.slice().reverse().map((questionId) => {
      const question = window.QUESTIONS.find((item) => item.id === questionId);
      if (!question) return "";
      return `<li>
        <strong>${escapeHTML(question.question.split("\n")[0])}</strong>
        <small>${escapeHTML(question.title)} — ${escapeHTML(question.artist)}</small>
      </li>`;
    }).join("") || '<li class="empty">Aucune question jouée pour le moment.</li>';

    // Met visuellement en évidence le mode de pioche sélectionné.
    document.querySelectorAll(".mode-btn").forEach((button) => {
      button.classList.toggle("active", button.dataset.mode === mode);
    });
  }

  // Remet la carte de jeu à son état de départ.
  function resetQuestionCard() {
    currentQuestion = null;
    $("drawLabel").textContent = "À vous de jouer";
    $("question").textContent = "Piochez une question pour commencer.";
    $("controls").classList.remove("hidden");
    $("controls").innerHTML = '<button class="primary" id="draw">Piocher une question</button>';
    $("songReveal").classList.add("hidden");
    $("answerReveal").classList.add("hidden");
    $("nextControls").classList.add("hidden");
    $("draw").addEventListener("click", drawQuestion);
  }

  // ----------------------------------------------------------
  // 3. TIRAGE ET RÉVÉLATION D'UNE QUESTION
  // ----------------------------------------------------------

  function drawQuestion() {
    const party = getActiveParty();
    let questionPool = window.QUESTIONS;

    // Selon le mode, on filtre la banque de questions.
    if (mode === "new") {
      questionPool = questionPool.filter((question) => !party.played.includes(question.id));
    }
    if (mode === "played") {
      questionPool = questionPool.filter((question) => party.played.includes(question.id));
    }

    // Si le filtre ne renvoie aucune question, on explique pourquoi.
    if (questionPool.length === 0) {
      $("drawLabel").textContent = "Plus de questions disponibles";
      $("question").textContent = mode === "new"
        ? "Toutes les questions ont déjà été jouées dans cette partie."
        : "Aucune question dans cette catégorie pour le moment.";
      $("controls").innerHTML = '<button class="secondary" id="changeMode">Changer de mode</button>';
      $("changeMode").addEventListener("click", () => {
        mode = "all";
        render();
        resetQuestionCard();
      });
      return;
    }

    // Choisit au hasard une question dans la sélection disponible.
    const randomIndex = Math.floor(Math.random() * questionPool.length);
    currentQuestion = questionPool[randomIndex];

    // Une question est marquée comme jouée dès qu'elle est tirée.
    if (!party.played.includes(currentQuestion.id)) {
      party.played.push(currentQuestion.id);
      saveDatabase();
    }

    $("drawLabel").textContent = "À vous de jouer";
    $("question").textContent = currentQuestion.question;
    $("controls").innerHTML = '<button class="secondary" id="showSong">Afficher le titre et l’artiste</button>';
    $("showSong").addEventListener("click", showSongAndArtist);
    $("songReveal").classList.add("hidden");
    $("answerReveal").classList.add("hidden");
    $("nextControls").classList.add("hidden");
    render();
  }

  // Première révélation : titre et interprète.
  function showSongAndArtist() {
    if (!currentQuestion) return;
    $("songReveal").innerHTML = `<strong>${escapeHTML(currentQuestion.title)}</strong><br>${escapeHTML(currentQuestion.artist)}`;
    $("songReveal").classList.remove("hidden");
    $("controls").innerHTML = '<button class="primary" id="showAnswer">Afficher la réponse</button>';
    $("showAnswer").addEventListener("click", showAnswer);
  }

  // Deuxième révélation : réponse à la question.
  function showAnswer() {
    if (!currentQuestion) return;
    $("answerReveal").textContent = currentQuestion.answer;
    $("answerReveal").classList.remove("hidden");
    $("controls").classList.add("hidden");
    $("nextControls").classList.remove("hidden");
  }

  // ----------------------------------------------------------
  // 4. CRÉATION ET RENOMMAGE DES PARTIES
  // ----------------------------------------------------------

  function openPartyModal(action) {
    modalAction = action;
    $("modalTitle").textContent = action === "rename" ? "Renommer la partie" : "Nouvelle partie";
    $("partyName").value = action === "rename" ? getActiveParty().name : "";
    $("confirmModal").textContent = action === "rename" ? "Enregistrer" : "Créer";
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
      const newParty = { id: createId(), name, played: [], created: Date.now() };
      database.parties.push(newParty);
      database.active = newParty.id;
    }

    saveDatabase();
    closePartyModal();
    render();
    resetQuestionCard();
  }

  // ----------------------------------------------------------
  // 5. ÉVÉNEMENTS DES BOUTONS ET MENUS
  // ----------------------------------------------------------

  $("newParty").addEventListener("click", () => openPartyModal("create"));
  $("renameParty").addEventListener("click", () => openPartyModal("rename"));
  $("cancelModal").addEventListener("click", closePartyModal);
  $("confirmModal").addEventListener("click", confirmPartyModal);
  $("partyName").addEventListener("keydown", (event) => {
    if (event.key === "Enter") confirmPartyModal();
  });

  // Changer de partie charge son historique et remet la question à zéro.
  $("partySelect").addEventListener("change", (event) => {
    database.active = event.target.value;
    saveDatabase();
    render();
    resetQuestionCard();
  });

  // Réinitialiser vide uniquement l'historique de la partie sélectionnée.
  $("resetParty").addEventListener("click", () => {
    const party = getActiveParty();
    if (confirm(`Réinitialiser l’historique de « ${party.name} » ?`)) {
      party.played = [];
      saveDatabase();
      render();
      resetQuestionCard();
    }
  });

  // Supprimer retire la partie active, sans modifier les autres.
  $("deleteParty").addEventListener("click", () => {
    const party = getActiveParty();
    if (!confirm(`Supprimer la partie « ${party.name} » et son historique ?`)) return;
    database.parties = database.parties.filter((item) => item.id !== party.id);
    database.active = database.parties[0]?.id || null;
    saveDatabase();
    ensurePartyExists();
    render();
    resetQuestionCard();
  });

  // Clic sur l'un des trois modes de pioche.
  document.querySelectorAll(".mode-btn").forEach((button) => {
    button.addEventListener("click", () => {
      mode = button.dataset.mode;
      render();
      resetQuestionCard();
    });
  });

  $("nextDraw").addEventListener("click", drawQuestion);

  // ----------------------------------------------------------
  // 6. DÉMARRAGE DU JEU ET MODE HORS CONNEXION
  // ----------------------------------------------------------

  ensurePartyExists();
  render();
  resetQuestionCard();

  // Le service worker met en cache les fichiers pour permettre le jeu hors ligne.
  // Il ne peut être activé que depuis une adresse http:// ou https://,
  // pas lorsque le fichier index.html est ouvert directement depuis l'ordinateur.
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        console.warn("Le mode hors connexion n'a pas pu être activé.");
      });
    });
  }
})();
