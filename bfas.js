/*
 * Escríbete — Módulo nativo BFAS-100 en español (MIT)
 * Traducción original clean-room en español latinoamericano neutro de los 100 ítems
 * de dominio público del IPIP-BFAS (https://ipip.ori.org/BFASKeys.htm),
 * basados en DeYoung, Quilty & Peterson (2007).
 */

(function (global) {
  "use strict";

  const BFAS_SCALE = [
    { value: 1, label: "Muy inexacto", shortLabel: "1 · Muy inexacto" },
    { value: 2, label: "Moderadamente inexacto", shortLabel: "2 · Mod. inexacto" },
    { value: 3, label: "Ni exacto ni inexacto", shortLabel: "3 · Neutral" },
    { value: 4, label: "Moderadamente exacto", shortLabel: "4 · Mod. exacto" },
    { value: 5, label: "Muy exacto", shortLabel: "5 · Muy exacto" },
  ];

  const BFAS_DOMAINS = [
    {
      id: "neuroticism",
      name: "Neuroticismo (sensibilidad emocional)",
      summary: "Tendencia a experimentar tensión, preocupación, frustración o cambios intensos de ánimo ante el estrés.",
      aspects: [
        {
          id: "volatility",
          name: "Volatilidad",
          highStrength: "Recurso: percibes rápido cuando algo te incomoda o cruza un límite, y expresas con intensidad lo que te importa.",
          highFriction: "Punto de fricción: el enojo o la frustración pueden escalar rápido y dificultar conversaciones calmadas.",
          lowStrength: "Recurso: mantienes la calma y la compostura bajo presión, lo que da estabilidad a quienes te rodean.",
          lowFriction: "Punto de fricción: podrías aguantar demasiado tiempo situaciones injustas antes de expresar tu molestia.",
        },
        {
          id: "withdrawal",
          name: "Retraimiento",
          highStrength: "Recurso: anticipas riesgos y problemas con cautela, lo que te ayuda a prepararte y evitar errores costosos.",
          highFriction: "Punto de fricción: la duda, la preocupación constante o el desánimo pueden paralizarte antes de actuar.",
          lowStrength: "Recurso: toleras bien la incertidumbre y los tropiezos sin desanimarte fácilmente.",
          lowFriction: "Punto de fricción: a veces podrías subestimar señales de alerta o riesgos que conviene atender a tiempo.",
        },
      ],
    },
    {
      id: "agreeableness",
      name: "Amabilidad (trato con los demás)",
      summary: "Cómo equilibras la empatía, la cooperación y el cuidado de los vínculos con la defensa de tus propios intereses.",
      aspects: [
        {
          id: "compassion",
          name: "Compasión",
          highStrength: "Recurso: conectas con facilidad con lo que sienten otras personas y construyes vínculos cálidos y solidarios.",
          highFriction: "Punto de fricción: puedes absorber problemas ajenos, desgastarte cuidando a otros o postergar tus propias necesidades.",
          lowStrength: "Recurso: mantienes objetividad en decisiones difíciles sin dejarte desbordar por la emoción del momento.",
          lowFriction: "Punto de fricción: otras personas pueden percibir distancia afectiva cuando necesitan escucha antes que soluciones.",
        },
        {
          id: "politeness",
          name: "Cortesía",
          highStrength: "Recurso: favoreces acuerdos respetuosos, cooperación y ambientes de trabajo o convivencia armónicos.",
          highFriction: "Punto de fricción: evitar el conflicto puede llevarte a ceder de más o a no defender con firmeza tu postura.",
          lowStrength: "Recurso: negocias con franqueza, cuestionas reglas injustas y no temes sostener una conversación incómoda.",
          lowFriction: "Punto de fricción: un estilo muy directo o competitivo puede generar roces innecesarios y desgastar la confianza.",
        },
      ],
    },
    {
      id: "conscientiousness",
      name: "Responsabilidad (orden y constancia)",
      summary: "Forma de organizar tus metas, sostener el esfuerzo diario, cumplir compromisos y relacionarte con la estructura.",
      aspects: [
        {
          id: "industriousness",
          name: "Laboriosidad",
          highStrength: "Recurso: conviertes intenciones en resultados concretos, sostienes el foco y cumples lo que te propones.",
          highFriction: "Punto de fricción: puedes exigirte de más, descansar poco o medir tu valor personal solo por productividad.",
          lowStrength: "Recurso: te adaptas con soltura cuando cambian las prioridades y disfrutas el presente sin rigidez.",
          lowFriction: "Punto de fricción: la distracción o la postergación pueden alejarte de metas importantes a mediano plazo.",
        },
        {
          id: "orderliness",
          name: "Orden",
          highStrength: "Recurso: creas sistemas, rutinas y detalles cuidados que reducen el caos y ahorran energía mental.",
          highFriction: "Punto de fricción: el perfeccionismo o la rigidez frente al desorden ajeno pueden generarte tensión constante.",
          lowStrength: "Recurso: toleras bien la ambigüedad, los imprevistos y los entornos cambiantes sin bloquear tu avance.",
          lowFriction: "Punto de fricción: la falta de estructura básica puede hacerte perder tiempo buscando cosas o rehaciendo tareas.",
        },
      ],
    },
    {
      id: "extraversion",
      name: "Extraversión (energía social e iniciativa)",
      summary: "Ritmo de interacción con los demás, expresión de entusiasmo y disposición a tomar la iniciativa.",
      aspects: [
        {
          id: "enthusiasm",
          name: "Entusiasmo",
          highStrength: "Recurso: irradias calidez, generas confianza rápido y disfrutas compartir experiencias con otras personas.",
          highFriction: "Punto de fricción: buscar estímulo social constante puede dificultar momentos de silencio o trabajo solitario.",
          lowStrength: "Recurso: valoras la profundidad en pocos vínculos, disfrutas tu propia compañía y mantienes un ritmo sereno.",
          lowFriction: "Punto de fricción: podrías aislarte en momentos difíciles o parecer distante incluso cuando alguien te importa.",
        },
        {
          id: "assertiveness",
          name: "Asertividad",
          highStrength: "Recurso: tomas la iniciativa, expresas tus ideas con claridad y mueves proyectos cuando nadie da el primer paso.",
          highFriction: "Punto de fricción: podrías ocupar demasiado espacio en grupo o apresurarte antes de escuchar otras voces.",
          lowStrength: "Recurso: escuchas con atención, dejas espacio a los demás y observas bien antes de intervenir.",
          lowFriction: "Punto de fricción: guardarte opiniones o esperar a que otros decidan puede dejarte fuera de oportunidades clave.",
        },
      ],
    },
    {
      id: "openness_intellect",
      name: "Apertura e Intelecto (curiosidad y exploración)",
      summary: "Interés por ideas complejas, aprendizaje abstracto, sensibilidad estética, imaginación y experiencias nuevas.",
      aspects: [
        {
          id: "intellect",
          name: "Intelecto",
          highStrength: "Recurso: disfrutas analizar problemas complejos, aprender rápido y articular argumentos con claridad.",
          highFriction: "Punto de fricción: puedes quedarte atrapado en el análisis excesivo o impacientarte con tareas repetitivas.",
          lowStrength: "Recurso: priorizas lo práctico, lo concreto y lo que funciona en la vida cotidiana sin complicarlo de más.",
          lowFriction: "Punto de fricción: evitar temas densos o abstractos puede limitar tu aprendizaje en áreas nuevas que te convienen.",
        },
        {
          id: "openness",
          name: "Apertura",
          highStrength: "Recurso: percibes matices estéticos, conectas ideas distintas y nutres tu vida con imaginación y creatividad.",
          highFriction: "Punto de fricción: abrir demasiados intereses a la vez puede dispersarte o dificultar aterrizar un solo proyecto.",
          lowStrength: "Recurso: mantienes los pies en la tierra, valoras lo probado y construyes estabilidad sin distraerte.",
          lowFriction: "Punto de fricción: cerrarte a perspectivas distintas puede reducir tu flexibilidad cuando tu entorno cambia.",
        },
      ],
    },
  ];

  // Los 100 ítems oficiales del IPIP-BFAS organizados por aspecto (exactamente 10 por aspecto).
  // Claves + / - verificadas contra https://ipip.ori.org/BFASKeys.htm
  const ITEMS_BY_ASPECT = {
    volatility: [
      { id: "bfas_vol_01", key: "+", text: "Me enojo con facilidad." },
      { id: "bfas_vol_02", key: "+", text: "Me altero con facilidad." },
      { id: "bfas_vol_03", key: "+", text: "Cambio de humor con mucha frecuencia." },
      { id: "bfas_vol_04", key: "+", text: "Soy una persona cuyo estado de ánimo sube y baja con facilidad." },
      { id: "bfas_vol_05", key: "+", text: "Me agito con facilidad." },
      { id: "bfas_vol_06", key: "+", text: "Me exalto con facilidad." },
      { id: "bfas_vol_07", key: "-", text: "Rara vez me irrito." },
      { id: "bfas_vol_08", key: "-", text: "Mantengo mis emociones bajo control." },
      { id: "bfas_vol_09", key: "-", text: "Rara vez pierdo la compostura." },
      { id: "bfas_vol_10", key: "-", text: "No me molesto con facilidad." },
    ],
    withdrawal: [
      { id: "bfas_wdr_01", key: "+", text: "Me lleno de dudas sobre las cosas." },
      { id: "bfas_wdr_02", key: "+", text: "Me siento bajo amenaza con facilidad." },
      { id: "bfas_wdr_03", key: "+", text: "Me preocupo mucho por las cosas." },
      { id: "bfas_wdr_04", key: "+", text: "Me desanimo con facilidad." },
      { id: "bfas_wdr_05", key: "+", text: "Los acontecimientos me sobrepasan con facilidad." },
      { id: "bfas_wdr_06", key: "+", text: "Le tengo miedo a muchas cosas." },
      { id: "bfas_wdr_07", key: "-", text: "Rara vez siento tristeza o desánimo." },
      { id: "bfas_wdr_08", key: "-", text: "Me siento a gusto conmigo." },
      { id: "bfas_wdr_09", key: "-", text: "Rara vez siento depresión o abatimiento." },
      { id: "bfas_wdr_10", key: "-", text: "No siento vergüenza con facilidad." },
    ],
    compassion: [
      { id: "bfas_cmp_01", key: "+", text: "Siento las emociones de los demás." },
      { id: "bfas_cmp_02", key: "+", text: "Me intereso por saber cómo están los demás." },
      { id: "bfas_cmp_03", key: "+", text: "Empatizo con lo que sienten otras personas." },
      { id: "bfas_cmp_04", key: "+", text: "Me intereso por la vida de las demás personas." },
      { id: "bfas_cmp_05", key: "+", text: "Me gusta hacer cosas por los demás." },
      { id: "bfas_cmp_06", key: "-", text: "No me interesan los problemas de otras personas." },
      { id: "bfas_cmp_07", key: "-", text: "No me molesto en atender las necesidades ajenas." },
      { id: "bfas_cmp_08", key: "-", text: "Los sentimientos de los demás me resultan indiferentes." },
      { id: "bfas_cmp_09", key: "-", text: "No dedico tiempo a los demás." },
      { id: "bfas_cmp_10", key: "-", text: "No tengo un lado tierno ni sensible." },
    ],
    politeness: [
      { id: "bfas_pol_01", key: "+", text: "Respeto la autoridad." },
      { id: "bfas_pol_02", key: "+", text: "Detesto dar la impresión de presionar o insistir demasiado." },
      { id: "bfas_pol_03", key: "+", text: "Evito imponer mi voluntad sobre los demás." },
      { id: "bfas_pol_04", key: "+", text: "Rara vez pongo a la gente bajo presión." },
      { id: "bfas_pol_05", key: "-", text: "Insulto a otras personas." },
      { id: "bfas_pol_06", key: "-", text: "Creo que soy mejor que los demás." },
      { id: "bfas_pol_07", key: "-", text: "Me aprovecho de los demás." },
      { id: "bfas_pol_08", key: "-", text: "Busco el conflicto." },
      { id: "bfas_pol_09", key: "-", text: "Me encanta una buena pelea o discusión fuerte." },
      { id: "bfas_pol_10", key: "-", text: "Actúo buscando ante todo mi propio beneficio." },
    ],
    industriousness: [
      { id: "bfas_ind_01", key: "+", text: "Llevo a cabo mis planes." },
      { id: "bfas_ind_02", key: "+", text: "Termino lo que empiezo." },
      { id: "bfas_ind_03", key: "+", text: "Resuelvo mis tareas con rapidez." },
      { id: "bfas_ind_04", key: "+", text: "Siempre sé bien lo que estoy haciendo." },
      { id: "bfas_ind_05", key: "-", text: "Desperdicio mi tiempo." },
      { id: "bfas_ind_06", key: "-", text: "Me cuesta ponerme a trabajar." },
      { id: "bfas_ind_07", key: "-", text: "Suelo echar a perder las cosas." },
      { id: "bfas_ind_08", key: "-", text: "No concentro mi atención en la tarea que tengo enfrente." },
      { id: "bfas_ind_09", key: "-", text: "Postergo las decisiones." },
      { id: "bfas_ind_10", key: "-", text: "Me distraigo con facilidad." },
    ],
    orderliness: [
      { id: "bfas_ord_01", key: "+", text: "Me gusta el orden." },
      { id: "bfas_ord_02", key: "+", text: "Mantengo mis cosas ordenadas." },
      { id: "bfas_ord_03", key: "+", text: "Sigo un horario o agenda." },
      { id: "bfas_ord_04", key: "+", text: "Quiero que todo quede exactamente en su punto." },
      { id: "bfas_ord_05", key: "+", text: "Procuro que se cumplan las reglas." },
      { id: "bfas_ord_06", key: "+", text: "Quiero que cada detalle quede bien cuidado." },
      { id: "bfas_ord_07", key: "-", text: "Dejo mis pertenencias tiradas por ahí." },
      { id: "bfas_ord_08", key: "-", text: "No me incomodan las personas desordenadas." },
      { id: "bfas_ord_09", key: "-", text: "No me molesta el desorden." },
      { id: "bfas_ord_10", key: "-", text: "Me desagrada la rutina." },
    ],
    enthusiasm: [
      { id: "bfas_ent_01", key: "+", text: "Hago amistades con facilidad." },
      { id: "bfas_ent_02", key: "+", text: "Entro en confianza rápidamente con otras personas." },
      { id: "bfas_ent_03", key: "+", text: "Expreso lo que siento cuando estoy feliz." },
      { id: "bfas_ent_04", key: "+", text: "Me divierto mucho." },
      { id: "bfas_ent_05", key: "+", text: "Me río mucho." },
      { id: "bfas_ent_06", key: "-", text: "Es difícil llegar a conocerme bien." },
      { id: "bfas_ent_07", key: "-", text: "Mantengo a los demás a cierta distancia." },
      { id: "bfas_ent_08", key: "-", text: "Revelo poco sobre mi vida personal." },
      { id: "bfas_ent_09", key: "-", text: "Rara vez me contagia el entusiasmo del momento." },
      { id: "bfas_ent_10", key: "-", text: "No soy una persona muy entusiasta." },
    ],
    assertiveness: [
      { id: "bfas_asr_01", key: "+", text: "Tomo el mando cuando hace falta." },
      { id: "bfas_asr_02", key: "+", text: "Tengo una personalidad fuerte." },
      { id: "bfas_asr_03", key: "+", text: "Sé cómo captar la atención de la gente." },
      { id: "bfas_asr_04", key: "+", text: "Me veo como alguien capaz de liderar bien." },
      { id: "bfas_asr_05", key: "+", text: "Logro convencer a otras personas para que hagan algo." },
      { id: "bfas_asr_06", key: "+", text: "Soy de las primeras personas en pasar a la acción." },
      { id: "bfas_asr_07", key: "-", text: "No tengo una personalidad asertiva." },
      { id: "bfas_asr_08", key: "-", text: "No tengo facilidad para influir en los demás." },
      { id: "bfas_asr_09", key: "-", text: "Espero a que otras personas marquen el camino." },
      { id: "bfas_asr_10", key: "-", text: "Me guardo mis opiniones." },
    ],
    intellect: [
      { id: "bfas_int_01", key: "+", text: "Entiendo las cosas con rapidez." },
      { id: "bfas_int_02", key: "+", text: "Puedo manejar mucha información a la vez." },
      { id: "bfas_int_03", key: "+", text: "Me gusta resolver problemas complejos." },
      { id: "bfas_int_04", key: "+", text: "Tengo un vocabulario amplio." },
      { id: "bfas_int_05", key: "+", text: "Pienso con rapidez." },
      { id: "bfas_int_06", key: "+", text: "Formulo mis ideas con claridad." },
      { id: "bfas_int_07", key: "-", text: "Me cuesta comprender ideas abstractas." },
      { id: "bfas_int_08", key: "-", text: "Evito las conversaciones filosóficas." },
      { id: "bfas_int_09", key: "-", text: "Evito lecturas difíciles o densas." },
      { id: "bfas_int_10", key: "-", text: "Aprendo las cosas lentamente." },
    ],
    openness: [
      { id: "bfas_opn_01", key: "+", text: "Disfruto la belleza de la naturaleza." },
      { id: "bfas_opn_02", key: "+", text: "Creo en la importancia del arte." },
      { id: "bfas_opn_03", key: "+", text: "Me encanta reflexionar sobre las cosas." },
      { id: "bfas_opn_04", key: "+", text: "Me sumerjo profundamente en la música." },
      { id: "bfas_opn_05", key: "+", text: "Encuentro belleza en detalles que otros suelen pasar por alto." },
      { id: "bfas_opn_06", key: "+", text: "Necesito un espacio o salida creativa." },
      { id: "bfas_opn_07", key: "-", text: "No me gusta la poesía." },
      { id: "bfas_opn_08", key: "-", text: "Rara vez me pierdo en mis pensamientos." },
      { id: "bfas_opn_09", key: "-", text: "Rara vez me pongo a soñar con los ojos abiertos." },
      { id: "bfas_opn_10", key: "-", text: "Rara vez noto la carga emocional de pinturas o fotografías." },
    ],
  };

  // Orden intercalado: 10 páginas de 10 ítems, con 1 ítem de cada uno de los 10 aspectos por página.
  const ASPECT_ORDER = [
    { domainId: "neuroticism", aspectId: "volatility" },
    { domainId: "agreeableness", aspectId: "compassion" },
    { domainId: "conscientiousness", aspectId: "industriousness" },
    { domainId: "extraversion", aspectId: "enthusiasm" },
    { domainId: "openness_intellect", aspectId: "intellect" },
    { domainId: "neuroticism", aspectId: "withdrawal" },
    { domainId: "agreeableness", aspectId: "politeness" },
    { domainId: "conscientiousness", aspectId: "orderliness" },
    { domainId: "extraversion", aspectId: "assertiveness" },
    { domainId: "openness_intellect", aspectId: "openness" },
  ];

  const BFAS_ITEMS = [];
  for (let round = 0; round < 10; round++) {
    for (const pair of ASPECT_ORDER) {
      const item = ITEMS_BY_ASPECT[pair.aspectId][round];
      BFAS_ITEMS.push({
        index: BFAS_ITEMS.length + 1,
        id: item.id,
        domainId: pair.domainId,
        aspectId: pair.aspectId,
        key: item.key,
        text: item.text,
      });
    }
  }

  const VALID_ITEM_IDS = new Set(BFAS_ITEMS.map((i) => i.id));
  const PAGE_SIZE = 10;
  const TOTAL_PAGES = Math.ceil(BFAS_ITEMS.length / PAGE_SIZE);

  function sanitizeBfasAnswers(raw) {
    const clean = {};
    if (!raw || typeof raw !== "object") return clean;
    for (const [k, v] of Object.entries(raw)) {
      const num = Number(v);
      if (VALID_ITEM_IDS.has(k) && Number.isInteger(num) && num >= 1 && num <= 5) {
        clean[k] = num;
      }
    }
    return clean;
  }

  function scoreBfas(answersMap) {
    const safe = sanitizeBfasAnswers(answersMap);
    let answeredCount = 0;
    const itemByAspect = {};

    for (const item of BFAS_ITEMS) {
      if (!itemByAspect[item.aspectId]) itemByAspect[item.aspectId] = [];
      itemByAspect[item.aspectId].push(item);
      if (safe[item.id]) answeredCount += 1;
    }

    const domains = BFAS_DOMAINS.map((dom) => {
      let domSum = 0;
      let domAnswered = 0;
      let domTotal = 0;

      const aspects = dom.aspects.map((asp) => {
        const list = itemByAspect[asp.id] || [];
        let sum = 0;
        let answered = 0;
        for (const item of list) {
          const val = safe[item.id];
          if (val) {
            const scored = item.key === "-" ? 6 - val : val;
            sum += scored;
            answered += 1;
          }
        }
        domSum += sum;
        domAnswered += answered;
        domTotal += list.length;

        const average = answered > 0 ? sum / answered : null;
        const position = average !== null ? ((average - 1) / 4) * 100 : null;
        return {
          ...asp,
          answered,
          total: list.length,
          average,
          position,
        };
      });

      const average = domAnswered > 0 ? domSum / domAnswered : null;
      const position = average !== null ? ((average - 1) / 4) * 100 : null;
      return {
        id: dom.id,
        name: dom.name,
        summary: dom.summary,
        answered: domAnswered,
        total: domTotal,
        average,
        position,
        aspects,
      };
    });

    return {
      answeredCount,
      totalItems: BFAS_ITEMS.length,
      isComplete: answeredCount === BFAS_ITEMS.length,
      domains,
    };
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function formatAvg(avg) {
    return avg === null ? "—" : avg.toFixed(2) + " / 5.00";
  }

  function formatPos(pos) {
    return pos === null ? "—" : Math.round(pos) + "%";
  }

  function buildAttributionCard() {
    const box = el("div", "bfas-attribution");
    box.appendChild(el("h3", "", "Créditos, fuentes y alternativa externa"));

    const p1 = el("p", "");
    p1.appendChild(document.createTextNode("Modelo de 10 aspectos: "));
    p1.appendChild(
      document.createTextNode(
        "DeYoung, C. G., Quilty, L. C., & Peterson, J. B. (2007). Between facets and domains: 10 aspects of the Big Five. Journal of Personality and Social Psychology, 93(5), 880–896. "
      )
    );
    const a1 = el("a", "", "https://doi.org/10.1037/0022-3514.93.5.880");
    a1.href = "https://doi.org/10.1037/0022-3514.93.5.880";
    a1.target = "_blank";
    a1.rel = "noopener noreferrer";
    p1.appendChild(a1);
    box.appendChild(p1);

    const p2 = el("p", "");
    p2.appendChild(
      document.createTextNode(
        "Banco de ítems y clave de puntuación en dominio público: International Personality Item Pool (IPIP; Goldberg, 1999) — "
      )
    );
    const a2 = el("a", "", "https://ipip.ori.org/BFASKeys.htm");
    a2.href = "https://ipip.ori.org/BFASKeys.htm";
    a2.target = "_blank";
    a2.rel = "noopener noreferrer";
    p2.appendChild(a2);
    p2.appendChild(
      document.createTextNode(
        ". La redacción en español de esta app es una traducción original propia bajo licencia MIT."
      )
    );
    box.appendChild(p2);

    const p3 = el("p", "");
    p3.appendChild(
      document.createTextNode(
        "¿Quieres comparar con otra prueba abierta en español? Recomendamos "
      )
    );
    const a3 = el("a", "", "BigFive Test en español (bigfive-test.com/es)");
    a3.href = "https://bigfive-test.com/es";
    a3.target = "_blank";
    a3.rel = "noopener noreferrer";
    p3.appendChild(a3);
    p3.appendChild(
      document.createTextNode(
        ", proyecto de código abierto bajo licencia MIT ("
      )
    );
    const a4 = el("a", "", "rubynor/bigfive-web");
    a4.href = "https://github.com/rubynor/bigfive-web";
    a4.target = "_blank";
    a4.rel = "noopener noreferrer";
    p3.appendChild(a4);
    p3.appendChild(
      document.createTextNode(
        ") basado en el IPIP-NEO-120 (30 facetas)."
      )
    );
    box.appendChild(p3);

    return box;
  }

  function renderResultsPanel(scored, opts) {
    const panel = el("div", "bfas-results");

    if (!scored.isComplete) {
      const partialNote = el(
        "div",
        "bfas-notice-inline",
        "Vista preliminar: has respondido " +
          scored.answeredCount +
          " de " +
          scored.totalItems +
          " afirmaciones. Completa las 100 para obtener el perfil completo."
      );
      panel.appendChild(partialNote);
    }

    const introNote = el(
      "p",
      "bfas-results-intro",
      "Cada barra muestra tu posición en la escala de exactitud del 1 al 5 (0% = 1.00, 100% = 5.00), no percentiles poblacionales ni un diagnóstico clínico. Tanto tendencias más altas como más bajas pueden ser recursos o puntos de fricción según el contexto."
    );
    panel.appendChild(introNote);

    for (const dom of scored.domains) {
      const card = el("article", "bfas-domain-card");
      const head = el("div", "bfas-domain-head");
      head.appendChild(el("h3", "", dom.name));
      head.appendChild(
        el("span", "bfas-score-pill", formatAvg(dom.average) + " · " + formatPos(dom.position))
      );
      card.appendChild(head);
      card.appendChild(el("p", "bfas-domain-summary", dom.summary));

      const domTrack = el("div", "bfas-bar-track bfas-bar-track-domain");
      domTrack.setAttribute("role", "progressbar");
      domTrack.setAttribute("aria-valuemin", "0");
      domTrack.setAttribute("aria-valuemax", "100");
      domTrack.setAttribute(
        "aria-valuenow",
        dom.position !== null ? String(Math.round(dom.position)) : "0"
      );
      const domFill = el("div", "bfas-bar-fill bfas-bar-fill-domain");
      domFill.style.width = (dom.position !== null ? dom.position : 0).toFixed(1) + "%";
      domTrack.appendChild(domFill);
      card.appendChild(domTrack);

      const aspectGrid = el("div", "bfas-aspects-grid");
      for (const asp of dom.aspects) {
        const aspBox = el("div", "bfas-aspect-box");
        const aspHead = el("div", "bfas-aspect-head");
        aspHead.appendChild(el("h4", "", asp.name));
        aspHead.appendChild(
          el("span", "bfas-aspect-score", formatAvg(asp.average) + " (" + formatPos(asp.position) + ")")
        );
        aspBox.appendChild(aspHead);

        const track = el("div", "bfas-bar-track");
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        track.setAttribute(
          "aria-valuenow",
          asp.position !== null ? String(Math.round(asp.position)) : "0"
        );
        const fill = el("div", "bfas-bar-fill");
        fill.style.width = (asp.position !== null ? asp.position : 0).toFixed(1) + "%";
        track.appendChild(fill);
        aspBox.appendChild(track);

        if (asp.average !== null) {
          const isHigher = asp.average >= 3.0;
          const noteWrap = el("div", "bfas-aspect-notes");
          noteWrap.appendChild(
            el("p", "bfas-note-strength", isHigher ? asp.highStrength : asp.lowStrength)
          );
          noteWrap.appendChild(
            el("p", "bfas-note-friction", isHigher ? asp.highFriction : asp.lowFriction)
          );
          aspBox.appendChild(noteWrap);
        } else {
          aspBox.appendChild(el("p", "bfas-note-muted", "Aún sin respuestas en este aspecto."));
        }

        aspectGrid.appendChild(aspBox);
      }

      card.appendChild(aspectGrid);
      panel.appendChild(card);
    }

    const ctaRow = el("div", "bfas-results-cta");
    const backBtn = el("button", "btn btn-secondary", "← Volver al cuestionario");
    backBtn.type = "button";
    backBtn.addEventListener("click", () => opts.onToggleResults(false));

    const presenteBtn = el("button", "btn btn-primary", "Escribir sobre esto en Presente →");
    presenteBtn.type = "button";
    presenteBtn.addEventListener("click", () => opts.onGoToPresente());

    ctaRow.appendChild(backBtn);
    ctaRow.appendChild(presenteBtn);
    panel.appendChild(ctaRow);

    return panel;
  }

  function renderBfasView(opts) {
    const safeAnswers = sanitizeBfasAnswers(opts.bfasAnswers);
    const scored = scoreBfas(safeAnswers);
    const page = Math.max(0, Math.min(TOTAL_PAGES - 1, Number(opts.currentPage) || 0));
    const showResults = Boolean(opts.showResults);

    const container = el("section", "bfas-view");

    // Encabezado
    const header = el("div", "module-header");
    header.appendChild(el("p", "module-kicker", "Cinco Grandes · 10 aspectos · 100% local"));
    header.appendChild(el("h2", "", "Personalidad · BFAS-100"));
    header.appendChild(
      el(
        "p",
        "module-intro",
        "Autodescripción opcional basada en el modelo de los 10 aspectos de los Cinco Grandes (DeYoung, Quilty & Peterson, 2007) usando los 100 ítems de dominio público del IPIP. Todo se calcula localmente en tu navegador."
      )
    );
    container.appendChild(header);

    // Aviso no clínico
    const disclaimer = el("div", "science-callout");
    disclaimer.appendChild(
      el(
        "p",
        "",
        "Uso reflexivo, no clínico: tus resultados muestran tu posición en la escala de exactitud del 1 al 5 (no percentiles poblacionales ni un diagnóstico psicológico). Esta versión en español es una traducción original bajo licencia MIT pensada para la reflexión personal, no una prueba clínica baremada de forma independiente."
      )
    );
    container.appendChild(disclaimer);

    // Barra de progreso y conmutador Cuestionario / Resultados
    const toolbar = el("div", "bfas-toolbar");
    const progWrap = el("div", "bfas-progress-wrap");
    const progMeta = el("div", "bfas-progress-meta");
    const progCount = el("span", "", scored.answeredCount + " / " + scored.totalItems + " respondidas");
    const progPage = el(
      "span",
      "",
      showResults ? "Resultados del perfil" : "Página " + (page + 1) + " de " + TOTAL_PAGES
    );
    progMeta.appendChild(progCount);
    progMeta.appendChild(progPage);

    const progTrack = el("div", "progress-track");
    const progFill = el("div", "progress-fill");
    const pct = Math.round((scored.answeredCount / scored.totalItems) * 100);
    progFill.style.width = pct + "%";
    progTrack.appendChild(progFill);

    progWrap.appendChild(progMeta);
    progWrap.appendChild(progTrack);

    const modeActions = el("div", "bfas-mode-actions");
    const toggleBtn = el(
      "button",
      showResults ? "btn btn-secondary" : "btn btn-primary",
      showResults
        ? "Ver cuestionario"
        : scored.isComplete
          ? "Ver mis resultados"
          : "Vista previa de resultados"
    );
    toggleBtn.type = "button";
    toggleBtn.disabled = !showResults && scored.answeredCount === 0;
    toggleBtn.addEventListener("click", () => opts.onToggleResults(!showResults));

    const resetBtn = el("button", "btn btn-ghost", "Reiniciar BFAS-100");
    resetBtn.type = "button";
    resetBtn.disabled = scored.answeredCount === 0;
    resetBtn.addEventListener("click", () => {
      if (confirm("¿Borrar tus respuestas del cuestionario BFAS-100? Tus textos de Pasado, Presente y Futuro se mantendrán intactos.")) {
        opts.onResetBfas();
      }
    });

    modeActions.appendChild(toggleBtn);
    modeActions.appendChild(resetBtn);

    toolbar.appendChild(progWrap);
    toolbar.appendChild(modeActions);
    container.appendChild(toolbar);

    if (showResults) {
      container.appendChild(renderResultsPanel(scored, opts));
    } else {
      const instruction = el(
        "p",
        "bfas-scale-legend",
        "Indica qué tan exactamente te describe cada afirmación tal como eres en general hoy (no como desearías ser): 1 = Muy inexacto · 2 = Moderadamente inexacto · 3 = Ni exacto ni inexacto · 4 = Moderadamente exacto · 5 = Muy exacto."
      );
      container.appendChild(instruction);

      const start = page * PAGE_SIZE;
      const pageItems = BFAS_ITEMS.slice(start, start + PAGE_SIZE);
      const list = el("div", "bfas-item-list");

      pageItems.forEach((item) => {
        const card = el("fieldset", "bfas-item-card");
        const currentVal = safeAnswers[item.id] || 0;
        if (currentVal > 0) card.classList.add("answered");

        const legend = el("legend", "bfas-item-text", item.index + ". " + item.text);
        card.appendChild(legend);

        const optionsRow = el("div", "bfas-options-row");
        BFAS_SCALE.forEach((opt) => {
          const btn = el("button", "bfas-opt-btn");
          btn.type = "button";
          btn.setAttribute("aria-pressed", currentVal === opt.value ? "true" : "false");
          if (currentVal === opt.value) btn.classList.add("selected");

          btn.appendChild(el("span", "bfas-opt-num", String(opt.value)));
          btn.appendChild(el("span", "bfas-opt-label", opt.label));

          btn.addEventListener("click", () => {
            opts.onAnswer(item.id, opt.value);
            card.classList.add("answered");
            optionsRow.querySelectorAll(".bfas-opt-btn").forEach((b, idx) => {
              const isSel = idx + 1 === opt.value;
              b.classList.toggle("selected", isSel);
              b.setAttribute("aria-pressed", isSel ? "true" : "false");
            });
            safeAnswers[item.id] = opt.value;
            const updated = scoreBfas(safeAnswers);
            progCount.textContent = updated.answeredCount + " / " + updated.totalItems + " respondidas";
            progFill.style.width = Math.round((updated.answeredCount / updated.totalItems) * 100) + "%";
            toggleBtn.disabled = updated.answeredCount === 0;
            toggleBtn.textContent = updated.isComplete
              ? "Ver mis resultados"
              : "Vista previa de resultados";
            resetBtn.disabled = updated.answeredCount === 0;
          });

          optionsRow.appendChild(btn);
        });

        card.appendChild(optionsRow);
        list.appendChild(card);
      });

      container.appendChild(list);

      // Paginación
      const pager = el("div", "session-nav-footer");

      const prevBtn = el("button", "btn btn-secondary", "← Página anterior");
      prevBtn.type = "button";
      prevBtn.disabled = page === 0;
      prevBtn.addEventListener("click", () => {
        if (page > 0) {
          opts.onPageChange(page - 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });

      const pageStatus = el("span", "session-word-total", "Página " + (page + 1) + " de " + TOTAL_PAGES);

      const isLast = page === TOTAL_PAGES - 1;
      const nextBtn = el(
        "button",
        "btn btn-primary",
        isLast ? "Ver mis resultados →" : "Siguiente página →"
      );
      nextBtn.type = "button";
      nextBtn.addEventListener("click", () => {
        if (!isLast) {
          opts.onPageChange(page + 1);
        } else {
          opts.onToggleResults(true);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      pager.appendChild(prevBtn);
      pager.appendChild(pageStatus);
      pager.appendChild(nextBtn);
      container.appendChild(pager);
    }

    container.appendChild(buildAttributionCard());
    return container;
  }

  function formatBfasText(answersMap) {
    const scored = scoreBfas(answersMap);
    const lines = [
      "========================================",
      "PERSONALIDAD · BFAS-100 (IPIP)",
      "========================================",
      "",
      "Respondidas: " + scored.answeredCount + " / " + scored.totalItems,
      "Nota: promedios sobre la escala de exactitud 1–5 (posición 0–100%), uso reflexivo no clínico.",
      "",
    ];

    if (scored.answeredCount === 0) {
      lines.push("(Cuestionario BFAS-100 sin respuestas todavía.)");
      lines.push("");
      return lines.join("\n");
    }

    for (const dom of scored.domains) {
      lines.push(dom.name + ": " + formatAvg(dom.average) + " (" + formatPos(dom.position) + ")");
      for (const asp of dom.aspects) {
        lines.push("  - " + asp.name + ": " + formatAvg(asp.average) + " (" + formatPos(asp.position) + ")");
      }
      lines.push("");
    }

    return lines.join("\n");
  }

  function formatBfasMarkdown(answersMap) {
    const scored = scoreBfas(answersMap);
    const lines = [
      "## Personalidad · BFAS-100 (IPIP)",
      "",
      "- **Respondidas:** " + scored.answeredCount + " / " + scored.totalItems,
      "- **Nota:** Promedios en la escala de exactitud 1–5 (posición 0–100%), uso reflexivo no clínico.",
      "",
    ];

    if (scored.answeredCount === 0) {
      lines.push("_(Cuestionario BFAS-100 sin respuestas todavía.)_");
      lines.push("");
      return lines.join("\n");
    }

    lines.push("| Dominio / Aspecto | Promedio (1–5) | Posición |");
    lines.push("|---|---|---|");
    for (const dom of scored.domains) {
      lines.push("| **" + dom.name + "** | **" + formatAvg(dom.average) + "** | **" + formatPos(dom.position) + "** |");
      for (const asp of dom.aspects) {
        lines.push("| · " + asp.name + " | " + formatAvg(asp.average) + " | " + formatPos(asp.position) + " |");
      }
    }
    lines.push("");
    return lines.join("\n");
  }

  const api = {
    SCALE: BFAS_SCALE,
    DOMAINS: BFAS_DOMAINS,
    ITEMS: BFAS_ITEMS,
    PAGE_SIZE,
    TOTAL_PAGES,
    sanitizeBfasAnswers,
    scoreBfas,
    renderBfasView,
    formatBfasText,
    formatBfasMarkdown,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    global.ESCRIBETE_BFAS = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
