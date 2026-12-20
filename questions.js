/* ============================================================
   BANQUE DE QUESTIONS
   Chaque objet contient :
   - id      : identifiant unique (ne pas réutiliser un même numéro)
   - title   : titre de la chanson
   - artist  : interprète
   - question: texte présenté aux joueurs
   - answer  : réponse affichée ensuite

   Pour ajouter une question, dupliquez un objet en fin de tableau,
   attribuez-lui un nouvel id et remplissez les quatre champs.
   ============================================================ */

window.QUESTIONS = [
  {
    id: 0,
    title: "Santiano",
    artist: "Hugues Aufray",
    question: "Jusqu’où iront-nous dans notre fameux trois-mat ?",
    answer: "Jusqu’à San Francisco",
  },
  {
    id: 1,
    title: "L’idole des jeunes",
    artist: "Johnny Hallyday",
    question:
      "Il en est même qui m’envient. Comment les gens m’appellent-ils ?",
    answer: "L’idole des jeunes",
  },
  {
    id: 2,
    title: "L’école est finie",
    artist: "Sheila",
    question:
      "Donne-moi ta main et prends la mienne. La cloche a sonné, qu’est-ce que cela signifie ?",
    answer: "L’école est finie",
  },
  {
    id: 3,
    title: "La javanaise",
    artist: "Serge Gainsbourg",
    question:
      "Ne vous déplaise, nous nous aimions le temps d’une chanson. Que dansions-nous ?",
    answer: "La javanaise",
  },
  {
    id: 4,
    title: "Le pénitencier",
    artist: "Johnny Hallyday",
    question:
      "Elles vont bientôt se refermer et j’y finirai ma vie, qui sont-elles ?",
    answer: "Les portes du pénitencier",
  },
  {
    id: 5,
    title: "Amsterdam",
    artist: "Jacques Brel",
    question:
      "Où est-ce qu’il y a des marins qui chantent, dorment, meurent, dansent et boivent entre autres choses ?",
    answer: "Dans le port d’Amsterdam",
  },
  {
    id: 6,
    title: "Hier encore",
    artist: "Charles Aznavour",
    question:
      "Hier encore, je caressais le temps et jouais de la vie, quel âge avait-je ?",
    answer: "20 ans",
  },
  {
    id: 7,
    title: "Zorro est arrivé",
    artist: "Henri Salvador",
    question: "Comment Zorro est-il arrivé ?",
    answer: "Sans s’presser / Avec son ch’val et son grand chapeau",
  },
  {
    id: 8,
    title: "Les copains d’abord",
    artist: "Georges Brassens",
    question: "Comment et où naviguaient le bateau « les copains d’abord » ?",
    answer: "En père peinard, sur la grand mare des canards",
  },
  {
    id: 9,
    title: "Poupée de cire, poupée de son",
    artist: "France Gall",
    question:
      "Mon coeur est gravé dans mes chansons, quel type de poupée suis-je ?",
    answer: "Une poupée de cire, poupée de son",
  },
  {
    id: 10,
    title: "Aline",
    artist: "Christophe",
    question:
      "Qu’avait-je dessiné sur le sable, avant qu’il pleuve et qu’elle disparaisse ?",
    answer: "Son doux visage, qui me souriait",
  },
  {
    id: 11,
    title: "Capri, c’est fini",
    artist: "Hervé Vilard",
    question:
      "C’était la ville de mon premier amour, mais nous n’irons plus jamais, pourquoi ?",
    answer: "Parce que Capri, c’est fini",
  },
  {
    id: 12,
    title: "Chez Laurette",
    artist: "Michel Delpech",
    question:
      "Chez elle, c’était bien, c’était chouette. Quand on était fauchés elle payait pour nous. Qui est-elle ?",
    answer: "Laurette",
  },
  {
    id: 13,
    title: "La bohème",
    artist: "Charles Aznavour",
    question: "Que faisait Montmartre jusque sous nos fenêtre en ce temps-là ?",
    answer: "Elle accrochait ses lilas",
  },
  {
    id: 14,
    title: "Mirza",
    artist: "Nino Ferrer",
    question:
      "Où est donc passé ce chien? Je le cherche partout. Comment s’appelle-t-il ?",
    answer: "Mirza",
  },
  {
    id: 15,
    title: "Armstrong",
    artist: "Claude Nougaro",
    question: "Je m’adresse à Armstrong, de quelle couleur suis-je ?",
    answer: "Je ne suis pas noir, je suis blanc de peau",
  },
  {
    id: 16,
    title: "La poupée qui fait non",
    artist: "Michel Polnareff",
    question: "Que n’a t’on jamais appris à la poupée qui fait non ?",
    answer: "Qu’on pouvait dire oui",
  },
  {
    id: 17,
    title: "Noir c’est noir",
    artist: "Johnny Hallyday",
    question: "Que se passe-t-il quand noir c’est noir ?",
    answer: "Il n’y a plus d’espoir",
  },
  {
    id: 18,
    title: "Comme d’habitude",
    artist: "Claude François",
    question:
      "Je me lève et je te bouscule, que se passe-t-il comme d’habitude ?",
    answer: "Tu n’te réveilles pas",
  },
  {
    id: 19,
    title: "Emmenez-moi",
    artist: "Charles Aznavour",
    question:
      "Vers les docks où le poids et l'ennui, me courbent le dos, comment arrivent les bateaux ?",
    answer: "Le ventre alourdi de fruits",
  },
  {
    id: 20,
    title: "Le téléfon",
    artist: "Nino Ferrer",
    question:
      "Monsieur Gaston s’occupe du téléfon, comment est Bernadette ? Et sa cousine ?\nComment est Marie-Berthe ? Que font Edouard et Léontine?",
    answer:
      "Bernadette, elle est très chouette. Et sa cousine, elle est divine. Marie-Berthe, elle est experte. Edouard fume le cigare. Léontine fait la cuisine",
  },
  {
    id: 21,
    title: "Il est cinq heures, Paris s’éveille",
    artist: "Jacques Dutronc",
    question: "Il est quelle heure quand paris s’éveille ?",
    answer: "5 heures",
  },
  {
    id: 22,
    title: "Siffler sur la colline",
    artist: "Joe Dassin",
    question: "Elle m’a dit de l’attendre avec quoi, là-haut sur la colline ?",
    answer: "Un petit bouquet d’églantines",
  },
  {
    id: 23,
    title: "Les champs Elysées",
    artist: "Joe Dassin",
    question:
      "Que t’ai-je dit quand je m’baladais sur l’avenue, le coeur ouvert à l’inconnu ?",
    answer: "N’importe quoi",
  },
  {
    id: 24,
    title: "L’Amérique",
    artist: "Joe Dassin",
    question: "Que veux-je faire de l’Amérique ?",
    answer: "Je veux l’avoir et je l’aurai",
  },
  {
    id: 25,
    title: "L’aigle noir",
    artist: "Barbara",
    question: "Un beau jour, ou peut-être une nuit, où m’étais-je endormie ?",
    answer: "Près d’un lac",
  },
  {
    id: 26,
    title: "Pour un flirt",
    artist: "Michel Delpech",
    question: "Pour un flirt avec toi pour quoi serais-je prêt à tout ?",
    answer: "Pour un simple rendez-vous",
  },
  {
    id: 27,
    title: "Les rois mages",
    artist: "Sheila",
    question: "Que faisaient les Rois Mages en Galilée ?",
    answer: "Ils suivaient des yeux l´étoile du Berger",
  },
  {
    id: 28,
    title: "Une belle histoire",
    artist: "Michel Fugain",
    question:
      "Il rentrait chez lui, là-haut vers le brouillard. Où descendait-elle ?",
    answer: "Dans le midi",
  },
  {
    id: 29,
    title: "La maladie d’amour",
    artist: "Michel Sardou",
    question: "La maladie d'amour court dans le cœur des enfants de quel âge ?",
    answer: "De sept à soixante dix-sept ans",
  },
  {
    id: 30,
    title: "J’ai 10 ans",
    artist: "Alain Souchon",
    question:
      "Je sais que c’est pas vrai, mais depuis combien de temps j’ai 10 ans ?",
    answer: "Ça fait bientôt quinze ans",
  },
  {
    id: 31,
    title: "Le chasseur",
    artist: "Michel Delpech",
    question: "Qu’est-ce qui montait dans les nuages, par dessus les champs ?",
    answer: "Un vol de perdreaux",
  },
  {
    id: 32,
    title: "le Sud",
    artist: "Nino Ferrer",
    question: "On dirait le sud, à quoi ressemble cet endroit ?",
    answer: "C’est un endroit qui ressemble à la Louisiane, à l’Italie",
  },
  {
    id: 33,
    title: "J’ai encore révé d’elle",
    artist: "Il était une fois",
    question: "J’ai encore rêvé d’elle. À quel point l’ai-je serrée si fort ?",
    answer: "Que les draps s’en souviennent",
  },
  {
    id: 34,
    title: "Cette année-là",
    artist: "Claude François",
    question:
      "Cette année-là je chantais pour la première fois. c’était quelle année ?",
    answer: "C’était l’année 62",
  },
  {
    id: 35,
    title: "Gabrielle",
    artist: "Johnny Hallyday",
    question:
      "C'était ma peine, forçat de l'amour. Combien d’années de chaînes sans voir le jour ? (Et bonne chance à celui qui veut ma place)",
    answer: "10 ans",
  },
  {
    id: 36,
    title: "Dans les yeux d’Emilie",
    artist: "Joe Dassin",
    question: "Qu’est-ce que j’avais jour et nuit dans les yeux d'Émilie ?",
    answer: "Moi, j’avais le soleil",
  },
  {
    id: 37,
    title: "Rockollection",
    artist: "Laurent Voulzy",
    question:
      "On a tous dans l'cœur une petite fille oubliée. Une jupe plissée, queue d'cheval à la sortie du lycée. Que chantait-elle ?",
    answer: "Un truc qui m’colle encore au coeur et au corps",
  },
  {
    id: 38,
    title: "Le loir et cher",
    artist: "Michel Delpech",
    question: "En plus de marcher dans la boue, qu’est-ce qui te gêne ?",
    answer: "On dirait qu’ça t’gêne de dîner avec nous",
  },
  {
    id: 39,
    title: "Alexandrie Alexandra",
    artist: "Claude François",
    question:
      "Les sirènes du port d'Alexandrie chantent encore la même mélodie. Que fait la lumière du phare d'Alexandrie ?",
    answer: "Elle fait naufrager les papillons de ma jeunesse",
  },
  {
    id: 40,
    title: "Le chanteur",
    artist: "Daniel Balavoine",
    question:
      "Je m’appelle Henri. Pourquoi je veux écrire une chanson dans le vent, un air gai, chic et entraînant ?",
    answer: "Pour faire danser dans les soirées de monsieur Durand",
  },
  {
    id: 41,
    title: "En chantant",
    artist: "Michel Sardou",
    question: "C'est beaucoup moins inquiétant de parler de quoi en chantant ?",
    answer: "Du mauvais temps",
  },
  {
    id: 42,
    title: "Le blues du businessman",
    artist: "Claude Dubois",
    question:
      "J'aurais voulu être un artiste. Mais pour pouvoir faire quoi ?",
    answer: "Mon numéro",
  },
  {
    id: 43,
    title: "Quand on arrive en ville",
    artist: "Daniel Balavoine",
    question:
      "On n’a pas l'air virils, mais on fait peur à voir. Que se passe t’il quand on arrive en ville ?",
    answer: "Tout l'monde change de trottoir",
  },
  {
    id: 44,
    title: "SOS d’un terrien en détresse",
    artist: "Daniel Balavoine",
    question: "Pourquoi je vis, pourquoi je meurs? Voici le S.O.S de qui ?",
    answer: "D'un terrien en détresse",
  },
  {
    id: 45,
    title: "Je l’aime à mourir",
    artist: "Francis Cabrel",
    question:
      "Moi je n'étais rien et voilà qu'aujourd'hui. De quoi suis-je le gardien ?",
    answer: "Du sommeil de ses nuits",
  },
  {
    id: 46,
    title: "Le coup de soleil",
    artist: "Richard Cocciante",
    question:
      "Mais tu n'es pas là et si je rêve, tant pis. Que se passe t-il quand tu t'en vas ?",
    answer: "J’dors plus la nuit",
  },
  {
    id: 47,
    title: "Banana Split",
    artist: "Lio",
    question: "Quel est le dessert que sert l’abominable homme des neiges ?",
    answer: "Banana Split",
  },
  {
    id: 48,
    title: "Il jouait du piano debout",
    artist: "France Gall",
    question:
      "C’est peut-être un détail pour vous, mais pour moi ça veut dire beaucoup. Que faisait-il de particulier ?",
    answer: "Il jouait du piano debout",
  },
  {
    id: 49,
    title: "La groupie du pianiste",
    artist: "Michel Berger",
    question:
      "Elle fout toute sa vie en l'air,et toute sa vie, c'est pas grand-chose. Qui est-elle ?",
    answer: "La groupie du pianiste",
  },
  {
    id: 50,
    title: "Si j’étais président",
    artist: "Gérard Lenorman",
    question: "Si j’étais président, qui nommerais-je premier ministre ?",
    answer: "Mickey",
  },
  {
    id: 51,
    title: "Mon fils ma bataille",
    artist: "Daniel Balavoine",
    question:
      "Les juges et les lois, ça me fait pas peur. J'vais tout casser si quoi ?",
    answer: "Si vous touchez au fruit de mes entrailles",
  },
  {
    id: 52,
    title: "Couleur menthe à l’eau",
    artist: "Eddy Mitchell",
    question:
      "Comment était-elle maquillée, celle qui était accoudée au juke-box ?",
    answer: "Comme une star de ciné",
  },
  {
    id: 53,
    title: "Les lacs du Connemara",
    artist: "Michel Sardou",
    question:
      "Au Connemara, que colorent les nuages noirs qui viennent du nord ?",
    answer: "Ils colorent la terre, les lacs, les rivières",
  },
  {
    id: 54,
    title: "Résiste",
    artist: "France Gall",
    question:
      "Que faire si tu réalises que la vie n'est pas là. Que le matin, tu te lèves sans savoir où tu vas ?",
    answer: "Résiste",
  },
  {
    id: 55,
    title: "Il est libre Max",
    artist: "Hervé Christiani",
    question:
      "Il est libre alors que ne joue pas Max dans le panier de crabes ?",
    answer: "Les homards",
  },
  {
    id: 56,
    title: "Quand la musique est bonne",
    artist: "Jean-Jacques Goldman",
    question:
      "J'ai trop saigné sur les Gibson et trop rôdé dans les Tobacco Road. Y'a plus que les caisses qui me raisonnent et quand je me casse, comment est-ce que je voyage ?",
    answer: "Toujours en fraude",
  },
  {
    id: 57,
    title: "Ça c’est vraiment toi",
    artist: "Téléphone",
    question:
      "Quelque chose en toi ne tourne pas rond. Mais autour de moi, que ce passe-t-il ?",
    answer: "Tout tourne si rond",
  },
  {
    id: 58,
    title: "L’aventurier",
    artist: "Indochine",
    question: "Comment s'appelle le héros égaré dans la vallée infernale ?",
    answer: "Bob Morane",
  },
  {
    id: 59,
    title: "Les corons",
    artist: "Pierre Bachelet",
    question:
      "Au nord, c'étaient les corons. La terre c'était le charbon. Et le ciel c'était quoi ?",
    answer: "L’horizon",
  },
  {
    id: 60,
    title: "Au bout de mes rêves",
    artist: "Jean-Jaques Goldman",
    question:
      "Où est-ce que j'irai au bout de mes rêves. Tout au bout de mes rêves.",
    answer: "Où la raison s'achève",
  },
  {
    id: 61,
    title: "Mourir sur scène",
    artist: "Dalida",
    question:
      "Il y a ceux qui veulent mourir un jour de pluie et d'autres en plein soleil.\nComment veulent mourir ceux qui veulent le faire seuls dans un lit.",
    answer: "Tranquilles dans leur sommeil",
  },
  {
    id: 62,
    title: "Dès que le vent soufflera",
    artist: "Renaud",
    question:
      "C'est pas l'homme qui prend la mer\nC'est la mer qui prend l'homme. Quel jour la mer m’a t-elle pris ?",
    answer: "Un mardi",
  },
  {
    id: 63,
    title: "On va s’aimer",
    artist: "Gilbert Montagné",
    question:
      "On va s'aimer, à toucher le ciel. Se séparer, à brûler nos ailes\nEt se retrouver comme qui ?",
    answer: "Les hirondelles",
  },
  {
    id: 64,
    title: "Envole moi",
    artist: "Jean-Jacques Goldman",
    question:
      "J'ai pas choisi de naître ici entre l'ignorance et la violence et l'ennui\nJ'm'en sortirai, j'me le promets et s'il le faut, qu’est-ce que je ferai ?",
    answer: "J'emploierai des moyens légaux",
  },
  {
    id: 65,
    title: "Marcia Baila",
    artist: "Rita Mitsouko",
    question: "Comment sont les jambes avec lesquelles Marcia danse ?",
    answer: "Aiguisées comme des couperets",
  },
  {
    id: 66,
    title: "Femme libérée",
    artist: "Cookie Dingler",
    question:
      "A quoi la femme libérée est-elle abonnée ? Et qu’achète-t-elle en cachette ?",
    answer: "Elle est abonnée à Marie-Claire. Elle achète Match en cachette",
  },
  {
    id: 67,
    title: "Un autre monde",
    artist: "Téléphone",
    question:
      "Je rêvais d'un autre monde où la terre et la lune seraient comment ?",
    answer: "Où la terre serait ronde, et la lune serait blonde",
  },
  {
    id: 68,
    title: "L’Aziza",
    artist: "Daniel Balavoine",
    question:
      "L'Aziza ton étoile jaune c'est ta peau. Il ne faut pas qu’elle la porte comment ?",
    answer: "Comme on porte un fardeau",
  },
  {
    id: 69,
    title: "Je te donne",
    artist: "Jean-Jacques Goldman",
    question:
      "Je te donne toutes mes différences. Tous ces défauts qui sont autant de chance.\nQu’est-ce qu’on ne sera jamais ?",
    answer: "On sera jamais des standards, des gens bien comme il faut",
  },
  {
    id: 70,
    title: "Voyage voyage",
    artist: "Desireless",
    question: "Voyage voyage. Vole dans les hauteurs au dessus de quoi ?",
    answer: "Des capitales (Des vieux volcans acceptés)",
  },
  {
    id: 71,
    title: "Les démons de minuits",
    artist: "Images",
    question: "Qui ça ? Qui ça ?",
    answer: "Les démons de minuits",
  },
  {
    id: 72,
    title: "Elle a les revolver",
    artist: "Marc Lavoine",
    question: "À faire l'amour sur des malentendus\nQue vit-on toujours ?",
    answer: "Des moments défendus",
  },
  {
    id: 73,
    title: "Mistral Gagnant",
    artist: "Renaud",
    question:
      "Quels étaient les bonbecs fabuleux qu'on piquait chez l'marchand ?",
    answer: "Car en Sac et Minto, Caramels à un franc et les Mistrals gagnants",
  },
  {
    id: 74,
    title: "Je te promets",
    artist: "Johnny Hallyday",
    question:
      "J'y crois comme à ta peau. À tes bras qui me serrent\nJ'te promets une histoire comment ?",
    answer: "Différente des autres",
  },
  {
    id: 75,
    title: "Ça fait rire les oiseaux",
    artist: "La compagnie créole",
    question:
      "Ça fait rire les oiseaux, ça fait chanter les abeilles. Mais ça fait danser qui ?",
    answer: "Les écureuils",
  },
  {
    id: 76,
    title: "Ella elle l’a",
    artist: "France Gall",
    question:
      "Ella elle l'a ce je n'sais quoi que d'autres n'ont pas et qui nous fait quoi ?",
    answer: "Qui nous met dans un drôle d'état",
  },
  {
    id: 77,
    title: "Là-bas",
    artist: "Jean-Jacques Goldman",
    question:
      "Là-bas, tout est neuf et tout est sauvage. Libre continent, sans grillage. Ici, comment sont nos rêves ?",
    answer: "Étroits",
  },
  {
    id: 78,
    title: "Sans contrefaçon",
    artist: "Mylene Farmer",
    question: "Que suis-je sans contrefaçon ?",
    answer: "Je suis un garçon",
  },
  {
    id: 79,
    title: "Elle a fait un bébé toute seule",
    artist: "Jean-Jacques Goldman",
    question:
      "Elle a fait un bébé toute seule. Qu’est-ce qui n’était plus à la mode dans ces années un peu folles ?",
    answer: "Les papas",
  },
  {
    id: 80,
    title: "Viens boire un p’tit coup à la maison",
    artist: "Licence IV",
    question:
      "Qu’est-ce qu’il y a quand tu viens boire un p’tit coup à la maison ?",
    answer: "Y a du blanc, y a du rouge du saucisson",
  },
  {
    id: 81,
    title: "Nuit de folie",
    artist: "Début de soirée",
    question:
      "Que réveille en toi ce rythme qui t'entraîne jusqu'au bout de la nuit ?",
    answer: "Le tourbillon d'un vent de folie",
  },
  {
    id: 82,
    title: "Est-ce que tu viens pour les vacances",
    artist: "David et Jonathan",
    question:
      "Est-ce que tu viens pour les vacances ? Moi, je n'ai pas changé d'adresse. Où serai-je un peu en avance ?",
    answer: "Au rendez-vous de nos promesses",
  },
  {
    id: 83,
    title: "Mon mec à moi",
    artist: "Patricia Kaas",
    question: "De quoi me parle mon mec ?",
    answer: "D’aventure",
  },
  {
    id: 84,
    title: "Hélène",
    artist: "Roch Voisine",
    question:
      "Seul sur le sable, les yeux dans l'eau. L'été qui s'achève, où partiras-tu ?",
    answer: "À cent mille lieues de moi",
  },
  {
    id: 85,
    title: "Aux sombres héros de l’amer",
    artist: "Noir désir",
    question: "Qu’ont su traversé les sombres héros de l’amer ?",
    answer: "Les océans du vide",
  },
  {
    id: 86,
    title: "On écrit sur les murs",
    artist: "Demis Roussos",
    question: "Avec quoi écrit-on sur les murs ?",
    answer: "À l’encre de nos veines",
  },
  {
    id: 87,
    title: "Coeur de loup",
    artist: "Philippe Lafontaine",
    question:
      "Je n'ai qu'une seule envie, me laisser tenter. La victime est si belle. Mais comment est le crime ?",
    answer: "Le crime est si gai",
  },
  {
    id: 88,
    title: "Place des grands hommes",
    artist: "Patrick Bruel",
    question:
      "On verra quand on aura quel âge sur les marches d'la place des grands hommes ?",
    answer: "30 ans",
  },
  {
    id: 89,
    title: "Tandem",
    artist: "Vanessa Paradis",
    question:
      "Il y a trop de M mais qu’est-ce qu’il n’y a jamais jamais dans le mot je t’aime ?",
    answer: "Jamais un seul N",
  },
  {
    id: 90,
    title: "Le jerk",
    artist: "Thierry Hasard",
    question:
      "Ils dansent quoi, Roger et Joséphine, sous les éclairs des stroboscopes ?",
    answer: "Le jerk",
  },
  {
    id: 91,
    title: "Déjeuner en paix",
    artist: "Stéphan Eicher",
    question:
      "Cette fois je ne lui annoncerai pas la dernière hécatombe. Elle m'a dit qu'elle voulait quoi ?",
    answer: "Déjeuner en paix",
  },
  {
    id: 92,
    title: "Désenchantée",
    artist: "Mylene Farmer",
    question:
      "Si je dois tomber de haut, que ma chute soit lente. Où ai-je trouvé du repos ?",
    answer: "Que dans l'indifférence",
  },
  {
    id: 93,
    title: "Le pouvoir des fleurs",
    artist: "Laurent Voulzy",
    question:
      "Avec quelles fleurs on peut changer les femmes et changer les hommes ?",
    answer: "Des géraniums",
  },
  {
    id: 94,
    title: "Sensualité",
    artist: "Axelle Red",
    question:
      "Il paraît qu'après quelques temps la passion s'affaiblit. Pas toujours, apparemment.\nQue m'avait dit maman ?",
    answer: "Ralentis, désir ou amour, tu le sauras un jour",
  },
  {
    id: 95,
    title: "Le lion est mort ce soir",
    artist: "Pow Wow",
    question: "Dans la jungle, terrible jungle, qui est mort ce soir ?",
    answer: "Le lion",
  },
  {
    id: 96,
    title: "Hélène",
    artist: "Hélène Rolles",
    question: "Je m’appelle Hélène, je suis une fille comment ?",
    answer: "Comme les autres",
  },
  {
    id: 97,
    title: "Ce rêve bleu",
    artist: "Aladin",
    question:
      "Ce rêve bleu, c'est un nouveau monde en couleur. Où personne ne nous dit quoi ?",
    answer: "C'est interdit, de croire encore au bonheur",
  },
  {
    id: 98,
    title: "Foule sentimentale",
    artist: "Alain Souchon",
    question:
      "Il faut voir comme on nous parle. Qu’est-ce qui se dégage de ces cartons d'emballage ?",
    answer: "Des gens lavés, hors d'usage et tristes et sans aucun avantage",
  },
  {
    id: 99,
    title: "La corrida",
    artist: "Francis Cabrel",
    question:
      "Andalousie, je me souviens les prairies bordées de cactus\nDevant qui je ne vais pas trembler ?",
    answer: "Ce pantin, ce minus",
  },
  {
    id: 100,
    title: "Sur la route",
    artist: "Gerald de Palmas",
    question:
      "Qu'est-ce que je n'ai pas vu, en toi, s'immiscer (erreur fatale...) ?",
    answer: "Le doute",
  },
  {
    id: 101,
    title: "Zen",
    artist: "Zazie",
    question:
      "Du sang froid dans les veines, plus de choc à la chaîne. Comment fallait-il rester ?",
    answer: "Zen",
  },
  {
    id: 102,
    title: "Dieu m’a donné la fois",
    artist: "Ophélie Winter",
    question: "Dieu m'a donné quoi, qui brûle au fond de moi ?",
    answer: "La foi",
  },
  {
    id: 103,
    title: "J’irai où tu iras",
    artist: "Céline Dion",
    question: "Chez moi les loups sont à nos portes et qui les comprennent ?",
    answer: "Tous les enfants",
  },
  {
    id: 104,
    title: "Partir un jour",
    artist: "2be3",
    question:
      "Partir un jour sans retour. Effacer notre amour sans se retourner. Ne pas regretter\nEt garder quoi ?",
    answer: "Les instants qu'on a volés",
  },
  {
    id: 105,
    title: "Aïcha",
    artist: "Khaled",
    question:
      "Comme si j’n’existais pas. Elle est passée à côté de moi. Que lui ai-je dit ?",
    answer: "J’ai dit Aïcha, prend tout est pour toi",
  },
  {
    id: 106,
    title: "L’homme pressé",
    artist: "Noir désir",
    question:
      "Qui veut de moi et des miettes de mon cerveau ? Qui veut entrer où ?",
    answer: "Dans la toile de mon réseau",
  },
  {
    id: 107,
    title: "Je t’aime",
    artist: "Lara fabian",
    question:
      "D'accord, la petite fille en moi souvent te réclamait.\nQue faisais-tu presque comme une mère ?",
    answer: "Tu me bordais, me protégeais",
  },
  {
    id: 108,
    title: "Savoir Aimer",
    artist: "Florent Pagny",
    question:
      "Savoir sourire à qui ? Et n'en garder aucune trace sinon celle du plaisir.",
    answer: "Une inconnue qui passe",
  },
  {
    id: 109,
    title: "J’t’emmène au vent",
    artist: "Louise Attaque",
    question:
      "Je t'emmène au dessus des gens. Et je voudrais que tu te rappelles quoi ?",
    answer: "Notre amour est éternel et pas artificiel",
  },
  {
    id: 110,
    title: "Il est vraiment phénoménal",
    artist: "Phenomenal club",
    question: "Il mériterait d'être dans le journal de qui ?",
    answer: "De Claire Chazal",
  },
  {
    id: 111,
    title: "Bye bye",
    artist: "Ménélik",
    question:
      "Tu es la seule qui m'aille, je te le dis sans faille. Reste cool bébé sinon j'te dirai quoi ?",
    answer: "Bye bye",
  },
  {
    id: 112,
    title: "Belle",
    artist: "Notre-Dame de Paris",
    question:
      "J’ai posé mes yeux sous sa robe de gitane. À quoi me sert encore de prier Notre-Dame? Que ne mérite pas celui qui lui jettera la première pierre?",
    answer: "Celui-là ne mérite pas d’être sur terre",
  },
  {
    id: 113,
    title: "La tribu de Dana",
    artist: "Manau",
    question: "Dans la vallée, j'ai pu entendre les échos et quoi d’autres ?",
    answer: "Des chants de guerre près des tombeaux",
  },
  {
    id: 114,
    title: "S’il suffisait qu’on s’aime",
    artist: "Céline Dion",
    question:
      "Mais comment font ces autres à qui tout réussi ? Qu'on me dise mes fautes, mes chimères aussi. Moi j'offrirais quoi même si tout n'est pas suffisant ?",
    answer: "Mon âme, mon coeur et tout mon temps",
  },
  {
    id: 115,
    title: "Lambe an dro",
    artist: "Matmatah",
    question:
      "Si tu cherches un peu de gaieté, si aux exams tu t'es planté ou encore si t'as quelque chose à fêter, ou faut-il faire un tour ?",
    answer: "À Lambé",
  },
  {
    id: 116,
    title: "L’hymne de nos campagnes",
    artist: "Tryo",
    question:
      "Et les « mans » faut faire la part des choses, il est grand temps de faire une pause\nDe troquer cette vie morose contre quoi ?",
    answer: "Le parfum d'une rose",
  },
  {
    id: 117,
    title: "Allumer le feu",
    artist: "Johnny Hallyday",
    question:
      "Il suffira d'une étincelle, d'un mot d'amour pour allumer le feu. Et faire danser qui ?",
    answer: "Les diables et les dieux",
  },
  {
    id: 118,
    title: "Tu m’oublieras",
    artist: "Larusso",
    question:
      "Tu oublieras, si c'était en Avril, en Septembre ou en Juillet. S'il faisait quel temps ?",
    answer: "S’il faisait du soleil, ou si la pluie tombait",
  },
  {
    id: 119,
    title: "Tomber la chemise",
    artist: "Zebda",
    question: "On a tombé quoi ?",
    answer: "On a tombé la chemise",
  },
  {
    id: 120,
    title: "Je dis aime",
    artist: "M",
    question: "Je dis aime. Et où est-ce que je le sème ?",
    answer: "Sur ma planète",
  },
  {
    id: 121,
    title: "Il y a trop de gens qui t’aiment",
    artist: "Hélène Ségara",
    question:
      "Il y a trop de gens qui t'aiment et tu ne me vois pas. Je ne sortirai pas indemne de quoi ?",
    answer: "De cet amour avec toi",
  },
  {
    id: 122,
    title: "Tu ne m’as pas laissé le temps",
    artist: "David Hallyday",
    question:
      "On devrait toujours dire avant, l'importance que les gens prennent\nTant qu'il est encore temps. Mais que s’est-il passé ?",
    answer: "Tu ne m'as pas laissé le temps",
  },
  {
    id: 123,
    title: "Moi, Lolita",
    artist: "Alysée",
    question:
      "C'est pas ma faute et quand je donne ma langue au chat, je vois qui ?",
    answer: "Les autres, tout prêts à se jeter sur moi",
  },
  {
    id: 124,
    title: "L’envie d’aimer",
    artist: "Daniel Lévi",
    question:
      "Ce sera nous le chemin, pour que l’amour qu’on saura se donner, nous donne quoi ?",
    answer: "Nous donne l’envie d’aimer",
  },
  {
    id: 125,
    title: "J’en rêve encore",
    artist: "Gerald de Palmas",
    question:
      "Supprimer les traces la moindre trace, ce qui reste de candeur. Qui a t’il à la place du cœur ?",
    answer: "Un morceau de glace",
  },
  {
    id: 126,
    title: "Seul",
    artist: "Garou",
    question:
      "On a beau tout avoir, l'argent, l'amour, la gloire\nIl y a toujours un soir où l'on se retrouve comment ?",
    answer: "Seul. Seul au point de départ",
  },
  {
    id: 127,
    title: "Ces soirées-là",
    artist: "Yannick",
    question:
      "On drague, on branche toi-même tu sais pourquoi. Alors pourquoi ?",
    answer: "Pour qu'on finisse ensemble toi et moi",
  },
  {
    id: 128,
    title: "La voix des sages",
    artist: "Yannick Noah",
    question:
      "Quand j'oublie ce que je crois, ils me redonnent la foi. Alors j'entends, j'entends quoi ?",
    answer: "J'entends la voix des sages",
  },
  {
    id: 129,
    title: "Les rois du monde",
    artist: "Roméo et Juliette",
    question:
      "Dans leurs châteaux, là-haut, ils s'ennuient. Pendant qu'en bas, nous, on fait quoi ?",
    answer: "On danse toute la nuit",
  },
  {
    id: 130,
    title: "Sous le vent",
    artist: "Garou, Céline Dion",
    question: "Fais comme si j'avais pris la mer. Qu’est-ce que j’ai sorti ?",
    answer: "J'ai sorti la grande voile",
  },
  {
    id: 131,
    title: "La musique",
    artist: "Nicoletta",
    question: "La musique, oui, la musique. Je le sais sera la clé de quoi ?",
    answer: "De l'amour, de l'amitié",
  },
  {
    id: 132,
    title: "Toutes les femmes de ta vie",
    artist: "L5",
    question:
      "Toutes les femmes de ta vie en moi réunies\nTon âme sœur, ton égérie et parfois qui ?",
    answer: "Parfois ta meilleure ennemie",
  },
  {
    id: 133,
    title: "À ma place",
    artist: "Axel Bauer, Zazie",
    question:
      "Je n'attends pas de toi que tu sois la même. Je n'attends pas de toi que tu me comprennes\nMais seulement quoi ?",
    answer: "Que tu m'aimes",
  },
  {
    id: 134,
    title: "C’est une belle journée",
    artist: "Mylene Farmer",
    question:
      "C'est une belle journée. Une si belle journée qui s'achève. Qu’est-ce que je fais ?",
    answer: "Je vais me coucher",
  },
  {
    id: 135,
    title: "J’ai demandé à la lune",
    artist: "Indochine",
    question: "Je lui ai montré mes brûlures et qu’à fait la lune ?",
    answer: "Et la lune s'est moquée de moi",
  },
  {
    id: 136,
    title: "Manhattan-Kaboul",
    artist: "Renaud, Axelle Red",
    question:
      "Il prend quoi le petit portoricain bien intégré, avec son job et son café ?",
    answer: "Un rail de coke",
  },
  {
    id: 137,
    title: "Au soleil",
    artist: "Jenifer",
    question:
      "Quand le cœur n'y est plus. Brûler ce que l'on adore. Et réchauffer quoi ?",
    answer: "Son corps au soleil",
  },
  {
    id: 138,
    title: "En apesanteur",
    artist: "Calogero",
    question:
      "Pourvu que les secondes soient des heures, en apesanteur.\nPourvu qu'on soit les seuls, où ça ?",
    answer: "Dans cet ascenseur",
  },
  {
    id: 139,
    title: "Marie",
    artist: "Johnny Hallyday",
    question:
      "Oh Marie si tu savais tout le mal que l'on me fait. Oh Marie si je pouvais me reposer, où ça ?",
    answer: "Dans tes bras nus",
  },
  {
    id: 140,
    title: "Parce qu’on vient de loin",
    artist: "Corneille",
    question: "Alors on vit chaque jour comme le dernier. Pourquoi ?",
    answer: "Parce qu'on vient de loin",
  },
  {
    id: 141,
    title: "Ma liberté de pensée",
    artist: "Florent Pagny",
    question:
      "Quitte à tout prendre, prenez mes gosses et la télé, ma brosse à dents, mon revolver. Et pourquoi pas la voiture ?",
    answer: "Parce que : La voiture ça c’est déjà fait",
  },
  {
    id: 142,
    title: "Le chemin",
    artist: "Kyo",
    question: "On a parcouru le chemin, et on a tenu quoi ?",
    answer: "La distance",
  },
  {
    id: 143,
    title: "Hey Ho",
    artist: "Tragédie",
    question:
      "Je sais que t’es là, mais tu n'entends pas. Qu’en bas de chez toi, je t’appelle, et toi tu fais quoi ?",
    answer: "Tu ne réponds pas",
  },
  {
    id: 144,
    title: "DJ",
    artist: "Diam’s",
    question: "J’suis pas une bombe latine ni quoi ?",
    answer: "Une blonde platine",
  },
  {
    id: 145,
    title: "Tout le bonheur du monde",
    artist: "Sinsemilia",
    question: "Que votre chemin évite les bombes, qu'il mène vers où ?",
    answer: "Vers de calmes jardins",
  },
  {
    id: 146,
    title: "Si seulement je pouvais lui manquer",
    artist: "Calogero",
    question:
      "Est ce qu'il va me faire un signe. Manquer d'amour n'est pas quoi ?",
    answer: "Un crime",
  },
  {
    id: 147,
    title: "Vois sur ton chemin",
    artist: "Les Choristes",
    question:
      "Vois sur ton chemin, gamins oubliés égarés. Donne leur la main pour quoi ?",
    answer: "Pour les mener vers d'autres lendemains",
  },
  {
    id: 148,
    title: "Femme like you",
    artist: "K-Maro",
    question:
      "Donne moi ton cœur baby, ton corps baby hey. Donne moi ton bon vieux funk, et quoi d’autre ?",
    answer: "Ton rock baby, ta soul baby hey",
  },
  {
    id: 149,
    title: "Dernière danse",
    artist: "Kyo",
    question:
      "Avant l'ombre et l'indifférence, un vertige puis le silence. Qu’est-ce que je veux ?",
    answer: "Je veux juste une dernière danse",
  },
  {
    id: 150,
    title: "Face à la mer",
    artist: "Calogero, Passi",
    question:
      "Face contre terre j’aurais pu mourir. Je me relève et je prends quoi ?",
    answer: "Mon dernier rêve",
  },
  {
    id: 151,
    title: "Ma philosophie",
    artist: "Amel Bent",
    question:
      "Pour le meilleur comme le pire, je suis métisse mais pas martyre. J'avance le cœur léger mais comment ?",
    answer: "Mais toujours le poing levé",
  },
  {
    id: 152,
    title: "Ecris l’histoire",
    artist: "Grégory Lemarchal",
    question: "Écris l’histoire dans ma mémoire mais n’écris jamais quoi ?",
    answer: "La fin",
  },
  {
    id: 153,
    title: "Caravane",
    artist: "Raphael",
    question:
      "Est-ce que rien ne peut arriver, puisqu'il faut qu'il y ait une justice ? Où suis-je né ?",
    answer: "Je suis né dans cette caravane",
  },
  {
    id: 154,
    title: "Le dîner",
    artist: "Bénabar",
    question:
      "Qu’est-ce qu’on commandera toi la télé et moi ?",
    answer: "Des pizzas",
  },
  {
    id: 155,
    title: "Un monde parfait",
    artist: "Ilona Mitrecey",
    question:
      "Un crocodile, quelques fleurs, une abeille et ce soir je m'endors où ?",
    answer: "Au pays des merveilles",
  },
  {
    id: 156,
    title: "J’traîne des pieds",
    artist: "Olivia Ruiz",
    question: "J'traînais des pieds dans mon café. Que faisaient les vieux ?",
    answer: "Les vieux à la belote braillaient",
  },
  {
    id: 157,
    title: "Marly-Gomont",
    artist: "Kamini",
    question:
      "Y'a pas de bitume là-bas, c'est que des pâtures. Mais cela n'empêche que j'ai croisé quoi ?",
    answer: "Pas mal d'ordures",
  },
  {
    id: 158,
    title: "La boulette",
    artist: "Diam’s",
    question:
      "Y a comme un goût de gène quand je parle de ma vie. Y a comme un goût d'aigreur chez qui ?",
    answer: "Chez les jeunes de l'an 2000",
  },
  {
    id: 159,
    title: "Fous ta cagoule",
    artist: "Fatal Bazooka",
    question:
      "De l’est à l’ouest, du nord au sud et même dans quelle ville faut-il mettre sa cagoule ? Et dans laquelle il ne faut pas ?",
    answer: "Même à Vesoul. Sauf à Kaboul",
  },
  {
    id: 160,
    title: "Confessions nocturnes",
    artist: "Diam’s et Vitaa",
    question:
      "Elle s'appelle Andy, fille de la nuit, elle a un mec qui vit sur Saint-Denis. Quand est-ce que je les ai vus ensemble ?",
    answer: "Mardi",
  },
  {
    id: 161,
    title: "La lettre",
    artist: "Renan Luce",
    question:
      "Mais moi je suis un homme qui aime bien ce genre de jeu. Comment je veux bien qu'elle me nomme ?",
    answer: "Alphonse ou Fred, c'est comme elle veut",
  },
  {
    id: 162,
    title: "Double je",
    artist: "Christophe Willem",
    question: "Quand je serai grand je serai Bee Gees ou bien quoi ?",
    answer: "Pilote de Formule 1",
  },
  {
    id: 163,
    title: "On s’attache",
    artist: "Christophe Maé",
    question:
      "Mais c'est pas pour autant qu'il faut qu'on s'attache et qu'on s'empoisonne avec quoi ?",
    answer: "Une flèche qui nous illusionne",
  },
  {
    id: 164,
    title: "Pomme C",
    artist: "Calogero",
    question: "Pomme C un homme et une femme et c'est quoi ?",
    answer: "Tout un programme",
  },
  {
    id: 165,
    title: "Il avait les mots",
    artist: "Sheryfa Luna",
    question: "Il avait les mots, m'a rendue accro. Je voyais déjà quoi ?",
    answer: "L’avenir dans ses bras",
  },
  {
    id: 166,
    title: "Je suis un homme",
    artist: "Zazie",
    question:
      "Je suis un homme de Cro-Magnon, je suis un singe ou un poisson. Sur la Terre en toute saison qu’est-ce que je fais ?",
    answer: "Moi je tourne en rond, je tourne en rond.",
  },
  {
    id: 167,
    title: "Dis-moi",
    artist: "BB Brunes",
    question:
      "Je n'ferai point l'enfant tout cela ne m’atteint pas. Des rumeurs adolescentes disent que je ne suis pas quoi ?",
    answer: "Un homme à femmes et rien d'autre qu'un homme à toi",
  },
  {
    id: 168,
    title: "Belle demoiselle",
    artist: "Christophe Maé",
    question:
      "Sa démarche lui donne des ailes mais j'ose pas m'emballer. Si jamais je m'approche d'elle,\nQue se passe-t-il ?",
    answer: "Aucun doute, elle s'envole comme une hirondelle",
  },
  {
    id: 169,
    title: "Toi plus moi",
    artist: "Grégoire",
    question: "Toi plus moi, plus eux plus qui ?",
    answer: "Tous ceux qui le veulent",
  },
  {
    id: 170,
    title: "C’est chelou",
    artist: "Zaho",
    question:
      "C'est chelou, cette façon qu'elle a de te regarder. C’est quoi ces manières de quoi ?",
    answer: "T'appeler bébé",
  },
  {
    id: 171,
    title: "L’effet papillon",
    artist: "Bénabar",
    question: "C'est quoi l'effet papillon ?",
    answer: "Petite cause, grande conséquence",
  },
  {
    id: 172,
    title: "Liberta",
    artist: "Pep’s",
    question:
      "Tu sais qu’il y a un bateau qui mène au pays des rêves. Là-bas où il fait chaud, où le ciel n’a pas quoi ?",
    answer: "Son pareil",
  },
  {
    id: 173,
    title: "Ça m’énerve",
    artist: "Helmut Fritz",
    question:
      "J'ai un cadeau à faire de chez Zadig & Voltaire. Le pull où c'est marqué \"Rock\".\nMais c’est quoi le problème ?",
    answer: "Y’a la rupture de stock",
  },
  {
    id: 174,
    title: "J’aimerais tellement",
    artist: "Jena Lee",
    question:
      "Je dois tout recommencer une nouvelle fois. Baby, pardonne-moi si je fais un faux pas.\nTu sais, j’aimerais tellement quoi ?",
    answer: "Te dire ce que veut mon cœur",
  },
  {
    id: 175,
    title: "Alors on danse",
    artist: "Stromae",
    question:
      "Qui dit crise te dit monde dit famine dit tiers-monde. Qui dit fatigue dit quoi ?",
    answer: "Réveil encore sourd de la veille",
  },
  {
    id: 176,
    title: "C’est dit",
    artist: "Calogero",
    question:
      "Futiles adolescents, tout nous était permis. Rois de pacotille, princes démunis. On n'est riche que de quoi ?",
    answer: "Ses amis",
  },
  {
    id: 177,
    title: "Je veux",
    artist: "Zaz",
    question:
      "Je veux d'l'amour, d'la joie, de la bonne humeur. C'n'est pas votre argent qui f'ra mon bonheur. Comment je veux crever ?",
    answer: "Moi j'veux crever la main sur le cœur.",
  },
  {
    id: 178,
    title: "Désolé",
    artist: "Sexion d’assaut",
    question: "Et j'ai dû côtoyer l'pavé. Pas à pas, j'me dis quoi ?",
    answer: "C'est pas vrai",
  },
  {
    id: 179,
    title: "Soulman",
    artist: "Ben l’oncle soul",
    question:
      "J'ai pas le regard de Spike Lee. J'ai pas le génie de qui ?\nJ'ai pas la sagesse de Gandhi. L'assurance de qui ?",
    answer: "De Vinci\nMohamed Ali",
  },
  {
    id: 180,
    title: "Rue des étoiles",
    artist: "Grégoire",
    question:
      "J'ai pas pris la ligne, vingt et une, pourquoi ? (Il fallait descendre à l'Azur)",
    answer: "Y avait trop de monde sur la Lune",
  },
  {
    id: 181,
    title: "Wati by night",
    artist: "Sexion d’assaut",
    question:
      "Au parking de la boite, toutes sortes de plaques : 9.1 ; 9.2 ; 9.3 ; 9.4. Tout Paris est al.\nHey mais y a même qui ?",
    answer: "Les gens du 7.7",
  },
  {
    id: 182,
    title: "Juste une photo de toi",
    artist: "M Pokora",
    question:
      "Tout ce qu'il me reste c’est quoi ? Tout ce que tu m'laisses c’est quoi ?",
    answer: "Juste une photo de toi",
  },
  {
    id: 183,
    title: "Elle me dit",
    artist: "Mika",
    question:
      "Elle me dit, t deviendras milliardaire, t’auras de quoi être fier. Ne finis pas comme qui ?",
    answer: "Ton père",
  },
  {
    id: 184,
    title: "L’horloge tourne",
    artist: "Michaël Miro",
    question:
      "Un SMS vient d’arriver, j’ai 20 ans. On l’a fait sans se protéger mais j'veux pas d’un enfant.\nL’horloge tourne, les minutes infanticides, et moi je rêve de quoi ?",
    answer: "De remonter le temps",
  },
  {
    id: 185,
    title: "La seine",
    artist: "Vanessa Paradis, M",
    question:
      "Elle sort de son lit, tellement sûre d'elle. Tellement jolie elle m'ensorcelle. De qui parle-t-on ?",
    answer: "La Seine",
  },
  {
    id: 186,
    title: "La terre est ronde",
    artist: "Orelsan",
    question:
      "Au fond, j'crois qu'la Terre est ronde pour une seule bonne raison, laquelle ?",
    answer:
      "Après avoir fait l'Tour du Monde, tout c'qu'on veut, c'est être à la maison",
  },
  {
    id: 187,
    title: "Laisse tomber tes problèmes",
    artist: "Collectif Métissé",
    question:
      "Laisse tomber tes problèmes, viens avec nous danser. La fiesta c'est quoi ?",
    answer: "Notre emblème",
  },
  {
    id: 188,
    title: "Le sens de la vie",
    artist: "TAL",
    question:
      "C’est une évidence, j’ai trouvé ma voie. Je prends mon envol mais je n’oublie pas quoi ?",
    answer:
      "Les paroles d'une chanson d'enfance (qui me rappelle d’où je viens, d'où je tiens ma chance)",
  },
  {
    id: 189,
    title: "C’est la vie",
    artist: "Khaled",
    question: "Oui c’est la vie. On va faire quoi ?",
    answer: "On va s’aimer, on va danser",
  },
  {
    id: 190,
    title: "Coups et blessures",
    artist: "BB Brunes",
    question:
      "Je porte plainte pour coups et blessures car tu me plaques comme quoi ?",
    answer: "Une affiche au mur",
  },
  {
    id: 191,
    title: "Et alors",
    artist: "Shy’m",
    question:
      "Et Alors,mais qu'est-ce-que ça te fait, si j'ose les nœuds pap, et quoi ?",
    answer: "Les Derby garçonnes décalées",
  },
  {
    id: 192,
    title: "Papaoutai",
    artist: "Stromae",
    question:
      "Dites-moi d’où il vient enfin je saurai où je vais. Maman dit que lorsqu’on cherche bien\nqu’est-ce qui se passe ?",
    answer: "On finit toujours par trouver",
  },
  {
    id: 193,
    title: "Formidable",
    artist: "Stromae",
    question: "Tu étais formidable et moi j’étais comment ?",
    answer: "Fort minable",
  },
  {
    id: 194,
    title: "Tous les mêmes",
    artist: "Stromae",
    question:
      "Tu peux croire que c’est qu’une crise, mate une dernière fois mon derrière, où est-il ?",
    answer: "Il est à côté de mes valises",
  },
  {
    id: 195,
    title: "J’me tire",
    artist: "Gims",
    question:
      "J'me tire dans un endroit ou j'serai pas l'suspect. Après j'vais changer d'nom comme qui ?",
    answer: "Cassius Clay",
  },
  {
    id: 196,
    title: "Bella",
    artist: "Gims",
    question:
      "Elle faisait trembler tous les villages. Les gens me disaient quoi ?",
    answer: "Méfie toi de cette fille là",
  },
  {
    id: 197,
    title: "Sur ma route",
    artist: "Black M",
    question: "Sur ma route, oui, je n'compte plus quoi ?",
    answer: "Les soucis",
  },
  {
    id: 198,
    title: "Andalouse",
    artist: "Kendji",
    question:
      "Toi ma belle Espagnole, quand tu bouges tes épaules. Je n'vois plus quoi ?",
    answer: "Le monde autour (c'est peut-être ça l'amour)",
  },
  {
    id: 199,
    title: "Pas là",
    artist: "Vianney",
    question: "Je suis une cruche percée, de plus, j’ai quoi ?",
    answer: "La peau craquelée",
  },
  {
    id: 200,
    title: "Le chant des sirènes",
    artist: "Fréro Delavega",
    question:
      "Quand les souvenirs s'en mêlent, les larmes me viennent et le chant des sirènes fait quoi ?",
    answer: "(Il) me replonge en hiver",
  },
  {
    id: 201,
    title: "Sapés comme jamais",
    artist: "Gims",
    question: "Haut les mains, haut les mains sauf les mecs sapés comment ?",
    answer: "En Balmain",
  },
  {
    id: 202,
    title: "Jour 1",
    artist: "Louane",
    question:
      "C'est le jour 1, celui qu'on retient. Celui qui qui fait quoi quand tu me remplaces ?",
    answer: "Celui qui s'efface",
  },
  {
    id: 203,
    title: "Basique",
    artist: "Orelsan",
    question: "Les hommes politiques doivent mentir sinon quoi ? (basique)",
    answer: "Tu voterais pas pour eux",
  },
  {
    id: 204,
    title: "Dommage",
    artist: "BigFlo et Oli",
    question:
      "Ah il aurait dû y aller, il aurait dû le faire, crois-moi, on a tous dit quoi ?",
    answer:
      "Ah c'est dommage, ah c'est dommage, c'est p't'être la dernière fois",
  },
  {
    id: 205,
    title: "La Grenade",
    artist: "Clara Luciani",
    question:
      "Qu'est-ce que tu regardes? T'as jamais vu une femme qui se bat Suis-moi dans la ville blafarde et je te montrerai quoi ?",
    answer: "Comme je mords, comme j'aboie",
  },
  {
    id: 206,
    title: "Balance ton quoi",
    artist: "Angèle",
    question:
      "Où est-ce que je passerai pas parce que mes mots sont pas très beaux ?",
    answer: "À la radio",
  },
  {
    id: 207,
    title: "Djadja",
    artist: "Aya Nakamura",
    question: "Oh Djadja y’a pas moyen Djadja, j'suis pas quoi ?",
    answer: "Ta catin Djadja",
  },
  {
    id: 208,
    title: "Pookie",
    artist: "Aya Nakamura",
    question: "Bla bla bla, ferme la porte, t'as quoi dans l'side ?",
    answer: "La pookie",
  },
  {
    id: 209,
    title: "Bande organisée",
    artist: "13 Organisé",
    question:
      "En bande organisée, personne peut nous canaliser. Dans la zone, ça fait quoi ?",
    answer: "Ça fume la fusée, pistés par les banalisées",
  },
  {
    id: 210,
    title: "Le dernier jour du disco",
    artist: "Juliette Armanet",
    question: "Le dernier jour du disco, je veux l'entendre comment ?",
    answer: "En stéréo",
  },
  {
    id: 211,
    title: "La symphonie des éclairs",
    artist: "Zaho de Sagazan",
    question:
      "Il fait toujours beau au-dessus des nuages mais moi si j'étais un oiseau j'irais faire quoi ?",
    answer: "Danser sous l'orage",
  },
  {
    id: 212,
    title: "Ciel",
    artist: "Gims",
    question:
      "J'ai fait un cauchemar, j'étais à découvert. Où est-ce que j'ai retrouvé la vue ?",
    answer: "Dans le Ferrari vert",
  },
  {
    id: 213,
    title: "Je voudrais déjà être roi",
    artist: "Le roi lion",
    question:
      "Je vais faire dans la cour des grands une entrée triomphale. En poussant quoi très royalement ?",
    answer: "Un rugissement bestial",
  },
  {
    id: 214,
    title: "Comme un homme",
    artist: "Mulan",
    question:
      "Comme un homme sois plus violent que le cours du torrent et plus puissant que quoi ?",
    answer: "Les ouragans",
  },
  {
    id: 215,
    title: "L’air du vent",
    artist: "Pocahontas",
    question: "Comment peux-tu peindre l'air du vent ?",
    answer: "En mille couleurs",
  },
  {
    id: 216,
    title: "La vie par procuration",
    artist: "Jean-Jacques Goldman",
    question:
      "Elle met quoi sur son balcon, pour attirer les moineaux, les pigeons ?",
    answer: "Du vieux pain",
  },
  {
    id: 217,
    title: "San Francisco",
    artist: "Maxime Le Forrestier",
    question:
      "C'est une maison de quelle couleur, qui est adossée à la colline ?",
    answer: "Bleue",
  },
  {
    id: 218,
    title: "Comme ils disent",
    artist: "Charles Aznavour",
    question:
      "Quelle est la rue où j'habite seul avec maman, dans un très vieil appartement ?",
    answer: "Rue Sarasate",
  },
  {
    id: 219,
    title: "Elle préfère l’amour en mer",
    artist: "Philippe Lavil",
    question:
      "Où est-ce qu'elle préfère l'amour (c'est juste une question de tempo) ?",
    answer: "En mer",
  },
  {
    id: 220,
    title: "Les sardines",
    artist: "Patrick Sébastien",
    question: "Qui est-ce qui chantent, serrées au fond de cette boîte ?",
    answer: "Les sardines",
  },
  {
    id: 221,
    title: "Ton invitation",
    artist: "Renan Luce",
    question:
      "Qu'est-ce que j'ai accepté par erreur (j'ai dû m'gourer dans l'heure) ?",
    answer: "Ton invitation",
  },
  {
    id: 222,
    title: "New York avec toi",
    artist: "Téléphone",
    question:
      "Où est-ce que j'irai, un jour avec toi, toutes les nuits déconner ?",
    answer: "New York",
  },
  {
    id: 223,
    title: "La java de Broadway",
    artist: "Michel Sardou",
    question:
      "Quelle est la java qui plaît (mais c'est peut-être pas la vraie de vraie) ?",
    answer: "La java de Broadway",
  },
  {
    id: 224,
    title: "Je suis malade",
    artist: "Serge Lama",
    question:
      "Quand ma mère sortait le soir, elle me laissait seul avec quoi ?",
    answer: "Mon désespoir",
  },
  {
    id: 225,
    title: "Cho cacao",
    artist: "Annie Cordy",
    question: "Moi je te donne quoi, si tu me donnes des noix de coco ?",
    answer: "Mes ananas",
  },
  {
    id: 226,
    title: "La ballade de Jim",
    artist: "Alain Souchon",
    question: "Il boit quoi Jimmy, dans sa Chrysler ?",
    answer: "Du gin",
  },
   {
    id: 227,
    title: "Le dîner",
    artist: "Bénabar",
    question: "En plus faut que je fasse un régime, ma chemise me boudine. J'ai l'air de quoi ? (Je peux pas sortir comme ça.)",
    answer: "D'une chipolata",
  },
   {
    id: 228,
    title: "Le blues du businessman",
    artist: "Claude Dubois",
    question:
      "J'suis pas heureux mais j'en ai l'air. Qu’ai-je perdu depuis qu'j'ai le sens des affaires ?",
    answer: "Le sens de l’humour",
  },
     {
    id: 229,
    title: "Je l’aime à mourir",
    artist: "Francis Cabrel",
    question:
      "Vous pouvez détruire tout ce qu'il vous plaira. Elle n'a qu'à ouvrir l'espace de ses bras pour tout reconstruire. De quoi a t’elle gommé les chiffres ?",
    answer: "Des horloges du quartier",
  },
    {
    id: 230,
    title: "San Francisco",
    artist: "Maxime Le Forrestier",
    question:
      "Dans cette maison à la couleur particulière, on y vient à pied, on ne frappe pas. Pourquoi ?",
    answer: "Ceux qui vivent là, ont jeté la clé",
  },
];
