import { CARDS, FAQ, STEPS } from "@/engine/content";
import { CONTACT_EMAIL } from "@/site";
import { translateCards } from "../build";
import type { PageText } from "../en/page";

export const ES_PAGE: PageText = {
  meta: {
    title: "Startite · Configura Claude a tu medida, con un solo prompt",
    description:
      "Elige lo que quieres que haga Claude. Recibe un prompt que configura Claude Code por ti, paso a paso. Gratis, de código abierto, sin cuenta y sin rastreo.",
    legalTitle: "Aviso legal y privacidad · Startite",
    legalDescription: "Quién hace Startite, qué pasa con tus datos (casi nada) y las condiciones de uso.",
    lostTitle: "Página no encontrada · Startite",
    imageAlt: "Startite: configura Claude a tu medida, con un solo prompt. Una mascota, un cristal rosa, junto a una ventana de Claude que configura Gmail, Calendar y Notion.",
  },
  header: {
    skip: "Ir a la configuración",
    home: "Startite, inicio",
    nav: "Principal",
    how: "Cómo funciona",
    faq: "FAQ",
    handbook: "Guía",
    start: "Crear mi prompt",
    language: "Idioma",
  },
  hero: {
    title: "Configura Claude a tu medida, con\u00a0un\u00a0solo\u00a0prompt",
    subtitle: "Sin código, aunque nunca hayas abierto una terminal. Elige, pega un prompt y listo.",
    eyebrow: "Para tu primer día con Claude Code",
    proof: "Sin cuenta. No se envía nada.",
    haveApp: "¿Ya usas la app de Claude?",
    haveAppLink: "Mira qué aporta el terminal",
    how: "Cómo funciona",
    stepsLabel: "Los pasos",
  },
  steps: translateCards(
    STEPS,
    {
      about: ["Háblanos de ti", "Tu ordenador, tu idioma, lo prudente que debe ser Claude. Unos pocos clics."],
      pick: ["Elige lo que hace Claude", "Marca las herramientas que quieras. Cada una dice quién la hace y tiene una opción gratuita."],
      paste: ["Pega un solo prompt", "Claude se configura solo y explica cada paso en una línea antes de hacerlo."],
    },
    "es",
  ),
  verified: {
    eyebrow: "Siempre comprobado",
    title: "Honesto por principio.",
    lead: "Las herramientas y los comandos cambian. Los comprobamos en la documentación oficial y decimos cuándo.",
    changelog: "Novedades de Claude Code leídas hasta la versión {version}",
    tools: "{n} herramientas comprobadas en su documentación oficial",
    confirmed: "{name}: pasos de instalación confirmados",
    between: "entre el {from} y el {to}",
    never: "aún sin comprobar",
    source: "Gratis y de código abierto. Lee cada línea en [GitHub](repo).",
    honest: [
      "Sin cuenta, sin cookies, sin rastreo.",
      "Tus respuestas nunca salen de tu navegador.",
      "Startite nunca pide una clave API ni una tarjeta de crédito.",
    ],
  },
  understand: {
    eyebrow: "Cómo funciona",
    title: "Entiéndelo en 2 minutos.",
    cards: translateCards(
      CARDS,
      {
        memory: [
          "Lo que Claude recuerda",
          "Cada sesión nueva empieza con una conversación vacía. Claude Code guarda algunas notas, pero es él quien decide qué pone en ellas. Startite añade dos cosas que controlas tú: las reglas de la casa y una pequeña nota por proyecto, escrita cuando tecleas save.",
        ],
        "claude-md": [
          "CLAUDE.md, las reglas de la casa",
          "Un simple archivo de texto en tu carpeta Claude. Claude lo lee al empezar cada sesión: quién eres, cómo te gusta que te hablen, qué herramientas tienes. Cámbialo cuando quieras, con tus palabras, o pídele a Claude que lo haga.",
        ],
        save: [
          "Por qué se teclea «save»",
          "Con «save», Claude escribe lo que habéis hecho, en qué punto estáis y lo que sigue, en un pequeño archivo por proyecto. La próxima vez, teclea RESUME y el nombre del proyecto: Claude lee ese archivo y continúa donde lo dejasteis.",
        ],
        context: [
          "El contexto: la mesa de Claude",
          "Toda la conversación actual está sobre la mesa de Claude. Cuando la mesa se llena, las respuestas son más lentas y menos precisas. Tu barra de estado muestra lo llena que está. «save» cerca del 100 %: teclea save, /clear y luego RESUME. Mesa limpia, mismo proyecto. Si sigues, «compact» también se llena: al 100 %, Claude está a punto de resumir la conversación por su cuenta, y se pierden detalles. La barra te dice qué teclear.",
        ],
        limits: [
          "Créditos y límites",
          "Tu plan te da una reserva que se recarga cada 5 horas, y otra semanal. Las tareas grandes gastan más. La barra de estado muestra las dos, con el tiempo que falta para la recarga. Por defecto no se cobra nada extra: cuando se acaba, esperas a la recarga.",
        ],
        modes: [
          "¿Quién decide: tú o Claude?",
          "En modo manual, Claude pregunta antes de cada acción. En modo auto, un control de seguridad revisa sus acciones por ti. Pulsa Mayús+Tab para cambiar; la línea bajo el prompt muestra el modo. Startite te deja elegir y nunca desactiva los controles de seguridad.",
        ],
      },
      "es",
    ),
  },
  promises: {
    eyebrow: "Con lo que puedes contar",
    title: "Startite va a",
    list: [
      "decir quién hace cada herramienta, comprobarla en su documentación y mostrar la fecha",
      "no marcar nunca por ti una herramienta de la comunidad: esas las eliges tú",
      "dejarte elegir el modo manual, en el que Claude pregunta antes de cada acción",
      "guardar tus archivos, notas y proyectos en una sola carpeta Claude, en tu ordenador",
      "avisarte cada vez que una herramienta cambie algo fuera de esa carpeta",
      "montar un sistema de guardado para que Claude se acuerde de ti",
      "guardar tu trabajo antes de tocar una herramienta externa, para no perder nada",
      "explicar cada paso en una línea antes de hacerlo",
      "decirte cuándo una herramienta aún no está comprobada, y leer antes su documentación",
    ],
    suggestTitle: "Proponer una herramienta",
    suggestBody:
      "Añadimos herramientas útiles para quien empieza, gratuitas de entrada y hechas por alguien a quien podemos nombrar. Las de la comunidad tienen su propio estante.",
    suggestMail: "Proponer una por correo",
    suggestSubject: "Una herramienta para Startite",
    suggestIssue: "¿Tienes cuenta en GitHub? [Abre mejor una issue](issue).",
  },
  why: {
    eyebrow: "Hecho para una amiga",
    title: "Por qué Startite",
    story: [
      "Todo empezó con una amiga que nunca había abierto un terminal y quería aprender IA. Todas las guías que encontrábamos daban por hecho que sabías programar. Así que escribimos una guía para empezar desde cero, y luego un solo prompt que lo configura todo.",
      "Startite es ese prompt, para todo el mundo: eliges lo que quieres, Claude hace la instalación, y por el camino aprendes las tres ideas que importan (la memoria, save, el contexto).",
    ],
    questions: "Preguntas",
    faq: translateCards(
      FAQ,
      {
        terminal: [
          "El terminal me da miedo.",
          "Vas a pegar dos o tres líneas y pulsar Intro. Para cada una te decimos lo que debes ver cuando ha funcionado. Después, le hablas a Claude con tus palabras, sin más.",
          "La guía de Anthropic para estrenarse con el terminal",
        ],
        "no-terminal": [
          "¿Puedo hacerlo sin terminal?",
          "Sí. Anthropic también ofrece una aplicación de escritorio para Claude Code, con ventanas y botones. Es el mismo Claude Code: la aplicación es más cómoda para ver y revisar, el terminal llega más lejos para automatizar. Los pasos de Startite están escritos para la versión de terminal, la que instala esta página.",
          "Descargar la aplicación de escritorio de Anthropic",
        ],
        "have-app": [
          "Ya tengo la app de Claude. ¿Por qué el terminal?",
          "Si la usas para charlar, la verdadera diferencia es Claude Code: trabaja directamente en tus archivos, y con Startite retoma tus proyectos donde los dejaste. La app también tiene Claude Code, en su pestaña Code: el mismo motor, con ventanas y botones. El terminal añade scripts que lanzan Claude por ti, y funciona casi en cualquier sitio, incluso en un servidor. Los pasos de Startite están escritos para él. Puedes quedarte con los dos.",
          "Comparar los dos en la documentación de Anthropic",
        ],
        safety: [
          "¿Es seguro dejar que una IA toque mi ordenador?",
          "Tus archivos viven en una sola carpeta Claude, y tú eliges lo prudente que es Claude. En modo manual pregunta antes de cada acción. Cada herramienta dice quién la hace: Anthropic, la empresa de la aplicación o un autor independiente. Las de la comunidad nunca se marcan por ti. Nada se envía, se compra o se borra sin preguntarte.",
        ],
        privacy: [
          "¿A dónde van mis datos?",
          "Startite no recibe nada: esta página funciona en tu navegador. Lo que escribes en Claude va a Anthropic, igual que en la aplicación de Claude. En los ajustes de privacidad de Claude eliges si puede servir para mejorar sus modelos; esa elección también cambia cuánto tiempo se conserva.",
          "Cómo usa Anthropic tus datos",
        ],
        cost: [
          "¿Cuánto cuesta?",
          "Startite es gratis y de código abierto. Necesitas un plan Claude Pro o superior, porque el plan gratuito no incluye Claude Code. Todas las herramientas que proponemos tienen una opción gratuita.",
          "Planes y precios de Claude",
        ],
        more: [
          "¿Cómo encuentro más skills más adelante?",
          "Empieza con poco. Cuando tengas algunos proyectos, teclea /lvlup en Claude: lee tus notas, muestra lo que más haces y qué herramientas duermen, y propone una sola cosa que añadir, con quién la hace y cuánto pesa. Si no necesitas nada, lo dice. Nada se instala antes de tu sí. Y el día que nuestra lista se te quede pequeña, te lo dice y te enseña a dónde ir: el catálogo de Anthropic, los skills que creas tú y lecciones gratuitas.",
          "Ver el catálogo de Anthropic",
        ],
        comeback: [
          "Llevo meses sin usar Claude.",
          "Claude Code se actualiza solo al arrancar. Para poner también al día tu carpeta Startite, elige «Ya configurado con Startite» en el paso 1: recibes un prompt que comprueba tus herramientas y añade otras nuevas, sin borrar nada. Dentro de Claude, la palabra CHECKUP hace una revisión rápida, y /lvlup te avisa cuando uno de nuestros skills tiene una versión nueva.",
          "Cómo se actualiza Claude Code",
        ],
        undo: [
          "¿Cómo deshago todo esto?",
          "Tu carpeta Claude es una carpeta normal: bórrala y desaparecen tus notas y proyectos. Las aplicaciones conectadas (Gmail, Notion y demás) se desconectan en los ajustes de tu cuenta de Claude. Claude Code tiene sus propios pasos oficiales de desinstalación.",
          "Desinstalar Claude Code",
        ],
        stuck: [
          "No consigo avanzar. ¿Quién me ayuda?",
          "Primero, dile a Claude lo que ves en pantalla: explica bien sus propios mensajes. Si lo que falla es la instalación, el paso A de tu resultado lleva a la página de ayuda de Anthropic. ¿Sigue sin funcionar? Escríbenos.",
          `Escribir a ${CONTACT_EMAIL}`,
        ],
      },
      "es",
    ),
  },
  ready: {
    eyebrow: "Código abierto",
    title: "Gratis y de código abierto.",
    lead: "Cada línea de Startite está en GitHub. Léela antes de pegar nada.",
    view: "Ver en GitHub",
  },
  footer: {
    label: "Pie de página",
    navigation: "Navegación",
    setup: "Tu configuración",
    how: "Cómo funciona",
    questions: "Preguntas",
    handbook: "Guía (en inglés)",
    source: "Código fuente",
    suggest: "Proponer algo",
    verified: "Comprobado",
    tools: "{n} herramientas, cada una con su autor",
    checked: "Revisado el {date}",
    help: "Ayuda",
    installProblems: "Problemas de instalación",
    uninstall: "Desinstalar Claude Code",
    contribute: "Contribuir",
    byMail: "Proponer por correo",
    issue: "Abrir una issue",
    madeBy: "Hecho por",
    maker: "Yankel, con Claude",
    legal: "Aviso legal",
    license: "Licencia",
    security: "Seguridad",
    badge: "Código abierto, licencia MIT",
    notice: "Sin relación con Anthropic. Claude y Claude Code son marcas de Anthropic.",
  },
  legal: {
    title: "Aviso legal y privacidad",
    lead: "En resumen: sin cuenta, sin cookies, sin rastreo. Este sitio es gratis y de código abierto.",
    updated: "Última actualización: {date}",
    whoTitle: "Quién hace este sitio",
    who: [
      "Startite es un proyecto personal, gratuito y de código abierto, de Yankel, en Francia. No vende nada ni muestra publicidad. Para hablar con una persona, escribe a [{mail}](mail).",
      "El sitio está alojado por Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, Estados Unidos ([cloudflare.com](cloudflare)).",
      "Startite no tiene relación con Anthropic. Claude y Claude Code son marcas de Anthropic.",
    ],
    dataTitle: "Tus datos",
    data: [
      "**Lo que eliges y escribes en el sitio** se queda en tu navegador. Tu prompt se escribe ahí y nunca lo recibimos. Cuando lo pegas en Claude, va a Anthropic, según las condiciones de Anthropic.",
      "**Cookies:** ninguna, por eso no hay aviso. Tu navegador solo recuerda dos ajustes, si los cambias: las animaciones en pausa y el pequeño cristal cerrado. Nunca se nos envían.",
      "**Visitas:** no usamos ninguna herramienta de medición de audiencia. Como cualquier proveedor de alojamiento, Cloudflare trata tu dirección IP para mostrar el sitio y protegerlo.",
      "**Correos:** si nos escribes, usamos tu dirección y tu mensaje solo para responderte, y no los guardamos más tiempo del necesario para ello. El buzón está alojado por OVHcloud, una empresa francesa.",
    ],
    rights:
      "Puedes pedir ver, corregir o borrar lo que tenemos sobre ti en [{mail}](mail). Si nuestra respuesta no te convence, puedes reclamar ante la autoridad francesa de protección de datos, la [CNIL](cnil), o ante la de tu país.",
    termsTitle: "Condiciones de uso",
    terms: [
      "Startite es gratis y se ofrece tal cual, sin garantía. Comprobamos cada herramienta de la lista, pero no controlamos cómo cambia después.",
      "Claude Code y las herramientas pertenecen a sus creadores, cada una con sus condiciones y precios. Lee lo que te pregunta Claude antes de decir que sí, y guarda una copia de los archivos que te importan.",
      "Puedes reutilizar el código con la [licencia MIT](mit), y la guía y los textos con [Creative Commons Attribution 4.0](cc).",
    ],
  },
};
