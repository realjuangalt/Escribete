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

/* ---------- Estado y almacenamiento ---------- */

function createEmptyState() {
  return {
    version: APP_CONFIG.version,
    updatedAt: null,
    answers: {},
    bfasAnswers: {},
    ui: {
      view: "pasado",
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

    const validViews = new Set([...MODULES.map((m) => m.id), "personalidad", "ciencia"]);
    const view = parsed.ui && validViews.has(parsed.ui.view) ? parsed.ui.view : "pasado";
    const bfasPage =
      parsed.ui && Number.isInteger(Number(parsed.ui.bfasPage))
        ? Math.max(0, Math.min(9, Number(parsed.ui.bfasPage)))
        : 0;
    const bfasShowResults = Boolean(parsed.ui && parsed.ui.bfasShowResults);

    return {
      version: APP_CONFIG.version,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : null,
      answers,
      bfasAnswers,
      ui: { view, activeSession, bfasPage, bfasShowResults },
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
      updateSaveIndicator("Guardado localmente a las " + formatClock(new Date()));
    }
  } catch {
    updateSaveIndicator("No se pudo guardar en localStorage (espacio lleno o modo privado).");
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

function isPromptAnswered(prompt) {
  const val = (state.answers[prompt.id] || "").trim();
  return val.length > 0;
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
  for (const s of mod.sessions) {
    const st = getSessionStats(s);
    answered += st.answered;
    total += st.total;
    words += st.words;
  }
  return { answered, total, words };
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
  const percent = total > 0 ? Math.round((answered / total) * 100) : 0;
  return { answered, total, words, percent };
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

function updateTimerUI() {
  const display = document.getElementById("timer-display");
  const status = document.getElementById("timer-status");
  const toggleBtn = document.getElementById("timer-toggle");
  const fill = document.getElementById("timer-progress-fill");
  const bar = document.getElementById("timer-bar");
  if (!display || !status || !toggleBtn || !fill || !bar) return;

  display.textContent = formatTimer(timer.remainingSec);
  const elapsed = timer.durationSec - timer.remainingSec;
  const pct = timer.durationSec > 0 ? Math.min(100, (elapsed / timer.durationSec) * 100) : 0;
  fill.style.width = pct.toFixed(1) + "%";

  const done = timer.remainingSec === 0;
  bar.classList.toggle("timer-done", done);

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
    updateTimerUI();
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
    updateTimerUI();
  }, 1000);
  updateTimerUI();
}

function resetTimer(minutes) {
  stopTimerInterval();
  if (typeof minutes === "number" && minutes > 0) {
    timer.durationSec = minutes * 60;
  }
  timer.remainingSec = timer.durationSec;
  updateTimerUI();
}

/* ---------- Renderizado seguro (sin innerHTML con datos) ---------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === "string") node.textContent = text;
  return node;
}

function updateSaveIndicator(message) {
  const node = document.getElementById("save-indicator");
  if (node) node.textContent = message;
}

function updateProgressUI() {
  const overall = getOverallStats();
  const label = document.getElementById("overall-progress-label");
  const wordNode = document.getElementById("overall-word-count");
  const fill = document.getElementById("overall-progress-fill");
  const track = document.getElementById("overall-progress-track");

  if (label) {
    label.textContent =
      "Progreso general: " +
      overall.percent +
      "% (" +
      overall.answered +
      " de " +
      overall.total +
      " consignas)";
  }
  if (wordNode) {
    wordNode.textContent =
      overall.words + (overall.words === 1 ? " palabra escrita" : " palabras escritas");
  }
  if (fill) {
    fill.style.width = overall.percent + "%";
  }
  if (track) {
    track.setAttribute("aria-valuenow", String(overall.percent));
  }

  for (const mod of MODULES) {
    const st = getModuleStats(mod);
    const meta = document.querySelector('[data-module-meta="' + mod.id + '"]');
    if (meta) {
      meta.textContent = st.answered + "/" + st.total;
    }
  }

  if (window.ESCRIBETE_BFAS) {
    const bfasMeta = document.querySelector('[data-module-meta="personalidad"]');
    if (bfasMeta) {
      const sc = window.ESCRIBETE_BFAS.scoreBfas(state.bfasAnswers);
      bfasMeta.textContent =
        sc.answeredCount === 0
          ? "BFAS-100"
          : sc.isComplete
            ? "100/100 ✓"
            : sc.answeredCount + "/100";
    }
  }
}

function updateNavActive() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const active = btn.dataset.view === state.ui.view;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-current", active ? "page" : "false");
  });
}

function renderModuleView(mod) {
  const container = el("section", "module-view");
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
      state.ui.view = "personalidad";
      if (sc.isComplete) state.ui.bfasShowResults = true;
      persistState(false);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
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
      updateProgressUI();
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
        : "Ver Base científica →"
      : "Siguiente sesión →"
  );
  nextBtn.type = "button";
  nextBtn.addEventListener("click", () => {
    if (!isLastSession) {
      state.ui.activeSession[mod.id] = sessionIndex + 1;
    } else if (nextModule) {
      state.ui.view = nextModule.id;
    } else {
      state.ui.view = "ciencia";
    }
    persistState(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  navFooter.appendChild(prevBtn);
  navFooter.appendChild(sessionWordNode);
  navFooter.appendChild(nextBtn);
  container.appendChild(navFooter);

  return container;
}

function renderScienceView() {
  const container = el("section", "science-view");

  const header = el("div", "module-header");
  header.appendChild(el("p", "module-kicker", "Transparencia, fuentes y cuidado"));
  header.appendChild(el("h2", "", "Base científica y aviso clean-room"));
  header.appendChild(
    el(
      "p",
      "module-intro",
      APP_CONFIG.name +
        " reúne consignas 100% originales en español construidas a partir de hallazgos publicados en psicología académica."
    )
  );
  container.appendChild(header);

  const cleanRoomBox = el("div", "science-callout");
  cleanRoomBox.appendChild(
    el(
      "p",
      "",
      "Reconstrucción independiente (clean-room): este programa está publicado bajo licencia MIT y no copia, traduce ni parafrasea los textos, consignas ni secuencias del programa comercial Self-Authoring ni de cuestionarios con derechos de autor."
    )
  );
  cleanRoomBox.appendChild(
    el(
      "p",
      "",
      "Límites y cuidado emocional: escribir sobre tu historia y tus metas puede aportar claridad, pero los efectos promedio en la literatura son modestos y la mayoría de los estudios se realizaron en muestras angloparlantes o europeas. Este sitio no es psicoterapia, diagnóstico clínico ni atención de crisis; si atraviesas un momento de crisis o malestar intenso, busca acompañamiento profesional."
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

  return container;
}

function render() {
  const app = document.getElementById("app");
  if (!app) return;

  app.replaceChildren();
  const activeMod = MODULES.find((m) => m.id === state.ui.view);
  if (activeMod) {
    app.appendChild(renderModuleView(activeMod));
  } else if (state.ui.view === "personalidad" && window.ESCRIBETE_BFAS) {
    app.appendChild(
      window.ESCRIBETE_BFAS.renderBfasView({
        bfasAnswers: state.bfasAnswers,
        currentPage: state.ui.bfasPage,
        showResults: state.ui.bfasShowResults,
        onAnswer: (itemId, val) => {
          state.bfasAnswers[itemId] = val;
          persistState(true);
          updateProgressUI();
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
        onGoToPresente: () => {
          state.ui.view = "presente";
          persistState(false);
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      })
    );
  } else {
    app.appendChild(renderScienceView());
  }

  updateNavActive();
  updateProgressUI();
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
  const lines = [
    APP_CONFIG.name + " — Mi cuaderno de escritura reflexiva",
    "Fecha de exportación: " + new Date().toLocaleString("es"),
    "Progreso: " +
      overall.answered +
      " de " +
      overall.total +
      " consignas (" +
      overall.percent +
      "%) · " +
      overall.words +
      " palabras",
    "Programa independiente de código abierto (MIT) basado en investigación académica pública.",
    "",
  ];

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
  const lines = [
    "# " + APP_CONFIG.name + " — Mi cuaderno de escritura reflexiva",
    "",
    "- **Fecha de exportación:** " + new Date().toLocaleString("es"),
    "- **Progreso:** " +
      overall.answered +
      " de " +
      overall.total +
      " consignas (" +
      overall.percent +
      "%)",
    "- **Total de palabras:** " + overall.words,
    "",
    "> Programa independiente de código abierto (MIT) basado en investigación académica pública.",
    "",
  ];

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

function handleJsonImport(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      if (!parsed || typeof parsed !== "object" || !parsed.answers || typeof parsed.answers !== "object") {
        alert("El archivo seleccionado no tiene un formato de respaldo válido de " + APP_CONFIG.name + ".");
        return;
      }

      const validIds = new Set();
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
        "Respaldo importado correctamente (" + importedCount + " escritas, " + bfasCount + " BFAS-100)."
      );
    } catch {
      alert("No se pudo leer el archivo JSON. Verifica que sea un respaldo exportado desde " + APP_CONFIG.name + ".");
    }
  };
  reader.readAsText(file, "utf-8");
}

/* ---------- Inicialización ---------- */

function initBranding() {
  document.title = APP_CONFIG.name + " — Programa abierto de escritura reflexiva";
  const titleNode = document.getElementById("app-title");
  if (titleNode) titleNode.textContent = APP_CONFIG.name;
  const taglineNode = document.getElementById("app-tagline");
  if (taglineNode) taglineNode.textContent = APP_CONFIG.tagline;
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ui.view = btn.dataset.view;
      persistState(false);
      render();
    });
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const minutes = Number(btn.dataset.minutes);
      if (!Number.isFinite(minutes) || minutes <= 0) return;
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      resetTimer(minutes);
    });
  });

  const timerToggle = document.getElementById("timer-toggle");
  if (timerToggle) timerToggle.addEventListener("click", toggleTimer);

  const timerReset = document.getElementById("timer-reset");
  if (timerReset) timerReset.addEventListener("click", () => resetTimer());

  const exportTxtBtn = document.getElementById("export-txt");
  if (exportTxtBtn) {
    exportTxtBtn.addEventListener("click", () => {
      downloadBlob(
        buildTextExport(),
        APP_CONFIG.slug + "-" + dateStamp() + ".txt",
        "text/plain;charset=utf-8"
      );
    });
  }

  const exportMdBtn = document.getElementById("export-md");
  if (exportMdBtn) {
    exportMdBtn.addEventListener("click", () => {
      downloadBlob(
        buildMarkdownExport(),
        APP_CONFIG.slug + "-" + dateStamp() + ".md",
        "text/markdown;charset=utf-8"
      );
    });
  }

  const exportJsonBtn = document.getElementById("export-json");
  if (exportJsonBtn) {
    exportJsonBtn.addEventListener("click", () => {
      downloadBlob(
        buildJsonBackup(),
        APP_CONFIG.slug + "-respaldo-" + dateStamp() + ".json",
        "application/json;charset=utf-8"
      );
    });
  }

  const importBtn = document.getElementById("import-json-btn");
  const importInput = document.getElementById("import-json-input");
  if (importBtn && importInput) {
    importBtn.addEventListener("click", () => {
      importInput.value = "";
      importInput.click();
    });
    importInput.addEventListener("change", () => {
      const file = importInput.files && importInput.files[0];
      if (file) handleJsonImport(file);
    });
  }

  const clearBtn = document.getElementById("clear-data");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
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
    });
  }
}

initBranding();
bindEvents();
updateTimerUI();
render();
