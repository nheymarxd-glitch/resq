// Contenidos de la app ResQ. Las guías salen de la página web de ResQ (Canva).
// Para cambiar un texto, edítalo aquí: el chatbot, las guías y los juegos lo toman de este archivo.
window.RESQ_DATOS = {

  // ------------------------------------------------------------------ Guías por desastre
  guias: {
    sismos: {
      nombre: "Sismos",
      antes: [
        "Identifica las zonas seguras.",
        "Conoce las rutas de evacuación.",
        "Prepara una mochila para emergencias.",
        "Asegura los objetos que puedan caer.",
        "Participa en los simulacros.",
        "Ten un plan familiar de emergencia."
      ],
      notaAntes: "El IGP también recomienda conocer las zonas de seguridad y tener elementos básicos de emergencia disponibles.",
      durante: [
        "Mantén la calma.",
        "Aléjate de las ventanas y de los objetos que puedan caer.",
        "Protégete en una zona segura.",
        "Sigue las indicaciones de las autoridades.",
        "Evacúa cuando corresponda."
      ],
      despues: [
        "Revisa si hay personas que necesitan ayuda.",
        "Aléjate de las estructuras dañadas.",
        "Sigue la información oficial.",
        "Evacúa si las autoridades lo indican.",
        "Mantente atento a posibles réplicas."
      ]
    },
    inundaciones: {
      nombre: "Inundaciones",
      antes: [
        "Identifica las zonas inundables.",
        "Conoce las rutas de evacuación.",
        "Mantén libres los sistemas de drenaje cercanos.",
        "Prepara una mochila para emergencias.",
        "Infórmate sobre las alertas meteorológicas.",
        "Ten definido un lugar seguro."
      ],
      durante: [
        "Dirígete a una zona segura.",
        "Evita cruzar zonas con agua.",
        "Sigue las indicaciones de las autoridades.",
        "Mantente informado mediante fuentes oficiales.",
        "Si estás en una zona afectada, busca ayuda de un adulto o de los servicios de emergencia."
      ],
      despues: [
        "No ingreses a las zonas afectadas hasta que se indique que es seguro.",
        "Evita el contacto con agua potencialmente contaminada.",
        "Revisa tu vivienda con precaución.",
        "Informa sobre personas que necesiten ayuda.",
        "Sigue las indicaciones de las autoridades."
      ]
    },
    incendios: {
      nombre: "Incendios forestales",
      antes: [
        "Revisa las instalaciones eléctricas.",
        "No sobrecargues los enchufes.",
        "Mantén los materiales inflamables lejos de las fuentes de calor.",
        "Revisa que los equipos eléctricos estén en buen estado.",
        "No dejes la cocina encendida sin supervisión.",
        "Identifica las salidas y mantén despejadas las rutas de evacuación.",
        "No quemes basura ni rastrojos, sobre todo con viento o en temporada seca."
      ],
      durante: [
        "Si hay humo o fuego, aléjate y busca ayuda.",
        "Mantén la calma.",
        "Avisa a las personas que estén cerca.",
        "Evacúa por una ruta segura.",
        "No regreses al lugar afectado.",
        "Sigue las indicaciones de los servicios de emergencia."
      ],
      despues: [
        "No regreses hasta recibir autorización.",
        "Mantente alejado de las estructuras afectadas.",
        "Informa si alguien necesita ayuda.",
        "Sigue las indicaciones de las autoridades."
      ]
    },
    deslizamientos: {
      nombre: "Deslizamientos de tierra",
      senales: [
        "Pendientes pronunciadas.",
        "Lluvias intensas o prolongadas.",
        "Cambios en el terreno o en la vegetación.",
        "Grietas en terrenos o estructuras.",
        "Cambios anormales en el agua o en los drenajes."
      ],
      antes: [
        "Identifica las zonas de peligro.",
        "Conoce las rutas de evacuación.",
        "Mantente informado durante las lluvias intensas.",
        "Evita construir o permanecer en zonas de alto riesgo.",
        "Ten preparada una mochila de emergencia."
      ],
      durante: [
        "Si existe peligro de deslizamiento, aléjate de inmediato de la zona de riesgo.",
        "Mantén la calma.",
        "Aléjate de las quebradas y de las zonas inestables.",
        "Dirígete hacia una zona segura.",
        "Sigue las rutas de evacuación.",
        "Sigue las indicaciones de las autoridades."
      ],
      despues: [
        "No regreses de inmediato a la zona afectada.",
        "Mantente alejado de los terrenos inestables.",
        "Sigue las indicaciones oficiales.",
        "Informa sobre daños o personas que necesiten ayuda.",
        "Ten en cuenta que pueden producirse nuevos movimientos del terreno."
      ]
    }
  },

  mochila: [
    { item: "Agua" },
    { item: "Linterna" },
    { item: "Radio a pilas" },
    { item: "Botiquín" },
    { item: "Pilas" },
    { item: "Ropa" },
    { item: "Documentos importantes" },
    { item: "Alimentos no perecibles" }
  ],

  planFamiliar: [
    "Identifiquen las salidas y las zonas seguras de la casa.",
    "Conozcan las rutas de evacuación y manténganlas despejadas.",
    "Acuerden un punto de reunión fuera de la casa.",
    "Preparen juntos la mochila de emergencia.",
    "Practiquen en los simulacros."
  ],

  // Fuente: gob.pe, «Teléfonos de emergencia» (https://www.gob.pe/547).
  numeros: [
    { n: "105", quien: "Policía Nacional del Perú" },
    { n: "116", quien: "Bomberos" },
    { n: "106", quien: "SAMU (ambulancia)" },
    { n: "115", quien: "Defensa Civil (INDECI)" }
  ],

  // Fuente institucional de cada guía (cambio 04 del portafolio). Comprobadas el 30/11/2026:
  // las recomendaciones principales de cada guía coinciden con las de su fuente.
  fuentes: {
    igp: {
      institucion: "Instituto Geofísico del Perú (IGP)", sigla: "IGP",
      titulo: "Educando en la preparación ante terremotos y tsunamis", detalle: "Tavera, 2010, capítulo 8",
      url: "https://hdl.handle.net/20.500.12816/1055"
    },
    indeci: {
      institucion: "Instituto Nacional de Defensa Civil (INDECI)", sigla: "INDECI",
      titulo: "Recomendaciones ante peligros: lluvias intensas", detalle: "inundaciones, deslizamientos y huaicos",
      url: "https://portal.indeci.gob.pe/wp-content/uploads/2018/09/RECOMENDACIONES-PELIGROS-LLUVIA-INTENSA.pdf"
    },
    minedu: {
      institucion: "Ministerio de Educación (Minedu)", sigla: "Minedu",
      titulo: "Escuelas preparadas frente a incendios forestales: orientaciones para las familias",
      detalle: "2024, con recomendaciones de INDECI",
      url: "https://minedu.gob.pe/educacion-ambiental/pdf/2024/cartilla-forestal-familias.pdf"
    },
    gobpe: {
      institucion: "Plataforma del Estado Peruano (gob.pe)", sigla: "gob.pe",
      titulo: "Teléfonos de emergencia", detalle: "",
      url: "https://www.gob.pe/547"
    }
  },
  // ------------------------------------------------------------------ ResQ Pro (prototipo, ver LEEME.md)
  // Todo el contenido sale de los mismos documentos oficiales de «fuentes»: IGP (sismos), INDECI (lluvias, inundaciones y
  // deslizamientos) y Minedu (incendios forestales).
  pro: {
    precio: "US$ 3",
    visorRiesgo: { nombre: "SIGRID, visor de mapas del CENEPRED", url: "https://sigrid.cenepred.gob.pe/sigridv3/" }
  },

  guiasPro: {
    sismos: {
      antes: [
        "Identifica en cada habitación los lugares más seguros (muros principales, interior de los baños, mesas resistentes y arcos de puertas) y los más peligrosos (ventanas, libreros, espejos grandes, vitrinas y objetos que cuelgan).",
        "Aleja las camas de las ventanas, de las lámparas colgantes, de los espejos grandes y de los estantes pesados. Retira los objetos pesados de los estantes altos y fija a la pared los espejos y los cuadros.",
        "Deja una linterna y unos zapatos cerca de la cama para protegerte los pies de los vidrios rotos.",
        "Aprende dónde cerrar el gas, el agua y la electricidad, y deja en un lugar visible los teléfonos de bomberos, policía y hospitales."
      ],
      durante: [
        "Busca refugio bajo un escritorio o una mesa pesada. Si no tienes uno, ve a una esquina interior o a una puerta, lejos de las ventanas y los vidrios, y protégete la cabeza y la cara.",
        "Si se apagan las luces, usa una linterna de baterías. No uses velas, fósforos ni encendedores: si hay una fuga de gas, puede ocurrir una explosión.",
        "No uses los ascensores. Al aire libre, aléjate de los edificios y de los cables eléctricos y espera en un parque o en el centro de la calle hasta que pase el temblor.",
        "Si estás cocinando, apaga la cocina y busca refugio apenas sientas el temblor."
      ],
      despues: [
        "Revisa si hay heridos, pero no muevas bruscamente a las personas lesionadas o inconscientes, salvo que estén en peligro por cables eléctricos o paredes por caer.",
        "Si hueles gas: abre las ventanas, cierra la válvula principal, no enciendas ni apagues luces ni aparatos y sal al aire libre. Si hubo un corto circuito, apaga el interruptor principal; si se dañó una tubería de agua, cierra la toma principal.",
        "No vuelvas a entrar a una vivienda dañada hasta que se determine que no hay peligro y aléjate de las zonas afectadas para no dificultar el rescate.",
        "Reúnete con tu familia en el punto acordado. Si debes dejar la casa, coloca una nota en el lugar acordado y lleva tus documentos, los artículos de emergencia y las medicinas."
      ]
    },
    inundaciones: {
      antes: [
        "Identifica, junto con la Oficina de Defensa Civil, las rutas de evacuación hacia una zona alta, segura y alejada del cauce del río o de la quebrada.",
        "Protege y refuerza el techo de tu vivienda, revisa el tejado y la bajada de agua, y elimina lo que obstruya el paso del agua por el drenaje.",
        "Organízate con tus vecinos para vigilar de forma permanente el caudal del río y de las quebradas, y acuerden una alerta temprana con silbatos, campanas, alarmas, sirenas o altoparlantes.",
        "Ten a la mano una mochila de emergencia con agua, alimentos no perecibles, abrigo, linterna, radio a pilas y botiquín."
      ],
      durante: [
        "Aléjate de los cables de energía eléctrica y de las torres de alta tensión.",
        "Evita cruzar a pie los ríos que hayan aumentado su caudal.",
        "Mantente atento a las recomendaciones de la Oficina de Defensa Civil de tu localidad."
      ],
      despues: [
        "No regreses a la zona inundada hasta que las autoridades locales de Defensa Civil lo indiquen."
      ]
    },
    deslizamientos: {
      antes: [
        "Ubica, junto con la Oficina de Defensa Civil, las zonas seguras alejadas de los ríos, las quebradas y las laderas inestables, porque pueden presentarse deslizamientos y huaycos.",
        "Identifica las rutas de evacuación que te lleven a una zona alta, segura y alejada del cauce del río o de la quebrada.",
        "Organízate con tus vecinos para vigilar el caudal del río y de las quebradas durante las lluvias intensas y acuerden una alerta temprana (silbatos, campanas, alarmas o altoparlantes).",
        "Practica simulacros de evacuación ante huaicos e inundaciones."
      ],
      durante: [
        "Aléjate de los cables de energía eléctrica y de las torres de alta tensión.",
        "Mantente atento a las recomendaciones de la Oficina de Defensa Civil de tu localidad."
      ]
    },
    incendios: {
      antes: [
        "No arrojes basura, materiales inflamables ni objetos encendidos (colillas, fósforos o papeles) al campo, a las carreteras ni a los caminos.",
        "Evita quemar basura o encender fuego al aire libre, sobre todo cerca de pastizales, terrenos con vegetación o bosques, y más aún en épocas de sequía.",
        "Si debes hacer una fogata, hazla lejos de los árboles, del pasto y de otros materiales combustibles; delimita el fuego con arena o piedras y ten a mano arena, tierra o agua. Apágala por completo antes de irte.",
        "Si ves a personas que hacen actividades peligrosas o un incendio que empieza, avisa de inmediato a los Bomberos (116), a Defensa Civil o a la Policía (105). No supongas que alguien ya lo reportó."
      ],
      durante: [
        "Mantén la calma y evacúa a un área libre y segura, en dirección opuesta al humo. No intentes apagar el fuego por tu cuenta si no conoces los procedimientos.",
        "Protégete la nariz y la boca con una mascarilla o con un trapo húmedo. No intentes cruzar las llamas ni camines por superficies calientes.",
        "Presta atención al comportamiento del fuego y del viento: el fuego puede cambiar rápido de dirección. Respeta las indicaciones de los bomberos.",
        "Si vas en un vehículo y cruzas un sector con humo, reduce la velocidad o detente, mantén las luces encendidas y no continúes si el humo es denso.",
        "Si no pudiste evacuar y el incendio está cerca, llama a los Bomberos (116), a la Policía (105) o a Defensa Civil, indica tu ubicación y explica las condiciones del incendio."
      ]
    }
  },

  quizPro: [
    { tema: "sismos", q: "Estás preparando tu casa para un sismo. ¿Cuál de estos lugares es el más peligroso para dormir o quedarte?",
      o: ["Junto a ventanas, espejos grandes, libreros o vitrinas",
          "Debajo de una mesa resistente",
          "En una esquina interior de la habitación",
          "Cerca de un muro principal"],
      e: "Según el IGP, los lugares de mayor peligro de la vivienda son las ventanas, los libreros, los espejos grandes, las vitrinas y los objetos que cuelgan." },
    { tema: "sismos", q: "Durante un sismo se apagan las luces. ¿Qué usas para iluminar?",
      o: ["Una linterna de baterías",
          "Una vela",
          "Fósforos",
          "Un encendedor"],
      e: "El IGP indica usar linterna y no velas, fósforos ni encendedores, porque una fuga de gas podría causar una explosión." },
    { tema: "sismos", q: "Estás en la calle cuando empieza un sismo fuerte. ¿Qué haces?",
      o: ["Te alejas de los edificios y de los cables eléctricos y esperas en un parque o en el centro de la calle",
          "Te quedas junto a las paredes exteriores de un edificio",
          "Te paras frente a la puerta de salida de un edificio",
          "Te metes debajo de un cable eléctrico para cubrirte"],
      e: "Según el IGP, los lugares más peligrosos son frente a las puertas de salida y junto a las paredes exteriores de los edificios, por los objetos que caen." },
    { tema: "sismos", q: "Después de un sismo hueles gas en tu casa. ¿Qué haces?",
      o: ["Abres las ventanas, cierras la válvula principal, no enciendes ni apagas luces y sales al aire libre",
          "Enciendes la luz para buscar la fuga",
          "Enciendes un fósforo para ver de dónde sale",
          "Te quedas dentro y esperas a que se pase el olor"],
      e: "El IGP indica abrir las ventanas, cerrar la válvula principal del gas, no encender ni apagar artefactos ni luces y salir al aire libre." },
    { tema: "sismos", q: "Después del sismo ves a una persona herida. ¿Qué haces primero?",
      o: ["Compruebas si necesita ayuda y no la mueves bruscamente, salvo que esté en peligro por cables eléctricos o paredes por caer",
          "La levantas rápido y la sacas corriendo",
          "La dejas sola y sigues de largo",
          "Le das de beber para que se recupere"],
      e: "El IGP advierte que las lesiones internas no siempre se ven y que mover bruscamente a un herido puede ponerlo en peligro; solo se lo mueve si corre un riesgo grave." },
    { tema: "inundaciones", q: "Se acerca la temporada de lluvias intensas. ¿Qué haces con el techo y el drenaje de tu casa?",
      o: ["Proteges y refuerzas el techo, revisas el tejado y la bajada de agua, y quitas lo que obstruya el drenaje",
          "Tapas las canaletas para que no entre basura",
          "Dejas la basura acumulada junto al desagüe",
          "No haces nada hasta que llueva"],
      e: "INDECI recomienda proteger y reforzar el techo, revisar el tejado y la bajada de agua y eliminar toda acumulación que obstruya el drenaje." },
    { tema: "inundaciones", q: "¿Qué rutas de evacuación conviene identificar ante lluvias intensas?",
      o: ["Las que llevan a una zona alta, segura y alejada del cauce del río o de la quebrada",
          "Las que bajan hacia el cauce del río",
          "Las que pasan por el puente del río",
          "Las más cortas, aunque pasen por zonas bajas"],
      e: "INDECI indica identificar rutas que te dirijan a una zona alta, segura y alejada del cauce del río o de la quebrada." },
    { tema: "inundaciones", q: "Un río de tu zona aumentó su caudal. ¿Qué haces?",
      o: ["Evitas cruzarlo a pie y no regresas a la zona inundada hasta que Defensa Civil lo indique",
          "Lo cruzas rápido a pie, mientras puedas",
          "Te acercas a la orilla para ver cuánto sube",
          "Regresas a casa apenas baja un poco"],
      e: "INDECI recomienda evitar cruzar a pie los ríos que aumentaron su caudal y no regresar a la zona inundada hasta que las autoridades de Defensa Civil lo indiquen." },
    { tema: "deslizamientos", q: "¿Dónde conviene ubicar las zonas seguras ante lluvias intensas?",
      o: ["Alejadas de los ríos, las quebradas y las laderas inestables",
          "Al pie de una ladera con grietas",
          "Dentro de una quebrada seca",
          "A la orilla del río, para ver el nivel del agua"],
      e: "INDECI indica ubicar las zonas seguras lejos de ríos, quebradas y laderas inestables, porque pueden presentarse deslizamientos y huaycos." },
    { tema: "incendios", q: "Vas a hacer una fogata en el campo. ¿Cómo lo haces de forma más segura?",
      o: ["Lejos de árboles y pasto, delimitada con arena o piedras, con agua a mano y la apagas bien al irte",
          "Junto a unos arbustos secos para que prenda rápido",
          "Sin delimitarla, para que dé más calor",
          "La dejas encendida para que se apague sola"],
      e: "El Minedu recomienda hacer la fogata lejos de árboles, pasto y combustibles, delimitar el fuego con arena o piedras, tener a mano arena, tierra o agua y apagarla correctamente." },
    { tema: "incendios", q: "Hay un incendio forestal cerca y sientes humo. ¿Qué haces?",
      o: ["Mantienes la calma y evacúas a un área libre y segura, en dirección opuesta al humo, protegiéndote la nariz y la boca",
          "Corres hacia el humo para ayudar a apagarlo",
          "Cruzas las llamas para salir más rápido",
          "Esperas en casa sin avisar a nadie"],
      e: "Según el Minedu, hay que evacuar a un área libre y segura en dirección opuesta al humo, protegerse la nariz y la boca y no intentar apagar el fuego sin conocer los procedimientos." },
    { tema: "incendios", q: "Vas en un vehículo y cruzas un sector con mucho humo de un incendio forestal. ¿Qué haces?",
      o: ["Reduces la velocidad o te detienes, mantienes las luces encendidas y no sigues si el humo es denso",
          "Aceleras para salir pronto del humo",
          "Apagas las luces para no llamar la atención",
          "Sigues a la misma velocidad sin mirar"],
      e: "El Minedu indica reducir la velocidad o detenerse, mantener siempre las luces encendidas y no continuar el viaje si hay humo denso." }
  ],

  fuenteDe: {
    sismos: "igp", inundaciones: "indeci", incendios: "minedu", deslizamientos: "indeci",
    mochila: "indeci", plan: "igp", numeros: "gobpe"
  },

  // Temas que no están en la web de ResQ pero sobre los que preguntan las personas (encuesta del 24/11/2026).
  vientos: [
    "Refúgiate dentro de una construcción firme y aléjate de las ventanas.",
    "Si estás afuera, aléjate de árboles, postes, cables eléctricos y techos sueltos.",
    "Antes de la temporada de lluvias, asegura los techos y los objetos que el viento pueda levantar.",
    "Sigue las alertas del SENAMHI y las indicaciones de las autoridades."
  ],
  tsunami: [
    "San Martín no tiene costa, así que aquí no hay tsunamis.",
    "Si estás en la costa y sientes un sismo fuerte, aléjate de la playa hacia una zona alta sin esperar la alerta.",
    "Sigue las rutas de evacuación y las indicaciones de las autoridades."
  ],

  // ------------------------------------------------------------------ Quiz
  // La primera opción de cada pregunta es la correcta; la app las mezcla al mostrarlas.
  quiz: [
    { tema: "sismos", q: "Estás en tu casa y empieza a temblar fuerte. ¿Qué haces primero?",
      o: ["Mantienes la calma, te alejas de las ventanas y te proteges en una zona segura",
          "Corres hacia la ventana para ver qué pasa afuera",
          "Te quedas junto a un ropero alto para sujetarlo",
          "Bajas por las escaleras corriendo aunque se mueva todo"],
      e: "Durante un sismo, lo primero es mantener la calma, alejarte de las ventanas y de los objetos que puedan caer y protegerte en una zona segura." },
    { tema: "sismos", q: "Tu familia quiere prepararse antes de un sismo. ¿Cuál de estas acciones ayuda más?",
      o: ["Identificar las zonas seguras, conocer las rutas de evacuación y tener un plan familiar",
          "Esperar a que suene la alerta para decidir qué hacer",
          "Guardar objetos pesados en la parte alta de los muebles",
          "Evitar participar en los simulacros"],
      e: "Antes de un sismo conviene identificar las zonas seguras, conocer las rutas de evacuación, asegurar los objetos que puedan caer, participar en simulacros y tener un plan familiar." },
    { tema: "sismos", q: "Ya pasó el sismo. ¿Qué es lo más prudente?",
      o: ["Revisar si alguien necesita ayuda, alejarte de las estructuras dañadas y estar atento a las réplicas",
          "Entrar de inmediato a una casa agrietada para sacar tus cosas",
          "Creer cualquier mensaje que llegue por redes sociales",
          "Volver a la normalidad: ya no puede temblar otra vez"],
      e: "Después de un sismo se revisa si hay personas que necesitan ayuda, se evita entrar a estructuras dañadas, se sigue la información oficial y se está atento a posibles réplicas." },
    { tema: "sismos", q: "Suena la alarma del simulacro en el colegio. ¿Qué haces?",
      o: ["Sigues con calma las indicaciones y la ruta de evacuación hacia la zona segura",
          "Te escondes en el baño hasta que pase",
          "Corres empujando a tus compañeros para salir primero",
          "Te quedas en el aula terminando la tarea"],
      e: "Los simulacros sirven para practicar: se siguen las indicaciones y las rutas de evacuación con calma, como se haría en un sismo real." },
    { tema: "inundaciones", q: "Llueve mucho y la calle frente a tu casa empieza a llenarse de agua. ¿Qué haces?",
      o: ["Te diriges a una zona segura y alta, sin cruzar zonas con agua",
          "Cruzas la corriente caminando porque parece poco profunda",
          "Cruzas en carro o moto para llegar más rápido",
          "Te quedas en el primer piso esperando que baje el agua"],
      e: "Durante una inundación hay que alejarse del agua, dirigirse a una zona segura y evitar cruzar zonas inundadas: incluso poca agua en movimiento puede arrastrar a una persona." },
    { tema: "inundaciones", q: "¿Qué ayuda a prepararse antes de la temporada de lluvias?",
      o: ["Saber qué zonas se inundan, mantener libres los drenajes y estar atento a las alertas meteorológicas",
          "Arrojar basura en las canaletas para que no entre agua",
          "Construir la casa más cerca del río",
          "No preparar nada porque las lluvias son normales"],
      e: "Antes de una inundación conviene identificar las zonas inundables, conocer las rutas de evacuación, mantener libres los drenajes, preparar la mochila e informarse sobre las alertas meteorológicas." },
    { tema: "inundaciones", q: "El agua ya bajó. ¿Qué haces al regresar?",
      o: ["Regresas solo cuando indiquen que es seguro y evitas el contacto con el agua estancada",
          "Juegas o te bañas en el agua acumulada",
          "Regresas apenas deja de llover, sin esperar ningún aviso",
          "Bebes el agua del caño sin hervirla"],
      e: "Después de una inundación se regresa solo cuando es seguro, se evita el agua potencialmente contaminada y se revisa la vivienda con precaución." },
    { tema: "incendios", q: "Ves humo y fuego cerca de una chacra. ¿Qué haces?",
      o: ["Te alejas, avisas a las personas cercanas y pides ayuda a los servicios de emergencia",
          "Te acercas para grabar un video",
          "Intentas apagarlo solo con un balde",
          "Regresas a tu casa por el camino donde está el humo"],
      e: "Si hay humo o fuego, lo primero es alejarse, mantener la calma, avisar a las personas cercanas, evacuar por una ruta segura y buscar ayuda." },
    { tema: "incendios", q: "¿Cuál de estas acciones previene incendios en casa y en el campo?",
      o: ["Mantener los materiales inflamables lejos del calor y no dejar la cocina encendida sin supervisión",
          "Quemar basura o rastrojos en días de mucho viento",
          "Sobrecargar un enchufe con muchos aparatos",
          "Dejar velas encendidas al salir de casa"],
      e: "Para prevenir incendios hay que revisar las instalaciones eléctricas, no sobrecargar los enchufes, alejar los materiales inflamables del calor, no dejar la cocina encendida sin supervisión y no quemar basura ni rastrojos." },
    { tema: "incendios", q: "Ves un incendio cerca de tu casa. ¿A qué número llamas en el Perú?",
      o: ["116, Bomberos", "113, Infosalud", "100, Línea 100", "110, Policía de Carreteras"],
      e: "Para un incendio se llama al 116 (Bomberos). Otros números de emergencia: 105 Policía, 106 SAMU y 115 Defensa Civil." },
    { tema: "deslizamientos", q: "Tras varios días de lluvia ves grietas nuevas en el terreno y el agua de la quebrada se pone turbia. ¿Qué significan?",
      o: ["Pueden ser señales de un deslizamiento: hay que alejarse de la zona y avisar",
          "Son normales y no hay que hacer nada",
          "Indican que es un buen momento para acercarse a mirar",
          "Solo importan si ya cayó una casa"],
      e: "Las grietas en el terreno, los cambios en la vegetación y los cambios anormales en el agua o los drenajes, sobre todo con lluvias intensas, pueden anunciar un deslizamiento." },
    { tema: "deslizamientos", q: "Hay peligro de deslizamiento en tu zona. ¿Qué haces?",
      o: ["Te alejas de las quebradas y de las zonas inestables y sigues las rutas de evacuación",
          "Te refugias al pie del cerro",
          "Te quedas cerca del cauce de la quebrada",
          "Regresas a la zona apenas para la lluvia"],
      e: "Si existe peligro de deslizamiento, hay que alejarse de inmediato de la zona de riesgo, de las quebradas y de los terrenos inestables, e ir a una zona segura." },
    { tema: "deslizamientos", q: "Tu familia vive al pie de un cerro y llueve fuerte varios días. ¿Qué conviene hacer?",
      o: ["Mantenerse informados y conocer la ruta de evacuación hacia una zona segura",
          "Excavar al pie del cerro para ampliar la casa",
          "Dormir tranquilos porque nunca pasó nada",
          "Esperar a ver el derrumbe para recién salir"],
      e: "Con lluvias intensas hay que mantenerse informado, conocer las rutas de evacuación y evitar permanecer en zonas de alto riesgo." },
    { tema: "mochila", q: "¿Cuál de estos grupos va en la mochila de emergencia?",
      o: ["Agua, linterna, radio, botiquín, pilas, ropa, documentos importantes y alimentos no perecibles",
          "Juguetes, adornos y aparatos que necesitan enchufe",
          "Comida que se malogra rápido y bebidas en botella de vidrio",
          "Solo el celular, porque tiene todo"],
      e: "La mochila de emergencia lleva agua, linterna, radio, botiquín, pilas, ropa, documentos importantes y alimentos no perecibles." },
    { tema: "mochila", q: "¿Por qué se recomienda llevar una radio a pilas en la mochila?",
      o: ["Porque puede cortarse la luz o la señal del celular, y la radio permite seguir la información oficial",
          "Porque sirve para escuchar música durante la evacuación",
          "Porque reemplaza a la linterna",
          "No se recomienda: ocupa espacio"],
      e: "En una emergencia pueden fallar la electricidad y el celular; la radio a pilas permite seguir las indicaciones de las autoridades." },
    { tema: "mochila", q: "¿Para qué sirve un plan familiar de emergencia?",
      o: ["Para que todos sepan las salidas, las rutas de evacuación y dónde reunirse",
          "Para decidir quién se lleva el televisor",
          "Solo sirve para las empresas y los colegios",
          "Para no tener que preparar la mochila"],
      e: "El plan familiar ayuda a que cada integrante sepa qué hacer: salidas, rutas de evacuación despejadas, zonas seguras y un punto de reunión." }
  ],

  // ------------------------------------------------------------------ Juego: Arma tu mochila
  mochilaJuego: {
    correctos: [
      { item: "Agua" }, { item: "Linterna" }, { item: "Radio a pilas" },
      { item: "Botiquín" }, { item: "Pilas" }, { item: "Ropa" },
      { item: "Documentos importantes" }, { item: "Alimentos no perecibles" }
    ],
    trampas: [
      { item: "Consola de videojuegos", por: "necesita electricidad y no te ayuda a protegerte." },
      { item: "Televisor", por: "pesa mucho y necesita electricidad." },
      { item: "Helado", por: "se malogra rápido: los alimentos deben ser no perecibles." },
      { item: "Pelota", por: "ocupa el espacio que necesitas para lo esencial." },
      { item: "Cuadro decorativo", por: "no sirve en una emergencia." },
      { item: "Maquillaje", por: "no es necesario en una emergencia." },
      { item: "Guitarra", por: "ocupa mucho espacio y pesa." },
      { item: "Plancha de ropa", por: "necesita electricidad y no sirve en una emergencia." }
    ],
    segundos: 40
  },

  // ------------------------------------------------------------------ Juego: ¿Antes, durante o después?
  fases: [
    { t: "sismos", f: "antes", x: "Identifica las zonas seguras de tu casa" },
    { t: "sismos", f: "antes", x: "Asegura los objetos que puedan caer" },
    { t: "sismos", f: "antes", x: "Participa en los simulacros" },
    { t: "sismos", f: "durante", x: "Mantén la calma y aléjate de las ventanas" },
    { t: "sismos", f: "durante", x: "Protégete en una zona segura mientras tiembla" },
    { t: "sismos", f: "despues", x: "Revisa si hay personas que necesitan ayuda" },
    { t: "sismos", f: "despues", x: "Aléjate de las estructuras dañadas" },
    { t: "sismos", f: "despues", x: "Mantente atento a las réplicas" },
    { t: "inundaciones", f: "antes", x: "Identifica las zonas que se inundan" },
    { t: "inundaciones", f: "antes", x: "Mantén libres los drenajes cercanos" },
    { t: "inundaciones", f: "antes", x: "Infórmate sobre las alertas meteorológicas" },
    { t: "inundaciones", f: "durante", x: "Dirígete a una zona segura y alta" },
    { t: "inundaciones", f: "durante", x: "Evita cruzar zonas con agua" },
    { t: "inundaciones", f: "despues", x: "No regreses hasta que indiquen que es seguro" },
    { t: "inundaciones", f: "despues", x: "Evita el contacto con el agua estancada" },
    { t: "inundaciones", f: "despues", x: "Revisa tu vivienda con precaución" },
    { t: "incendios", f: "antes", x: "Revisa las instalaciones eléctricas" },
    { t: "incendios", f: "antes", x: "No sobrecargues los enchufes" },
    { t: "incendios", f: "antes", x: "Mantén lo inflamable lejos del calor" },
    { t: "incendios", f: "durante", x: "Si hay humo o fuego, aléjate y busca ayuda" },
    { t: "incendios", f: "durante", x: "Avisa a las personas que estén cerca" },
    { t: "incendios", f: "despues", x: "No regreses hasta recibir autorización" },
    { t: "incendios", f: "despues", x: "Mantente lejos de las estructuras afectadas" },
    { t: "deslizamientos", f: "antes", x: "Evita construir en zonas de alto riesgo" },
    { t: "deslizamientos", f: "antes", x: "Identifica las zonas de peligro" },
    { t: "deslizamientos", f: "durante", x: "Aléjate de inmediato de la zona de riesgo" },
    { t: "deslizamientos", f: "durante", x: "Aléjate de las quebradas y los terrenos inestables" },
    { t: "deslizamientos", f: "despues", x: "No regreses de inmediato a la zona afectada" },
    { t: "deslizamientos", f: "despues", x: "Ten en cuenta que el terreno puede volver a moverse" }
  ],

  // ------------------------------------------------------------------ Juego: Verdadero o falso contrarreloj
  vf: [
    { x: "Durante un sismo conviene alejarse de las ventanas.", v: true, e: "Las ventanas y los objetos que pueden caer son un peligro durante un sismo." },
    { x: "Si el agua de la calle no parece profunda, se puede cruzar sin peligro.", v: false, e: "Incluso poca agua en movimiento puede arrastrar a una persona: evita cruzar zonas con agua." },
    { x: "En la mochila de emergencia deben ir los documentos importantes.", v: true, e: "Los documentos importantes son parte de la mochila de emergencia." },
    { x: "Después de un sismo ya no puede volver a temblar.", v: false, e: "Pueden ocurrir réplicas: mantente atento." },
    { x: "Las grietas nuevas en el terreno pueden anunciar un deslizamiento.", v: true, e: "Las grietas en terrenos o estructuras son una señal de alerta." },
    { x: "Quemar basura en días de viento no tiene riesgo.", v: false, e: "Las quemas con viento pueden iniciar un incendio forestal." },
    { x: "Participar en simulacros ayuda a prepararse para un sismo.", v: true, e: "Los simulacros permiten practicar las rutas de evacuación." },
    { x: "Después de una inundación, el agua estancada es segura para jugar o bañarse.", v: false, e: "El agua estancada puede estar contaminada: evita el contacto." },
    { x: "En una emergencia hay que seguir la información de fuentes oficiales.", v: true, e: "Las fuentes oficiales dan indicaciones confiables; los rumores pueden confundir." },
    { x: "La linterna y las pilas forman parte de la mochila de emergencia.", v: true, e: "Sirven si se corta la luz." },
    { x: "Si hay humo cerca, lo mejor es acercarse para ver qué pasa.", v: false, e: "Si hay humo o fuego, aléjate y busca ayuda." },
    { x: "Mantener libres los drenajes ayuda a prevenir inundaciones.", v: true, e: "Los drenajes tapados hacen que el agua se acumule." },
    { x: "Durante un deslizamiento conviene refugiarse al pie del cerro.", v: false, e: "Hay que alejarse de las quebradas y de los terrenos inestables." },
    { x: "Sobrecargar los enchufes puede causar un incendio.", v: true, e: "Por eso no se deben sobrecargar los enchufes." },
    { x: "Después de un incendio se puede volver a casa sin esperar autorización.", v: false, e: "No regreses hasta recibir autorización." },
    { x: "Los alimentos de la mochila deben ser no perecibles.", v: true, e: "Así duran sin malograrse hasta que los necesites." },
    { x: "Durante una inundación es mejor quedarse en el primer piso hasta que baje el agua.", v: false, e: "Hay que dirigirse a una zona segura y alta." },
    { x: "Asegurar los objetos que pueden caer es una medida para antes del sismo.", v: true, e: "Se hace antes, para que no caigan cuando tiemble." },
    { x: "Las lluvias intensas o prolongadas aumentan el riesgo de deslizamientos.", v: true, e: "Las lluvias intensas son una de las señales de alerta." },
    { x: "En el Perú, para avisar de un incendio se llama al 116.", v: true, e: "El 116 es el número de los Bomberos." },
    { x: "Si un sismo te sorprende, lo primero es correr sin rumbo.", v: false, e: "Lo primero es mantener la calma y protegerte en una zona segura." },
    { x: "Una radio a pilas sirve si se corta la luz o la señal del celular.", v: true, e: "Permite seguir la información oficial." },
    { x: "Construir cerca de las quebradas reduce el riesgo de deslizamientos.", v: false, e: "Hay que evitar construir o permanecer en zonas de alto riesgo." },
    { x: "Un plan familiar incluye acordar un punto de reunión.", v: true, e: "Así la familia sabe dónde encontrarse después de evacuar." }
  ],
  vfSegundos: 60,

  // ------------------------------------------------------------------ Juego: Memoria
  memoria: [
    { a: "Sismo", b: "Protégete lejos de las ventanas" },
    { a: "Inundación", b: "No cruces zonas con agua" },
    { a: "Deslizamiento", b: "Aléjate de las quebradas" },
    { a: "Incendio", b: "Aléjate del humo y avisa" },
    { a: "Mochila", b: "Agua, linterna y botiquín" },
    { a: "Plan familiar", b: "Salidas y punto de reunión" }
  ]
};
