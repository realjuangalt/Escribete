/*
 * Escríbete — Programa abierto de escritura reflexiva (MIT)
 * Reconstrucción independiente (clean-room) basada únicamente en investigación académica pública.
 */

const APP_CONFIG = {
  name: "Escríbete",
  slug: "escribete",
  storageKey: "escribete_v1",
  tagline: "Programa abierto de escritura reflexiva: Pasado, Presente y Futuro",
  version: "2.0.0",
};

const MODULES = [
  {
    id: "pasado",
    order: 1,
    shortTitle: "Pasado",
    title: "Módulo 1 · Pasado",
    kicker: "Historia personal e identidad narrativa",
    intro:
      "Mirar tu recorrido como un relato con etapas y momentos clave, expresar con libertad lo que sientes sobre experiencias importantes y darle un sentido honesto hoy.",
    sessions: [
      {
        id: "pasado-s1",
        number: 1,
        title: "Las etapas de tu historia",
        duration: "30–40 min",
        guidance:
          "Imagina tu vida hasta hoy como un libro dividido en etapas. No busques escribir una biografía perfecta: busca distinguir los períodos que marcaron tu camino.",
        tip: "Sugerencia: activa el temporizador en 20 minutos si quieres escribir de corrido sin detenerte a editar.",
        prompts: [
          {
            id: "p1_etapas",
            label: "1. Dibuja las etapas de tu vida",
            hint: "Divide tu historia en 4 a 7 etapas (por ejemplo: infancia, adolescencia, primeros años de independencia, cambios recientes). Ponle un título propio a cada una y describe en pocas frases qué la caracterizó.",
            placeholder: "Etapa 1 — [Título] (años aproximados): qué pasaba en mi vida, quién era yo en ese momento…",
            tall: true,
          },
          {
            id: "p1_transiciones",
            label: "2. Qué marcó el paso de una etapa a otra",
            hint: "Observa los bordes entre etapas. ¿Hubo mudanzas, pérdidas, encuentros, decisiones propias o circunstancias externas que cerraron un ciclo y abrieron otro?",
            placeholder: "El paso de una etapa a otra ocurrió cuando…",
          },
          {
            id: "p1_hilos",
            label: "3. Hilos que se repiten o te acompañan",
            hint: "¿Qué intereses, valores, preguntas o formas de relacionarte aparecen una y otra vez a lo largo de distintas etapas?",
            placeholder: "Algo que atraviesa varias etapas de mi vida es…",
          },
          {
            id: "p1_cierre",
            label: "4. Cierre de sesión: ¿qué etapa merece una mirada más cercana?",
            hint: "Anota qué período te llamó más la atención al escribir y por qué te gustaría explorarlo con más calma.",
            placeholder: "Me gustaría volver con más atención sobre…",
          },
        ],
      },
      {
        id: "pasado-s2",
        number: 2,
        title: "Lo que todavía pesa",
        duration: "30–40 min",
        guidance:
          "Elige una experiencia difícil o significativa que todavía tenga carga emocional para ti. Escribe sobre los hechos y sobre las emociones y pensamientos que despertó entonces y hoy.",
        tip: "Cuidado emocional: no te preocupes por la ortografía ni el orden. Si una memoria resulta abrumadora, elige un tema más manejable o haz una pausa.",
        prompts: [
          {
            id: "p2_eleccion",
            label: "1. La experiencia que eliges mirar hoy",
            hint: "Nombra brevemente el episodio o período que todavía te acompaña por dentro. Puedes escribir sobre algo que casi nunca hayas contado.",
            placeholder: "Hoy quiero escribir sobre…",
          },
          {
            id: "p2_escritura_continua",
            label: "2. Escritura continua: lo que ocurrió y lo que sentiste",
            hint: "Cuenta qué pasó y deja que aparezcan las emociones y pensamientos de aquel momento y los que sientes ahora al recordarlo. Intenta escribir sin frenarte a corregir.",
            placeholder: "Lo que pasó fue… En ese momento sentía… Hoy, cuando lo recuerdo, noto…",
            tall: true,
          },
          {
            id: "p2_abierto",
            label: "3. Lo que quedó sin decir o sin resolver",
            hint: "¿Hay preguntas que vuelven, conversaciones pendientes, cosas que te hubiera gustado hacer distinto o emociones que antes no tenían espacio?",
            placeholder: "Lo que todavía siento abierto o pendiente en torno a esto es…",
          },
          {
            id: "p2_calma",
            label: "4. Pausa y vuelta a la calma",
            hint: "Tómate unos minutos al terminar. ¿Cómo está tu cuerpo y tu ánimo ahora? Anota algo concreto y sencillo que harás en los próximos 10 minutos para cuidarte.",
            placeholder: "Al cerrar esta escritura me siento… Para volver a la calma voy a…",
          },
        ],
      },
      {
        id: "pasado-s3",
        number: 3,
        title: "Momentos que cambiaron el rumbo",
        duration: "30–40 min",
        guidance:
          "Piensa en uno o dos momentos que marcaron un cambio de dirección en tu vida o en tu forma de verte. También puedes incluir un momento luminoso que todavía te sostiene.",
        tip: "Sugerencia: escribir con detalles concretos (dónde estabas, qué pensaste, qué cambió después) suele dar más claridad que las generalidades.",
        prompts: [
          {
            id: "p3_inflexion",
            label: "1. Un momento que cambió tu dirección",
            hint: "Describe con detalle una escena o episodio tras el cual algo importante dejó de ser igual para ti.",
            placeholder: "Un momento en que mi rumbo cambió fue…",
            tall: true,
          },
          {
            id: "p3_decisiones",
            label: "2. Lo que decidiste y lo que estuvo fuera de tu control",
            hint: "Separa qué dependió de tus elecciones y qué vino dado por las circunstancias. ¿Cómo respondiste con los recursos que tenías en ese momento?",
            placeholder: "En esa situación pude elegir… Lo que no estuvo en mis manos fue…",
          },
          {
            id: "p3_luminoso",
            label: "3. Un momento valioso que todavía te sostiene",
            hint: "Piensa en un recuerdo de orgullo tranquilo, conexión, alivio o logro personal. ¿Qué te muestra ese momento sobre quién eres o qué necesitas?",
            placeholder: "Un momento bueno que aún me da fuerza es…",
          },
          {
            id: "p3_mirada_actual",
            label: "4. Qué entiendes hoy que antes no veías",
            hint: "Mirando esos momentos desde tu presente, ¿qué perspectiva nueva tienes ahora sobre ti o sobre las personas involucradas?",
            placeholder: "Con la distancia de hoy comprendo que…",
          },
        ],
      },
      {
        id: "pasado-s4",
        number: 4,
        title: "Lo que hoy comprendes",
        duration: "30–40 min",
        guidance:
          "Si lo deseas, relee lo que escribiste en las tres sesiones anteriores. Luego integra lo que hoy entiendes de tu historia, sin forzar finales felices.",
        tip: "Recuerda: no hace falta resolver todo tu pasado para que escribir sea útil; basta con mirarlo con honestidad.",
        prompts: [
          {
            id: "p4_patrones",
            label: "1. Qué se repite y qué cambió con el tiempo",
            hint: "Al mirar tu recorrido completo, ¿qué patrones aparecen en tus decisiones, vínculos o reacciones? ¿En qué aspectos ya no eres la misma persona?",
            placeholder: "Noto que en mi historia se repite… Al mismo tiempo, hoy ha cambiado…",
            tall: true,
          },
          {
            id: "p4_aprendizajes",
            label: "2. Aprendizajes honestos de tu recorrido",
            hint: "¿Qué te enseñaron las experiencias difíciles y las buenas sobre tus límites, tus valores y tu capacidad de seguir adelante?",
            placeholder: "De todo esto aprendí sobre mí que…",
          },
          {
            id: "p4_preguntas",
            label: "3. Preguntas que siguen abiertas",
            hint: "¿Qué temas de tu historia todavía no tienen una respuesta cerrada y prefieres aceptar como parte de un proceso en marcha?",
            placeholder: "Aún tengo preguntas abiertas sobre…",
          },
          {
            id: "p4_cierre_modulo",
            label: "4. Cierre del módulo Pasado",
            hint: "Resume en pocas líneas lo principal que te llevas al terminar este primer recorrido.",
            placeholder: "Lo que me llevo de mirar mi pasado es…",
          },
        ],
      },
    ],
  },
  {
    id: "presente",
    order: 2,
    shortTitle: "Presente",
    title: "Módulo 2 · Presente",
    kicker: "Autoconocimiento cotidiano y mapa actual",
    intro:
      "Observar cómo sueles funcionar hoy en tu vida diaria, qué recursos te sostienen, qué hábitos te frenan y cómo están las distintas áreas de tu presente.",
    sessions: [
      {
        id: "presente-s1",
        number: 1,
        title: "Cómo sueles funcionar",
        duration: "30–45 min",
        guidance:
          "Recorre cinco miradas cotidianas inspiradas en los Cinco Grandes rasgos de personalidad. No hay puntajes ni etiquetas fijas: cada tendencia puede ser un recurso en unas situaciones y una dificultad en otras.",
        tip: "En lugar de definirte en abstracto, busca ejemplos concretos de las últimas semanas.",
        prompts: [
          {
            id: "pr1_energia_social",
            label: "1. Energía social (compañía, iniciativa y ritmo)",
            hint: "¿Cómo te recargas: con gente o a solas? Piensa en la última semana: ¿en qué momentos tomaste la iniciativa y en cuáles preferiste observar o esperar?",
            placeholder: "En mi relación con la compañía y la iniciativa suelo… Un ejemplo reciente fue…",
          },
          {
            id: "pr1_trato",
            label: "2. Trato con los demás (cooperación, confianza y límites)",
            hint: "¿Cómo equilibras la empatía y el acuerdo con la defensa de tus propios intereses? ¿Te resulta fácil confiar o prefieres cautela? ¿Cómo manejas un desacuerdo?",
            placeholder: "Cuando trato con otras personas tiendo a… En los desacuerdos suelo…",
          },
          {
            id: "pr1_orden",
            label: "3. Orden y constancia (organización y esfuerzo sostenido)",
            hint: "¿Cómo te relacionas con los planes, los plazos, el orden y las rutinas? ¿En qué tareas mantienes constancia con facilidad y en cuáles te dispersas?",
            placeholder: "Con mis compromisos y mi organización suelo…",
          },
          {
            id: "pr1_sensibilidad",
            label: "4. Sensibilidad emocional (tensión, preocupación y ánimo)",
            hint: "¿Con qué frecuencia e intensidad aparecen la preocupación, la tristeza, la irritabilidad o la autocrítica? ¿Qué te ayuda a recuperar el equilibrio cuando suben?",
            placeholder: "Frente al estrés o la incertidumbre suelo reaccionar… Lo que me ayuda a estabilizarme es…",
          },
          {
            id: "pr1_apertura",
            label: "5. Apertura a lo nuevo (curiosidad, ideas y cambios)",
            hint: "¿Cuánto te atraen las ideas nuevas, el aprendizaje, el arte o probar caminos distintos? ¿En qué áreas prefieres lo conocido y estable?",
            placeholder: "Ante ideas nuevas o cambios suelo… Lo que más despierta mi curiosidad es…",
          },
        ],
      },
      {
        id: "presente-s2",
        number: 2,
        title: "Recursos y puntos de fricción",
        duration: "30–45 min",
        guidance:
          "Identifica qué te fortalece hoy y qué patrones repetitivos te quitan energía o te alejan de lo que valoras.",
        tip: "Nombrar un punto de fricción sin insultarte hace mucho más fácil cambiarlo después.",
        prompts: [
          {
            id: "pr2_recursos",
            label: "1. Recursos, habilidades y apoyos que te sostienen",
            hint: "Enumera cualidades personales, habilidades prácticas, hábitos saludables y personas o espacios que hoy juegan a tu favor.",
            placeholder: "Hoy cuento con estos recursos y apoyos…",
          },
          {
            id: "pr2_doble_filo",
            label: "2. El doble filo de tus fortalezas",
            hint: "Elige una cualidad tuya que otras personas valoran. Describe una situación reciente en la que te ayudó y otra en la que esa misma cualidad, llevada al extremo, te complicó algo.",
            placeholder: "Una cualidad mía es… Me ayudó cuando… Me complicó cuando…",
          },
          {
            id: "pr2_friccion",
            label: "3. Puntos de fricción que se repiten",
            hint: "¿Qué hábitos, postergaciones, silencios o reacciones automáticas se repiten en tu semana y terminan dejándote desgaste o insatisfacción?",
            placeholder: "Los hábitos o reacciones que más me frenan hoy son…",
            tall: true,
          },
          {
            id: "pr2_contextos",
            label: "4. En qué situaciones aparecen esos puntos de fricción",
            hint: "Para cada punto de fricción que anotaste, describe el contexto: hora del día, cansancio, tipo de conversación, presión laboral o emocional.",
            placeholder: "Estos patrones suelen activarse cuando…",
          },
        ],
      },
      {
        id: "presente-s3",
        number: 3,
        title: "Tu vida hoy, área por área",
        duration: "30–45 min",
        guidance:
          "Haz un inventario honesto de tu presente por áreas. Para cada bloque, anota qué funciona bien, qué te preocupa y qué te gustaría atender.",
        tip: "Puedes adaptar las áreas a tu realidad actual y omitir lo que no aplique.",
        prompts: [
          {
            id: "pr3_salud",
            label: "1. Salud, energía, descanso y disfrute",
            hint: "Sueño, alimentación, movimiento físico, pausas y actividades que disfrutas sin presión. ¿Qué está funcionando y qué está descuidado?",
            placeholder: "En mi cuerpo, energía y descanso hoy noto que…",
          },
          {
            id: "pr3_trabajo",
            label: "2. Trabajo o estudio, dinero y aprendizaje",
            hint: "Tu ocupación diaria, estabilidad financiera, habilidades que estás desarrollando y grado de satisfacción con lo que haces.",
            placeholder: "En mi trabajo, estudio, finanzas y aprendizaje hoy estoy…",
          },
          {
            id: "pr3_relaciones",
            label: "3. Relaciones cercanas, amistades y comunidad",
            hint: "Pareja, familia, amistades, pertenencia o red de apoyo. ¿Dónde sientes cercanía y dónde sientes distancia o tensión?",
            placeholder: "En mis vínculos y comunidad hoy valoro… y me preocupa…",
          },
          {
            id: "pr3_sentido",
            label: "4. Sentido, vida interior y tus 2 o 3 prioridades actuales",
            hint: "¿Qué tan alineada sientes tu rutina con lo que consideras importante? Cierra eligiendo las 2 o 3 áreas que más te gustaría cuidar en los próximos meses.",
            placeholder: "Sobre mi sentido de dirección hoy siento… Las áreas que quiero priorizar son…",
          },
        ],
      },
    ],
  },
  {
    id: "futuro",
    order: 3,
    shortTitle: "Futuro",
    title: "Módulo 3 · Futuro",
    kicker: "Valores, contraste realista y planes de acción",
    intro:
      "Imaginar un futuro que valga la pena para ti, contrastarlo con tu realidad y tus obstáculos, elegir metas concretas y convertirlas en planes claros para actuar.",
    sessions: [
      {
        id: "futuro-s1",
        number: 1,
        title: "Lo que te importa y tu futuro deseado",
        duration: "40–50 min",
        guidance:
          "Empieza por tus valores y luego construye una imagen concreta y realista de tu vida dentro de algunos años si las cosas avanzaran bien y pusieras tu mejor esfuerzo.",
        tip: "Sugerencia: dedica unos 20 minutos continuos a describir tu futuro deseado con escenas cotidianas, no solo con deseos generales.",
        prompts: [
          {
            id: "f1_valores",
            label: "1. Los valores que quieres que guíen tu vida",
            hint: "¿Qué principios o cualidades te importa encarnar (por ejemplo: honestidad, autonomía, cuidado, creatividad, servicio, estabilidad)? Explica por qué te importan.",
            placeholder: "Los valores que quiero que orienten mis decisiones son… Me importan porque…",
          },
          {
            id: "f1_horizonte",
            label: "2. Tu vida dentro de 3 a 5 años si las cosas salieran bien",
            hint: "Recorre las áreas que priorizaste en el módulo Presente (salud, trabajo o estudio, relaciones, dinero, aprendizaje, sentido). ¿Cómo se vería una buena vida para ti?",
            placeholder: "Dentro de unos años, si cultivo lo que me importa, mi vida se vería así…",
            tall: true,
          },
          {
            id: "f1_dia_comun",
            label: "3. Un día común en ese futuro",
            hint: "Describe un día ordinario de esa vida desde que te levantas hasta que te acuestas: dónde estás, con quién hablas, qué haces, a qué ritmo vives y cómo te sientes al cerrar el día.",
            placeholder: "Me levanto a las… Por la mañana… Durante el día… Al terminar la jornada siento…",
            tall: true,
          },
          {
            id: "f1_autentico",
            label: "4. Por qué este horizonte es realmente tuyo",
            hint: "Revisa lo que imaginaste. ¿Qué partes responden a tus deseos genuinos y cuáles podrían venir solo de compararte o cumplir expectativas ajenas?",
            placeholder: "Lo que hace verdaderamente mío este futuro es…",
          },
        ],
      },
      {
        id: "futuro-s2",
        number: 2,
        title: "La realidad de hoy, obstáculos y el rumbo que quieres evitar",
        duration: "40–50 min",
        guidance:
          "Fantasías positivas sin contacto con la realidad suelen quitar impulso. Compara tu futuro deseado con tu presente, nombra los obstáculos reales y observa qué pasaría si nada cambiara.",
        tip: "Mira el rumbo que quieres evitar como información útil para tomar decisiones, no como una amenaza ni motivo de culpa.",
        prompts: [
          {
            id: "f2_contraste",
            label: "1. Contraste entre ese futuro y tu realidad de hoy",
            hint: "¿Qué distancia real existe hoy entre donde estás y hacia donde quieres ir? ¿Qué piezas ya tienes encaminadas y cuáles faltan?",
            placeholder: "Hoy ya tengo encaminado… La brecha principal entre mi presente y ese futuro está en…",
          },
          {
            id: "f2_internos",
            label: "2. Obstáculos internos",
            hint: "¿Qué hábitos, miedos, dudas, perfeccionismo, cansancio o formas de postergar dentro de ti podrían frenar tu avance?",
            placeholder: "Dentro de mí, lo que más podría interponerse es…",
          },
          {
            id: "f2_externos",
            label: "3. Obstáculos externos y condiciones reales",
            hint: "¿Qué límites de tiempo, dinero, responsabilidades familiares, entorno o falta de conocimientos necesitas tener en cuenta?",
            placeholder: "En mi entorno actual, los obstáculos concretos son…",
          },
          {
            id: "f2_evitar",
            label: "4. El rumbo que quieres evitar",
            hint: "Si dentro de 3 a 5 años nada hubiera cambiado y tus puntos de fricción actuales siguieran iguales o crecieran, ¿cómo sería un día común de esa vida? ¿Qué señales tempranas te avisarían que vas por ese camino?",
            placeholder: "Si dejara todo en piloto automático, dentro de unos años… Las señales de alerta serían…",
            tall: true,
          },
        ],
      },
      {
        id: "futuro-s3",
        number: 3,
        title: "Metas concretas",
        duration: "40–60 min",
        guidance:
          "Elige de 3 a 5 prioridades personales (en cualquier área de tu vida, no solo trabajo o estudio). Conviértelas en metas específicas, retadoras pero alcanzables, con un plazo y una forma clara de notar avances.",
        tip: "Cuando una meta sea nueva o compleja, añade una meta de aprendizaje: qué necesitas investigar, descubrir o practicar antes de exigirte resultados finales.",
        prompts: [
          {
            id: "f3_meta1",
            label: "1. Meta prioritaria 1",
            hint: "Indica: área de vida, resultado específico que quieres lograr, plazo realista, por qué es valiosa para ti y qué señal concreta te mostrará que avanzas.",
            placeholder: "Área:\nMeta específica:\nPlazo:\nPor qué me importa:\nCómo sabré que avanzo:",
          },
          {
            id: "f3_meta2",
            label: "2. Meta prioritaria 2",
            hint: "Indica: área de vida, resultado específico, plazo, motivación personal y señal concreta de progreso.",
            placeholder: "Área:\nMeta específica:\nPlazo:\nPor qué me importa:\nCómo sabré que avanzo:",
          },
          {
            id: "f3_meta3",
            label: "3. Meta prioritaria 3",
            hint: "Indica: área de vida, resultado específico, plazo, motivación personal y señal concreta de progreso.",
            placeholder: "Área:\nMeta específica:\nPlazo:\nPor qué me importa:\nCómo sabré que avanzo:",
          },
          {
            id: "f3_extras_aprendizaje",
            label: "4. Metas adicionales (4–5, opcional) y metas de aprendizaje",
            hint: "Si quieres, añade una o dos metas más. Luego anota qué habilidades, métodos o información necesitas aprender o practicar para que tus metas sean viables.",
            placeholder: "Metas adicionales (opcional):\n\nQué necesito aprender o practicar:",
          },
        ],
      },
      {
        id: "futuro-s4",
        number: 4,
        title: "Planes para actuar",
        duration: "40–50 min",
        guidance:
          "Los estudios sobre metas muestran que la especificidad del plan marca la diferencia. Define acciones concretas y convierte los momentos difíciles en planes claros del tipo «si…, entonces…».",
        tip: "Un buen plan «si…, entonces…» conecta una situación real y específica (cuándo, dónde u obstáculo) con una acción pequeña e inmediata.",
        prompts: [
          {
            id: "f4_primeros_pasos",
            label: "1. Acciones concretas para esta semana y este mes",
            hint: "Para cada meta prioritaria, escribe qué harás exactamente, qué día, a qué hora y en qué lugar.",
            placeholder: "Meta 1 — Acción concreta, día, hora y lugar:\nMeta 2 — Acción concreta, día, hora y lugar:\nMeta 3 — Acción concreta, día, hora y lugar:",
            tall: true,
          },
          {
            id: "f4_si_entonces",
            label: "2. Planes «si…, entonces…» ante obstáculos y momentos clave",
            hint: "Escribe entre 3 y 5 planes explícitos enlazando una situación u obstáculo real con la acción exacta que harás.",
            placeholder: "1. Si [llego cansado/a a casa y quiero postergar…], entonces [haré solo 10 minutos de…].\n2. Si [aparece la distracción o duda…], entonces […].\n3. Si […], entonces […].",
            tall: true,
          },
          {
            id: "f4_entorno",
            label: "3. Apoyos y ajustes de tu entorno",
            hint: "¿Qué pequeños cambios en tu espacio, tu teléfono, tus horarios o acuerdos con otras personas harán más fácil cumplir tus planes?",
            placeholder: "Para facilitarme el camino voy a ajustar… y pedir apoyo en…",
          },
          {
            id: "f4_revision",
            label: "4. Fecha y ritual de revisión",
            hint: "Elige una fecha concreta (por ejemplo, en 30 o 90 días) y escribe cómo revisarás tus avances y ajustarás tus metas con calma y sin castigarte.",
            placeholder: "En mi revisión voy a releer… evaluar qué funcionó… y ajustar…",
            hasDate: true,
            dateFieldId: "f4_revision_fecha",
            dateLabel: "Fecha elegida para tu próxima revisión:",
          },
        ],
      },
    ],
  },
];

const SCIENCE_PILLARS = [
  {
    title: "1. Escritura expresiva",
    summary:
      "Escribir en privado sobre pensamientos y emociones ligados a experiencias significativas durante varias sesiones de 15 a 20 minutos se asocia, en promedio, con beneficios modestos pero consistentes en bienestar psicológico y salud física (Frattaroli, 2006: 146 estudios, r = .075). Es frecuente sentir incomodidad emocional pasajera justo después de escribir.",
    citations: [
      {
        text: "Pennebaker, J. W., & Beall, S. K. (1986). Confronting a traumatic event: Toward an understanding of inhibition and disease. Journal of Abnormal Psychology, 95(3), 274–281.",
        url: "https://doi.org/10.1037/0021-843X.95.3.274",
      },
      {
        text: "Pennebaker, J. W. (1997). Writing about emotional experiences as a therapeutic process. Psychological Science, 8(3), 162–166.",
        url: "https://doi.org/10.1111/j.1467-9280.1997.tb00403.x",
      },
      {
        text: "Baikie, K. A., & Wilhelm, K. (2005). Emotional and physical health benefits of expressive writing. Advances in Psychiatric Treatment, 11(5), 338–346.",
        url: "https://doi.org/10.1192/apt.11.5.338",
      },
      {
        text: "Frattaroli, J. (2006). Experimental disclosure and its moderators: A meta-analysis. Psychological Bulletin, 132(6), 823–865.",
        url: "https://doi.org/10.1037/0033-2909.132.6.823",
      },
      {
        text: "Chung, C. K., & Pennebaker, J. W. (2008). Variations in the spacing of expressive writing sessions. British Journal of Health Psychology, 13(1), 15–21.",
        url: "https://doi.org/10.1348/135910707X251171",
      },
      {
        text: "Pennebaker, J. W., & Chung, C. K. (2011). Expressive writing: Connections to physical and mental health. In H. S. Friedman (Ed.), The Oxford handbook of health psychology (pp. 417–437). Oxford University Press.",
        url: "https://doi.org/10.1093/oxfordhb/9780195342819.013.0018",
      },
    ],
  },
  {
    title: "2. Identidad narrativa",
    summary:
      "Las personas dan sentido y continuidad a su vida organizando recuerdos en etapas, escenas clave y puntos de inflexión. Reflexionar sobre los cambios y lo aprendido ayuda a construir una historia personal más coherente sin exigir finales artificiales.",
    citations: [
      {
        text: "McAdams, D. P. (2001). The psychology of life stories. Review of General Psychology, 5(2), 100–122.",
        url: "https://doi.org/10.1037/1089-2680.5.2.100",
      },
      {
        text: "McAdams, D. P. (2006). The redemptive self: Generativity and the stories Americans live by. Research in Human Development, 3(2–3), 81–100.",
        url: "https://doi.org/10.1080/15427609.2006.9683363",
      },
      {
        text: "McAdams, D. P., & McLean, K. C. (2013). Narrative identity. Current Directions in Psychological Science, 22(3), 233–238.",
        url: "https://doi.org/10.1177/0963721413475622",
      },
    ],
  },
  {
    title: "3. Reflexión sobre personalidad (Cinco Grandes)",
    summary:
      "El módulo Presente traduce los cinco grandes dominios de la personalidad en cinco miradas cotidianas sin puntaje ni diagnóstico, y la pestaña Personalidad (BFAS-100) ofrece además una autodescripción local basada en los 100 ítems de dominio público del IPIP (https://ipip.ori.org/BFASKeys.htm). No se reproducen ítems con derechos de autor (como los del BFI-2).",
    citations: [
      {
        text: "Goldberg, L. R. (1999). A broad-bandwidth, public-domain, personality inventory measuring the lower-level facets of several five-factor models. In I. Mervielde et al. (Eds.), Personality psychology in Europe (Vol. 7, pp. 7–28). Tilburg University Press.",
        url: "https://ipip.ori.org/newRationale.htm",
      },
      {
        text: "International Personality Item Pool (IPIP). Big Five Aspects Scales (BFAS) — ítems y clave de puntuación en dominio público.",
        url: "https://ipip.ori.org/BFASKeys.htm",
      },
      {
        text: "BigFive Test en español (rubynor/bigfive-web, licencia MIT) — alternativa externa gratuita de código abierto basada en el IPIP-NEO-120 (30 facetas).",
        url: "https://bigfive-test.com/es",
      },
      {
        text: "John, O. P., & Srivastava, S. (1999). The Big Five trait taxonomy: History, measurement, and theoretical perspectives. In L. A. Pervin & O. P. John (Eds.), Handbook of personality: Theory and research (2nd ed., pp. 102–138). Guilford Press.",
        url: "https://psycnet.apa.org/record/1999-04371-004",
      },
      {
        text: "DeYoung, C. G., Quilty, L. C., & Peterson, J. B. (2007). Between facets and domains: 10 aspects of the Big Five. Journal of Personality and Social Psychology, 93(5), 880–896.",
        url: "https://doi.org/10.1037/0022-3514.93.5.880",
      },
      {
        text: "Soto, C. J., & John, O. P. (2017). The next Big Five Inventory (BFI-2): Developing and assessing a hierarchical model with 15 facets to enhance bandwidth, fidelity, and predictive power. Journal of Personality and Social Psychology, 113(1), 117–143.",
        url: "https://doi.org/10.1037/pspp0000096",
      },
    ],
  },
  {
    title: "4. Metas, contraste mental y planes «si…, entonces…»",
    summary:
      "Escribir sobre un futuro deseado, contrastarlo con la realidad y los obstáculos actuales, formular metas específicas y retadoras y detallar planes concretos del tipo «si…, entonces…» favorece la constancia y el avance, en cualquier área de la vida.",
    citations: [
      {
        text: "Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503.",
        url: "https://doi.org/10.1037/0003-066X.54.7.493",
      },
      {
        text: "King, L. A. (2001). The health benefits of writing about life goals. Personality and Social Psychology Bulletin, 27(7), 798–807.",
        url: "https://doi.org/10.1177/0146167201277003",
      },
      {
        text: "Locke, E. A., & Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9), 705–717.",
        url: "https://doi.org/10.1037/0003-066X.57.9.705",
      },
      {
        text: "Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38, 69–119.",
        url: "https://doi.org/10.1016/S0065-2601(06)38002-1",
      },
      {
        text: "Morisano, D., Hirsh, J. B., Peterson, J. B., Pihl, R. O., & Shore, B. M. (2010). Setting, elaborating, and reflecting on personal goals improves academic performance. Journal of Applied Psychology, 95(2), 255–264.",
        url: "https://doi.org/10.1037/a0018478",
      },
      {
        text: "Oettingen, G. (2012). Future thought and behaviour change. European Review of Social Psychology, 23(1), 1–63.",
        url: "https://doi.org/10.1080/10463283.2011.643698",
      },
      {
        text: "Schippers, M. C., Scheepers, A. W. A., & Peterson, J. B. (2015). A scalable goal-setting intervention closes both the gender and ethnic minority achievement gap. Palgrave Communications, 1, 15014.",
        url: "https://doi.org/10.1057/palcomms.2015.14",
      },
      {
        text: "Schippers, M. C., Morisano, D., Locke, E. A., Scheepers, A. W. A., Latham, G. P., & de Jong, E. M. (2020). Writing about personal goals and plans regardless of goal type boosts academic performance. Contemporary Educational Psychology, 60, 101823.",
        url: "https://doi.org/10.1016/j.cedpsych.2019.101823",
      },
    ],
  },
];

const STARTER_STEPS = [
  {
    id: "starter_momento",
    tag: "Inicio",
    title: "Un respiro y tu momento actual",
    hint: "Antes de mirar lejos, detente un momento. ¿Cómo llegas hoy aquí? Puedes contar cómo te sientes esta semana o qué te trajo a abrir esta página.",
    placeholder: "Hoy llego aquí sintiéndome…",
  },
  {
    id: "starter_pasado",
    tag: "Pasado",
    title: "Un capítulo importante de tu historia",
    hint: "Piensa en una etapa o un momento de tu pasado que todavía recuerdas con claridad porque te marcó o te cambió. ¿Qué pasó y por qué sigue siendo importante para ti?",
    placeholder: "Un momento o etapa que recuerdo mucho es…",
  },
  {
    id: "starter_fortaleza",
    tag: "Presente",
    title: "Una fortaleza que te ayuda hoy",
    hint: "Piensa en algo bueno de ti: una cualidad, un hábito o una forma de tratar a los demás que te ha servido últimamente. ¿En qué situación reciente te ayudó?",
    placeholder: "Algo que valoro de mí hoy es… Me ayudó cuando…",
  },
  {
    id: "starter_cuidar",
    tag: "Presente",
    title: "Algo que quieres mejorar o cuidar",
    hint: "Sin juzgarte, ¿qué hábito, preocupación o área de tu vida te gustaría cuidar un poco mejor en las próximas semanas?",
    placeholder: "Me gustaría cuidar o mejorar…",
  },
  {
    id: "starter_futuro",
    tag: "Futuro",
    title: "Tu futuro y un primer paso pequeño",
    hint: "Imagina tu vida dentro de unos años si las cosas fueran bien para ti. ¿Qué te gustaría estar viviendo? Termina anotando un paso muy pequeño que podrías dar esta semana.",
    placeholder: "En unos años me gustaría… Un primer paso pequeño para esta semana es…",
  },
];

/* ---------- Estado y almacenamiento ---------- */

function createEmptyState() {
  return {
    version: APP_CONFIG.version,
    updatedAt: null,
    answers: {},
    bfasAnswers: {},
    ui: {
      view: "inicio",
      lastWorkView: "starter",
      starterStep: 0,
      starterDone: false,
      showTools: false,
      activeSession: {
        pasado: 0,
        presente: 0,
        futuro: 0,
      },
      bfasPage: 0,
      bfasShowResults: false,
    },
  };
}

function loadState() {
  const fallback = createEmptyState();
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKey);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;

    const answers = {};
    if (parsed.answers && typeof parsed.answers === "object") {
      for (const [k, v] of Object.entries(parsed.answers)) {
        if (typeof v === "string") answers[k] = v;
      }
    }

    const activeSession = { ...fallback.ui.activeSession };
    if (parsed.ui && parsed.ui.activeSession && typeof parsed.ui.activeSession === "object") {
      for (const mod of MODULES) {
        const idx = Number(parsed.ui.activeSession[mod.id]);
        if (Number.isInteger(idx) && idx >= 0 && idx < mod.sessions.length) {
          activeSession[mod.id] = idx;
        }
      }
    }

    const bfasAnswers =
      window.ESCRIBETE_BFAS && typeof window.ESCRIBETE_BFAS.sanitizeBfasAnswers === "function"
        ? window.ESCRIBETE_BFAS.sanitizeBfasAnswers(parsed.bfasAnswers)
        : {};

    const workViews = new Set(["starter", ...MODULES.map((m) => m.id), "personalidad"]);
    const savedLast =
      parsed.ui && workViews.has(parsed.ui.lastWorkView)
        ? parsed.ui.lastWorkView
        : parsed.ui && workViews.has(parsed.ui.view)
          ? parsed.ui.view
          : "starter";

    const starterStep =
      parsed.ui && Number.isInteger(Number(parsed.ui.starterStep))
        ? Math.max(0, Math.min(STARTER_STEPS.length - 1, Number(parsed.ui.starterStep)))
        : 0;

    const bfasPage =
      parsed.ui && Number.isInteger(Number(parsed.ui.bfasPage))
        ? Math.max(0, Math.min(9, Number(parsed.ui.bfasPage)))
        : 0;

    return {
      version: APP_CONFIG.version,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : null,
      answers,
      bfasAnswers,
      ui: {
        // Siempre abrimos en la pantalla serena de bienvenida al cargar la página
        view: "inicio",
        lastWorkView: savedLast,
        starterStep,
        starterDone: Boolean(parsed.ui && parsed.ui.starterDone),
        showTools: false,
        activeSession,
        bfasPage,
        bfasShowResults: Boolean(parsed.ui && parsed.ui.bfasShowResults),
      },
    };
  } catch {
    return fallback;
  }
}

let state = loadState();

function persistState(markSaved = false) {
  state.updatedAt = new Date().toISOString();
  try {
    localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(state));
    if (markSaved) {
      updateSaveIndicator("Guardado · " + formatClock(new Date()));
    }
  } catch {
    updateSaveIndicator("No se pudo guardar en este navegador.");
  }
}

function formatClock(date) {
  return date.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });
}

function countWords(text) {
  if (!text || typeof text !== "string") return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function hasAnySavedProgress() {
  for (const val of Object.values(state.answers)) {
    if (typeof val === "string" && val.trim().length > 0) return true;
  }
  return Object.keys(state.bfasAnswers || {}).length > 0;
}

function getStarterStats() {
  let answered = 0;
  let words = 0;
  for (const step of STARTER_STEPS) {
    const val = state.answers[step.id] || "";
    if (val.trim().length > 0) answered += 1;
    words += countWords(val);
  }
  return { answered, total: STARTER_STEPS.length, words };
}

function getAllPrompts() {
  const list = [];
  for (const mod of MODULES) {
    for (const session of mod.sessions) {
      for (const prompt of session.prompts) {
        list.push({ mod, session, prompt });
      }
    }
  }
  return list;
}

function getSessionStats(session) {
  let answered = 0;
  let words = 0;
  for (const p of session.prompts) {
    const val = state.answers[p.id] || "";
    if (val.trim().length > 0) answered += 1;
    words += countWords(val);
  }
  return { answered, total: session.prompts.length, words };
}

function getModuleStats(mod) {
  let answered = 0;
  let total = 0;
  let words = 0;
  let startedSessions = 0;
  for (const s of mod.sessions) {
    const st = getSessionStats(s);
    answered += st.answered;
    total += st.total;
    words += st.words;
    if (st.answered > 0) startedSessions += 1;
  }
  return { answered, total, words, startedSessions, totalSessions: mod.sessions.length };
}

function getOverallStats() {
  let answered = 0;
  let total = 0;
  let words = 0;
  for (const mod of MODULES) {
    const st = getModuleStats(mod);
    answered += st.answered;
    total += st.total;
    words += st.words;
  }
  const starter = getStarterStats();
  words += starter.words;
  const percent = total > 0 ? Math.round((answered / total) * 100) : 0;
  return { answered, total, words, percent, starterAnswered: starter.answered };
}

/* ---------- Temporizador opcional ---------- */

const timer = {
  durationSec: 15 * 60,
  remainingSec: 15 * 60,
  running: false,
  intervalId: null,
};

function formatTimer(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
}

function syncTimerWidgets() {
  const elapsed = timer.durationSec - timer.remainingSec;
  const pct = timer.durationSec > 0 ? Math.min(100, (elapsed / timer.durationSec) * 100) : 0;
  const done = timer.remainingSec === 0;

  document.querySelectorAll(".timer-bar").forEach((bar) => {
    bar.classList.toggle("timer-done", done);
    const display = bar.querySelector(".timer-display");
    const status = bar.querySelector(".timer-status");
    const toggleBtn = bar.querySelector("[data-timer-toggle]");
    const fill = bar.querySelector(".timer-progress-fill");

    if (display) display.textContent = formatTimer(timer.remainingSec);
    if (fill) fill.style.width = pct.toFixed(1) + "%";

    if (toggleBtn && status) {
      if (done) {
        toggleBtn.textContent = "Iniciar";
        status.textContent = "Tiempo cumplido — puedes cerrar o seguir a tu ritmo";
      } else if (timer.running) {
        toggleBtn.textContent = "Pausar";
        status.textContent = "En curso… escribe sin apuro";
      } else if (elapsed > 0) {
        toggleBtn.textContent = "Continuar";
        status.textContent = "En pausa";
      } else {
        toggleBtn.textContent = "Iniciar";
        status.textContent = "Listo cuando tú quieras";
      }
    }

    bar.querySelectorAll(".preset-btn").forEach((btn) => {
      const m = Number(btn.dataset.minutes);
      btn.classList.toggle("active", m * 60 === timer.durationSec);
    });
  });
}

function stopTimerInterval() {
  if (timer.intervalId !== null) {
    clearInterval(timer.intervalId);
    timer.intervalId = null;
  }
  timer.running = false;
}

function toggleTimer() {
  if (timer.running) {
    stopTimerInterval();
    syncTimerWidgets();
    return;
  }
  if (timer.remainingSec <= 0) {
    timer.remainingSec = timer.durationSec;
  }
  timer.running = true;
  timer.intervalId = setInterval(() => {
    timer.remainingSec -= 1;
    if (timer.remainingSec <= 0) {
      timer.remainingSec = 0;
      stopTimerInterval();
    }
    syncTimerWidgets();
  }, 1000);
  syncTimerWidgets();
}

function resetTimer(minutes) {
  stopTimerInterval();
  if (typeof minutes === "number" && minutes > 0) {
    timer.durationSec = minutes * 60;
  }
  timer.remainingSec = timer.durationSec;
  syncTimerWidgets();
}

function createTimerWidget() {
  const bar = el("section", "timer-bar");
  bar.setAttribute("aria-label", "Temporizador opcional de escritura");

  const left = el("div", "timer-left");
  left.appendChild(el("span", "timer-label", "Temporizador"));

  const presets = el("div", "timer-presets");
  [15, 20].forEach((mins) => {
    const pBtn = el("button", "preset-btn", mins + " min");
    pBtn.type = "button";
    pBtn.dataset.minutes = String(mins);
    if (mins * 60 === timer.durationSec) pBtn.classList.add("active");
    pBtn.addEventListener("click", () => resetTimer(mins));
    presets.appendChild(pBtn);
  });
  left.appendChild(presets);

  const center = el("div", "timer-center");
  center.appendChild(el("span", "timer-display", formatTimer(timer.remainingSec)));
  center.appendChild(el("span", "timer-status", "Listo cuando tú quieras"));

  const actions = el("div", "timer-actions");
  const toggleBtn = el("button", "btn-small btn-primary", "Iniciar");
  toggleBtn.type = "button";
  toggleBtn.dataset.timerToggle = "1";
  toggleBtn.addEventListener("click", toggleTimer);

  const resetBtn = el("button", "btn-small btn-ghost", "Reiniciar");
  resetBtn.type = "button";
  resetBtn.addEventListener("click", () => resetTimer());

  actions.appendChild(toggleBtn);
  actions.appendChild(resetBtn);

  const track = el("div", "timer-progress-track");
  track.setAttribute("aria-hidden", "true");
  track.appendChild(el("div", "timer-progress-fill"));

  bar.appendChild(left);
  bar.appendChild(center);
  bar.appendChild(actions);
  bar.appendChild(track);

  return bar;
}

/* ---------- Renderizado seguro (sin innerHTML) ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === "string") node.textContent = text;
  return node;
}

function updateSaveIndicator(message) {
  const node = document.getElementById("save-indicator");
  if (!node) return;
  node.textContent = message;
  node.classList.toggle("visible", Boolean(message));
}

function navigateTo(view) {
  const workViews = new Set(["starter", ...MODULES.map((m) => m.id), "personalidad"]);
  state.ui.view = view;
  if (workViews.has(view)) {
    state.ui.lastWorkView = view;
  }
  persistState(false);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateTopbarUI() {
  const menuBtn = document.getElementById("menu-toggle-btn");
  if (!menuBtn) return;
  const onMenu = state.ui.view === "menu";
  menuBtn.classList.toggle("active", onMenu);
  menuBtn.textContent = onMenu ? "Inicio" : "Menú";
  menuBtn.setAttribute("aria-expanded", onMenu ? "true" : "false");
}

function createExportButtonsRow(compact = false) {
  const wrap = el("div", "advanced-actions");

  const txtBtn = el("button", compact ? "btn-small btn-primary" : "btn btn-primary", "Exportar .txt");
  txtBtn.type = "button";
  txtBtn.addEventListener("click", triggerExportTxt);

  const mdBtn = el("button", compact ? "btn-small btn-secondary" : "btn btn-secondary", "Exportar .md");
  mdBtn.type = "button";
  mdBtn.addEventListener("click", triggerExportMd);

  const jsonBtn = el(
    "button",
    compact ? "btn-small btn-secondary" : "btn btn-secondary",
    "Exportar respaldo"
  );
  jsonBtn.type = "button";
  jsonBtn.addEventListener("click", triggerExportJson);

  const importBtn = el(
    "button",
    compact ? "btn-small btn-secondary" : "btn btn-secondary",
    "Importar respaldo"
  );
  importBtn.type = "button";
  importBtn.addEventListener("click", triggerImportJson);

  wrap.appendChild(txtBtn);
  wrap.appendChild(mdBtn);
  wrap.appendChild(jsonBtn);
  wrap.appendChild(importBtn);

  if (!compact) {
    const clearBtn = el("button", "btn btn-danger", "Borrar progreso local");
    clearBtn.type = "button";
    clearBtn.addEventListener("click", triggerClearAll);
    wrap.appendChild(clearBtn);
  }

  return wrap;
}

/* ---------- Vista 1: Bienvenida (Inicio) ---------- */

function renderWelcomeView() {
  const wrapper = el("section", "welcome-view");
  const card = el("div", "welcome-card");

  card.appendChild(el("p", "welcome-eyebrow", "Hola. Qué bueno que estés aquí."));
  card.appendChild(el("h1", "welcome-title", "Te doy la bienvenida a " + APP_CONFIG.name));
  card.appendChild(
    el(
      "p",
      "welcome-lead",
      "Un espacio tranquilo y privado para escribir sobre tu historia, entender cómo funcionas hoy e imaginar el futuro que quieres construir. Nada se sube a internet: todo se guarda solo en este dispositivo."
    )
  );

  const returning = hasAnySavedProgress();
  const ctaGroup = el("div", "welcome-cta-group");

  if (returning) {
    const continueBtn = el("button", "btn-hero", "Continuar donde me quedé");
    continueBtn.type = "button";
    continueBtn.addEventListener("click", () => {
      navigateTo(state.ui.lastWorkView || "starter");
    });
    ctaGroup.appendChild(continueBtn);

    const subLinks = el("div", "welcome-secondary-links");
    const starterLink = el("button", "text-link-btn", "Ir a Primeros pasos");
    starterLink.type = "button";
    starterLink.addEventListener("click", () => {
      state.ui.starterDone = false;
      navigateTo("starter");
    });
    subLinks.appendChild(starterLink);
    ctaGroup.appendChild(subLinks);
  } else {
    const startBtn = el("button", "btn-hero", "Empezar (Primeros pasos)");
    startBtn.type = "button";
    startBtn.addEventListener("click", () => {
      state.ui.starterStep = 0;
      state.ui.starterDone = false;
      navigateTo("starter");
    });
    ctaGroup.appendChild(startBtn);
  }

  card.appendChild(ctaGroup);

  // Tres tarjetas suaves de vista previa
  const arc = el("div", "welcome-arc");
  const previews = [
    { id: "pasado", title: "1. Tu pasado", desc: "Entiende de dónde vienes." },
    { id: "presente", title: "2. Tu presente", desc: "Observa cómo funcionas hoy." },
    { id: "futuro", title: "3. Tu futuro", desc: "Imagina hacia dónde quieres ir." },
  ];
  previews.forEach((p) => {
    const btn = el("button", "arc-pill");
    btn.type = "button";
    btn.appendChild(el("span", "arc-pill-title", p.title));
    btn.appendChild(el("span", "arc-pill-desc", p.desc));
    btn.addEventListener("click", () => navigateTo(p.id));
    arc.appendChild(btn);
  });
  card.appendChild(arc);

  // Enlace discreto al modo avanzado / programa completo
  const advRow = el("div", "welcome-advanced-row");
  const advLink = el("button", "text-link-btn text-link-muted", "Explorar el programa completo (modo avanzado)");
  advLink.type = "button";
  advLink.addEventListener("click", () => navigateTo("menu"));
  advRow.appendChild(advLink);
  card.appendChild(advRow);

  wrapper.appendChild(card);

  // Nota breve y calmada de privacidad y cuidado
  const foot = el("p", "welcome-footnote");
  foot.appendChild(
    document.createTextNode(
      "Gratis, sin cuenta y 100% privado · Puedes pausar cuando quieras · No reemplaza apoyo profesional · "
    )
  );
  const aboutBtn = el("button", "text-link-btn text-link-muted", "Sobre este proyecto y cuidado emocional");
  aboutBtn.type = "button";
  aboutBtn.addEventListener("click", () => navigateTo("ciencia"));
  foot.appendChild(aboutBtn);
  wrapper.appendChild(foot);

  return wrapper;
}

/* ---------- Vista 2: Primeros pasos (modo guiado 1 pregunta a la vez) ---------- */

function renderStarterView() {
  const wrapper = el("section", "starter-view");

  const subbar = el("div", "view-subbar");
  const backHome = el("button", "back-link-btn", "← Inicio");
  backHome.type = "button";
  backHome.addEventListener("click", () => navigateTo("inicio"));
  subbar.appendChild(backHome);

  const menuLink = el("button", "back-link-btn", "Ver programa completo →");
  menuLink.type = "button";
  menuLink.addEventListener("click", () => navigateTo("menu"));
  subbar.appendChild(menuLink);
  wrapper.appendChild(subbar);

  if (state.ui.starterDone) {
    const doneCard = el("div", "starter-card starter-done-card");
    const st = getStarterStats();

    doneCard.appendChild(el("span", "starter-done-badge", "Primeros pasos completados"));
    doneCard.appendChild(el("h2", "starter-prompt-title", "¡Gran comienzo!"));
    doneCard.appendChild(
      el(
        "p",
        "starter-prompt-hint",
        "Ya diste el paso más difícil: sentarte a escribir con honestidad. Llevas " +
          st.words +
          (st.words === 1 ? " palabra escrita" : " palabras escritas") +
          " y todo quedó guardado de forma privada en este dispositivo."
      )
    );

    const actions = el("div", "starter-done-actions");
    const fullBtn = el("button", "btn btn-primary", "Seguir con el programa completo");
    fullBtn.type = "button";
    fullBtn.addEventListener("click", () => navigateTo("menu"));

    const dlBtn = el("button", "btn btn-secondary", "Descargar lo que escribí");
    dlBtn.type = "button";
    dlBtn.addEventListener("click", triggerExportTxt);

    actions.appendChild(fullBtn);
    actions.appendChild(dlBtn);
    doneCard.appendChild(actions);

    const reviewBtn = el("button", "text-link-btn text-link-muted", "Revisar o editar mis 5 respuestas");
    reviewBtn.type = "button";
    reviewBtn.addEventListener("click", () => {
      state.ui.starterDone = false;
      state.ui.starterStep = 0;
      persistState(false);
      render();
    });
    doneCard.appendChild(reviewBtn);

    wrapper.appendChild(doneCard);
    return wrapper;
  }

  const stepIndex = Math.max(0, Math.min(STARTER_STEPS.length - 1, state.ui.starterStep || 0));
  const step = STARTER_STEPS[stepIndex];

  const card = el("div", "starter-card");

  const topRow = el("div", "starter-top-row");
  topRow.appendChild(el("span", "", "Paso " + (stepIndex + 1) + " de " + STARTER_STEPS.length));
  topRow.appendChild(el("span", "starter-tag", step.tag));
  card.appendChild(topRow);

  const track = el("div", "starter-progress-track");
  const fill = el("div", "starter-progress-fill");
  fill.style.width = Math.round(((stepIndex + 1) / STARTER_STEPS.length) * 100) + "%";
  track.appendChild(fill);
  card.appendChild(track);

  const label = el("label", "starter-prompt-title", step.title);
  const inputId = "starter-field-" + step.id;
  label.setAttribute("for", inputId);
  card.appendChild(label);

  card.appendChild(el("p", "starter-prompt-hint", step.hint));

  const textarea = el("textarea", "starter-textarea");
  textarea.id = inputId;
  textarea.placeholder = step.placeholder;
  textarea.value = state.answers[step.id] || "";

  const metaRow = el("div", "prompt-footer");
  const wordSpan = el("span", "");
  const savedSpan = el("span", "", "Guardado automático en este dispositivo");

  const refreshWords = () => {
    const w = countWords(textarea.value);
    wordSpan.textContent = w + (w === 1 ? " palabra" : " palabras");
  };
  refreshWords();

  textarea.addEventListener("input", () => {
    state.answers[step.id] = textarea.value;
    refreshWords();
    persistState(true);
  });

  metaRow.appendChild(wordSpan);
  metaRow.appendChild(savedSpan);
  card.appendChild(textarea);
  card.appendChild(metaRow);

  const navFooter = el("div", "session-nav-footer");
  const prevBtn = el("button", "btn btn-secondary", "← Anterior");
  prevBtn.type = "button";
  prevBtn.disabled = stepIndex === 0;
  prevBtn.addEventListener("click", () => {
    if (stepIndex > 0) {
      state.ui.starterStep = stepIndex - 1;
      persistState(false);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  const isLast = stepIndex === STARTER_STEPS.length - 1;
  const nextBtn = el("button", "btn btn-primary", isLast ? "Finalizar →" : "Siguiente →");
  nextBtn.type = "button";
  nextBtn.addEventListener("click", () => {
    if (!isLast) {
      state.ui.starterStep = stepIndex + 1;
    } else {
      state.ui.starterDone = true;
    }
    persistState(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  navFooter.appendChild(prevBtn);
  navFooter.appendChild(nextBtn);
  card.appendChild(navFooter);

  wrapper.appendChild(card);
  return wrapper;
}

/* ---------- Vista 3: Menú completo (Modo avanzado) ---------- */

function renderMenuView() {
  const container = el("section", "menu-view");

  const header = el("div", "module-header");
  header.appendChild(el("p", "module-kicker", "Programa completo"));
  header.appendChild(el("h2", "", "Elige por dónde quieres ir"));
  header.appendChild(
    el(
      "p",
      "module-intro",
      "Puedes empezar por el recorrido breve de 5 pasos o entrar directo a cualquier módulo a tu ritmo."
    )
  );
  container.appendChild(header);

  const grid = el("div", "menu-grid");

  // Tarjeta Primeros pasos
  const starterStats = getStarterStats();
  const starterCard = el("button", "menu-card menu-card-featured");
  starterCard.type = "button";
  const sHead = el("div", "menu-card-head");
  sHead.appendChild(el("span", "menu-card-title", "Primeros pasos"));
  sHead.appendChild(el("span", "menu-card-badge", starterStats.answered + " de " + starterStats.total));
  starterCard.appendChild(sHead);
  starterCard.appendChild(
    el("p", "menu-card-desc", "Recorrido guiado de 5 preguntas, una a la vez, ideal para empezar sin prisa.")
  );
  starterCard.addEventListener("click", () => {
    state.ui.starterDone = false;
    navigateTo("starter");
  });
  grid.appendChild(starterCard);

  // Tarjetas Pasado, Presente, Futuro
  for (const mod of MODULES) {
    const st = getModuleStats(mod);
    const card = el("button", "menu-card");
    card.type = "button";
    const head = el("div", "menu-card-head");
    head.appendChild(el("span", "menu-card-title", mod.order + ". " + mod.shortTitle));
    const badgeText =
      st.startedSessions === 0
        ? st.totalSessions + " sesiones"
        : st.startedSessions + " de " + st.totalSessions + " sesiones";
    head.appendChild(el("span", "menu-card-badge", badgeText));
    card.appendChild(head);
    card.appendChild(el("p", "menu-card-desc", mod.intro));
    card.addEventListener("click", () => navigateTo(mod.id));
    grid.appendChild(card);
  }

  // Tarjeta Personalidad BFAS-100
  const bfasCard = el("button", "menu-card");
  bfasCard.type = "button";
  const bHead = el("div", "menu-card-head");
  bHead.appendChild(el("span", "menu-card-title", "Personalidad · BFAS-100"));
  let bBadge = "Opcional";
  if (window.ESCRIBETE_BFAS) {
    const sc = window.ESCRIBETE_BFAS.scoreBfas(state.bfasAnswers);
    if (sc.isComplete) bBadge = "100/100 ✓";
    else if (sc.answeredCount > 0) bBadge = sc.answeredCount + "/100";
  }
  bHead.appendChild(el("span", "menu-card-badge", bBadge));
  bfasCard.appendChild(bHead);
  bfasCard.appendChild(
    el(
      "p",
      "menu-card-desc",
      "Cuestionario opcional de 100 afirmaciones sobre los 10 aspectos de los Cinco Grandes (100% local)."
    )
  );
  bfasCard.addEventListener("click", () => navigateTo("personalidad"));
  grid.appendChild(bfasCard);

  // Tarjeta Base científica y cuidado emocional
  const sciCard = el("button", "menu-card");
  sciCard.type = "button";
  const cHead = el("div", "menu-card-head");
  cHead.appendChild(el("span", "menu-card-title", "Base científica y cuidado"));
  cHead.appendChild(el("span", "menu-card-badge", "Fuentes y aviso"));
  sciCard.appendChild(cHead);
  sciCard.appendChild(
    el(
      "p",
      "menu-card-desc",
      "Referencias académicas verificadas, aviso de privacidad y límites de cuidado emocional."
    )
  );
  sciCard.addEventListener("click", () => navigateTo("ciencia"));
  grid.appendChild(sciCard);

  container.appendChild(grid);

  // Panel plegable de Opciones avanzadas
  const adv = el("details", "advanced-panel");
  const summary = el("summary", "advanced-summary", "Opciones avanzadas (temporizador, progreso y respaldos)");
  adv.appendChild(summary);

  const advBody = el("div", "advanced-body");

  const overall = getOverallStats();
  const statsBox = el("div", "advanced-stats");
  const meta = el("div", "progress-meta");
  meta.appendChild(
    el(
      "span",
      "",
      "Programa completo: " + overall.percent + "% (" + overall.answered + " de " + overall.total + " consignas)"
    )
  );
  meta.appendChild(
    el("span", "", overall.words + (overall.words === 1 ? " palabra escrita" : " palabras escritas"))
  );
  const track = el("div", "progress-track");
  const fill = el("div", "progress-fill");
  fill.style.width = overall.percent + "%";
  track.appendChild(fill);
  statsBox.appendChild(meta);
  statsBox.appendChild(track);
  advBody.appendChild(statsBox);

  advBody.appendChild(createTimerWidget());
  advBody.appendChild(createExportButtonsRow(false));

  adv.appendChild(advBody);
  container.appendChild(adv);

  return container;
}

/* ---------- Vista 4: Módulos completos (Pasado, Presente, Futuro) ---------- */

function renderModuleView(mod) {
  const wrapper = el("div", "");

  const subbar = el("div", "view-subbar");
  const backBtn = el("button", "back-link-btn", "← Menú");
  backBtn.type = "button";
  backBtn.addEventListener("click", () => navigateTo("menu"));
  subbar.appendChild(backBtn);

  const toolsBtn = el(
    "button",
    "btn-small btn-ghost",
    state.ui.showTools ? "Ocultar herramientas" : "Herramientas"
  );
  toolsBtn.type = "button";
  toolsBtn.addEventListener("click", () => {
    state.ui.showTools = !state.ui.showTools;
    render();
  });
  subbar.appendChild(toolsBtn);
  wrapper.appendChild(subbar);

  if (state.ui.showTools) {
    const drawer = el("div", "tools-drawer");
    drawer.appendChild(createTimerWidget());
    drawer.appendChild(createExportButtonsRow(true));
    wrapper.appendChild(drawer);
  }

  const container = el("section", "workspace-card");
  const sessionIndex = state.ui.activeSession[mod.id] || 0;
  const session = mod.sessions[sessionIndex] || mod.sessions[0];

  const header = el("div", "module-header");
  header.appendChild(el("p", "module-kicker", mod.kicker));
  header.appendChild(el("h2", "", mod.title));
  header.appendChild(el("p", "module-intro", mod.intro));
  container.appendChild(header);

  if (mod.id === "presente" && window.ESCRIBETE_BFAS) {
    const sc = window.ESCRIBETE_BFAS.scoreBfas(state.bfasAnswers);
    const callout = el("div", "bfas-presente-callout");
    const msg = el(
      "p",
      "",
      sc.isComplete
        ? "Ya completaste tu perfil BFAS-100 (100/100). Puedes consultarlo para nutrir tus reflexiones de Presente."
        : sc.answeredCount > 0
          ? "Llevas " + sc.answeredCount + "/100 en el cuestionario opcional BFAS-100 (10 aspectos de los Cinco Grandes, 100% local)."
          : "Opcional: ¿quieres explorar tu perfil con el cuestionario BFAS-100 (100 ítems de dominio público del IPIP, 100% local) antes o después de escribir?"
    );
    const btn = el(
      "button",
      "btn-small btn-secondary",
      sc.isComplete ? "Ver mis resultados BFAS-100" : "Abrir BFAS-100 →"
    );
    btn.type = "button";
    btn.addEventListener("click", () => {
      if (sc.isComplete) state.ui.bfasShowResults = true;
      navigateTo("personalidad");
    });
    callout.appendChild(msg);
    callout.appendChild(btn);
    container.appendChild(callout);
  }

  // Selector de sesiones
  const switcher = el("div", "session-switcher");
  switcher.setAttribute("role", "tablist");
  switcher.setAttribute("aria-label", "Sesiones de " + mod.shortTitle);

  mod.sessions.forEach((s, idx) => {
    const st = getSessionStats(s);
    const pill = el("button", "session-pill");
    pill.type = "button";
    pill.setAttribute("role", "tab");
    pill.setAttribute("aria-selected", idx === sessionIndex ? "true" : "false");
    if (idx === sessionIndex) pill.classList.add("active");
    if (st.answered === st.total && st.total > 0) {
      pill.classList.add("complete");
    } else if (st.answered > 0) {
      pill.classList.add("partial");
    }

    const dot = el("span", "session-dot");
    dot.setAttribute("aria-hidden", "true");
    pill.appendChild(dot);
    pill.appendChild(el("span", "", "Sesión " + s.number + ": " + s.title));

    pill.addEventListener("click", () => {
      state.ui.activeSession[mod.id] = idx;
      persistState(false);
      render();
    });
    switcher.appendChild(pill);
  });
  container.appendChild(switcher);

  // Encabezado de sesión
  const sessionHead = el("div", "session-card-head");
  const titleRow = el("div", "session-title-row");
  titleRow.appendChild(
    el("h3", "", "Sesión " + session.number + " de " + mod.sessions.length + " — " + session.title)
  );
  titleRow.appendChild(el("span", "session-duration", session.duration));
  sessionHead.appendChild(titleRow);
  sessionHead.appendChild(el("p", "session-guidance", session.guidance));
  if (session.tip) {
    sessionHead.appendChild(el("p", "session-tip", session.tip));
  }
  container.appendChild(sessionHead);

  // Consignas
  const sessionWordNode = el("span", "session-word-total");
  const refreshSessionWordNode = () => {
    const st = getSessionStats(session);
    sessionWordNode.textContent =
      "Esta sesión: " +
      st.answered +
      "/" +
      st.total +
      " respondidas · " +
      st.words +
      (st.words === 1 ? " palabra" : " palabras");
  };

  session.prompts.forEach((prompt) => {
    const block = el("div", "prompt-block");
    const inputId = "field-" + prompt.id;

    const label = el("label", "prompt-label", prompt.label);
    label.setAttribute("for", inputId);
    block.appendChild(label);

    if (prompt.hint) {
      block.appendChild(el("p", "prompt-hint", prompt.hint));
    }

    if (prompt.hasDate && prompt.dateFieldId) {
      const dateId = "field-" + prompt.dateFieldId;
      const dateLabel = el("label", "prompt-hint", prompt.dateLabel || "Fecha:");
      dateLabel.setAttribute("for", dateId);
      block.appendChild(dateLabel);

      const dateInput = el("input", "prompt-date");
      dateInput.type = "date";
      dateInput.id = dateId;
      dateInput.value = state.answers[prompt.dateFieldId] || "";
      dateInput.addEventListener("input", () => {
        state.answers[prompt.dateFieldId] = dateInput.value;
        persistState(true);
      });
      block.appendChild(dateInput);
    }

    const textarea = el("textarea", prompt.tall ? "prompt-input tall" : "prompt-input");
    textarea.id = inputId;
    textarea.placeholder = prompt.placeholder || "Escribe aquí a tu ritmo…";
    textarea.value = state.answers[prompt.id] || "";

    const footer = el("div", "prompt-footer");
    const wordSpan = el("span", "");
    const statusSpan = el("span", "");

    const updatePromptMeta = () => {
      const val = textarea.value;
      const w = countWords(val);
      wordSpan.textContent = w + (w === 1 ? " palabra" : " palabras");
      if (val.trim().length > 0) {
        statusSpan.textContent = "Respondida";
        statusSpan.className = "prompt-status-done";
      } else {
        statusSpan.textContent = "Sin responder";
        statusSpan.className = "";
      }
    };

    updatePromptMeta();

    textarea.addEventListener("input", () => {
      state.answers[prompt.id] = textarea.value;
      updatePromptMeta();
      refreshSessionWordNode();
      persistState(true);
    });

    footer.appendChild(wordSpan);
    footer.appendChild(statusSpan);

    block.appendChild(textarea);
    block.appendChild(footer);
    container.appendChild(block);
  });

  // Navegación inferior entre sesiones
  refreshSessionWordNode();
  const navFooter = el("div", "session-nav-footer");

  const prevBtn = el("button", "btn btn-secondary", "← Sesión anterior");
  prevBtn.type = "button";
  prevBtn.disabled = sessionIndex === 0;
  prevBtn.addEventListener("click", () => {
    if (sessionIndex > 0) {
      state.ui.activeSession[mod.id] = sessionIndex - 1;
      persistState(false);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  const isLastSession = sessionIndex === mod.sessions.length - 1;
  const nextModule = MODULES.find((m) => m.order === mod.order + 1);
  const nextBtn = el(
    "button",
    "btn btn-primary",
    isLastSession
      ? nextModule
        ? "Ir a " + nextModule.shortTitle + " →"
        : "Volver al Menú →"
      : "Siguiente sesión →"
  );
  nextBtn.type = "button";
  nextBtn.addEventListener("click", () => {
    if (!isLastSession) {
      state.ui.activeSession[mod.id] = sessionIndex + 1;
      persistState(false);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (nextModule) {
      navigateTo(nextModule.id);
    } else {
      navigateTo("menu");
    }
  });

  navFooter.appendChild(prevBtn);
  navFooter.appendChild(sessionWordNode);
  navFooter.appendChild(nextBtn);
  container.appendChild(navFooter);

  wrapper.appendChild(container);
  return wrapper;
}

/* ---------- Vista 5: Base científica y cuidado emocional ---------- */

function renderScienceView() {
  const wrapper = el("div", "");

  const subbar = el("div", "view-subbar");
  const backBtn = el("button", "back-link-btn", "← Menú");
  backBtn.type = "button";
  backBtn.addEventListener("click", () => navigateTo("menu"));
  subbar.appendChild(backBtn);
  wrapper.appendChild(subbar);

  const container = el("section", "workspace-card");

  const header = el("div", "module-header");
  header.appendChild(el("p", "module-kicker", "Transparencia, fuentes y cuidado"));
  header.appendChild(el("h2", "", "Base científica y cuidado emocional"));
  header.appendChild(
    el(
      "p",
      "module-intro",
      APP_CONFIG.name +
        " reúne consignas 100% originales en español construidas a partir de investigación académica pública."
    )
  );
  container.appendChild(header);

  const careBox = el("div", "science-callout science-callout-warm");
  careBox.appendChild(
    el(
      "p",
      "",
      "Privacidad local: todo lo que escribes se guarda únicamente en el almacenamiento local (localStorage) de este navegador. No hay cuentas, servidores ni envíos externos. Si usas un dispositivo compartido, exporta tu trabajo y borra el progreso local al terminar."
    )
  );
  careBox.appendChild(
    el(
      "p",
      "",
      "Cuidado emocional (no es terapia ni diagnóstico): este es un programa de escritura y reflexión personal, no psicoterapia, diagnóstico clínico ni atención de crisis. Escribir sobre experiencias difíciles puede despertar tristeza o incomodidad pasajera; tienes permiso en todo momento para pausar, saltar una pregunta o detenerte. Si atraviesas una crisis o un malestar intenso, busca apoyo profesional o una línea de ayuda en tu país."
    )
  );
  container.appendChild(careBox);

  const cleanRoomBox = el("div", "science-callout");
  cleanRoomBox.appendChild(
    el(
      "p",
      "",
      "Reconstrucción independiente (clean-room): este proyecto está publicado bajo licencia MIT y no copia, traduce ni parafrasea los textos, consignas ni secuencias del programa comercial Self-Authoring ni de cuestionarios con derechos de autor."
    )
  );
  cleanRoomBox.appendChild(
    el(
      "p",
      "",
      "Nota de cautela: los efectos promedio en la literatura sobre escritura expresiva y metas son modestos, y la mayoría de los estudios se realizaron en muestras angloparlantes o europeas."
    )
  );
  container.appendChild(cleanRoomBox);

  for (const pillar of SCIENCE_PILLARS) {
    const sec = el("div", "science-section");
    sec.appendChild(el("h3", "", pillar.title));
    sec.appendChild(el("p", "", pillar.summary));

    const ul = el("ul", "citation-list");
    for (const cite of pillar.citations) {
      const li = el("li");
      li.appendChild(document.createTextNode(cite.text + " "));
      if (cite.url) {
        const a = el("a", "", cite.url);
        a.href = cite.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        li.appendChild(a);
      }
      ul.appendChild(li);
    }
    sec.appendChild(ul);
    container.appendChild(sec);
  }

  wrapper.appendChild(container);
  return wrapper;
}

/* ---------- Vista 6: Personalidad (BFAS-100) ---------- */

function renderPersonalidadWrapper() {
  const wrapper = el("div", "");

  const subbar = el("div", "view-subbar");
  const backBtn = el("button", "back-link-btn", "← Menú");
  backBtn.type = "button";
  backBtn.addEventListener("click", () => navigateTo("menu"));
  subbar.appendChild(backBtn);
  wrapper.appendChild(subbar);

  const card = el("div", "workspace-card");
  card.appendChild(
    window.ESCRIBETE_BFAS.renderBfasView({
      bfasAnswers: state.bfasAnswers,
      currentPage: state.ui.bfasPage,
      showResults: state.ui.bfasShowResults,
      onAnswer: (itemId, val) => {
        state.bfasAnswers[itemId] = val;
        persistState(true);
      },
      onPageChange: (nextPage) => {
        state.ui.bfasPage = nextPage;
        persistState(false);
        render();
      },
      onToggleResults: (show) => {
        state.ui.bfasShowResults = Boolean(show);
        persistState(false);
        render();
      },
      onResetBfas: () => {
        state.bfasAnswers = {};
        state.ui.bfasPage = 0;
        state.ui.bfasShowResults = false;
        persistState(true);
        render();
        updateSaveIndicator("Respuestas del BFAS-100 borradas.");
      },
      onGoToPresente: () => navigateTo("presente"),
    })
  );

  wrapper.appendChild(card);
  return wrapper;
}

/* ---------- Render principal ---------- */

function render() {
  const app = document.getElementById("app");
  if (!app) return;

  app.replaceChildren();
  const activeMod = MODULES.find((m) => m.id === state.ui.view);

  if (state.ui.view === "inicio") {
    app.appendChild(renderWelcomeView());
  } else if (state.ui.view === "starter") {
    app.appendChild(renderStarterView());
  } else if (state.ui.view === "menu") {
    app.appendChild(renderMenuView());
  } else if (activeMod) {
    app.appendChild(renderModuleView(activeMod));
  } else if (state.ui.view === "personalidad" && window.ESCRIBETE_BFAS) {
    app.appendChild(renderPersonalidadWrapper());
  } else {
    app.appendChild(renderScienceView());
  }

  updateTopbarUI();
  syncTimerWidgets();
}

/* ---------- Exportación e importación ---------- */

function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function dateStamp() {
  return new Date().toISOString().slice(0, 10);
}

function buildTextExport() {
  const overall = getOverallStats();
  const starter = getStarterStats();
  const lines = [
    APP_CONFIG.name + " — Mi cuaderno de escritura reflexiva",
    "Fecha de exportación: " + new Date().toLocaleString("es"),
    "Total de palabras escritas: " + overall.words,
    "Programa independiente de código abierto (MIT) basado en investigación académica pública.",
    "",
  ];

  if (starter.answered > 0) {
    lines.push("========================================");
    lines.push("PRIMEROS PASOS");
    lines.push("========================================");
    lines.push("");
    for (const step of STARTER_STEPS) {
      lines.push(step.title + " (" + step.tag + ")");
      const ans = (state.answers[step.id] || "").trim();
      lines.push(ans || "(sin respuesta)");
      lines.push("");
    }
  }

  for (const mod of MODULES) {
    lines.push("========================================");
    lines.push(mod.title.toUpperCase());
    lines.push("========================================");
    lines.push("");

    for (const session of mod.sessions) {
      lines.push("Sesión " + session.number + " — " + session.title + " (" + session.duration + ")");
      lines.push("----------------------------------------");
      lines.push("");
      for (const prompt of session.prompts) {
        lines.push(prompt.label);
        if (prompt.hasDate && prompt.dateFieldId) {
          const d = (state.answers[prompt.dateFieldId] || "").trim();
          lines.push((prompt.dateLabel || "Fecha:") + " " + (d || "(sin fecha)"));
        }
        const ans = (state.answers[prompt.id] || "").trim();
        lines.push(ans || "(sin respuesta)");
        lines.push("");
      }
    }
  }

  if (window.ESCRIBETE_BFAS) {
    lines.push(window.ESCRIBETE_BFAS.formatBfasText(state.bfasAnswers));
  }

  return lines.join("\n");
}

function buildMarkdownExport() {
  const overall = getOverallStats();
  const starter = getStarterStats();
  const lines = [
    "# " + APP_CONFIG.name + " — Mi cuaderno de escritura reflexiva",
    "",
    "- **Fecha de exportación:** " + new Date().toLocaleString("es"),
    "- **Total de palabras:** " + overall.words,
    "",
    "> Programa independiente de código abierto (MIT) basado en investigación académica pública.",
    "",
  ];

  if (starter.answered > 0) {
    lines.push("## Primeros pasos");
    lines.push("");
    for (const step of STARTER_STEPS) {
      lines.push("### " + step.title + " (" + step.tag + ")");
      lines.push("");
      const ans = (state.answers[step.id] || "").trim();
      lines.push(ans || "_(sin respuesta)_");
      lines.push("");
    }
  }

  for (const mod of MODULES) {
    lines.push("## " + mod.title);
    lines.push("");
    for (const session of mod.sessions) {
      lines.push("### Sesión " + session.number + ": " + session.title);
      lines.push("");
      for (const prompt of session.prompts) {
        lines.push("#### " + prompt.label);
        lines.push("");
        if (prompt.hasDate && prompt.dateFieldId) {
          const d = (state.answers[prompt.dateFieldId] || "").trim();
          lines.push("**" + (prompt.dateLabel || "Fecha:") + "** " + (d || "_(sin fecha)_"));
          lines.push("");
        }
        const ans = (state.answers[prompt.id] || "").trim();
        lines.push(ans || "_(sin respuesta)_");
        lines.push("");
      }
    }
  }

  if (window.ESCRIBETE_BFAS) {
    lines.push(window.ESCRIBETE_BFAS.formatBfasMarkdown(state.bfasAnswers));
  }

  return lines.join("\n");
}

function buildJsonBackup() {
  return JSON.stringify(
    {
      app: APP_CONFIG.slug,
      name: APP_CONFIG.name,
      version: APP_CONFIG.version,
      exportedAt: new Date().toISOString(),
      answers: state.answers,
      bfasAnswers: state.bfasAnswers,
      ui: state.ui,
    },
    null,
    2
  );
}

function triggerExportTxt() {
  downloadBlob(
    buildTextExport(),
    APP_CONFIG.slug + "-" + dateStamp() + ".txt",
    "text/plain;charset=utf-8"
  );
}

function triggerExportMd() {
  downloadBlob(
    buildMarkdownExport(),
    APP_CONFIG.slug + "-" + dateStamp() + ".md",
    "text/markdown;charset=utf-8"
  );
}

function triggerExportJson() {
  downloadBlob(
    buildJsonBackup(),
    APP_CONFIG.slug + "-respaldo-" + dateStamp() + ".json",
    "application/json;charset=utf-8"
  );
}

function triggerImportJson() {
  const importInput = document.getElementById("import-json-input");
  if (!importInput) return;
  importInput.value = "";
  importInput.click();
}

function triggerClearAll() {
  if (
    confirm(
      "¿Borrar todo el progreso guardado en este navegador? Esta acción no se puede deshacer. Te recomendamos exportar un respaldo antes."
    )
  ) {
    try {
      localStorage.removeItem(APP_CONFIG.storageKey);
    } catch {
      // ignore
    }
    state = createEmptyState();
    render();
    updateSaveIndicator("Progreso local borrado.");
  }
}

function handleJsonImport(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      if (!parsed || typeof parsed !== "object" || !parsed.answers || typeof parsed.answers !== "object") {
        alert("El archivo seleccionado no tiene un formato de respaldo válido de " + APP_CONFIG.name + ".");
        return;
      }

      const validIds = new Set(STARTER_STEPS.map((s) => s.id));
      for (const { prompt } of getAllPrompts()) {
        validIds.add(prompt.id);
        if (prompt.hasDate && prompt.dateFieldId) validIds.add(prompt.dateFieldId);
      }

      const incoming = {};
      let importedCount = 0;
      for (const [k, v] of Object.entries(parsed.answers)) {
        if (validIds.has(k) && typeof v === "string") {
          incoming[k] = v;
          if (v.trim().length > 0) importedCount += 1;
        }
      }

      const incomingBfas =
        window.ESCRIBETE_BFAS && typeof window.ESCRIBETE_BFAS.sanitizeBfasAnswers === "function"
          ? window.ESCRIBETE_BFAS.sanitizeBfasAnswers(parsed.bfasAnswers)
          : {};
      const bfasCount = Object.keys(incomingBfas).length;

      if (
        !confirm(
          "Se encontraron " +
            importedCount +
            " respuestas escritas y " +
            bfasCount +
            " respuestas del BFAS-100 en el respaldo. ¿Quieres reemplazar tu progreso actual en este navegador?"
        )
      ) {
        return;
      }

      state.answers = incoming;
      state.bfasAnswers = incomingBfas;
      persistState(true);
      render();
      updateSaveIndicator(
        "Respaldo importado (" + importedCount + " escritas, " + bfasCount + " BFAS-100)."
      );
    } catch {
      alert("No se pudo leer el archivo JSON. Verifica que sea un respaldo exportado desde " + APP_CONFIG.name + ".");
    }
  };
  reader.readAsText(file, "utf-8");
}

/* ---------- Inicialización ---------- */

function initBranding() {
  document.title = APP_CONFIG.name + " — Un espacio tranquilo para escribir sobre tu vida";
  const titleNode = document.getElementById("app-title");
  if (titleNode) titleNode.textContent = APP_CONFIG.name;
}

function bindGlobalEvents() {
  const brandBtn = document.getElementById("brand-home");
  if (brandBtn) {
    brandBtn.addEventListener("click", () => navigateTo("inicio"));
  }

  const menuBtn = document.getElementById("menu-toggle-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      navigateTo(state.ui.view === "menu" ? "inicio" : "menu");
    });
  }

  const importInput = document.getElementById("import-json-input");
  if (importInput) {
    importInput.addEventListener("change", () => {
      const file = importInput.files && importInput.files[0];
      if (file) handleJsonImport(file);
    });
  }
}

initBranding();
bindGlobalEvents();
render();
