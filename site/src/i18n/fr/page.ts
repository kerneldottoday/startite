import { CARDS, FAQ, STEPS } from "@/engine/content";
import { CONTACT_EMAIL } from "@/site";
import { translateCards } from "../build";
import type { PageText } from "../en/page";

export const FR_PAGE: PageText = {
  meta: {
    title: "Startite · Configure Claude pour toi, en un seul prompt",
    description:
      "Choisis ce que Claude doit faire. Reçois un prompt qui configure Claude Code pour toi, étape par étape. Gratuit, open source, sans compte, sans pistage.",
    legalTitle: "Mentions légales et vie privée · Startite",
    legalDescription: "Qui fait Startite, ce que deviennent tes données (presque rien), et les conditions d'utilisation.",
    lostTitle: "Page introuvable · Startite",
    imageAlt: "Startite : configure Claude pour toi, en un seul prompt. Une mascotte, un cristal rose, à côté d'une fenêtre Claude qui installe Gmail, Calendar et Notion.",
  },
  header: {
    skip: "Aller à la configuration",
    home: "Startite, accueil",
    nav: "Principal",
    how: "Le principe",
    faq: "FAQ",
    handbook: "Guide",
    start: "Créer mon prompt",
    language: "Langue",
  },
  hero: {
    title: "Configure Claude pour toi, en\u00a0un\u00a0seul\u00a0prompt",
    subtitle: "Aucun code, même si tu n'as jamais ouvert un terminal. Choisis, colle un prompt, c'est parti.",
    eyebrow: "Pour ton premier jour avec Claude Code",
    proof: "Sans compte. Rien n'est envoyé.",
    haveApp: "Tu utilises déjà l'app Claude ?",
    haveAppLink: "Vois ce que le terminal ajoute",
    how: "Comment ça marche",
    stepsLabel: "Le déroulé",
  },
  steps: translateCards(
    STEPS,
    {
      about: ["Parle-nous de toi", "Ton ordinateur, ta langue, le niveau de prudence de Claude. Quelques clics."],
      pick: ["Choisis ce que fait Claude", "Coche les outils que tu veux. Chacun dit qui le fabrique et a une version gratuite."],
      paste: ["Colle un seul prompt", "Claude se configure tout seul, et explique chaque étape en une ligne avant de la faire."],
    },
    "fr",
  ),
  verified: {
    eyebrow: "Toujours vérifié",
    title: "Honnête par principe.",
    lead: "Les outils et les commandes changent. On les vérifie dans la documentation officielle, et on dit quand.",
    changelog: "Nouveautés de Claude Code lues jusqu'à la version {version}",
    tools: "{n} outils vérifiés dans leur documentation officielle",
    confirmed: "{name} : étapes d'installation confirmées",
    between: "entre le {from} et le {to}",
    never: "pas encore vérifié",
    source: "Gratuit et open source. Lis chaque ligne sur [GitHub](repo).",
    honest: [
      "Pas de compte, pas de cookies, pas de pistage.",
      "Tes réponses ne quittent jamais ton navigateur.",
      "Startite ne demande jamais de clé API ni de carte bancaire.",
    ],
  },
  understand: {
    eyebrow: "Comment ça marche",
    title: "Tout comprendre en 2 minutes.",
    cards: translateCards(
      CARDS,
      {
        memory: [
          "Ce que Claude retient",
          "Chaque nouvelle session commence par une conversation vide. Claude Code garde quelques notes, mais c'est lui qui décide quoi y mettre. Startite ajoute deux choses que tu contrôles : tes règles de la maison, et une petite note par projet, écrite quand tu tapes save.",
        ],
        "claude-md": [
          "CLAUDE.md, tes règles de la maison",
          "Un simple fichier texte dans ton dossier Claude. Claude le lit au début de chaque session : qui tu es, comment tu aimes qu'on te parle, quels outils tu as. Modifie-le quand tu veux, avec tes mots, ou demande à Claude de le faire.",
        ],
        save: [
          "Pourquoi taper « save »",
          "Avec « save », Claude écrit ce que vous avez fait, où vous en êtes et la suite, dans un petit fichier par projet. La fois d'après, tape RESUME et le nom du projet : Claude lit ce fichier et reprend là où vous en étiez.",
        ],
        context: [
          "Le contexte : le bureau de Claude",
          "Toute la conversation en cours est posée sur le bureau de Claude. Quand le bureau se remplit, les réponses deviennent plus lentes et moins précises. Ta barre d'état montre où il en est. « save » vers 100 % : tape save, /clear, puis RESUME. Bureau propre, même projet. Si tu continues, « compact » se remplit aussi : à 100 %, Claude va bientôt résumer la conversation tout seul, et des détails se perdent. La barre te dit quoi taper.",
        ],
        limits: [
          "Crédits et limites",
          "Ton abonnement te donne une réserve qui se recharge toutes les 5 heures, plus une réserve par semaine. Les grosses tâches en prennent plus. La barre d'état montre les deux, et le temps avant la recharge. Par défaut, rien n'est facturé en plus : quand c'est vide, tu attends.",
        ],
        modes: [
          "Qui décide : toi ou Claude ?",
          "En mode manuel, Claude demande avant chaque action. En mode auto, un contrôleur de sécurité vérifie ses actions à ta place. Appuie sur Maj+Tab pour changer ; la ligne sous le prompt affiche le mode. Startite te laisse choisir, et ne coupe jamais les contrôles de sécurité.",
        ],
      },
      "fr",
    ),
  },
  promises: {
    eyebrow: "Ce sur quoi tu peux compter",
    title: "Startite va",
    list: [
      "dire qui fabrique chaque outil, le vérifier dans sa documentation, et afficher la date",
      "ne jamais cocher un outil de la communauté à ta place : c'est à toi de choisir",
      "te laisser choisir le mode manuel, où Claude demande avant chaque action",
      "garder tes fichiers, tes notes et tes projets dans un seul dossier Claude, sur ton ordinateur",
      "te prévenir chaque fois qu'un outil change quelque chose hors de ce dossier",
      "mettre en place un système de sauvegarde pour que Claude se souvienne de toi",
      "sauvegarder ton travail avant de toucher à un outil extérieur, pour ne rien perdre",
      "expliquer chaque étape en une ligne avant de la faire",
      "te dire quand un outil n'est pas encore vérifié, et lire sa documentation d'abord",
    ],
    suggestTitle: "Proposer un outil",
    suggestBody:
      "On ajoute des outils utiles quand on débute, gratuits au départ, et faits par quelqu'un qu'on peut nommer. Les outils de la communauté ont leur propre rayon.",
    suggestMail: "En proposer un par e-mail",
    suggestSubject: "Un outil pour Startite",
    suggestIssue: "Tu as un compte GitHub ? [Ouvre plutôt une issue](issue).",
  },
  why: {
    eyebrow: "Fait pour une amie",
    title: "Pourquoi Startite",
    story: [
      "Tout a commencé avec une amie qui n'avait jamais ouvert un terminal et voulait apprendre l'IA. Tous les guides qu'on trouvait s'adressaient à des développeurs. Alors on a écrit un guide pour débuter, puis un seul prompt qui installe tout.",
      "Startite, c'est ce prompt, pour tout le monde : tu choisis ce que tu veux, Claude fait l'installation, et tu apprends en chemin les trois idées qui comptent (la mémoire, save, le contexte).",
    ],
    questions: "Questions",
    faq: translateCards(
      FAQ,
      {
        terminal: [
          "Le terminal me fait peur.",
          "Tu vas coller deux ou trois lignes et appuyer sur Entrée. Pour chacune, on te dit ce que tu dois voir quand ça a marché. Ensuite, tu parles à Claude avec tes mots, tout simplement.",
          "Le guide d'Anthropic pour découvrir le terminal",
        ],
        "no-terminal": [
          "Est-ce que je peux faire sans terminal ?",
          "Oui. Anthropic propose aussi une application de bureau pour Claude Code, avec des fenêtres et des boutons. C'est le même Claude Code : l'application est plus agréable pour voir et relire, le terminal va plus loin pour automatiser. Les étapes de Startite sont écrites pour la version terminal, celle que cette page installe.",
          "Télécharger l'application de bureau d'Anthropic",
        ],
        "have-app": [
          "J'ai déjà l'app Claude. Pourquoi le terminal ?",
          "Si tu t'en sers pour discuter, la vraie différence, c'est Claude Code : il travaille directement dans tes fichiers, et avec Startite il reprend tes projets là où tu les as laissés. L'app a aussi Claude Code, dans son onglet Code : même moteur, avec des fenêtres et des boutons. Le terminal ajoute des scripts qui lancent Claude pour toi, et marche presque partout, même sur un serveur. Les étapes de Startite sont écrites pour lui. Tu peux garder les deux.",
          "Comparer les deux dans la doc d'Anthropic",
        ],
        safety: [
          "Est-ce prudent de laisser une IA toucher à mon ordinateur ?",
          "Tes fichiers vivent dans un seul dossier Claude, et tu choisis le niveau de prudence de Claude. En mode manuel, il demande avant chaque action. Chaque outil dit qui le fabrique : Anthropic, l'éditeur de l'application, ou un auteur indépendant. Les outils de la communauté ne sont jamais cochés à ta place. Rien n'est envoyé, acheté ou supprimé sans te demander.",
        ],
        privacy: [
          "Où vont mes données ?",
          "Startite ne reçoit rien : cette page tourne dans ton navigateur. Ce que tu écris dans Claude va chez Anthropic, comme dans l'application Claude. Dans les réglages de confidentialité de Claude, tu choisis si cela peut servir à améliorer leurs modèles ; ce choix change aussi la durée de conservation.",
          "Comment Anthropic utilise tes données",
        ],
        cost: [
          "Combien ça coûte ?",
          "Startite est gratuit et open source. Il te faut un abonnement Claude Pro ou supérieur, car l'offre gratuite ne comprend pas Claude Code. Chaque outil qu'on propose a une version gratuite.",
          "Les abonnements et prix de Claude",
        ],
        more: [
          "Comment trouver d'autres skills plus tard ?",
          "Commence léger. Quand tu as quelques projets, tape /lvlup dans Claude : il lit tes notes, montre ce que tu fais le plus et quels outils dorment, et propose un seul ajout, en disant qui le fabrique et ce qu'il pèse. Si tu n'as besoin de rien, il le dit. Rien ne s'installe avant ton oui. Et le jour où notre liste devient trop petite pour toi, il te le dit et te montre où aller : le catalogue d'Anthropic, les skills que tu crées, et des leçons gratuites.",
          "Voir le catalogue d'Anthropic",
        ],
        comeback: [
          "Je n'ai pas utilisé Claude depuis des mois.",
          "Claude Code se met à jour tout seul au démarrage. Pour mettre aussi à jour ton dossier Startite, choisis « Déjà configuré avec Startite » à l'étape 1 : tu reçois un prompt qui vérifie tes outils et en ajoute de nouveaux, sans rien effacer. Dans Claude, le mot CHECKUP fait un contrôle rapide, et /lvlup te dit quand un de nos skills a une nouvelle version.",
          "Comment Claude Code se met à jour",
        ],
        undo: [
          "Comment tout annuler ?",
          "Ton dossier Claude est un dossier normal : supprime-le, et tes notes et projets disparaissent. Les applications connectées (Gmail, Notion et les autres) se déconnectent dans les réglages de ton compte Claude. Claude Code a ses propres étapes de désinstallation, officielles.",
          "Désinstaller Claude Code",
        ],
        stuck: [
          "Ça bloque. Qui peut m'aider ?",
          "D'abord, dis à Claude ce que tu vois à l'écran : il explique bien ses propres messages. Si c'est l'installation qui échoue, l'étape A de ton résultat mène à la page de dépannage d'Anthropic. Toujours rien ? Écris-nous.",
          `Écrire à ${CONTACT_EMAIL}`,
        ],
      },
      "fr",
    ),
  },
  ready: {
    eyebrow: "Open source",
    title: "Gratuit et open source.",
    lead: "Chaque ligne de Startite est sur GitHub. Lis-la avant de coller quoi que ce soit.",
    view: "Voir sur GitHub",
  },
  footer: {
    label: "Pied de page",
    navigation: "Navigation",
    setup: "Ta configuration",
    how: "Comment ça marche",
    questions: "Questions",
    handbook: "Guide (en anglais)",
    source: "Code source",
    suggest: "Proposer un outil",
    verified: "Vérifié",
    tools: "{n} outils, chacun avec son auteur",
    checked: "Contrôlé le {date}",
    help: "Aide",
    installProblems: "Problèmes d'installation",
    uninstall: "Désinstaller Claude Code",
    contribute: "Contribuer",
    byMail: "Proposer par e-mail",
    issue: "Ouvrir une issue",
    madeBy: "Fait par",
    maker: "Yankel, avec Claude",
    legal: "Mentions légales",
    license: "Licence",
    security: "Sécurité",
    badge: "Open source, licence MIT",
    notice: "Sans lien avec Anthropic. Claude et Claude Code sont des marques d'Anthropic.",
  },
  legal: {
    title: "Mentions légales et vie privée",
    lead: "En bref : pas de compte, pas de cookies, pas de pistage. Ce site est gratuit et open source.",
    updated: "Dernière mise à jour : {date}",
    whoTitle: "Qui fait ce site",
    who: [
      "Startite est un projet personnel, gratuit et open source, de Yankel, en France. Il ne vend rien et n'affiche aucune publicité. Pour joindre un humain, écris à [{mail}](mail).",
      "Le site est hébergé par Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis ([cloudflare.com](cloudflare)).",
      "Startite n'a aucun lien avec Anthropic. Claude et Claude Code sont des marques d'Anthropic.",
    ],
    dataTitle: "Tes données",
    data: [
      "**Ce que tu choisis et écris sur le site** reste dans ton navigateur. Ton prompt y est écrit, et nous ne le recevons jamais. Quand tu le colles dans Claude, il va chez Anthropic, selon les conditions d'Anthropic.",
      "**Cookies :** aucun, donc pas de bandeau. Ton navigateur retient seulement deux réglages, si tu les changes : les animations en pause et le petit cristal fermé. Ils ne nous sont jamais envoyés.",
      "**Visites :** nous n'utilisons aucun outil de mesure d'audience. Comme tout hébergeur, Cloudflare traite ton adresse IP pour afficher le site et le protéger.",
      "**E-mails :** si tu nous écris, ton adresse et ton message servent uniquement à te répondre, et ne sont pas gardés plus longtemps. La boîte mail est hébergée par OVHcloud, une entreprise française.",
    ],
    rights:
      "Tu peux demander à voir, corriger ou supprimer ce que nous avons sur toi à [{mail}](mail). Si notre réponse ne te convient pas, tu peux adresser une plainte à l'autorité française de protection des données, la [CNIL](cnil), ou à celle de ton pays.",
    termsTitle: "Conditions d'utilisation",
    terms: [
      "Startite est gratuit et fourni tel quel, sans garantie. Nous vérifions chaque outil de la liste, mais nous ne contrôlons pas son évolution.",
      "Claude Code et les outils appartiennent à leurs éditeurs, chacun avec ses conditions et ses prix. Lis ce que Claude te demande avant de dire oui, et garde une copie des fichiers qui comptent pour toi.",
      "Tu peux réutiliser le code sous [licence MIT](mit), et le guide et les textes sous [Creative Commons Attribution 4.0](cc).",
    ],
  },
};
