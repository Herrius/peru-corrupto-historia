/* Casos de corrupción en el Perú (1532–2025) — 20 casos
 *
 * Campos:
 *   id, year, title, era, type
 *   summary  → array de párrafos para el VISTAZO (en la página)
 *   media    → 1-3 placeholders para la columna derecha del vistazo
 *   inline?  → 1 placeholder dentro de la columna central
 *
 *   extended → array de párrafos para el PANEL DE DETALLE (placeholder, reemplazar)
 *   facts    → array {label, value} para el PANEL (placeholder)
 *   actors   → array de strings para el PANEL (placeholder)
 *   sources  → array de strings para el PANEL (placeholder)
 *
 * REEMPLAZA "extended", "facts", "actors", "sources" con tu contenido real.
 * Lo demás puede quedarse como está o también editarse.
 */
window.CORRUPCION_DATA = [
  {
    id: "toledo-1581",
    year: 1581,
    title: "Toledo y el repartimiento de indios",
    era: "Virreinato",
    type: "Cargos vendibles",
    summary: [
      "En 1581, el virrey Francisco de Toledo terminó de organizar el Perú colonial con un sistema que iba a marcar al país por siglos. Obligó a los pueblos indígenas a trabajar en las minas (la mita), inventó un impuesto que solo pagaban los nativos (el tributo) y puso a un funcionario en cada zona para cobrarlos: el corregidor.",
      "El truco estaba en el sueldo del corregidor: era bajo a propósito. La Corona daba por sentado que el funcionario iba a 'complementar' lo que ganaba quedándose con parte del dinero recaudado. Doscientos años después, cuando el científico Antonio de Ulloa fue a denunciar el robo, encontró el sistema intacto. Hoy los historiadores lo señalan como el origen de la corrupción peruana."
    ],
    inline: {
      kind: "document",
      label: "Leyes de Indias · 1681",
      caption: "Frontispicio de la Recopilación de Leyes de Indias (1681). El derecho colonial codificó el sistema de Toledo: mita, tributo, corregidor. Grabado anónimo, dominio público.",
      src: "uploads/toledo-leyes-indias-1681.jpg",
      alt: "Frontispicio alegórico de la Recopilación de Leyes de los Reynos de las Indias, 1681, con columnas de Hércules y escudo Habsburgo"
    },
    media: [
      {
        kind: "portrait",
        label: "Virrey F. de Toledo",
        caption: "Francisco de Toledo, V virrey del Perú (1569–1581). Diseñó el sistema mita–tributo–corregidor que duró 200 años. Óleo anónimo, siglo XVI · Museo Nacional de Antropología del Perú.",
        src: "uploads/toledo-virrey-retrato.jpg",
        alt: "Retrato del virrey Francisco Álvarez de Toledo, óleo anónimo del siglo XVI"
      },
      {
        kind: "photo",
        label: "Virgen del Cerro · 1720",
        caption: "La Virgen del Cerro de Potosí (1720). La montaña que devora indígenas también es Virgen María. Sincretismo andino al servicio del extractivismo. Anónimo cusqueño · Museo Nacional de Arte, La Paz.",
        src: "uploads/toledo-virgen-cerro-potosi-1720.jpg",
        alt: "La Virgen del Cerro de Potosí, pintura andina anónima de 1720, con la montaña antropomorfizada como cuerpo de la Virgen María"
      }
    ],
    extended: [
      "Toledo llegó al Perú en 1569 con una misión clara desde España: sacar la mayor cantidad de plata posible del Cerro Rico de Potosí. Para eso necesitaba dos cosas —muchísima mano de obra y gente que cobrara impuestos en cada pueblo— y diseñó dos instituciones para resolverlo. La mita: cada comunidad indígena debía mandar, por turnos, un número fijo de hombres a trabajar en las minas casi sin paga y en condiciones que mataban a muchos. Y el corregidor: un español puesto a cargo de varios pueblos indígenas, con poder de policía, juez y cobrador de impuestos al mismo tiempo.",
      "¿Por qué este sistema se corrompía tanto? Porque el corregidor recibía un sueldo mínimo de la Corona —España no quería gastar más— pero al mismo tiempo se le permitía 'hacer negocios' en su jurisdicción. Eso significaba en la práctica: cobrar impuestos a más indígenas de los que oficialmente reportaba y quedarse con la diferencia; obligar a las comunidades a comprarle mercancías que él traía, a precios inflados; pagar al juez que llegaba a auditarlo al final del cargo para que no encontrara nada raro. El cronista indígena Felipe Guamán Poma de Ayala ya lo denunciaba en 1615 con dibujos. El sargento Juan de Aponte lo describió en 1622. Los marinos Jorge Juan y Antonio de Ulloa escribieron en 1748 un informe secreto al rey con nombres, fechas y cifras. España lo leyó… y no hizo casi nada.",
      "El sistema duró tres siglos. La rebelión de Túpac Amaru II en 1780 lo atacó de frente; España lo intentó reformar en 1784 reemplazando los corregidores por 'intendentes' y abolió la venta de cargos en 1812. Pero los nuevos funcionarios reprodujeron los mismos vicios. Cuando el Perú se independizó en 1821, heredó un Estado donde tener un puesto público se entendía culturalmente como una oportunidad para enriquecerse. Los presidentes cambiaron, los virreyes desaparecieron, pero esa idea sobrevivió a todos. Los cálculos del historiador Alfonso Quiroz son brutales: en algunas décadas coloniales (1700-1719), el equivalente al 88% del dinero que gastaba el gobierno se perdía en corrupción."
    ],
    facts: [
      { label: "Período activo",          value: "1573 — 1812 (venta de oficios)" },
      { label: "Instituciones creadas",   value: "Mita minera, corregimiento, tributo indígena" },
      { label: "Pico de costo histórico", value: "≈ 88% del gasto público (1700-1719)" },
      { label: "Abolición formal",        value: "Corregimientos: 1784 · Venalidad: 1812" }
    ],
    actors: [
      "Francisco de Toledo (V virrey, arquitecto del sistema)",
      "Corregidores de indios (operadores locales)",
      "Caciques regionales (intermediarios cómplices)",
      "Felipe Guamán Poma de Ayala (primer denunciante, c. 1615)",
      "Juan de Aponte (memorial al rey, 1622)",
      "Antonio de Ulloa y Jorge Juan (Discurso y reflexiones políticas, 1748-49)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, IEP, 3ª ed. 2019, cap. 1.",
      "Juan, J. y Ulloa, A. — Discurso y reflexiones políticas (1748-49) / Noticias secretas de América (Londres, 1826).",
      "Guamán Poma de Ayala, F. — Nueva corónica y buen gobierno (c. 1615).",
      "Aponte, J. de — Representación al rey sobre la reformación del Perú (1622)."
    ],
    parallel: {
      headline: "Mochasueldos y 'Los Niños' en el Congreso",
      period: "2021 — 2024",
      body: [
        "El corregidor colonial tenía un truco simple: el sueldo oficial era bajo, pero el cargo le daba acceso a dinero del Estado que podía 'manejar' como si fuera propio. Hoy ese truco se llama mochasueldo. Entre 2022 y 2024 se descubrió que docenas de congresistas peruanos exigían a sus propios trabajadores devolverles entre el 30% y el 50% del sueldo cada mes; si no aceptaban, perdían el puesto. La Fiscalía investigó a más de 25 congresistas, entre ellos María Cordero (ya condenada), Magaly Ruiz y Rosselli Amuruz.",
        "El otro caso paralelo se llamó 'Los Niños': un grupo de congresistas que votaba en bloque a favor del gobierno de Pedro Castillo a cambio de que les dejaran nombrar a sus amigos en ministerios. La mecánica de fondo es la misma que la del corregidor: usar el puesto público como negocio privado. Lo que cambia en 493 años son las herramientas —antes barras de plata, hoy transferencias bancarias— y la velocidad de la denuncia, porque ahora todo se filma con celular. Lo que no cambia es el archivo final: la mayoría de los casos avanza lento, las sanciones rara vez llegan a los jefes del esquema, y el siguiente congreso encuentra el sistema intacto."
      ],
      sources: [
        "Fiscalía de la Nación — Carpetas fiscales caso 'Mochasueldos', 2022-2024.",
        "Comisión de Ética del Congreso — Informes sobre María Cordero, Magaly Ruiz, Rosselli Amuruz, Jorge Flores Ancachi.",
        "IDL-Reporteros y Sudaca — Reportajes 'Los Niños' (2022-2023)."
      ]
    }
  },
  {
    id: "castelldosrius-1707",
    year: 1707,
    title: "Castelldosrius y los 100 millones en plata francesa",
    era: "Virreinato",
    type: "Captura del Estado",
    summary: [
      "Castelldosrius llegó al Perú en 1707 quebrado. Había perdido sus tierras en Barcelona durante una guerra europea y necesitaba recuperar dinero rápido. Le ayudó que llegaba como virrey —el cargo más alto del Perú colonial— y que España estaba aliada con Francia. Esa alianza significaba que barcos franceses podían entrar a los puertos peruanos. Algunos pagaban impuestos. Otros, los que él protegía, no.",
      "En tres años, Castelldosrius armó la red de contrabando francés más grande del Pacífico de aquella época. Su asesor cobraba el 25% de cada cargamento ilegal —solo en tres barcos, tres millones de pesos. Madrid lo separó del cargo en 1709, algo casi sin precedentes para un virrey. Pero ya era tarde: el cálculo final fue que en diez años los franceses se habían llevado cien millones de pesos en plata peruana."
    ],
    media: [
      {
        kind: "portrait",
        label: "Castelldosrius · 1707",
        caption: "Manuel de Oms y de Santa Pau, I marqués de Castelldosrius (1651–1710). Llegó al Perú quebrado y en dos años montó la red de contrabando francés más grande del Pacífico. Retrato anónimo s.XVIII.",
        src: "uploads/castelldosrius-virrey-retrato.jpg",
        alt: "Retrato del marqués de Castelldosrius, virrey del Perú entre 1707 y 1710"
      },
      {
        kind: "document",
        bgMode: "paper",
        label: "Frézier · París, 1716",
        caption: "Portada de la 'Relation du voyage de la Mer du Sud' de Amédée-François Frézier, ingeniero militar enviado por Luis XIV a espiar los puertos peruanos (1712–1714). Dedicado al Duque de Orleans, Regente de Francia. París, 1716 — el manual del contrabando del que Castelldosrius cobraba el 25%.",
        src: "uploads/castelldosrius-frezier-relation-1716.webp",
        alt: "Portada del libro 'Relation du voyage de la Mer du Sud aux côtes du Chily et du Pérou' de Amédée-François Frézier, París 1716"
      }
    ],
    extended: [
      "Felipe V, el primer rey Borbón de España, nombró a Castelldosrius virrey en 1702 como recompensa por su trabajo como embajador en Francia. Pero el viaje al Perú se demoró cuatro años por la guerra naval contra Inglaterra. Durante esa espera, Castelldosrius lo perdió casi todo: sus tierras en Barcelona cayeron en manos del enemigo, sus deudas crecieron y para cuando por fin se embarcó en 1706, viajaba acompañado de una corte enorme —familiares, sirvientes y dependientes franceses— que iba a tener que mantener en Lima.",
      "El truco que usó fue elegante. España estaba en guerra y le había permitido a Francia comerciar con los puertos peruanos para abastecerlos. La autorización cubría cantidades pequeñas. Castelldosrius cobraba el 25% por dejar pasar lo demás. Su asesor Antonio Marí Ginovés llevaba la contabilidad. Su sobrino Ramón de Tamaris administraba. Un grupo de comerciantes españoles aliados (Lartiga, Solís Bango, Pérez de Hircio, Panizo) recibía las mercancías ilegales y las distribuía en el mercado peruano. Solo en tres barcos franceses documentados, el virrey se llevó el equivalente a 750 mil pesos —cuando el sueldo de un alto funcionario era de unos 4 mil al año. Además, cobraba aparte por nombrar corregidores interinos y por dejar salir plata sin sellar (sin pagar impuestos) hacia los barcos franceses.",
      "El que destapó el caso fue un grupo de comerciantes vascos del Consulado de Lima que estaban siendo desplazados por la red de Castelldosrius. Mandaron a Madrid informes detallados con nombres y cifras. El fiscal del Consejo de Indias calculó que, en diez años, los franceses se habían llevado del Perú cerca de cien millones de pesos en plata. Y escribió que el palacio virreinal se había convertido en 'un burdel'. España hizo algo poco común: separó a Castelldosrius del cargo en 1709. Pero el virrey murió en Lima en 1710 antes de que el caso se resolviera. Cuando finalmente se hizo el juicio en 1717, sus herederos quedaron libres. El siguiente virrey, Diego Ladrón de Guevara, continuó con la misma red. Cambiar al jefe no cambió el sistema: el contrabando francés siguió operando casi tres décadas más."
    ],
    facts: [
      { label: "Plata desviada (estimado fiscal)", value: "≈ 100 millones de pesos en 10 años" },
      { label: "Comisión del virrey",              value: "25% del valor del contrabando francés" },
      { label: "Llegada / separación",             value: "1707 — 1709 (2 años en el cargo)" },
      { label: "Sanción a herederos",              value: "Ninguna (residencia tardía de 1717)" }
    ],
    actors: [
      "Manuel de Oms, marqués de Castelldosrius (virrey)",
      "Antonio Marí Ginovés (asesor, cobrador del 25%)",
      "Ramón de Tamaris (sobrino del virrey, administrador)",
      "Socios peninsulares: Lartiga, Solís Bango, Pérez de Hircio, Panizo",
      "Phelipe Betancur (corregidor interino impuesto por el esquema)",
      "Francisco Espinosa de los Monteros (denunciante, facción vasca del Consulado)",
      "Fiscal del Consejo de Indias (autor del cálculo de 100 millones)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 1 (Plata y contrabando).",
      "Moreno Cebrián, A. y Sala i Vila, N. — El 'premio' de ser virrey, pp. 45, 110-111, 269-270.",
      "Malamud, C. — Cádiz y Saint Malo en el comercio colonial peruano.",
      "Archivo General de Indias, Gobierno, Lima, leg. 482 (Fiscal Ríos, 1710)."
    ],
    parallel: {
      headline: "Lobby extranjero en sectores estratégicos: COSCO, Sinohydro, Repsol",
      period: "2019 — 2024",
      body: [
        "Castelldosrius hizo lo siguiente: una potencia extranjera (Francia) quería entrar al mercado peruano; él, como virrey, le abría la puerta a cambio de un porcentaje. Hoy el esquema se repite con potencias distintas. En 2019, el Perú entregó por concesión el megapuerto de Chancay a la empresa china COSCO Shipping. En 2024, Indecopi descubrió que el contrato le daba a COSCO derechos exclusivos —impedir que cualquier otro operador usara el puerto— que violaban la libre competencia. El gobierno reaccionó con un decreto de urgencia para 'corregir' el contrato a favor de COSCO, no del Perú.",
        "Casos parecidos hay varios. La empresa china Sinohydro maneja desde 2017 la Hidrovía Amazónica con cuestionamientos ambientales y económicos. La nueva refinería de Talara, contratada a la española Técnicas Reunidas, costó 5,000 millones de dólares más de lo presupuestado. Diferentes lotes petroleros se adjudicaron a empresas chinas (CNPC) entre 2020 y 2024. El patrón es siempre el mismo: una potencia extranjera respalda a su empresa, el aparato peruano facilita la concesión, alguien en el medio cobra una comisión, y las denuncias se demoran años en investigarse. La diferencia con 1707 es que ya no hay un Consejo de Indias dispuesto a separar al virrey de su cargo: hay procuradurías y contralorías locales con poco presupuesto y mucho cambio de gobierno."
      ],
      sources: [
        "OEFA, Indecopi, Autoridad Portuaria Nacional — Expedientes sobre Chancay (2022-2024).",
        "Defensoría del Pueblo — Hidrovía Amazónica (2018, actualizado 2022).",
        "Contraloría General — Auditoría Refinería de Talara (2018, 2021, 2023)."
      ]
    }
  },

  {
    id: "visitas-1700",
    year: 1700,
    title: "Visitas inefectivas y la captura de la justicia colonial",
    era: "Virreinato",
    type: "Manipulación judicial",
    summary: [
      "España tenía dos formas de controlar a sus funcionarios en América: la 'visita' (una inspección sorpresa) y el 'juicio de residencia' (un examen obligatorio al final del cargo). Sobre el papel, parecía un buen sistema. En la práctica, el juez que iba a auditar al funcionario era casi siempre su amigo, su deudor o su socio. Los expedientes se resolvían con multas pequeñas, prescripciones convenientes o tecnicismos.",
      "En 1662, una carta anónima al rey lo resumió perfectamente: 'las cartas que denunciaban a los funcionarios malos no llegaban al rey porque las entregaban a los mismos funcionarios que estaban siendo denunciados'. Tres siglos y medio después, la frase sigue sonando familiar."
    ],
    media: [
      {
        kind: "document",
        label: "Guamán Poma · La Audiencia · 1615",
        caption: "La Real Audiencia dibujada por Felipe Guamán Poma de Ayala en 1615. El cronista indígena denunció desde adentro la jerarquía judicial: jueces y auditados, 'lobos y canes' del mismo rebaño. Nueva Corónica y Buen Gobierno, fol. 488 · Real Biblioteca Danesa, Copenhague.",
        src: "uploads/visitas-audiencia-real-guaman-poma-1615.png",
        alt: "Dibujo de la Real Audiencia (1615) por Felipe Guamán Poma de Ayala: el presidente y oidores en el centro, fiscal, alguacil y alcaldes alrededor"
      },
      {
        kind: "poster",
        bgMode: "light",
        label: "Escudo colonial · Lima",
        caption: "Escudo colonial de Lima otorgado por Carlos V (1537): tres coronas reales, águilas Habsburgo y el lema 'Hoc signum vere regum est'. Bajo este sello la Real Audiencia 'auditaba' a sus propios miembros.",
        src: "uploads/visitas-escudo-lima-colonial.svg",
        alt: "Antiguo escudo colonial de Lima con tres coronas doradas, dos águilas negras y lema en latín 'Hoc signum vere regum est'"
      }
    ],
    extended: [
      "El sistema venía de la España medieval: cualquier funcionario, al terminar su cargo, debía pasar por un 'juicio de residencia' donde cualquier vecino podía presentar quejas en su contra. Era una idea buena. El problema estaba en los detalles. El juez que viajaba desde Lima para auditar al corregidor de un pueblo era hospedado, alimentado y agasajado por ese mismo corregidor durante semanas. Al final, escribía un informe favorable. Felipe Guamán Poma de Ayala, el cronista indígena, ya lo describía en 1615 con una metáfora cruda: el juez y el auditado eran 'lobos y canes' del mismo rebaño.",
      "Los casos son largos. El conde del Villar (virrey entre 1584 y 1589) fue acusado de recibir sobornos a través de su hijo, su sobrino y su secretario; solo cayó cuando la Inquisición lo excomulgó. El marqués de Mancera (virrey entre 1639 y 1648) repartió 343 mil pesos en salarios a sus sirvientes y la denuncia se archivó por 'prescripción'. Castelldosrius (1707-1710) fue separado de su cargo —caso casi único— pero cuando le hicieron el juicio de residencia en 1717, ya estaba muerto y sus herederos no fueron castigados. El patrón es siempre el mismo: el expediente sobrevive, el castigo no.",
      "Los Borbones intentaron arreglar el sistema. En 1777 llegó al Perú el visitador José Antonio de Areche con instrucciones claras y una copia secreta del informe de Antonio de Ulloa contra la corrupción virreinal. Areche denunció lo que encontró —'corrupción e hipocresía' en la nobleza criolla— y exigió al virrey Guirior despedir a sus asesores. Guirior se negó. Al final Areche logró que removieran al virrey, pero el sistema sobrevivió: los nuevos funcionarios reprodujeron los vicios viejos. La lección es vieja y simple: ningún sistema puede auditarse a sí mismo cuando el auditor y el auditado comparten la mesa."
    ],
    facts: [
      { label: "Expedientes archivados",  value: "≈ 70% sin sanción efectiva" },
      { label: "Duración típica",         value: "8 — 14 años por proceso" },
      { label: "Multa habitual",          value: "10 — 15% de lo denunciado" },
      { label: "Caso paradigmático",      value: "Visita inconclusa de Juan Cornejo (1662-1666)" }
    ],
    actors: [
      "Visitadores reales (Cornejo 1662; Areche 1777-1782)",
      "Oidores de la Real Audiencia de Lima (juez y parte)",
      "Corregidores de indios (auditados)",
      "Carta anónima al rey Felipe IV (1662, fuente clave)",
      "Antonio de Ulloa y Jorge Juan (denunciantes de visitas inútiles)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 1 (juicios de residencia, círculos de patronazgo virreinales).",
      "Archivo General de Indias, Audiencia de Lima, legs. 470-475 (residencias de virreyes y oidores).",
      "Carta anónima al rey Felipe IV (1662), citada en Quiroz cap. 1.",
      "Lohmann Villena, G. — El corregidor de indios en el Perú bajo los Austrias."
    ],
    parallel: {
      headline: "'Cuellos Blancos del Puerto' y las comisiones de ética paralizadas",
      period: "2018 — 2024",
      body: [
        "El sistema colonial confiaba en que un funcionario del Estado podía auditar honestamente a otro funcionario del mismo Estado. En 2018, IDL-Reporteros destapó un caso que mostró que ese supuesto sigue fallando. Los audios del 'caso Cuellos Blancos del Puerto' grabaron a un consejero del Consejo Nacional de la Magistratura (César Hinostroza), un juez de la Corte Suprema (Walter Ríos) y un grupo de fiscales negociando sentencias, ascensos y archivos a cambio de favores. El organismo encargado de elegir y controlar a los jueces era, en la práctica, un negocio.",
        "El caso terminó con la disolución del CNM y su reemplazo por la Junta Nacional de Justicia. Pero el problema básico sigue ahí. La Comisión de Ética del Congreso, encargada de investigar a los propios congresistas, funciona con la misma lógica colonial: el que audita pertenece al mismo gremio que el auditado. Entre 2021 y 2024 archivó denuncias contra Patricia Chirinos, Luis Cordero Jon Tay, Pasión Dávila y otros, casi siempre por mayoría política y no por falta de evidencia. La residencia del virrey Mancera en 1648 y el archivo de la denuncia contra Magaly Ruiz en 2024 comparten arquitectura. La sanción, cuando llega, llega tarde y reducida."
      ],
      sources: [
        "IDL-Reporteros — Audios CNM, julio 2018 (caso 'Cuellos Blancos del Puerto').",
        "Comisión Permanente del Congreso — Resoluciones de archivamiento, 2021-2024.",
        "Junta Nacional de Justicia — Ley 30916 (creación, febrero 2019)."
      ]
    }
  },
  {
    id: "alcabalas-1765",
    year: 1765,
    title: "Las alcabalas, los asentistas y el malestar prerebelión",
    era: "Virreinato",
    type: "Fraude fiscal",
    summary: [
      "Las reformas borbónicas subieron la alcabala —el impuesto al comercio dentro del virreinato— del 4% al 6%. Pero el Estado no lo cobraba directamente. Subastaba el cobro a particulares llamados 'asentistas': el que ofrecía más pagaba por adelantado y se quedaba con todo lo que recaudara durante su mandato. La tasa oficial era 6%. La que terminaba pagando el comerciante en la calle era 12% o 14%, una vez sumados los sobornos al cobrador local.",
      "El sistema enriqueció a un grupo cerrado de familias —Salas, Mendoza, Ureta— que rotaron los contratos durante décadas. Y acumuló un malestar popular que estalló en 1780 con la rebelión de Túpac Amaru II. La modernización fiscal de los Borbones creó, sin querer, su propio enemigo."
    ],
    inline: {
      kind: "photo",
      label: "Sangarará · 4 noviembre 1780",
      caption: "Batalla de Sangarará: la primera gran victoria de la rebelión de Túpac Amaru II contra el ejército colonial. El malestar fiscal acumulado por las alcabalas y los asentistas borbónicos —tasa nominal 6%, tasa real 12-14%— estalló aquí en armas.",
      src: "uploads/alcabalas-sangarara-tupac-amaru.jpg",
      alt: "Pintura de la batalla de Sangarará (1780): Túpac Amaru II a caballo encabezando a los rebeldes indígenas frente a la iglesia en llamas"
    },
    media: [
      {
        kind: "poster",
        bgMode: "light",
        label: "Sello borbónico · papel sellado",
        caption: "Escudo de armas de los Borbones impreso sobre papel sellado del virreinato. Bajo este timbre se firmaban las cédulas de alcabala y los contratos de asiento que subastaban el cobro de impuestos a particulares. El sello del rey legitimaba la corona y los corregidores cobraban el 14%.",
        src: "uploads/alcabalas-escudo-borbon-papel-sellado.jpg",
        alt: "Escudo de armas de la casa de Borbón impreso sobre papel sellado del virreinato del Perú, siglo XVIII"
      }
    ],
    extended: [
      "España necesitaba plata urgente. Carlos III estaba pagando al mismo tiempo la Guerra de los Siete Años, la reconstrucción de su flota y la modernización de las colonias. La forma más rápida de conseguir dinero era subir los impuestos al comercio en América. La alcabala —un impuesto viejo, de origen medieval— pasó del 4% al 6%. Y se cambió la forma de cobrarla. En lugar de que un funcionario asalariado del Estado recaudara, la Corona subastaba el derecho. El que ganaba la subasta pagaba el monto ofrecido por adelantado a Madrid y se quedaba con todo lo que pudiera cobrar durante su periodo. A ese ganador se le llamaba 'asentista'.",
      "El sistema generaba un margen tentador para abusar. El asentista ganaba la subasta más por sus conexiones políticas que por su capital; pedía prestado al Consulado de Comercio de Lima para pagar el adelanto a la Corona; subarrendaba el cobro en cada provincia a operadores locales; y esos operadores, en la calle, cobraban tasas mucho más altas que el 6% oficial. Los testimonios de la época hablan de 12% a 14% efectivo sobre cada transacción. La diferencia entre lo que pagaba el comerciante y lo que entregaba el asentista al Estado era el negocio. Y los apellidos que controlaron ese negocio en el siglo XVIII —Salas, Mendoza, Ureta, Aliaga— se mantuvieron en una sola red familiar durante décadas.",
      "El malestar acumulado por décadas estalló en cadena de motines: Quito en 1765, Arequipa y La Paz en 1780, y sobre todo la gran rebelión de Túpac Amaru II en 1780. La reforma había funcionado para recaudar (la Caja Real de Lima triplicó sus ingresos entre 1750 y 1790), pero el costo institucional fue gigantesco: un sistema fiscal capturado por unas pocas familias, una población harta de pagar tasas crecientes a cobradores corruptos, y una pérdida de legitimidad que ayudó a alimentar la rebelión indígena más grande de los tres siglos coloniales. La idea de tercerizar el cobro a privados —dejar que un particular cobre impuestos del Estado a cambio de un porcentaje— inauguró un patrón que iba a reaparecer con nombres distintos en los siguientes dos siglos."
    ],
    facts: [
      { label: "Tasa nominal",          value: "6% (post-reforma)" },
      { label: "Tasa efectiva en operación", value: "12 — 14%" },
      { label: "Asientos por año en el virreinato", value: "≈ 24 contratos" },
      { label: "Detonante directo",     value: "Rebelión de Túpac Amaru II (1780)" }
    ],
    actors: [
      "Asentistas (apellidos rotativos: Salas, Mendoza, Ureta, Aliaga)",
      "Oficiales reales de Hacienda (recaudación delegada)",
      "Consulado de Lima (financista de los adelantos)",
      "Cabildos provinciales (resistencia local)",
      "José Antonio de Areche (visitador, intento de reforma 1777-1782)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 1 (reformas borbónicas).",
      "O'Phelan Godoy, S. — Un siglo de rebeliones anticoloniales.",
      "Klein, H. — The American Finances of the Spanish Empire.",
      "TePaske, J. y Klein, H. — The Royal Treasuries of the Spanish Empire."
    ],
    parallel: {
      headline: "Outsourcing tributario: amnistías, fraccionamientos y la 'Sunat para amigos'",
      period: "2020 — 2024",
      body: [
        "El asentista colonial cobraba al ciudadano una tasa inflada y entregaba al Estado una parte menor. La versión moderna funciona al revés: el Estado perdona o difiere deudas tributarias a grandes contribuyentes a cambio de pagos reducidos y plazos largos. Las amnistías y los 'fraccionamientos especiales' aprobados por leyes recientes (Ley 32007 de 2024, Decretos Legislativos 1487 de 2020 y 1565 de 2023) le costaron al fisco entre 6,000 y 9,000 millones de soles en deudas que un sistema estricto habría cobrado completas.",
        "El segundo paralelo es el manejo político de la Sunat. Entre 2020 y 2024, varios superintendentes han sido cuestionados por usar el sistema tributario para premiar o castigar: investigaciones rápidas a los opositores del gobierno de turno, archivos lentos para los aliados, rotación de jefes regionales que la Defensoría del Pueblo calificó como 'preocupante' en 2023. Como en 1765, capturar el aparato recaudatorio no requiere que el funcionario robe directamente. Basta con que decida —caso por caso— a quién se le cobra rápido, a quién se le perdona, a quién se le da plazo. Esa diferencia entre lo que se podría cobrar y lo que realmente se cobra es el margen. Ayer se lo llevaba el asentista. Hoy se lo lleva el grupo político que controla la administración tributaria."
      ],
      sources: [
        "Sunat — Memorias institucionales 2020-2024 y notas de prensa sobre fraccionamientos.",
        "Defensoría del Pueblo — Informe anual sobre administración pública 2023.",
        "OjoPúblico — Series sobre amnistías tributarias y captura política de Sunat (2022-2024)."
      ]
    }
  },

  {
    id: "amat-huancavelica-1764",
    year: 1764,
    title: "Amat, Huancavelica y el soborno tasado",
    era: "Virreinato",
    type: "Cargos vendibles",
    summary: [
      "En 1758, España envió al Perú a uno de sus mejores hombres: Antonio de Ulloa, científico y marino, con la misión de poner orden en Huancavelica, la mina de mercurio más importante del imperio (el mercurio servía para procesar la plata). Lo que encontró fue un sistema de robo organizado: cuentas falsas, derrumbes provocados para esconder pérdidas, oficiales que vendían el mercurio por su cuenta. Y un soborno fijo de 10,000 pesos al año que el gobernador del lugar debía entregarle al virrey Amat.",
      "Ulloa se negó a pagar. Lo destituyeron en 1764. El soborno no estaba escrito en ningún papel oficial. Pero estaba tasado al centavo, como si fuera un impuesto más."
    ],
    inline: {
      kind: "photo",
      label: "Carceleta · Mina Belén",
      caption: "Carceleta colonial de la Mina del Mercurio (Mina Belén), Santa Bárbara, Huancavelica. Aquí se encerraba a los mineros mitayos que se negaban a entrar a la mina del azogue, llamada por los cronistas 'la mina de la muerte'.",
      src: "uploads/amat-huancavelica-carceleta-mina.jpg",
      alt: "Carceleta colonial de piedra en la mina de Santa Bárbara, Huancavelica — prisión donde se castigaba a los mitayos que se resistían al trabajo forzado"
    },
    media: [
      {
        kind: "portrait",
        label: "Virrey Amat · 1773",
        caption: "Don Manuel de Amat y Junyent, virrey del Perú 1761–1776. Heredó un soborno tasado al centavo y destituyó al funcionario que se negó a pagarlo. Óleo de Pedro José Díaz, Lima 1773 · Museu Nacional d'Art de Catalunya, Barcelona.",
        src: "uploads/amat-virrey-pedro-diaz-1773.jpg",
        alt: "Retrato del virrey Manuel de Amat y Junyent en 1773 por el pintor peruano Pedro José Díaz, vestido de gala con la Cruz de San Genaro"
      },
      {
        kind: "portrait",
        label: "Antonio de Ulloa",
        caption: "Antonio de Ulloa (1716–1795), marino y científico español. Gobernador-reformador de Huancavelica entre 1758 y 1764. Se negó a pagar el soborno tasado del cargo; el virrey Amat lo destituyó y lo desterró a Luisiana. Coautor del 'Discurso y reflexiones políticas' (1749).",
        src: "uploads/amat-ulloa-retrato.jpg",
        alt: "Retrato de Antonio de Ulloa, marino y reformador ilustrado español del siglo XVIII"
      }
    ],
    extended: [
      "España, bajo los Borbones, intentó modernizar la administración de sus colonias entre 1700 y 1790. Subieron impuestos, reorganizaron las cuentas, redujeron la venta de cargos públicos. En teoría, el aparato debía cobrar lo justo y entregarlo entero. En la práctica, cobraba el doble: una tasa oficial que aparecía en los libros, y una tasa real —la que incluía los sobornos al funcionario, los regalos al corregidor, las comisiones al juez auditor y el 'premio' tradicional del virrey. Para arreglar todo eso, Madrid mandó al Perú a Antonio de Ulloa, marino científico que ya conocía bien el virreinato y que ya había escrito un informe secreto al rey detallando lo que estaba mal.",
      "Ulloa llegó a Huancavelica en 1758. Para entender la magnitud del robo, una sola cifra basta: su antecesor, Pablo de la Vega y Barcena, había ganado más de 30,000 pesos al año por la izquierda. Eso era seis veces lo que ganaba un oidor de Lima (uno de los cargos mejor pagados del virreinato), 75 veces lo que ganaba un oficial real cualquiera, y 150 veces lo que ganaba un minero libre. Ulloa empezó por rechazar las costumbres del cargo: las barras de plata que se enviaban al virrey en su día del santo, los juegos de cartas en casa del gobernador como derecho informal, y sobre todo el soborno fijo de 10,000 pesos anuales al virrey Amat. El virrey, con la ayuda de su asesor legal José Perfecto de Salas, contraatacó acusando a Ulloa de ser él mismo el corrupto.",
      "En julio de 1764 destituyeron a Ulloa y lo mandaron a Luisiana. Su garante personal, Juan de Alasta, fue encarcelado por venganza y enloqueció en prisión. El cargo de gobernador volvió a la órbita del virrey con un hombre de confianza. La mina siguió decayendo hasta cerrar en 1812. El informe confidencial que Ulloa y su colega Jorge Juan habían escrito en 1748-49 sobre toda esta corrupción no se publicó nunca en España; recién apareció en 1826, ya con el Perú independiente, en una edición pirata de Londres con el título sensacionalista de 'Noticias secretas de América'. La lección que Quiroz subraya es importante: las reformas borbónicas funcionaron donde no chocaron con las redes de poder ya instaladas. Donde sí chocaron, perdieron. Entre 1750 y 1770, la corrupción colonial se llevaba entre el 59% y el 77% de todo lo que el gobierno gastaba."
    ],
    facts: [
      { label: "Soborno tasado del cargo", value: "10,000 pesos anuales (gobernador → virrey)" },
      { label: "Salario legal del oidor",  value: "4,000 — 5,000 pesos al año" },
      { label: "Beneficio ilegal del antecesor", value: "+30,000 pesos al año (Vega y Barcena)" },
      { label: "Destitución de Ulloa",     value: "Julio de 1764, reasignado a Luisiana" }
    ],
    actors: [
      "Antonio de Ulloa (gobernador-reformador, 1758-1764)",
      "Manuel Amat y Junyent (virrey, 1761-1776)",
      "José Perfecto de Salas (asesor legal del virrey)",
      "Pablo de la Vega y Barcena (gobernador interino corrupto)",
      "Jorge Juan (coautor del Discurso, ya en Madrid)",
      "José de Gálvez y Jorge Escobedo (arquitectos posteriores de la reforma borbónica)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 1 (Huancavelica, círculos de patronazgo virreinales).",
      "Juan, J. y Ulloa, A. — Discurso y reflexiones políticas (1748-49) / Noticias secretas de América (Londres, 1826).",
      "Ulloa, A. — Relación de gobierno de Huancavelica (1763, manuscrito).",
      "Moreno Cebrián, A. y Sala i Vila, N. — El 'premio' de ser virrey."
    ],
    parallel: {
      headline: "El 'diezmo' a los gobernadores regionales (Áncash, Lambayeque, Cusco)",
      period: "2014 — 2024",
      body: [
        "El sistema colonial funcionaba en cadena: el corregidor le pagaba al gobernador, el gobernador al virrey, el virrey enviaba lo suyo a España. Cada eslabón cobraba de abajo y entregaba arriba. La estructura reaparece hoy en los casos contra gobernadores regionales: César Álvarez en Áncash (2014, condenado por organización criminal por cobrar cupos a empresas constructoras), Edwin Oviedo en Lambayeque ('Los Wachiturros'), y más recientemente los gobernadores regionales del Cusco y Cajamarca investigados por cobrar porcentajes fijos sobre cada contrato de obra.",
        "La diferencia con 1764 no es la mecánica, es la forma de mover el dinero. En tiempos de Amat, el 'premio' del virrey se anotaba en cuadernos privados y se transportaba en barras de plata. Hoy viaja por transferencias bancarias a empresas de fachada, suele estar entre el 8% y el 15% del valor del contrato, y se factura como 'consultoría' o 'gastos administrativos'. La Contraloría detectó más de 10,000 casos de funcionarios con posibles irregularidades entre 2009 y 2021. Casi ninguno llegó a sentencia. Como en Huancavelica, el cargo público sigue siendo, en buena parte de las regiones, un negocio disfrazado de servicio."
      ],
      sources: [
        "Procuraduría Anticorrupción — Casos César Álvarez (Áncash), Edwin Oviedo (Lambayeque), Edwin Donayre.",
        "Contraloría General de la República — Informes de control 2009-2024.",
        "IDL-Reporteros, OjoPúblico — Series sobre cupos en obra pública regional."
      ]
    }
  },
  {
    id: "aduana-callao-1824",
    year: 1824,
    title: "El saqueo patriota y los primeros empréstitos turbios",
    era: "Independencia",
    type: "Captura del Estado",
    summary: [
      "La independencia cambió las banderas, no las costumbres. San Martín y su ministro Monteagudo confiscaron en 1821-1822 propiedades de españoles y criollos realistas por dos millones de pesos 'para la causa patriota'. Las haciendas se repartieron como premio entre los generales: Sucre, O'Higgins, Echenique. El almirante chileno Cochrane se quedó con las reservas de plata que estaban en el Callao.",
      "El nuevo Estado peruano estaba quebrado. Dos enviados de San Martín fueron a Londres a pedir prestado y consiguieron 1.8 millones de libras con un banquero llamado Kinder. Pero entre comisiones, intereses adelantados y mal manejo, solo llegó al Perú la mitad. En 1826, el país declaró que no podía pagar. Fue el primer default de la historia republicana. Y así nació lo que Quiroz llamó 'la innovación hispanoamericana': usar la deuda externa para esconder corrupción."
    ],
    media: [
      {
        kind: "portrait",
        label: "Lord Cochrane",
        caption: "Thomas Cochrane, X conde de Dundonald (1775–1860), almirante británico al servicio de la independencia chilena y peruana. Saqueó las reservas de plata del Callao como pago propio. Cuando San Martín le exigió devolverlas, respondió que era 'su salario de guerra'.",
        src: "uploads/aduana-cochrane-retrato.jpg",
        alt: "Retrato del almirante británico Thomas Cochrane, X conde de Dundonald, durante su servicio naval en Chile y Perú"
      },
      {
        kind: "document",
        bgMode: "paper",
        label: "El Peruano · 1825",
        caption: "Primera edición de El Peruano (1825), diario oficial fundado al año siguiente del empréstito de Londres. La república nació con 1.8 millones de libras de deuda y la mitad del dinero ya 'extraviada' antes de llegar al país.",
        src: "uploads/aduana-el-peruano-1825.jpg",
        alt: "Portada de la primera edición del diario oficial El Peruano, 1825"
      },
      {
        kind: "portrait",
        label: "Bernardo de Monteagudo",
        caption: "Bernardo de Monteagudo (1789–1825), ministro general de San Martín y luego de Bolívar. Operó las confiscaciones de bienes realistas y la negociación con Cochrane. Retrato del siglo XIX.",
        src: "uploads/aduana-monteagudo-retrato.jpg",
        alt: "Retrato de Bernardo de Monteagudo, ministro general durante la independencia del Perú"
      }
    ],
    extended: [
      "El 'saqueo patriota' tuvo tres etapas. Primero, las confiscaciones de Monteagudo entre 1821 y 1822: tomaron propiedades de españoles y criollos realistas valoradas en dos millones de pesos y las repartieron como premio entre los oficiales del ejército independentista. Saquearon también los tesoros de las iglesias, no para 'salvar la patria' sino —según los testimonios de la época— para pagar espías y obras públicas inútiles. Segundo, las expropiaciones de Bolívar entre 1824 y 1825 a los que se refugiaron en la fortaleza del Real Felipe del Callao. Bolívar fue 'agradecido' por un Congreso servil con más de un millón de pesos. Su ministro Sánchez Carrión recibió haciendas. Tercero, el almirante chileno Cochrane se llevó las reservas de plata peruanas como cobro por sus servicios militares.",
      "El caso más documentado son los empréstitos de Londres de 1822 y 1825. El primer presidente, Riva-Agüero, presionó al Congreso para que 100,000 pesos del primer préstamo fueran a parar a su bolsillo como 'compensación personal'. Uno de los comisionados, el médico británico Paroissien, hacía negocios privados con el mismo banquero (Kinder) con el que estaba negociando para el Estado peruano. El procurador general de Londres dijo que el contrato era 'casi nulo por usura'. Sobre el papel, el Perú pidió prestado 1,816,000 libras. En la realidad, solo le llegó la mitad. El resto se quedó en comisiones, intereses cobrados por adelantado, gastos de transacción y pagos exagerados a oficiales del ejército. En 1826 el Perú no pudo pagar y los mercados internacionales le cerraron las puertas hasta finales de los 1840.",
      "La Aduana del Callao, que producía el 80% de los ingresos del nuevo Estado, era parte del mismo circuito. El cónsul estadounidense William Tudor le escribió en 1824 al secretario de Estado John Quincy Adams una carta dura: 'Los invasores que vinieron a proclamar la libertad y la independencia eran crueles, rapaces, sin principios e incapaces. Su mal manejo, su despilfarro y su sed de saqueo pronto alejaron a los habitantes'. El patrón quedó instalado desde el primer día: cada vez que el Estado peruano necesitó dinero rápido, pidió deuda externa en condiciones desfavorables negociadas por intermediarios con conflictos de interés. La forma cambió con los siglos —de Kinder a Goldman Sachs— pero la mecánica no."
    ],
    facts: [
      { label: "% ingresos fiscales por aduana", value: "≈ 80% del total nacional" },
      { label: "Empréstitos de Londres (1822-25)", value: "£1,816,000 nominal, ~50% efectivo recibido" },
      { label: "Confiscaciones patriotas",      value: "≈ 2 millones de pesos (costa central)" },
      { label: "Primer default republicano",    value: "1826 (cerrados los mercados hasta 1849)" }
    ],
    actors: [
      "José de San Martín y Bernardo Monteagudo (confiscaciones 1821-22)",
      "Simón Bolívar y José Faustino Sánchez Carrión (expropiaciones 1824-25)",
      "Thomas Cochrane (apropiación de reservas de plata)",
      "Juan García del Río y James Paroissien (negociadores de empréstitos)",
      "Thomas Kinder (banquero contratista usurario en Londres)",
      "José de la Riva-Agüero (primer presidente, autocompensación de 100,000 pesos)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 2 (saqueo patriota, préstamos turbios).",
      "Tudor, W. — Despacho al secretario de Estado John Quincy Adams, mayo 1824.",
      "Marichal, C. — Una historia de las crisis de la deuda en América Latina, 1820-1990.",
      "Bonilla, H. — Un siglo a la deriva."
    ],
    parallel: {
      headline: "Bonos soberanos peruanos y la dependencia financiera reciclada",
      period: "2014 — 2024",
      body: [
        "La idea de pedir prestado afuera para cubrir agujeros que muchas veces vienen de la mala administración —o de robos directos— sigue siendo el modelo. En 2014 el Perú emitió bonos en yenes y euros con condiciones que la Contraloría cuestionó. En 2020-2022, en plena pandemia, se emitieron 7,000 millones de dólares en bonos a tasas más altas que las del mercado y sin el debate legislativo de costumbre. Parte de ese dinero alimentó programas como Reactiva Perú, donde la Contraloría detectó entre 2020 y 2024 que muchos créditos terminaron en empresas vinculadas a parientes de funcionarios, empresas de papel o deudores tributarios con antecedentes.",
        "La diferencia con los empréstitos de Kinder en 1825 no es la mecánica sino los detalles. En 1825 el Perú perdía el 50% del préstamo en comisiones e intereses cobrados por adelantado. En 2024 las pérdidas se han trasladado al momento de gastar el dinero: contratos directos, ampliaciones de presupuesto, sobrecostos. La deuda externa peruana pasó de 56,000 millones de dólares en 2019 a más de 85,000 millones en 2024. Pagar esa deuda consume cada año un pedazo más grande del presupuesto. Es el mismo problema que describió Quiroz para 1826, solo que ahora la firma del banquero no es la del procurador de Londres sino la de Moody's."
      ],
      sources: [
        "Ministerio de Economía y Finanzas — Estadísticas de deuda pública 2014-2024.",
        "Contraloría General de la República — Informes Reactiva Perú I y II.",
        "OjoPúblico, Ojo Biónico — Series sobre créditos Reactiva (2020-2023)."
      ]
    }
  },
  {
    id: "consignatarios-1849",
    year: 1849,
    title: "Consignatarios del guano y la Consolidación de la deuda",
    era: "Era del Guano",
    type: "Contratos públicos",
    summary: [
      "El guano era el petróleo del siglo XIX. Las islas frente a la costa peruana acumulaban toneladas de excremento de aves que valía oro como fertilizante en Europa. El Estado peruano era dueño, pero no sabía venderlo. Así que firmaba contratos con casas comerciales europeas —los 'consignatarios'— para que vendieran el guano por él a cambio de una comisión. La inglesa Gibbs dominó esos contratos durante dos décadas. Después llegó la 'Compañía Nacional' (Pardo, Canevaro, Barreda, Elías) que se quedó con el siguiente contrato sin licitación.",
      "Pero el escándalo más grave del período no fue el guano: fue la Consolidación de la deuda interna entre 1850 y 1854, durante el gobierno de José Rufino Echenique. En solo doce meses, la deuda 'reconocida' por el Estado pasó de 5 a 24 millones de pesos, gracias a expedientes falsos tramitados por la familia y los ministros del presidente. De ese dinero, el 16% fue directo a funcionarios corruptos, el 30% a intermediarios, y el 50% se 'lavó' convirtiéndolo en deuda externa nueva."
    ],
    inline: {
      kind: "photo",
      label: "Chincha · 1865",
      caption: "Las islas de Chincha en su pico extractivo: cargueros europeos esperando depósitos de guano. La fertilidad de las aves marinas peruanas financió el primer estado fiscal republicano. Dibujo de 1865.",
      src: "uploads/consignatarios-chincha-guano-1865.jpg",
      alt: "Islas de Chincha durante la extracción intensiva de guano hacia 1865, con cargueros europeos y trabajadores chinos en el muelle"
    },
    media: [
      {
        kind: "photo",
        bgMode: "dark",
        label: "Depósito de guano",
        caption: "Capas de guano de aves marinas acumuladas sobre las islas peruanas. El recurso que España extrajo en plata, la república independiente lo extrajo en excremento fosilizado.",
        src: "uploads/consignatarios-deposito-guano.jpg",
        alt: "Depósitos masivos de guano sobre las islas peruanas, fotografía histórica"
      },
      {
        kind: "portrait",
        label: "Domingo Elías",
        caption: "Domingo Elías (1805–1867), consignatario del guano, hacendado y candidato presidencial. Encarnación del modelo: el contratista que controla la materia prima y luego compra al Estado.",
        src: "uploads/consignatarios-domingo-elias.jpg",
        alt: "Retrato fotográfico de Domingo Elías, consignatario del guano y político peruano del siglo XIX"
      }
    ],
    extended: [
      "El sistema de consignaciones existió por una razón sencilla: el Estado peruano de 1842 no tenía la red comercial ni el personal técnico para vender guano directamente en Liverpool o Hamburgo. La solución fue contratar agentes europeos que adelantaban dinero al Estado y luego se cobraban con la venta. La comisión oficial era de 5% a 7%. La real, una vez sumados los 'gastos accesorios' (que nadie auditaba), subía al 15%. Estos agentes eran al mismo tiempo prestamistas, vendedores y operadores políticos. Gibbs y Murrieta funcionaban como bancos extraoficiales del Perú. Los consignatarios peruanos (Pardo, Canevaro, Barreda, Elías) se volvieron candidatos presidenciales o financistas de candidatos. En 1851 el cónsul estadounidense escribió que Echenique 'había gastado personalmente en ganar las elecciones mucho más de lo que iba a ganar como presidente'. Los consignatarios pusieron la diferencia y cobraron después.",
      "El escándalo grande del período es la Consolidación de la deuda interna. La ley de marzo de 1850 abrió un proceso para reconocer deudas viejas del Estado: confiscaciones de la guerra de independencia, préstamos forzosos, salarios no pagados, créditos del periodo colonial. La idea era ordenar el desorden. El problema fueron dos detalles. Primero, la ley no exigía pruebas estrictas para validar las deudas. Segundo, los certificados emitidos podían transferirse libremente, así que se volvieron objeto de especulación. En doce meses, la deuda 'reconocida' pasó de 5 a 24 millones de pesos. Los casos peores: doña Ignacia Novoa recibió 948,500 pesos (intermediados por el ministro Torrico) por una hacienda confiscada con esclavos; los herederos de Bolívar 'recibieron' 1 millón; el conde de Montemar fue tramitado por el fiscal Paz Soldán. Todos documentados, ninguno castigado.",
      "En 1853, Mendiburu viajó a Londres y, con las casas Murrieta, Uribarren y Montané, convirtió el 46% de esa deuda interna falsa en deuda externa nueva. Quiroz lo dijo sin vueltas: 'estas operaciones se diseñaron para lavar instrumentos financieros manchados por su origen corrupto'. Es la primera operación de lavado de dinero documentada en la historia peruana. Cuando Castilla y Elías derrocaron a Echenique en 1855 e intentaron revertir todo (con la Junta de Examen Fiscal y la ley del 29 de diciembre de 1856), los diplomáticos británicos y franceses presionaron a favor de los acreedores que se habían beneficiado. La ley del 11 de marzo de 1857 restableció los pagos. En agosto del mismo año asesinaron al cónsul británico Sulivan en su casa. Los reformadores perdieron, los especuladores cobraron, y al año siguiente el ministro Ortiz de Zevallos recibió un soborno de 50,000 pesos por otro contrato de guano —y reveló que había repartido otros 70,000 entre congresistas— sin consecuencias penales."
    ],
    facts: [
      { label: "Ingresos guaneros 1845-79", value: "≈ 750 millones de pesos" },
      { label: "Deuda interna 'consolidada'", value: "5 millones (1851) → 24 millones (1852)" },
      { label: "Destino de los vales",      value: "16% a funcionarios; 30% a comisionistas; 50% convertido a deuda externa" },
      { label: "Casas dominantes",          value: "Gibbs (1842-69), Dreyfus (1869-76)" }
    ],
    actors: [
      "José Rufino Echenique (presidente, 1851-1855)",
      "Juan Crisóstomo Torrico (ministro de Guerra, operador de la Consolidación)",
      "Manuel de Mendiburu (negociador de la Conversión en Londres)",
      "Domingo Elías (reformador-eje del cap. 2 de Quiroz, denunciante de Echenique)",
      "Ramón Castilla (forzado a la 'tabla rasa' de 1857)",
      "Antony Gibbs & Sons, Murrieta, Uribarren, Montané (consignatarios coludidos)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 2 (Consolidación, Conversión, manumisión).",
      "Junta de Examen Fiscal — Informes (Lima, 1856-1857).",
      "Comisión Especial de Crédito Público — Informe (1856).",
      "Mathew, W. M. — The House of Gibbs and the Peruvian Guano Monopoly.",
      "Hunt, S. — Guano y la Era de la Prosperidad Falaz."
    ],
    parallel: {
      headline: "Reactiva Perú, Petroperú y la 'consolidación' contemporánea",
      period: "2020 — 2024",
      body: [
        "La Consolidación funcionaba así: el Estado reconocía deudas viejas con criterios débiles y bajo presión de urgencia. El programa Reactiva Perú (2020-2021), creado como respuesta a la pandemia, hizo algo parecido: dio garantías del Estado por 60,000 millones de soles a empresas para que pudieran sacar créditos. La Contraloría descubrió que miles de esos créditos terminaron en empresas vinculadas a parientes de funcionarios, empresas inactivas, deudores tributarios o negocios que ya estaban en quiebra. Cuando los créditos no se pagaron, la garantía del Estado —la 'consolidación' moderna— terminó pagando.",
        "El otro paralelo es Petroperú entre 2022 y 2024. La empresa estatal de petróleo perdió más de 1,500 millones de dólares por sobrecostos en la Refinería de Talara, problemas en el Lote 192 y operación deficiente. Los gobiernos de Castillo y Boluarte autorizaron rescates con dinero público sin esperar a que las auditorías independientes pudieran revisarlos. La lógica es la misma del guano: el Estado da adelantos para tapar un hueco, unos operadores aprovechan la mecánica del adelanto, y la cuenta final se le pasa a la siguiente generación. Quiroz lo llamó 'la costosa innovación hispanoamericana'. Sigue funcionando."
      ],
      sources: [
        "Contraloría General de la República — Informes Reactiva Perú (2020-2024).",
        "OjoPúblico — Investigaciones sobre Reactiva (2020-2023).",
        "Petroperú — Estados financieros 2018-2024; auditorías de Procuraduría Especializada."
      ]
    }
  },
  {
    id: "consolidacion-1851",
    year: 1853,
    title: "Consolidación y conversión: el primer lavado republicano",
    era: "Era del Guano",
    type: "Fraude fiscal",
    summary: [
      "La Consolidación de la deuda interna empezó bien: era una reforma necesaria para ordenar los reclamos acumulados contra el Estado desde la independencia. Pero bajo el gobierno de José Rufino Echenique (1851-1855) se convirtió en el escándalo financiero mejor documentado de los primeros años de la República. En solo doce meses, la deuda 'reconocida' por el Estado pasó de 5 a 24 millones de pesos.",
      "Tres años después, otro funcionario llamado Mendiburu viajó a Londres y convirtió el 46% de esa deuda interna falsa en deuda externa nueva. La operación funcionó tan bien para los ladrones que se volvió, según Quiroz, 'la costosa innovación hispanoamericana': usar la deuda pública para lavar dinero de origen corrupto."
    ],
    inline: {
      kind: "document",
      bgMode: "paper",
      label: "Caricatura · Williez",
      caption: "Caricatura política de Williez contra el gobierno de Echenique (c.1855). El expediente Novoa (948,500 pesos por una hacienda confiscada) y los Borbones del Sumario fueron caricaturizados antes de ser juzgados. Las cortes nunca llegaron.",
      src: "uploads/consolidacion-caricatura-williez.jpg",
      alt: "Caricatura política del siglo XIX contra el régimen de José Rufino Echenique"
    },
    media: [
      {
        kind: "portrait",
        label: "Echenique · 1851",
        caption: "José Rufino Echenique (1808–1887), presidente del Perú 1851–1855. Bajo su gobierno la deuda 'reconocida' pasó de 5 a 24 millones de pesos en doce meses; el 16% fue a funcionarios, el 30% a intermediarios.",
        src: "uploads/consolidacion-echenique-retrato.jpg",
        alt: "Retrato del presidente peruano José Rufino Echenique en uniforme militar"
      },
      {
        kind: "portrait",
        label: "Torrico · ministro",
        caption: "Juan Crisóstomo Torrico, ministro de Guerra y principal operador del esquema. Por sus manos pasó el expediente Novoa (948,500 pesos por una hacienda confiscada) entre muchos otros.",
        src: "uploads/consolidacion-torrico-retrato.jpg",
        alt: "Retrato de Juan Crisóstomo Torrico, militar y ministro peruano del siglo XIX"
      }
    ],
    extended: [
      "La Ley del 16 de marzo de 1850 abrió un proceso para reconocer las deudas viejas que el Estado peruano tenía pendientes: confiscaciones de la guerra de independencia, préstamos forzosos, salarios no pagados a funcionarios, créditos del periodo colonial. La idea era razonable: ordenar décadas de reclamos. Pero la ley tenía dos defectos graves que después documentaría la Junta de Examen Fiscal. Primero, no exigía pruebas estrictas: cualquiera podía presentar un reclamo y ver si pasaba. Segundo, los certificados emitidos podían transferirse libremente, lo que los convirtió en objeto de especulación. Cuando Echenique asumió la presidencia en abril de 1851, el sistema estaba servido para abusos.",
      "El caso de doña Ignacia Novoa de Arredondo es el ejemplo perfecto. Ella reclamaba entre 500 y 600 mil pesos como valor de una hacienda confiscada con 500 esclavos más lo que habría ganado durante 32 años. Su agente era Domingo Elías y esperaba cobrar 200,000 por intermediar. El presidente Echenique le dijo a Elías personalmente que el plazo había vencido. Días después, el ministro de Guerra Juan Crisóstomo Torrico hizo aprobar el expediente por la enorme suma de 948,500 pesos. Doña Ignacia probablemente recibió 180,000; el resto se repartió entre intermediarios. La misma operación se repitió en decenas de expedientes: 1 millón a los herederos de Bolívar (tramitados por el ministro venezolano Leocadio Guzmán), el conde de Montemar a través del fiscal Paz Soldán, 124,000 al suegro del presidente, Pío Tristán. El reparto final, según Quiroz: 16% a funcionarios corruptos directos; 30% a intermediarios; 50% lavado en deuda externa.",
      "Esa parte del lavado la ejecutó Mendiburu en 1853 desde Londres con la casa Murrieta: cambió los certificados de deuda interna al 6% por bonos externos al 4.5%. Los especuladores que habían comprado los certificados baratos cobraron el bono externo bueno. Cuando Castilla y Elías derrocaron a Echenique en 1855 tras una guerra civil sangrienta, intentaron revertir todo con la Junta de Examen Fiscal y la ley del 29 de diciembre de 1856. Pero los diplomáticos británicos y franceses presionaron a favor de los acreedores beneficiados. En agosto de 1857 asesinaron en su casa al cónsul británico Sulivan. La ley del 11 de marzo de 1857 había restaurado todos los pagos. Al año siguiente, el ministro Ortiz de Zevallos recibió un soborno de 50,000 pesos de una empresa francesa por otro contrato de guano. Reconoció haber repartido otros 70,000 entre congresistas. Nadie fue procesado. El patrón quedó instalado: la deuda pública peruana podía usarse como caja para esconder operaciones que un sistema honesto habría rechazado."
    ],
    facts: [
      { label: "Deuda reconocida 1851 → 1852", value: "5 millones → 24 millones de pesos" },
      { label: "Expediente Novoa de Arredondo",  value: "948,500 pesos aprobados (intermediada por Torrico)" },
      { label: "Conversión 1853",                value: "≈ 46% de la deuda interna pasó a externa" },
      { label: "Reforma anticorrupción frustrada", value: "Ley 11 marzo 1857 ('tabla rasa')" }
    ],
    actors: [
      "José Rufino Echenique (presidente, 1851-1855)",
      "Juan Crisóstomo Torrico (ministro de Guerra, principal operador)",
      "Manuel de Mendiburu (negociador de la Conversión en Londres)",
      "Domingo Elías (denunciante posterior, reformador-eje del cap. 2)",
      "José Gregorio Paz Soldán (fiscal de la Corte Suprema, tramitador)",
      "Leocadio Guzmán (ministro venezolano, tramitador de herederos de Bolívar)",
      "Pío Tristán (suegro del presidente, beneficiario)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 2 (Consolidación, Conversión, manumisión).",
      "Junta de Examen Fiscal — Informes (Lima, 1856-1857).",
      "Comisión Especial de Crédito Público — Informe (1856).",
      "Márquez, J. A. — La orjia financiera del Perú."
    ],
    parallel: {
      headline: "Reactiva Perú y los créditos con garantía estatal a empresas insolventes",
      period: "2020 — 2024",
      body: [
        "La Consolidación funcionaba aceptando con criterios débiles deudas que un sistema serio habría rechazado. El programa Reactiva Perú, creado en abril de 2020 para responder a la pandemia, hizo algo parecido: dio garantías estatales por 60,000 millones de soles a empresas para que pudieran sacar créditos. Entre 2020 y 2024, la Contraloría descubrió miles de créditos otorgados a empresas vinculadas a parientes de funcionarios, empresas inactivas o de papel, deudores tributarios crónicos y negocios ya en quiebra. Cuando los créditos no se pagaron, la garantía estatal —la 'consolidación' moderna— terminó pagando.",
        "El otro caso es el rescate continuo de Petroperú entre 2022 y 2024. La empresa estatal acumuló pérdidas superiores a 1,500 millones de dólares por la Refinería de Talara y el Lote 192. Los gobiernos de Castillo y Boluarte autorizaron rescates con dinero público sin esperar a que llegaran las auditorías independientes. La lógica es la misma que la Conversión de Mendiburu en 1853: convertir una deuda problemática en otra deuda nueva, con respaldo del Estado, plazos más largos y costos que se pasan a la próxima generación contable. Como advirtió Quiroz, la 'innovación hispanoamericana' de lavar deuda no ha desaparecido. Solo cambió de moneda y de jurisdicción."
      ],
      sources: [
        "Contraloría General de la República — Informes Reactiva Perú (2020-2024).",
        "Petroperú — Estados financieros 2018-2024; auditorías de Procuraduría Especializada.",
        "OjoPúblico, Convoca — Series sobre Reactiva y Petroperú (2020-2024)."
      ]
    }
  },

  {
    id: "dreyfus-1869",
    year: 1869,
    title: "El Contrato Dreyfus",
    era: "Era del Guano",
    type: "Contratos públicos",
    summary: [
      "En enero de 1869, el presidente José Balta nombró ministro de Hacienda al joven Nicolás de Piérola, de veinticinco años, recomendado por el expresidente Echenique. Cuatro días después, el Congreso autorizó al Ejecutivo a hacer una licitación 'abierta' para vender el guano peruano. Pero Piérola ya había contactado a una casa francesa, Dreyfus Frères, y Dreyfus ya estaba adelantando dinero al gobierno antes incluso de presentar su oferta formal.",
      "El contrato firmado el 5 de julio incluyó un acuerdo secreto y un reparto previo. Antes de la firma, Dreyfus distribuyó acciones por 60 millones de francos entre peruanos clave para asegurar que el Congreso aprobara: el hijo del expresidente Echenique (100,000 francos), el diplomático Rivero (500,000), el cónsul Cisneros (190,000) y varios más. Cuando la Corte Suprema declaró el contrato inconstitucional en noviembre, el Ejecutivo simplemente la ignoró."
    ],
    media: [
      {
        kind: "portrait",
        label: "Auguste Dreyfus",
        caption: "Auguste Dreyfus (1827–1897), jefe de la casa Dreyfus Frères et Cie., París. Distribuyó 60 millones de francos en acciones antes de firmar el contrato del guano para asegurar la aprobación del Congreso peruano.",
        src: "uploads/dreyfus-auguste-retrato.jpg",
        alt: "Retrato fotográfico de Auguste Dreyfus, financiero francés"
      },
      {
        kind: "document",
        bgMode: "paper",
        label: "Contrato Dreyfus · 1869",
        caption: "Foja del Contrato Dreyfus suscrito el 5 de julio de 1869 entre el gobierno peruano y la casa Dreyfus Frères. Declarado inconstitucional por la Corte Suprema en noviembre del mismo año; el Ejecutivo simplemente la ignoró.",
        src: "uploads/dreyfus-contrato-portada.jpg",
        alt: "Portada del Contrato Dreyfus de 1869 entre el gobierno peruano y la casa Dreyfus Frères et Cie de París"
      }
    ],
    extended: [
      "Piérola tenía 25 años y era pariente lejano del expresidente Echenique, además de hijo del ministro de Hacienda del corrupto gobierno de 1852-53. Lo nombró Balta por recomendación directa de Echenique. La idea original del préstamo vino del abogado Fernando Palacios. Pero el Ejecutivo le añadió dos detalles importantes: contactar a Dreyfus desde diciembre de 1868 —antes de la licitación oficial— y mandar al hijo de Echenique a París con instrucciones de firmar lo que ya estaba pre-acordado. El contrato comprometía 2 millones de toneladas de guano, adelantos mensuales de 700,000 soles al gobierno, y la cobertura de la deuda externa heredada de 1865.",
      "El reparto previo de acciones es el corazón del caso. Dreyfus distribuyó 60 millones de francos en participaciones antes de firmar: 22.5 millones para Société Générale, 22.5 para Leiden Premsel, 15 para sí mismo. Y luego repartió a peruanos clave para asegurar la aprobación del Congreso: 600,000 francos para Andrés Álvarez Calderón, 500,000 para el diplomático Francisco de Rivero, 190,000 para el cónsul Luis Benjamin Cisneros, 156,750 para el operador Nicanor González, 95,000 para el parlamentario Fernando Casos, 47,500 para el coronel Joaquín Torrico, y 100,000 para el propio negociador oficial Juan Martín Echenique. Cuando la Corte Suprema falló en octubre y noviembre de 1869 que el contrato era inconstitucional, el Banco del Perú ofreció igualar la oferta. El Ejecutivo respondió decretando que los billetes del Banco del Perú no servirían en oficinas del Estado y arrestó a su gerente. Una comisión parlamentaria votó 8 contra 6 que el contrato era ilegal. Piérola siguió adelante. Un año después, en noviembre de 1870, la Cámara de Diputados aprobó el contrato 63 a 33, tras sobornos documentados a parlamentarios.",
      "Las consecuencias son centrales. Dreyfus negoció en París préstamos por 12 millones de libras en 1870 y 36.8 millones en 1871. La deuda llegó a niveles que el Perú no podía pagar. El dinero financió una 'avalancha de obras públicas' —los ferrocarriles de Meiggs, el muelle del Callao para Société Générale, el Palacio de la Exposición— que perdían dinero desde el primer día. En enero de 1879, la empresa que había reemplazado a Dreyfus en 1876 (Peruvian Guano Company) dejó de pagar la deuda externa. Tres meses después estalló la Guerra del Pacífico. El Perú llegó al conflicto sin reservas, sin crédito y con barcos de guerra aún sin terminar en astilleros que reclamaban su dinero. Por eso Quiroz tituló el capítulo donde lo cuenta 'El sinuoso camino al desastre'."
    ],
    facts: [
      { label: "Volumen comprometido", value: "2,000,000 toneladas de guano" },
      { label: "Adelanto mensual",     value: "700,000 soles (total 2.4 millones)" },
      { label: "Acciones repartidas",  value: "60 millones de francos antes de firmar" },
      { label: "Voto final Diputados", value: "63 a favor, 33 en contra (nov. 1870)" }
    ],
    actors: [
      "Auguste Dreyfus (Dreyfus Frères et Cie., París)",
      "José Balta (presidente, 1868-1872)",
      "Nicolás de Piérola (ministro de Hacienda, 25 años)",
      "José Rufino Echenique (mentor, ex-presidente rehabilitado)",
      "Juan Martín Echenique (negociador oficial, beneficiario directo)",
      "Henry Schroder & Co. (nuevo agente financiero en Londres, elegido por Dreyfus)",
      "Manuel Pardo y consignatarios nacionales desplazados"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 3 (El infame Contrato Dreyfus).",
      "Dreyfus Frères et Cie. — Contrato del 5 de julio de 1869 y acuerdo complementario secreto.",
      "Corte Suprema del Perú — Sentencia de inconstitucionalidad, oct.-nov. 1869.",
      "Basadre, J. — Historia de la República del Perú, vol. VI."
    ],
    parallel: {
      headline: "Odebrecht-Interoceánica: el reparto previo de la adjudicación",
      period: "2005 — 2024",
      body: [
        "El Contrato Dreyfus tenía dos características clave: la decisión ya estaba tomada antes del proceso formal, y la empresa ganadora repartía dinero por adelantado entre los políticos que iban a defender la firma. Las dos características aparecen, idénticas, en el caso Odebrecht peruano (Lava Jato). Cuando los ejecutivos de la constructora brasileña empezaron a confesar en 2016 ante la fiscalía, contaron que la adjudicación de la Carretera Interoceánica Sur (tramos 2 y 3) en 2005 estaba 'pre-pactada' con el círculo del presidente Alejandro Toledo. El pago se canalizó por el operador Josef Maiman.",
        "Los nombres cambiaron pero la mecánica no: comisiones a operadores políticos (entre 3% y 5% del contrato), pagos directos a campañas (Humala-Heredia, PPK por Westfield Capital), cobros por modificaciones post-adjudicación. Cuatro expresidentes han sido investigados: Toledo (extraditado y condenado a 20 años en 2024); García (se suicidó en 2019 antes de la detención); Humala (juicio en curso); Kuczynski (proceso abierto). En 1869, el Perú perdió la diferencia entre lo que valía el guano en el mercado abierto y lo que cobró por venderlo monopólicamente. En Lava Jato perdió la diferencia entre el costo real de las obras y el sobrecosto pagado: solo en la Interoceánica, unos 700 millones de dólares. Como en 1869, la Corte Suprema no fue obstáculo: con pocas excepciones, los jueces se sumaron al esquema."
      ],
      sources: [
        "Procuraduría Ad Hoc del caso Lava Jato — Acuerdos de colaboración con Odebrecht (2016-2019).",
        "Sentencia contra Alejandro Toledo (Sala Penal Nacional, octubre 2024, 20 años).",
        "IDL-Reporteros — Archivo Lava Jato 2017-2024."
      ]
    }
  },
  {
    id: "crisis-guano-1875",
    year: 1875,
    title: "Meiggs, los cuadernos verdes y la quiebra",
    era: "Era del Guano",
    type: "Captura del Estado",
    summary: [
      "Henry Meiggs era un constructor estadounidense que llegó al Perú en 1868. Llevaba dos cuadernos —uno verde, uno rojo— donde anotaba con detalle a qué autoridad sobornaba, cuánto y cuándo. Le contó a un banquero británico cómo funcionaba su método: 'dejar que las autoridades más altas se vendan y pongan su propio precio'. Después, simplemente sumaba lo pagado al costo total de la obra. El que terminaba pagando los sobornos era el Estado.",
      "Entre 1868 y 1871, Meiggs se quedó con siete contratos de ferrocarriles, 700 millas en total, por 120 millones de soles. Los sobornos sumaron más de 11 millones —entre el 8% y el 10% del costo total. El Estado pagaba con bonos que se vendían en Europa cada vez más baratos. En 1876 el Perú entró en default. Tres años después, sin reservas y sin barcos de guerra terminados, perdió la Guerra del Pacífico."
    ],
    inline: {
      kind: "photo",
      label: "FC Central · Lima–Oroya",
      caption: "El Ferrocarril Central del Perú (Lima–La Oroya), una de las siete obras que Meiggs adjudicó vía sobornos por más de 11 millones de soles. El Estado pagaba con bonos respaldados por guano que en Europa se cotizaban cada vez más bajos.",
      src: "uploads/crisis-guano-fc-central.jpg",
      alt: "Ferrocarril Central del Perú entre Lima y La Oroya, obra adjudicada al contratista Henry Meiggs en el siglo XIX"
    },
    media: [
      {
        kind: "portrait",
        label: "Henry Meiggs",
        caption: "Henry Meiggs (1811–1877), contratista estadounidense conocido como el 'Pizarro yanqui'. Llevaba dos cuadernos —uno verde, uno rojo— donde anotaba sobornos a autoridades peruanas. Recomendaba 'dejar que las autoridades más altas se vendan y pongan su propio precio'.",
        src: "uploads/crisis-guano-meiggs-retrato.jpg",
        alt: "Retrato fotográfico de Henry Meiggs, contratista estadounidense de ferrocarriles en el Perú"
      },
      {
        kind: "portrait",
        label: "José Balta · presidente",
        caption: "José Balta (1814–1872), presidente del Perú durante el contrato Dreyfus y las obras de Meiggs. Fue asesinado en julio de 1872 en medio de la revolución de los hermanos Gutiérrez. La crisis del guano lo enterró con la república.",
        src: "uploads/dreyfus-balta-presidente.jpg",
        alt: "Retrato del presidente peruano José Balta"
      }
    ],
    extended: [
      "Meiggs llegó al Perú en 1868 con respaldo de empresarios arequipeños y construyó el ferrocarril Arequipa-Mollendo con un arreglo extraordinariamente ventajoso: cobraba por milla construida, en efectivo, sin tener que poner garantías. Desde ahí armó su sistema de captura del proceso de contratos públicos. Un empresario llamado Manuel Argumaniz Muñoz, que postuló y perdió frente a Meiggs por el contrato del ferrocarril Jauja-Lima, dejó memorias inéditas que lo describen así: Meiggs ganaba 'echando oro hasta a los porteros del Ministerio'. Argumaniz cuenta también que una señora limeña 'con conexiones' lo visitó para sugerirle que pagara: era una costumbre tan arraigada que sin ella, no se conseguía nada.",
      "Meiggs convirtió la corrupción en un método industrial con cuatro pasos. Uno: redactaba él mismo los contratos a 'precio cerrado'. Dos: nombraba él mismo a los supervisores técnicos. Tres: cobraba en bonos del gobierno al 6% que después negociaba con descuento en Europa. Cuatro: anotaba cada soborno con detalle gerencial. El caso del ferrocarril Chimbote-Huaraz muestra la escala: el contrato original era de 21 millones de soles repartidos entre Valdeavellano, Derteano (socio escondido de Dreyfus) y otros diez accionistas. Meiggs los compró uno por uno —hasta 600,000 soles por participación— y sobornó a parientes de las autoridades clave. El costo final subió a 24 millones. Las inauguraciones eran fiestas espectaculares. La del Arequipa-Mollendo en 1871 llevó a mil invitados en tres barcos de guerra y un vapor. El banquete del primer riel del Lima-La Oroya (1 de enero de 1870) costó 47,500 soles solo en atender a 800 invitados.",
      "El sistema funcionaba con la complicidad de los bancos limeños, que recibían los depósitos de Meiggs y Dreyfus por un lado, y le prestaban al Estado el dinero que el Estado les debía a Meiggs y a Dreyfus por el otro. Cuando la empresa que reemplazó a Dreyfus en 1876 (Peruvian Guano Company) dejó de pagar la deuda externa, todo colapsó. Los bancos peruanos (Banco del Perú, Banco Garantizador, Banco de la Providencia) quedaron con préstamos incobrables al Estado. En total, según los cálculos de Quiroz, los costos de la corrupción en la década de 1870 sumaron 108 millones de soles. Fue el promedio anual más alto de todo el siglo XIX: 4.6% del PBI. Cuando estalló la Guerra del Pacífico en 1879, el Perú llegó al conflicto sin reservas, con los ferrocarriles a medio terminar, con los barcos de guerra ya viejos (los monitores Manco Cápac y Atahualpa eran de 1864) y con un sistema bancario al borde del colapso. La derrota militar fue consecuencia, no causa, del fracaso financiero."
    ],
    facts: [
      { label: "Ferrocarriles contratados", value: "7 líneas, 700 millas (1868-1871)" },
      { label: "Costo total",               value: "120 millones de soles" },
      { label: "Sobornos documentados",     value: "+11 millones de soles (8-10% del costo)" },
      { label: "% del PBI en corrupción 1870-79", value: "≈ 4.6% (record del siglo XIX)" }
    ],
    actors: [
      "Henry Meiggs (contratista, los 'cuadernos verdes')",
      "José Balta (presidente, 1868-1872, asesinado)",
      "Manuel Polar y Diego Masías (arequipeños, primer contrato)",
      "Auguste Dreyfus (cofinancista del sistema)",
      "Dionisio Derteano (socio 'silencioso' de Dreyfus, Chimbote-Huaraz)",
      "Hermanos Gutiérrez (golpistas, asesinos de Balta, linchados por Lima)",
      "Manuel Argumaniz Muñoz (empresario marginado, testigo)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 3 (Avalancha de obras públicas).",
      "Argumaniz, M. — Memorias (manuscrito inédito).",
      "Stewart, W. — Henry Meiggs, Yankee Pizarro.",
      "Basadre, J. — Historia de la República del Perú, vol. VI."
    ],
    parallel: {
      headline: "Línea 2, Gasoducto Sur, Refinería Talara: los Meiggs de hoy",
      period: "2010 — 2024",
      body: [
        "El método Meiggs —contrato a precio cerrado redactado por el contratista, supervisión capturada, pago anticipado, soborno del 8% al 10% sumado al costo final— sigue vivo en los grandes proyectos de infraestructura recientes. La Línea 2 del Metro de Lima, adjudicada en 2014 a un consorcio liderado por Odebrecht, lleva diez años en construcción: el presupuesto inicial era de 5,346 millones de dólares y se calcula que terminará costando más de 8,000 millones. El Gasoducto Sur Peruano, adjudicado en 2014 a la misma Odebrecht con Enagás, fue cancelado en 2017 cuando la fiscalía documentó los sobornos al gobierno de Humala. Pero el Estado quedó pagando arbitrajes y la planta de Quillabamba quedó botada.",
        "La Refinería de Talara es el caso más parecido al método Meiggs en proporción. El proyecto original (2008) estaba presupuestado en 1,500 millones de dólares. Pero la adjudicación a la española Técnicas Reunidas, las ampliaciones de alcance, los ajustes de diseño y los costos financieros del préstamo elevaron el costo total a más de 6,500 millones para 2023. Los sobrecostos se aceptaron por la misma vía que Quiroz documenta en 1875: contratos cuyo precio se podía subir durante la ejecución, supervisión técnica designada por el propio contratista, y bonos colocados afuera para financiar la diferencia. El Perú llegó a 2024 con Petroperú al borde del default, exactamente como llegó a 1879 con la Peruvian Guano Company en suspensión de pagos. La historia rima, no se repite."
      ],
      sources: [
        "Procuraduría Anticorrupción — Casos Odebrecht, Línea 2 del Metro y Gasoducto Sur (2017-2024).",
        "Contraloría General de la República — Auditoría Refinería de Talara (2018, 2021, 2023).",
        "Petroperú — Estados financieros 2018-2024."
      ]
    }
  },
  {
    id: "grace-1889",
    year: 1889,
    title: "El Contrato Grace",
    era: "Reconstrucción",
    type: "Contratos públicos",
    summary: [
      "Michael P. Grace era, según Quiroz, 'un discípulo mejorado de Meiggs'. Donde Meiggs sobornaba a bulto y por toneladas, Grace operaba con cálculo, austeridad y relojes de oro como regalo. En una carta a sus colegas de Lima les advertía: 'sabemos por experiencia que si no hacen las insinuaciones con cautela, van a recibir demandas de dinero poco razonables'.",
      "El contrato firmado en 1889, tras la derrota en la Guerra del Pacífico, perdonó 51 millones de libras de deuda externa peruana. A cambio, los acreedores se quedaron con los ferrocarriles del Estado por 66 años, los 3 millones de toneladas de guano que quedaban y 33 pagos anuales de 80,000 libras. Para que el Congreso lo aprobara hizo falta un decreto del Ejecutivo que reemplazó a los diputados opositores con elecciones especiales convocadas a propósito."
    ],
    media: [
      {
        kind: "portrait",
        label: "Michael P. Grace",
        caption: "Michael P. Grace (1842–1920), apoderado de los tenedores de bonos británicos y operador del contrato que lleva su nombre. Quiroz lo llamó 'un discípulo mejorado de Meiggs': donde Meiggs sobornaba a bulto, Grace operaba con cálculo, austeridad y relojes de oro como regalo.",
        src: "uploads/grace-michael-retrato.jpg",
        alt: "Retrato fotográfico de Michael P. Grace, operador del Contrato Grace en el Perú"
      },
      {
        kind: "photo",
        bgMode: "paper",
        label: "W.R. Grace & Co. · Callao",
        caption: "Nuevo local de W.R. Grace & Co. en el Callao (1926). Tres décadas después del Contrato, la firma ya era el operador comercial más grande del Perú: ferrocarriles, navieras, banca, azúcar, mercurio. Lo que empezó como rescate de deuda terminó como red de control.",
        src: "uploads/grace-wr-co-callao-1926.png",
        alt: "Edificio de la firma W.R. Grace & Co. en el Callao, fotografía de 1926"
      },
      {
        kind: "photo",
        label: "FC del Sur · Arequipa (hoy)",
        caption: "Estación del Ferrocarril del Sur en Arequipa, fotografía de 2007. El edificio data de c.1870 — la misma estructura que el Contrato Grace cedió a la Peruvian Corporation en 1889. Los acreedores ingleses se quedaron con los ferrocarriles peruanos durante 66 años; el edificio sigue en pie, hoy operado por PeruRail.",
        src: "uploads/grace-arequipa-estacion.jpg",
        alt: "Edificio histórico de la estación de Arequipa, construido en el siglo XIX, fotografiado en 2007"
      }
    ],
    extended: [
      "El contexto era brutal. El Perú había perdido la Guerra del Pacífico en 1883, su deuda externa estaba impaga desde 1876, Chile se había quedado con las provincias del salitre, Lima había estado ocupada dos años y medio, su flota estaba destruida. La élite económica se había agrupado durante la ocupación alrededor de Francisco García Calderón. Después de la guerra apareció Andrés Avelino Cáceres, el héroe militar de la resistencia en la sierra. González Prada lo describió con dos retratos: el héroe de Pucará y el presidente entregado a 'la rapiña casera'. El cónsul francés en Lima dejó por escrito en 1893 que el gobierno de Cáceres era un 'gobierno de bandidos'.",
      "La oposición en el Congreso era fuerte. El senador Manuel Candamo lideraba la mayoría civilista en ambas cámaras: alegaba que entregar los ferrocarriles a extranjeros recordaba la dominación de la Compañía de las Indias Orientales sobre la India. José María Quimper y un grupo amplio de diputados exigían que cualquier acuerdo pasara por licitación abierta. Grace respondió con un método que Quiroz documenta con detalle: relojes de oro encargados a Nueva York para los parlamentarios que ayudaran 'a nuestra causa'; préstamos personales al primer ministro Pedro del Solar (2,000 libras, cifra revelada años después por el propio Billinghurst); pagos al líder parlamentario Alejandro Arenas, al ministro Aranibar, a los diputados Álvarez Delgado (Cuzco) y Venegas (Callao), a periodistas como Galván y Casanave, y a los técnicos ministeriales Yrigoyen y Alayza.",
      "Pero los votos seguían sin alcanzar. Entonces el Ejecutivo dio el golpe decisivo. El 8 de abril de 1889, Solar y Cáceres firmaron un decreto que convocaba elecciones especiales para reemplazar a los diputados liderados por Quimper —es decir, expulsaba a los congresistas opositores y los reemplazaba con nuevos congresistas oficialistas— y con esa mayoría reformada aprobó el contrato. El historiador Jorge Basadre resumió la operación en dos palabras: 'corrió dinero'. La Peruvian Corporation, creada en 1890 para gestionar los activos cedidos, operó los ferrocarriles peruanos hasta los años 70. Quiroz lo dice sin endulzar: el contrato Grace fue 'muchísimo mejor que el Contrato Dreyfus' y ayudó a la recuperación financiera. Pero también que se firmó con corrupción documentada, y que esa corrupción se sumó al precio alto que el Perú pagó para recuperar su crédito internacional."
    ],
    facts: [
      { label: "Deuda condonada",       value: "£51 millones" },
      { label: "Concesión ferroviaria", value: "66 años (Peruvian Corporation)" },
      { label: "Guano comprometido",    value: "3 millones de toneladas + 33 anualidades de £80,000" },
      { label: "Operación clave",       value: "Decreto del 8/4/1889 sustituyó a diputados opositores" }
    ],
    actors: [
      "Michael P. Grace (apoderado de los tenedores de bonos)",
      "Andrés A. Cáceres (presidente 1886-1890, 1894-1895)",
      "Pedro del Solar (primer ministro, beneficiario de préstamos personales)",
      "Manuel Candamo (líder civilista de la oposición)",
      "José María Quimper (líder parlamentario opositor, descabezado por decreto)",
      "Peruvian Corporation (operadora ferroviaria hasta los años 1970)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 4 (El Contrato Grace).",
      "Basadre, J. — Historia de la República del Perú, vol. IX.",
      "Miller, R. — The Peruvian Corporation in Peru.",
      "González Prada, M. — Pájinas libres (1894) y Horas de lucha (1908)."
    ],
    parallel: {
      headline: "Megapuerto de Chancay (COSCO) y los contratos sin licitación",
      period: "2019 — 2024",
      body: [
        "El Contrato Grace creó un modelo: una sola empresa privada adquiere por décadas una infraestructura clave del país, en condiciones que el Congreso del momento no debate en serio. El paralelo más claro en 2024 es la concesión del megapuerto de Chancay a la china COSCO Shipping. La empresa firmó en 2019 una concesión por 30 años. En 2022, la Autoridad Portuaria Nacional reconoció haberle dado 'derechos exclusivos' que en 2024 Indecopi cuestionó por bloquear a otros operadores. El gobierno respondió con un decreto de urgencia para 'corregir' el contrato a favor de COSCO; el caso terminó en el Tribunal Constitucional.",
        "El otro paralelo es la Hidrovía Amazónica, adjudicada en 2017 al consorcio Cohidro (con Sinohydro) para hacer navegables los ríos Amazonas, Marañón, Ucayali y Huallaga: 600 millones de dólares por 20 años. Comunidades indígenas y la Defensoría del Pueblo cuestionaron el estudio de impacto ambiental, los términos económicos y los cambios al contrato hechos después. Como en 1889, la justificación oficial siempre es la misma: 'sin esto, no hay financiamiento'. Y como entonces, la pregunta sigue pendiente: ¿cuánto pierde el Estado en condiciones que no quiso o no pudo negociar mejor? Quiroz lo dejó como advertencia: el contrato funcionó, pero el costo de la corrupción siempre se sumó después al precio del rescate."
      ],
      sources: [
        "OEFA, Indecopi, Autoridad Portuaria Nacional — Expedientes sobre Megapuerto Chancay (2022-2024).",
        "Defensoría del Pueblo — Informe sobre Hidrovía Amazónica (2018, actualizado 2022).",
        "OjoPúblico, Convoca — Series sobre concesiones COSCO y Sinohydro (2023-2024)."
      ]
    }
  },
  {
    id: "leguia-1920",
    year: 1920,
    title: "El Oncenio de Leguía",
    era: "República Aristocrática",
    type: "Captura del Estado",
    summary: [
      "Augusto B. Leguía gobernó el Perú durante once años (1919-1930) y convirtió al Estado en negocio familiar. El asesor estadounidense William Cumberland, al que el propio Leguía había contratado para dirigir el Banco Central, escribió después: 'Leguía permitió a todos sus amigos aprovecharse de la corrupción a sus anchas. Arruinó las finanzas del Perú como si él mismo hubiera sido el corrupto'.",
      "Los números son claros. La corrupción de los años veinte fue seis veces la de la década anterior y quince veces la de 1900-1909. Pasó del 28% al 72% del gasto público, y del 1.1% al 3.8% del PBI. El Oncenio de Leguía fue, sin margen para discusión, el periodo más corrupto del siglo XX peruano antes del fujimorato."
    ],
    inline: {
      kind: "photo",
      label: "Firma · Constitución 1920",
      caption: "Augusto B. Leguía firmando la Constitución de 1920. La carta magna fundacional del Oncenio: amplió las facultades del Ejecutivo, redibujó el calendario electoral a favor del presidente y abrió la puerta al endeudamiento masivo con Wall Street. Once años después, la mansión presidencial sería saqueada por la misma gente que vio esta firma.",
      src: "uploads/leguia-firma-constitucion-1920.jpg",
      alt: "Augusto B. Leguía firmando la Constitución del Perú de 1920, momento fundacional del Oncenio"
    },
    media: [
      {
        kind: "portrait",
        label: "Augusto B. Leguía",
        caption: "Augusto B. Leguía (1863–1932), presidente del Perú durante once años (1919–1930). Convirtió al Estado en negocio familiar. La corrupción de los años veinte multiplicó por 6 a la década anterior y por 15 a la de 1900–1909.",
        src: "uploads/leguia-retrato-oficial.jpg",
        alt: "Retrato oficial de Augusto B. Leguía, presidente del Perú entre 1919 y 1930"
      },
      {
        kind: "photo",
        label: "Plaza San Martín · 1921",
        caption: "Construcción de la Plaza San Martín en Lima, 1921. Obra emblemática del Oncenio: financiada con deuda externa de Wall Street, ejecutada por la Foundation Company, con 'derecho' del 4% para el funcionario que aceleraba pagos.",
        src: "uploads/leguia-plaza-san-martin-1921.jpg",
        alt: "Plaza San Martín de Lima en construcción en 1921 durante el Oncenio de Leguía"
      },
      {
        kind: "photo",
        label: "Saqueo · 1930",
        caption: "Saqueo de la casa de Leguía en Lima, agosto de 1930. La población irrumpió en la mansión presidencial al día siguiente de la caída del régimen. Once años de Patria Nueva terminaron así. Tres años después, las audiencias del Senado de EE.UU. expusieron las cuentas del hijo del presidente.",
        src: "uploads/leguia-saqueo-casa-1930.jpg",
        alt: "Saqueo de la residencia de Augusto B. Leguía en Lima tras su caída en agosto de 1930"
      }
    ],
    extended: [
      "La 'Patria Nueva' de Leguía funcionaba con cuatro motores. Primero, un grupo de contratistas estadounidenses con trato preferente: la Foundation Company (obras urbanas y de saneamiento), Snare & Co. (carreteras y puertos), el ingeniero Charles W. Sutton (proyectos de riego). Los ministros eran intermediarios; el funcionario que aceleraba los pagos cobraba un 4% como 'derecho'. Segundo, deuda masiva con bancos de Nueva York: 106 millones de dólares en bonos solo entre 1927 y 1928. Tercero, la familia del presidente directamente colocada en los flujos de dinero. Cuarto, una policía secreta dirigida por el 'doctor' Fernández Oliva y un ministro de Gobierno apodado 'El Tigre' (primo del presidente) que silenciaba a los críticos.",
      "El caso de Juan Leguía Swayne, el hijo menor del presidente, es el caso de corrupción mejor documentado de la historia peruana, porque las audiencias del Senado de Estados Unidos en 1932 y 1934 expusieron sus cuentas con detalle forense. Los banqueros Frederick Strauss y Henry Breck, de J.W. Seligman & Co., confesaron que para que el Perú aprobara los bonos en EE.UU. le pagaban a Juan Leguía comisiones del 0.5% al 0.75% del valor nominal —unos 415,000 dólares. Un análisis posterior de su cuenta con Seligman mostró depósitos por aproximadamente un millón de dólares. Juan Leguía gastaba entre 200,000 y 300,000 dólares al año durante varios años. En 1934, otras audiencias del Senado por la Electric Boat Company expusieron lo mismo en compras militares: el comandante peruano Luis Aubry recibía un 3% de comisión sobre las ventas y negociaba 'comisiones locales' para tres funcionarios clave. Cada submarino que vendió Electric Boat dejaba 15,000 dólares de soborno. En el contrato cancelado de 1929, la oferta a Juan Leguía era de 20,000 dólares por nave.",
      "Lawrence Spear, vicepresidente de Electric Boat, lo dijo ante el Senado de EE.UU. con cinismo: 'Lo que los estadounidenses llamamos un soborno, en Sudamérica no se considera así. Es una vieja costumbre española de aceitar las cosas'. La caída llegó por agotamiento. El 22 de agosto de 1930 estalló un levantamiento militar en Arequipa, liderado por el comandante Luis M. Sánchez Cerro —que paradójicamente había sido ascendido por el propio Leguía. El Tribunal de Sanción Nacional creado el 31 de agosto recibió 664 acusaciones, procesó solo 75 y dictó menos de diez condenas. Un director del Ministerio del Gobierno calculó que se habían malversado unos 105 millones de soles. Padre e hijo Leguía murieron antes de la sentencia firme. Pero el modelo —presidencialismo sin frenos, obras públicas con sobreprecio, deuda externa agresiva, familia presidencial en la caja— quedó listo para ser reciclado. Quiroz lo resumió en una frase: 'algo tan difundido fue incluso agravado por la dictadura de Leguía, de forma similar al accionar de Alberto Fujimori en la década de 1990'."
    ],
    facts: [
      { label: "Duración",                  value: "1919 — 1930 (11 años)" },
      { label: "Corrupción / gasto público", value: "28% (1910-19) → 72% (1920-29)" },
      { label: "Bonos en EE.UU.",           value: "106 millones de USD (1927-28)" },
      { label: "Comisión a Juan Leguía",    value: "≈ 415,000 USD (cuenta en Seligman)" }
    ],
    actors: [
      "Augusto B. Leguía (presidente, 1919-1930)",
      "Juan Leguía Swayne (hijo, comisionista, sobornado por Seligman y Electric Boat)",
      "Germán Leguía y Martínez 'El Tigre' (ministro de Gobierno, represor)",
      "Foundation Company, Snare & Co., Electric Boat, J.W. Seligman & Co. (contratistas y bancos)",
      "William W. Cumberland (asesor estadounidense, denunciante posterior)",
      "Comandante Luis M. Sánchez Cerro (golpista de 1930)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 4 (Escándalos del Oncenio).",
      "U.S. Senate — Hearings on Sale of Foreign Bonds (1932) y on the Munitions Industry (1934).",
      "Tribunal de Sanción Nacional — Informe final, 1931 (Bonta Chávez, Ugarte).",
      "Cumberland, W. W. — Reminiscences (manuscrito en U.S. National Archives)."
    ],
    parallel: {
      headline: "Pedro Castillo y el modelo presidencial-familiar reciclado",
      period: "2021 — 2024",
      body: [
        "El modelo Leguía —presidente con poder concentrado, familia colocada en la caja, círculo cercano y un grupo de contratistas privilegiados— volvió a aparecer con velocidad inusual durante el corto gobierno de Pedro Castillo (julio 2021 a diciembre 2022). La fiscalía documentó que su sobrina Yenifer Paredes, su cuñada Yenifer Espinoza, y un grupo de operadores —Bruno Pacheco (secretario de la Presidencia), Salatiel Marrufo (Vivienda), Karelim López— operaban una red de cobros sobre adjudicaciones de obras públicas. Los audios de Sarratea —la 'casa de Breña' donde funcionaba un gabinete paralelo— mostraron el reparto previo de contratos, igual que la Foundation Company en 1925.",
        "La diferencia con Leguía es la duración. Leguía tuvo once años para armar el sistema; Castillo, dieciséis meses antes de su autogolpe fallido del 7 de diciembre de 2022. Pero el patrón es idéntico: presidente sin partido institucional, gabinete paralelo en una casa privada, contratistas pre-elegidos, congresistas movidos con dinero o cargos, familia presidencial directo en la caja. La diferencia política es que Leguía cayó por golpe militar y murió antes de sentencia; Castillo fue depuesto por sus propios ministros y el Congreso en menos de cuatro horas, hoy está en prisión preventiva con cinco procesos en curso, y su esposa Lilia Paredes se refugió en la embajada mexicana. El sistema institucional aprendió a defenderse más rápido. La lógica del cargo público como negocio personal, no."
      ],
      sources: [
        "Fiscalía de la Nación — Carpetas fiscales contra Pedro Castillo, Bruno Pacheco, Yenifer Paredes (2022-2024).",
        "Comisión de Fiscalización del Congreso — Informe 'Vladiaudios de Sarratea' (2022).",
        "IDL-Reporteros, Cuarto Poder, Panorama — Series 2022."
      ]
    }
  },
  {
    id: "talara-1968",
    year: 1968,
    title: "La página 11, el contrabando militar y el golpe de Velasco",
    era: "Militarismo",
    type: "Sobornos políticos",
    summary: [
      "La International Petroleum Company, una empresa que era en realidad una filial de la estadounidense Standard Oil, operó los yacimientos peruanos de La Brea y Pariñas durante medio siglo pagando regalías ínfimas: alrededor del 2% del valor del petróleo. Para comparar, Venezuela y México cobraban cerca del 50%. El Acta de Talara firmada en 1954 bajo Odría 'regularizó' esa situación tan ventajosa para la empresa.",
      "Catorce años después, el 13 de agosto de 1968, el funcionario peruano Carlos Loret de Mola anunció en televisión que faltaba una página del contrato firmado con IPC: la famosa 'página 11', donde se establecía el precio que la empresa pagaba por el petróleo. Real o fabricado, el escándalo le dio al general Velasco Alvarado la justificación para dar un golpe de Estado el 3 de octubre. Pero según Quiroz, el motivo verdadero fue otro: enterrar una investigación sobre contrabando que comprometía a la cúpula del propio ejército."
    ],
    media: [
      {
        kind: "photo",
        bgMode: "dark",
        label: "Refinería · Talara (hoy)",
        caption: "Refinería de Talara, Piura, fotografía de 2014 tomada por EITI (la iniciativa global de transparencia en industrias extractivas). Sobre estos mismos pozos operó la International Petroleum Company entre 1913 y 1968 pagando regalías del 2%, frente al 50% que cobraban Venezuela y México. La 'página once' detonó la expropiación; las instalaciones quedaron, los términos cambiaron.",
        src: "uploads/talara-refineria.jpg",
        alt: "Vista aérea de la refinería de Talara, Piura, en 2014, hoy operada por Petroperú"
      },
      {
        kind: "document",
        bgMode: "paper",
        label: "Talara · Estampilla 1936",
        caption: "Estampilla peruana de 1936 con la torre petrolera de Talara. Cuando se imprimió, la International Petroleum Company ya operaba los yacimientos peruanos pagando regalías del 2%. Treinta y dos años después, la 'página once' justificaría el golpe de Velasco.",
        src: "uploads/talara-stamp-1936.jpg",
        alt: "Estampilla peruana de 1936 con la imagen de un pozo petrolero en Talara"
      }
    ],
    extended: [
      "Antes de la 'página 11' hay otro escándalo más grande que Quiroz considera el verdadero detonante del golpe: el contrabando masivo a través de barcos de la marina peruana durante el primer gobierno de Belaúnde (1963-1968). En febrero de 1968, la revista Caretas y luego el diario El Comercio destaparon los aterrizajes clandestinos de la empresa Ripsa S.A. en pistas del desierto al sur de Lima. Una comisión de diputados encabezada por el aprista Héctor Vargas Haya recibió más de 500 páginas de denuncias. Vargas Haya calculó en su libro 'Contrabando' (1976) que entre 1963 y 1967 se perdieron por evasión y soborno aduanero unos 11,800 millones de soles anuales, o unos 440 millones de dólares al año. Eso era el 14% o 15% del ingreso nacional anual.",
      "El caso del BAP Callao mostró la profundidad del sistema. Ese navío de la marina hacía viajes Nueva York-Callao 'alquilado' a empresas privadas que aprovechaban para importar mercadería de contrabando. En septiembre de 1965 le encontraron en sus almacenes mercancía por 10.9 millones de soles y 44 millones en impuestos evadidos. El exministro de Marina Florencio Texeira fue procesado y condenado —sanción inédita para un militar. Pero el ministro de Hacienda Francisco Morales Bermúdez le entregó a la Comisión Vargas Haya correspondencia capturada que implicaba a un general (Italo Arbulú, ex jefe del Comando Conjunto), un vicealmirante (Luis Ponce), otros generales, coroneles y tenientes coroneles. El informe del inspector general del ejército —firmado por el comandante Juan Velasco Alvarado— los exoneró a todos por 'falta de pruebas'.",
      "La 'página 11' debe leerse en este contexto, no aparte de él. En mayo de 1968, el general Doig anunció que el mando militar levantaba su veto histórico a Haya de la Torre: era un pacto político para congelar la investigación del contrabando, que avanzaba peligrosamente. Cuando ese pacto no alcanzó, Loret de Mola anunció lo de la página 11 y le entregó al sector golpista del ejército el pretexto que necesitaba. El 3 de octubre los tanques cerraron el Congreso, ocuparon el Palacio de Justicia y —según el propio Vargas Haya— el ejército 'confiscó y saqueó las oficinas y los documentos de la comisión parlamentaria que investigaba el contrabando'. Velasco gobernó hasta 1975. En 1970, la policía secreta destruyó la primera edición del libro de Vargas Haya antes de que pudiera circular. El libro recién apareció en 1976, ya bajo Morales Bermúdez."
    ],
    facts: [
      { label: "Regalía IPC pagada",       value: "≈ 2% del valor de producción" },
      { label: "Comparable Venezuela/México", value: "≈ 50%" },
      { label: "Rentas perdidas 1963-67",  value: "≈ 14-15% del ingreso nacional anual" },
      { label: "Desenlace inmediato",      value: "Golpe del 3 de octubre de 1968" }
    ],
    actors: [
      "International Petroleum Company (subsidiaria de Standard Oil)",
      "Carlos Loret de Mola (presidente del EPF, anuncio del 13/8/1968)",
      "Fernando Belaúnde Terry (presidente, depuesto)",
      "Héctor Vargas Haya (diputado aprista, reformador-eje del cap. 6 de Quiroz)",
      "Florencio Texeira (exministro de Marina, sancionado)",
      "Juan Velasco Alvarado (firmó exoneración de generales, luego golpista)",
      "Francisco Morales Bermúdez (ministro de Hacienda colaborador)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 6 (Asaltos a la democracia).",
      "Vargas Haya, H. — Contrabando (1976, censurado en 1970, publicado en 1976).",
      "Comisión de Diputados (1968) — Más de 500 páginas de denuncias.",
      "Pinelo, A. — The Multinational Corporation as a Force in Latin American Politics."
    ],
    parallel: {
      headline: "Petroperú, Talara nueva y el saqueo por vía estatal",
      period: "2018 — 2024",
      body: [
        "El paralelo más claro de Talara hoy no es un contrato con una empresa extranjera. Es exactamente lo contrario: el rescate continuo de Petroperú, la empresa estatal de petróleo, que cerró 2023 con pérdidas acumuladas de más de 1,500 millones de dólares. La modernización de la Refinería de Talara, presupuestada en 2008 en 1,500 millones de dólares, terminó costando más de 6,500 millones para 2023. Los sobrecostos —el contrato con la española Técnicas Reunidas, las ampliaciones de alcance, los intereses por mora, los costos financieros de los préstamos— se fueron aprobando en sucesivos gobiernos sin que las auditorías de la Contraloría pudieran seguirles el ritmo.",
        "Lo que cambia entre 1954 y 2024 no es la lógica sino la dirección. En 1954, una empresa privada extranjera capturó el sistema de regalías para pagar menos. En 2024, una empresa estatal acumula pérdidas que el Estado paga con decretos de urgencia, mientras los contratos con proveedores extranjeros mantienen márgenes inflados. El Lote 192, que el Estado recuperó cuando Pluspetrol se retiró, no encuentra operador rentable; el contrato con la china CNPC y otros han sido cuestionados por la Contraloría. La 'página 11' sigue siendo el documento clave del caso —solo que ahora es la página 11 del contrato de modernización, o la del acuerdo con CNPC, o la del decreto que da garantías estatales a una empresa quebrada."
      ],
      sources: [
        "Petroperú — Estados financieros 2018-2024.",
        "Contraloría General — Informes especiales sobre Refinería de Talara y Lote 192.",
        "OjoPúblico, Convoca — Series sobre Petroperú (2022-2024)."
      ]
    }
  },
  {
    id: "enci-1976",
    year: 1976,
    title: "EPSA, Pescaperú y el docenio militar",
    era: "Militarismo",
    type: "Fraude fiscal",
    summary: [
      "Los números de Quiroz para los años 1970-1979 son claros: la dictadura militar 'revolucionaria' (Velasco entre 1968 y 1975, Morales Bermúdez entre 1975 y 1980) llegó al 42% del gasto público y al 4.9% del PBI en corrupción —el porcentaje más alto del siglo XX peruano. La mecánica fue distinta a la de Leguía: no fueron comisiones sobre obras, sino ineficiencia masiva y captura de las nuevas empresas estatales.",
      "EPSA (alimentos), Pescaperú, Petroperú, Mineroperú, ECASA y muchas otras siglas controlaron sectores enteros de la economía sin auditoría real: el Congreso estaba cerrado y la prensa había sido expropiada en 1974. Cuando estalló el escándalo de EPSA en octubre de 1974, arrestaron a más de cien empleados y renunciaron dos ministros, pero las pérdidas ya las habían pagado los ciudadanos."
    ],
    media: [
      {
        kind: "portrait",
        label: "Velasco · 1971",
        caption: "Juan Velasco Alvarado (1909–1977), presidente del Gobierno Revolucionario de la Fuerza Armada entre 1968 y 1975. Cerró el Congreso, expropió la prensa y nacionalizó la economía. La corrupción del docenio militar alcanzó el 42% del gasto público — el porcentaje más alto del siglo XX peruano.",
        src: "uploads/enci-velasco-1971.jpg",
        alt: "Retrato oficial del general Juan Velasco Alvarado en 1971, presidente del Gobierno Revolucionario peruano"
      },
      {
        kind: "portrait",
        label: "Tantaleán Vanini · Pescaperú",
        caption: "Gral. Javier Tantaleán Vanini, jefe de Pescaperú y miembro del círculo de Velasco. Gastó fondos de la empresa estatal en jets privados, un equipo de fútbol (Defensor Lima) y lujos personales. El caso paradigmático de la captura del Estado bajo el docenio militar: una empresa pública convertida en cuenta corriente del general que la presidía.",
        src: "uploads/enci-tantalean-vanini.jpg",
        alt: "Retrato del general Javier Tantaleán Vanini, jefe de Pescaperú durante el gobierno militar peruano"
      }
    ],
    extended: [
      "El golpe militar de 1968 cerró el Congreso. El Ejecutivo asumió por decreto todo el poder legislativo y judicial. Reorganizó la Corte Suprema con una ley inconstitucional que le permitía al propio gobierno nombrar a los jueces. Y en 1974 expropió todos los medios de comunicación masivos. Sin Congreso, sin prensa libre y con jueces controlados, denunciar la corrupción era prácticamente imposible. Quiroz lo resumió así: 'destapar escándalos en estas condiciones quedó limitado por el control dictatorial del Poder Judicial y los medios'. La idea de 'espíritu de cuerpo' dentro del ejército impedía que un oficial denunciara a otro.",
      "El caso EPSA mostró cómo funcionaba el fraude estatal. La empresa importaba alimentos básicos (trigo, aceite, leche en polvo) a empresas como Cargill, Continental y Bunge, pagando sobreprecios del 15% al 25%. Las comisiones del 5% al 8% iban a cuentas en Panamá o Miami. Al mismo tiempo, el Estado vendía esos alimentos al consumidor por debajo del costo de importación para que parecieran baratos. La diferencia la cubrían imprimiendo billetes, lo que disparó la inflación. El ministro de Comercio Luis Barandiarán tuvo que renunciar; el general Valdez Angulo, ministro de Agricultura, fue encarcelado pero su caso terminó sobreseído porque era técnicamente difícil separar el fraude del subsidio mal calculado. El caso más escandaloso fue el del general Javier Tantaleán Vanini en Pescaperú: gastó fondos de la empresa en jets privados, equipos de fútbol y lujos varios. Las pérdidas se cubrían con más deuda.",
      "El otro gran capítulo es la corrupción militar en compras de armas. Quiroz documenta que el poder ilimitado de las Fuerzas Armadas 'aumentó sustancialmente la corrupción'. El informe oficial sobre la compra de tanques soviéticos a tasas blandas 'sospechosamente nunca se publicó'. La política proteccionista, en vez de reducir el contrabando, lo aumentó: automóviles, electrodomésticos y televisores a color entraban al país ilegalmente a un ritmo creciente. Cuando Morales Bermúdez derrocó a Velasco en agosto de 1975, encarceló a Tantaleán, a Enrique León Velarde y a los 'altecos' —el grupo más cercano de Velasco— y les embargó cuentas. Pero la Constitución de 1979 que se redactó después conservó defectos importantes: permitía al Presidente emitir decretos económicos a su antojo, suspender garantías por 60 días renovables, y nombrar jueces de la Corte Suprema. Quiroz dijo que esos defectos 'minaron los contrapesos que iban a ser cruciales para frenar la corrupción desde 1980 en adelante'."
    ],
    facts: [
      { label: "Corrupción / PBI 1970-79", value: "≈ 4.9% (record del siglo XX)" },
      { label: "Corrupción / gasto 1970-79", value: "≈ 42% del gasto público" },
      { label: "Caso EPSA",                value: "+100 arrestados, 2 ministros renuncian (1974)" },
      { label: "Empresas estatales clave", value: "EPSA, Pescaperú, Petroperú, Mineroperú, ECASA" }
    ],
    actors: [
      "Juan Velasco Alvarado (presidente 1968-1975)",
      "Francisco Morales Bermúdez (presidente 1975-1980)",
      "General Javier Tantaleán Vanini (Pescaperú, 'La Misión')",
      "Enrique León Velarde (alteco, viceministro del Interior 1971)",
      "Luis Barandiarán (ministro de Comercio, EPSA)",
      "General Enrique Valdez Angulo (ministro de Agricultura, EPSA)",
      "Héctor Vargas Haya (libro Contrabando censurado en 1970)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 6 ('Revolución' militar).",
      "Vargas Haya, H. — Contrabando (1976) y Yo acuso (1980).",
      "Cotler, J. — Clases, Estado y nación en el Perú.",
      "Thorp, R. — Economic Management and Economic Development in Peru and Colombia."
    ],
    parallel: {
      headline: "Qali Warma, Sedapal y la captura de las nuevas estatales",
      period: "2018 — 2024",
      body: [
        "Los doce años de gobierno militar mostraron que toda empresa estatal sin auditoría real funciona como el corregidor colonial: el funcionario aprovecha que controla el flujo del dinero. El programa Qali Warma (alimentación escolar para niños pobres), creado en 2012, manejaba en 2024 un presupuesto de 2,000 millones de soles. Lleva años acumulando denuncias por sobreprecios en contratos con proveedores, alimentos en mal estado entregados a niños y, en 2024, la Defensoría del Pueblo reportó intoxicaciones en al menos siete regiones por productos del programa.",
        "Sedapal, la empresa estatal de agua y desagüe de Lima, acumuló entre 2018 y 2024 más de veinte investigaciones por sobrecostos en contratos de tubería, obras de ampliación y consultorías. La Contraloría descubrió en 2023 que el 65% de los procesos de selección por adjudicación directa tenían 'razones cuestionables' para evitar una licitación pública. La Empresa Nacional de Puertos (Enapu), el Sima, Sedam Huancayo, Electro Ucayali: el patrón se repite. El presupuesto crece, la planilla crece, las auditorías llegan tarde. En 2024 la Contraloría reportó que más de 10,000 funcionarios públicos tenían procesos administrativos pendientes desde 2009. Velasco habría reconocido el diseño: una empresa estatal sin auditoría visible es un negocio con bandera nacional."
      ],
      sources: [
        "Defensoría del Pueblo — Informes Qali Warma 2018-2024.",
        "Contraloría General de la República — Reportes anuales 2019-2024.",
        "OjoPúblico, Convoca — Series sobre Sedapal, Enapu, Qali Warma."
      ]
    }
  },
  {
    id: "primer-garcia-1988",
    year: 1988,
    title: "BCCI, Mirage y Mantilla: el primer aprismo en Hacienda",
    era: "Transición democrática",
    type: "Sobornos políticos",
    summary: [
      "Alan García llegó a la presidencia en julio de 1985 con 36 años, el respaldo entusiasta del APRA —que ganaba el Ejecutivo por primera vez en su historia— y la promesa de 'salvar al Perú'. Cinco años después, dejaba el cargo con una inflación acumulada de más de un millón por ciento, la deuda externa en default, una guerra interna descontrolada y una lista de investigaciones en su contra que iban a tardar tres décadas en cerrarse.",
      "Los expedientes principales fueron tres: el caso BCCI (un soborno de 3 millones de dólares por depositar reservas del Banco Central en un banco de Panamá), los aviones Mirage 2000 negociados con el traficante de armas Abdul-Rahman El-Assir, y la red de financiamiento partidario dirigida por su ministro del Interior Agustín Mantilla, con 6 millones de dólares en cuentas en las Islas Vírgenes a través de un proveedor israelí de armas."
    ],
    inline: {
      kind: "photo",
      bgMode: "light",
      label: "5 000 000 intis · 1991",
      caption: "Billete de 5 millones de intis emitido en 1991. La hiperinflación del primer aprismo borró la moneda: en cinco años, la inflación acumulada superó el millón por ciento. Cada uno de estos billetes valía menos que el papel en el que se imprimía.",
      src: "uploads/primer-garcia-cinco-millones-intis.jpg",
      alt: "Billete peruano de 5 millones de intis emitido en 1991 durante la hiperinflación del primer gobierno aprista"
    },
    media: [
      {
        kind: "photo",
        label: "Alan García · Moncloa · 1987",
        caption: "Alan García con Felipe González en el Palacio de la Moncloa, 30 de enero de 1987. Año y medio antes del estallido del caso BCCI, García recorría capitales europeas presentándose como el líder joven del 'no pago' de la deuda externa. Llegó a los 36 años prometiendo 'salvar al Perú'; dejó el país con un millón por ciento de inflación acumulada y tres procesos abiertos: BCCI, Mirage y Mantilla.",
        src: "uploads/primer-garcia-moncloa-1987.jpg",
        alt: "Alan García abrazando al presidente español Felipe González en el Palacio de la Moncloa, 30 de enero de 1987, durante el primer gobierno aprista"
      },
      {
        kind: "poster",
        bgMode: "light",
        label: "1 000 000 intis · 1990",
        caption: "Billete de un millón de intis (1990). La inflación de los años 1985–1990 fue, según Quiroz, una de las dos peores del siglo XX peruano. La moneda 'inti' fue reemplazada por el 'nuevo sol' al año siguiente.",
        src: "uploads/primer-garcia-millon-intis-1990.jpg",
        alt: "Billete peruano de un millón de intis de 1990, símbolo de la hiperinflación del primer gobierno de Alan García"
      }
    ],
    extended: [
      "El gobierno aprista de 1985-1990 combinó dos estrategias. Por un lado, una política económica fuera de los manuales: el Perú solo pagaría el 10% de sus exportaciones como deuda externa, habría múltiples tipos de cambio controlados, subsidios cruzados, monopolio estatal de la compra de dólares. Por otro lado, un sistema de favores para un grupo cerrado de empresarios conocido como 'los doce apóstoles'. La estrategia funcionó dos años: el PBI creció 9.5% en 1986 y 6.9% en 1987. Después colapsó. La inflación, que había estado en 60% anual, pasó a más del 7,000% para 1990. Antes del colapso, el sistema produjo casos de corrupción que tardarían décadas en investigarse.",
      "El caso BCCI fue el más documentado internacionalmente. El Bank of Credit and Commerce International era un banco con sede en Pakistán y operaciones en Panamá. Entre 1985 y 1986, el Banco Central de Reserva del Perú depositó 250 millones de dólares en ese banco panameño. Cuando el BCCI fue cerrado en julio de 1991 en catorce países al mismo tiempo por lavado y fraude, el fiscal de Manhattan Robert Morgenthau investigó las operaciones peruanas. El 1 de agosto de 1991 reportó que el presidente del BCR (Leonel Figueroa) y el gerente (Héctor Neyra) habían recibido 3 millones de dólares en sobornos en dos cuentas offshore por arreglar el depósito. Morgenthau dijo que García sabía y había aprobado las transacciones. El primer tribunal penal peruano desestimó el caso en 1991 —los jueces habían sido nombrados durante el propio gobierno de García o tenían vínculos fuertes con el APRA. El autogolpe de Fujimori del 5 de abril de 1992 cerró las apelaciones pendientes.",
      "El caso Mirage tuvo trayectoria paralela. La fiscalía documentó reuniones de García con el traficante de armas Abderraman El-Assir por la compra de catorce aviones Mirage 2000 a Francia, que el Perú nunca llegó a usar. El sobrecosto, comparado con lo que el Perú habría podido recuperar revendiéndolos, fue de unos 300 millones de dólares. El caso del tren eléctrico de Lima sumó otros 7 millones de dólares en una cuenta del Barclays Bank de Gran Caimán a nombre del amigo de García, Alfredo Zanatti, según declaró el fiscal italiano Vittorio Paraggio en 1993. El caso Mantilla cerró el cuadro. Agustín Mantilla, ministro del Interior entre 1987 y 1990, fue grabado en video en marzo de 2000 recibiendo 30,000 dólares de Vladimiro Montesinos para financiar la campaña aprista debilitada. Dos compañías en las Islas Vírgenes, a nombre de Mantilla y su hermano, movieron más de 6 millones de dólares en una sucursal del UBS en Miami; el dinero había sido depositado originalmente desde el israelí Discount Bank en 1990, el banco preferido del traficante de armas Zvi Sudit. García negó toda vinculación. En el exilio escribió un libro autodefensivo llamado 'El mundo de Maquiavelo'. Los casos peruanos contra él se desestimaron por prescripción o por resolución favorable de la CIDH. Cuando García volvió a la presidencia entre 2006 y 2011, los expedientes viejos ya estaban en el archivo. Los nuevos —Petroaudios, Caso Construir, Lava Jato— recién empezaban a abrirse."
    ],
    facts: [
      { label: "Sobornos BCCI",         value: "USD 3 millones (Figueroa-Neyra) sobre depósito de 250 millones" },
      { label: "Sobreprecio Mirage",    value: "≈ USD 300 millones (estimación fiscal)" },
      { label: "Tren eléctrico Lima",   value: "USD 7 millones a cuenta Barclays Gran Caimán" },
      { label: "Cuentas Mantilla / Sudit", value: "USD 6 millones en Islas Vírgenes (UBS Miami)" }
    ],
    actors: [
      "Alan García (presidente, 1985-1990)",
      "Agustín Mantilla (ministro del Interior, 1987-1990)",
      "Leonel Figueroa y Héctor Neyra (BCR, sobornados por BCCI)",
      "Abderraman El-Assir (traficante de armas, caso Mirage)",
      "Alfredo Zanatti (amigo de García, cuenta Gran Caimán)",
      "Robert Morgenthau (fiscal de Manhattan, denuncia BCCI 1991)",
      "Fernando Olivera (presidente de la Comisión Olivera, 1990-1991)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 6 (Los medios de Alan García).",
      "Comisión Olivera del Congreso — Informe sobre Mirage y BCCI (1991).",
      "Paraggio, V. — Declaración como fiscal italiano sobre Tralima (Lima, noviembre 1993).",
      "Morgenthau, R. — Audiencias del caso BCCI en el Senado de EE.UU. (1991-1992)."
    ],
    parallel: {
      headline: "Lava Jato confirma a García: la Caja 2 de Odebrecht y los pagos de campaña",
      period: "2017 — 2024",
      body: [
        "Cuando los ejecutivos de Odebrecht empezaron a confesar en 2016 y 2017 los pagos a funcionarios peruanos entre 2005 y 2014, el nombre de García volvió a salir. Jorge Barata declaró que hubo pagos a la campaña presidencial de García en 2006 a través de Luis Nava, su jefe de gabinete. El Ministerio Público abrió en 2017 una investigación por lavado de activos. En abril de 2019, cuando la policía llegó a su casa de Miraflores con orden de detención, García se disparó. La autopsia confirmó el suicidio.",
        "Los casos del primer García (1985-1990) y los del segundo (2006-2011) están separados por una década, pero comparten la misma estructura. Tres elementos se repiten: financiamiento partidario por canales opacos (BCCI / Odebrecht), comisiones sobre compras militares o de infraestructura (Mirage / Interoceánica), y operadores intermedios que centralizan los pagos (Mantilla / Nava). La diferencia es que los documentos de Lava Jato vinieron del propio sistema judicial brasileño bajo acuerdos formales; los del primer García llegaron fragmentariamente desde fuentes estadounidenses, italianas y suizas. El sistema sobrevivió tres décadas; el político no. Eso es lo que Quiroz subrayó al cerrar su libro: la corrupción persiste 'porque está ligada a una tradición política y institucional con un Ejecutivo demasiado fuerte que mina los contrapesos necesarios'."
      ],
      sources: [
        "Procuraduría Ad Hoc del caso Lava Jato — Declaraciones de Jorge Barata (2017-2019).",
        "Sentencia y resoluciones sobre el caso Nava-García (2019-2024).",
        "Convoca, IDL-Reporteros — Series sobre Lava Jato Perú 2017-2024."
      ]
    }
  },

  {
    id: "autogolpe-1992",
    year: 1992,
    title: "Autogolpe del 5 de abril y la captura del Estado",
    era: "Transición democrática",
    type: "Captura del Estado",
    summary: [
      "El autogolpe del 5 de abril de 1992 no fue solo una crisis institucional. Fue el acto legal que habilitó la red de corrupción más grande y mejor documentada de la historia republicana. Fujimori disolvió el Congreso, intervino el Poder Judicial y le entregó al SIN —Servicio de Inteligencia Nacional— el manejo diario del Estado. Sin contrapesos, sin fiscalía, sin prensa libre y sin Congreso, el camino quedó abierto.",
      "Entre 1992 y el año 2000, el círculo de Fujimori desvió aproximadamente 404 millones de dólares; su asesor Vladimiro Montesinos acumuló otros 246 millones en cuentas en Suiza y paraísos fiscales. Las cifras que Quiroz reconstruyó: el 50% del gasto público perdido en corrupción, 4.5% del PBI, entre 14,000 y 20,000 millones de dólares de costo medio anual. El régimen no cayó por presión institucional: cayó porque Montesinos grababa todas sus reuniones como póliza personal —los 2,300 'vladivideos'— y uno de ellos se filtró el 14 de septiembre del 2000."
    ],
    inline: {
      kind: "photo",
      label: "Congreso de la República",
      caption: "El Palacio del Congreso de la República, Lima. La madrugada del 5 de abril de 1992 los tanques rodearon este edificio mientras Fujimori anunciaba la disolución por cadena nacional. Bajo la 'emergencia', el SIN tomó el manejo diario del Estado.",
      src: "uploads/autogolpe-congreso-edificio.jpg",
      alt: "Edificio del Palacio del Congreso de la República del Perú en Lima"
    },
    media: [
      {
        kind: "portrait",
        label: "A. Fujimori",
        caption: "Alberto Fujimori, presidente del Perú 1990–2000. El 5 de abril de 1992 disolvió el Congreso, intervino el Poder Judicial y entregó el manejo del Estado al SIN de Montesinos. Diez años después, los Vladivideos mostrarían el resultado.",
        src: "uploads/autogolpe-fujimori-retrato.jpg",
        alt: "Retrato del presidente Alberto Fujimori del Perú"
      },
      {
        kind: "document",
        bgMode: "paper",
        label: "El Peruano · gazette",
        caption: "Diario oficial El Peruano (1976). El Decreto Ley 25418 del 6 de abril de 1992 —'gobierno de emergencia y reconstrucción nacional'— fue publicado en este diario al día siguiente del autogolpe. Toda la arquitectura constitucional del Perú quedó suspendida en un boletín.",
        src: "uploads/autogolpe-el-peruano-1976.png",
        alt: "Portada del diario oficial El Peruano usado como ejemplo de gaceta gubernamental peruana"
      }
    ],
    extended: [
      "El autogolpe se planeó en el cuartel general del ejército. El general José Valdivia (comandante de la Región Militar de Lima) y el coronel Alberto Pinto Cárdenas (jefe de inteligencia del ejército) ejecutaron las demostraciones de fuerza la noche del domingo 5 de abril mientras Fujimori transmitía un mensaje grabado por televisión. Los comandantes militares de otras regiones fueron convocados a Lima esa misma noche, como precaución contra un contragolpe. El Congreso quedó cerrado indefinidamente; el Poder Judicial intervenido por más de veinte días; las sedes de los principales medios ocupadas casi dos días. Y los archivos del Palacio de Justicia y el Ministerio Público —que contenían información sobre casos del primer García y del régimen militar anterior— fueron confiscados y llevados a un lugar secreto donde 'nunca volvieron a aparecer'.",
      "El detonante inmediato fue Susana Higuchi. Días antes del golpe, la esposa del presidente había denunciado públicamente a sus propios cuñados Rosa, Pedro y Santiago Fujimori por irregularidades en el manejo de las donaciones japonesas. Después del golpe, Higuchi quedó —según Quiroz— 'virtualmente prisionera en el palacio presidencial' mientras Fujimori la declaraba mentalmente inestable. Las ONG familiares que su denuncia exponía (llamadas APENKAI y AKEN) canalizaron durante los diez años siguientes unos 100 millones de dólares en donaciones japonesas y locales. De ese dinero, solo el 10% llegó a los destinatarios originales. Fujimori armó después el aparato familiar: su cuñado Aritomi como embajador en Tokio usando la inmunidad diplomática para mover dinero, los hijos educados en EE.UU. con al menos 460,000 dólares en efectivo sin origen justificado, y los hermanos administrando la red local.",
      "Lo que vino entre abril de 1992 y noviembre de 2000 fue la operación sistemática del sistema paralelo. Unos 250 decretos inconstitucionales firmados; unas 1,600 personas implicadas en las redes de corrupción; unos 404 millones de dólares desviados directamente por el círculo de Fujimori (su ingreso oficial documentado era de 1 millón = 0.3% del total); unos 246 millones de dólares vinculados a Montesinos encontrados en cuentas en Suiza y otros paraísos fiscales. El cálculo total de Quiroz para los diez años: costo medio anual entre 14,000 y 20,000 millones de dólares (incluida la inversión extranjera que el Perú dejó de recibir por la mala reputación); 50% del gasto del gobierno; 4.5% del PBI. La Constitución de 1993, redactada por una asamblea de 80 representantes elegidos en un único distrito electoral nacional, fortaleció al Ejecutivo, debilitó al Congreso y permitió la reelección. El régimen no cayó por presión institucional. Cayó porque Montesinos guardaba videos de sus propias operaciones —los 2,300 'vladivideos'— y uno se filtró el 14 de septiembre de 2000."
    ],
    facts: [
      { label: "Fecha del autogolpe",       value: "5 de abril de 1992" },
      { label: "Decretos inconstitucionales", value: "≈ 250 (1992-2000)" },
      { label: "Costo medio anual",         value: "USD 14,000 - 20,000 millones (Quiroz)" },
      { label: "% gasto público en corrupción", value: "≈ 50% (cuadro A.6)" }
    ],
    actors: [
      "Alberto Fujimori (presidente, 1990-2000)",
      "Vladimiro Montesinos (asesor presidencial, jefe de facto del SIN)",
      "General Nicolás Hermoza Ríos (Comandante del Ejército, 1991-1998)",
      "General José Valdivia (II Región Militar, ejecutor del autogolpe)",
      "Coronel Alberto Pinto Cárdenas (inteligencia militar)",
      "Susana Higuchi (denuncia detonante, virtual prisionera)",
      "Familia Fujimori: Aritomi, Rosa, Pedro, Santiago, Juana Fujimori"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 7 (Conspiraciones corruptas).",
      "Comisión de la Verdad y la Reconciliación — Informe Final (2003), tomo III.",
      "Procuraduría Ad Hoc Anticorrupción — Expedientes 001-2001 a 2300-2010.",
      "Bowen, S. y Holligan, J. — El espía imperfecto."
    ],
    parallel: {
      headline: "El autogolpe fallido de Pedro Castillo (7/12/2022)",
      period: "2022",
      body: [
        "La transmisión grabada de Fujimori el 5 de abril de 1992 tenía atrás meses de planificación, comandos militares coordinados, jueces ya designados para el día siguiente y decretos listos. La transmisión grabada de Pedro Castillo el 7 de diciembre de 2022, anunciando la disolución del Congreso, fue exactamente lo opuesto: un acto improvisado a horas de su tercera moción de vacancia, sin respaldo militar, sin un solo aliado institucional. Los comandantes militares y el alto mando policial se negaron a obedecer la orden. El propio gabinete del presidente lo abandonó. Castillo fue detenido cuatro horas después por su propia escolta cuando intentaba refugiarse en la embajada de México.",
        "El paralelo es importante justamente porque muestra la diferencia. El autogolpe de 1992 funcionó porque la sociedad estaba agotada por el terrorismo, los militares estaban dispuestos, los medios eran capturables y la estructura institucional —jueces nombrados por el Ejecutivo bajo la Constitución de 1979— era frágil. En 2022 ninguna de esas condiciones existía: no hay un Sendero Luminoso para justificar excepciones, los militares cargan 30 años de procesamiento de su rol político tras la CVR, los medios son más difíciles de capturar y la Junta Nacional de Justicia (creada en 2019) limita el control del Ejecutivo sobre los jueces. Quiroz murió en 2013 sin ver este desenlace, pero su tesis se confirmó: las instituciones aprenden a defenderse cuando las han lastimado lo suficiente. Lo que todavía no aprenden a defenderse es del cargo público como negocio personal, que es el otro flanco de la corrupción peruana y sigue casi intacto."
      ],
      sources: [
        "Fiscalía de la Nación — Acusación contra Pedro Castillo por rebelión, 2023.",
        "Comisión Permanente del Congreso — Resolución de vacancia 7/12/2022.",
        "Junta Nacional de Justicia — Ley 30916 (febrero 2019)."
      ]
    }
  },
  {
    id: "vladivideos-2000",
    year: 2000,
    title: "Los Vladivideos y la caída cinematográfica",
    era: "Transición democrática",
    type: "Sobornos políticos",
    summary: [
      "Vladimiro Montesinos grababa todas sus reuniones en una sala del SIN con cámaras ocultas, como póliza personal contra una traición. El 14 de septiembre del año 2000, uno de esos videos —el congresista Alberto Kouri recibiendo 15,000 dólares para cambiar de bancada— salió al aire por el canal de cable Canal N. El régimen no cayó: explotó. En sesenta y cinco días, Fujimori renunció a la presidencia por fax desde Tokio y Montesinos estaba huyendo del país.",
      "El archivo final, recuperado en operaciones sucesivas, incluyó cerca de 2,300 videos analizados por el Congreso y otros 700 bajo investigación judicial. Documentaron la compra de magistrados (la fiscal Blanca Nélida Colán, el juez supremo Alejandro Rodríguez Medrano), de dueños de canales de televisión (los Crousillat, Schütz, los hermanos Winter, Delgado Parker, Calmell del Solar) y de 54 congresistas oficialistas y tránsfugas."
    ],
    media: [
      {
        kind: "document",
        bgMode: "paper",
        label: "Plan Verde · 1989",
        caption: "Fragmento del 'Plan Verde', informe de inteligencia militar de 1989 que diseñó el golpe que finalmente operaron Fujimori y Montesinos en 1992. La hoja de coordinación final muestra que el SIN era el cerebro: el presidente, la cara.",
        src: "uploads/vladivideos-plan-verde.jpg",
        alt: "Documento del Plan Verde, hoja de coordinación de inteligencia militar peruana de 1989"
      },
      {
        kind: "photo",
        label: "Memoria callejera · Lima 2012",
        caption: "Sticker con el rostro de Montesinos pegado en un hidrante de Miraflores, Lima (2012). 'USURA-TQC' juega con su nombre y su condena por usura. Doce años después de la caída del régimen, el asesor presidencial cumplía múltiples condenas firmes y su cara seguía circulando por las calles como advertencia. La memoria urbana es la última instancia.",
        src: "uploads/vladivideos-usura-doc-graffiti.jpg",
        alt: "Sticker callejero de estilo propaganda con el rostro de Vladimiro Montesinos y el texto USURA-TQC pegado en un hidrante rojo en Miraflores, Lima, 2012"
      }
    ],
    extended: [
      "Los sobornos documentados por los Vladivideos tocaron prácticamente todas las instituciones del Estado. Magistrados: la fiscal de la Nación Blanca Nélida Colán archivó sistemáticamente todas las acusaciones contra Montesinos durante diez años; el juez supremo Alejandro Rodríguez Medrano convocaba a otros jueces al SIN para que dictaran sentencias según las instrucciones del asesor; cerca de cincuenta jueces de cortes superiores y provinciales colaboraron con la red. Organismos electorales: José Portillo (jefe de la ONPE) y Alipio Montes de Oca (jefe del JNE) visitaban a Montesinos en el SIN regularmente. Congreso: pagos mensuales de 10,000 a 20,000 dólares a parlamentarios oficialistas. Al congresista Alberto Kouri y a otros tránsfugas, después de las elecciones del 2000, les pagaron 60,000 dólares por cambiar de bancada.",
      "El capítulo más extenso fue el de los medios de comunicación. Los Crousillat (padre e hijo, dueños de América Televisión, canal 4) recibieron unos 600,000 dólares mensuales desde 1997, con refinanciamiento de deuda en el Banco Wiese y pagos a través de la Caja de Pensiones Militar Policial. Ernesto Schütz (Panamericana TV, canal 5) negoció en video más de 12 millones de dólares y se conformó con 9 millones. Los hermanos Samuel y Mendel Winter se apropiaron del canal 2 en 1996, tras la persecución contra Baruch Ivcher, al que el gobierno le quitó la ciudadanía peruana. Genaro Delgado Parker (canal 13) prometió despedir al periodista César Hildebrandt. La 'escuelita del SIN' —reuniones grabadas en las que Montesinos y los estrategas militares les daban instrucciones editoriales a los dueños de los canales— funcionaba como redacción central paralela.",
      "El dinero salía sobre todo de las compras militares. Tres grupos operaban: W21 Intertechnique (Venero y Duthurburu, 473 millones de dólares), Sutex/SEP International (Sudit y Stone, 248 millones), y los proveedores chinos de Joy Way (120 millones). El sistema de comisiones era estándar: 15% para los agentes intermediarios y 15% adicional para Montesinos, que él repartía con sus socios militares y políticos. La Caja de Pensiones Militar Policial perdió unos 500 millones de dólares entre 1992 y 1999, mediante ventas ficticias de bienes raíces sobrevalorados a la propia caja. El caso 'Vaticano' (el narcotraficante Demetrio Chávez Peñaherrera, 1991-1993) documentó pagos de 50,000 dólares mensuales por dejar pasar vuelos de droga desde el alto Huallaga. Los 174 kilos de cocaína encontrados en el avión presidencial en mayo de 1996 y los 162 kilos del BAP Matarani revelaron que el SIN operaba también la exportación de droga. Todo eso sobrevivió porque Montesinos lo grababa. El sistema de control que inventó para protegerse fue también el que lo derrumbó."
    ],
    facts: [
      { label: "Videos analizados",     value: "≈ 2,300 (Congreso) + 700 (judiciales)" },
      { label: "Personas procesadas",   value: "≈ 1,250 (a julio 2003)" },
      { label: "Dinero confiscado",     value: "USD 225 millones (más 1,000 millones en trámite)" },
      { label: "Condenas Montesinos",   value: "+30 cargos, 25 años de prisión (a 2010)" }
    ],
    actors: [
      "Vladimiro Montesinos (asesor presidencial, jefe de facto del SIN)",
      "Matilde Pinchi Pinchi (asistente, colaboradora eficaz)",
      "Alberto Kouri (congresista del primer vladivideo público)",
      "Luis Iberico y Canal N (cadena de filtración)",
      "Crousillat, Schütz, Winter, Delgado Parker (magnates de medios sobornados)",
      "Blanca Nélida Colán (fiscal de la Nación coludida)",
      "José Ugaz (procurador anticorrupción de la transición)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 7 (Redes de corrupción).",
      "Procuraduría Ad Hoc Anticorrupción — Expedientes 001-2001 a 2300-2010.",
      "Bowen, S. y Holligan, J. — El espía imperfecto.",
      "Skylight Pictures — State of Fear (documental con Vladivideos originales)."
    ],
    parallel: {
      headline: "Cuellos Blancos del Puerto y los nuevos 'vladivideos'",
      period: "2018 — 2024",
      body: [
        "La diferencia entre 2000 y 2024 es solo el soporte: lo que Montesinos filmaba en VHS, hoy se graba en celulares y se reenvía por WhatsApp. Pero la lógica documental es exactamente la misma. Los audios del caso 'Cuellos Blancos del Puerto' (julio de 2018) grabaron al consejero del CNM César Hinostroza negociando ascensos, sentencias y favores con un juez supremo y un grupo de fiscales. Los 'audios de Sarratea' (2022) capturaron en tiempo real el reparto previo de contratos en la casa de Breña que Pedro Castillo usaba como gabinete paralelo. Los audios del caso 'Mochasueldos' (2022-2024) muestran a la congresista María Cordero Jon Tay exigiendo a sus trabajadores parte del sueldo.",
        "La diferencia política sí es importante. En 2000, el régimen colapsó en 65 días después del primer vladivideo. En 2018-2024, los audios producen condenas individuales, pero el sistema institucional sigue funcionando casi igual. La fiscal Colán fue reemplazada, pero las fiscales y fiscales que vinieron después —Patricia Benavides, Juan Carlos Villena, Delia Espinoza— han sido todos cuestionados por captura política. La Junta Nacional de Justicia, creada en 2019 para reemplazar al CNM, enfrenta en 2024 un intento del Congreso por inhabilitarla. Como advirtió Quiroz al cerrar su libro: 'los avances anticorrupción pueden volverse permanentes, o ser arrasados otra vez por intereses poderosos que siguen vivos'. Veinticuatro años después, la balanza sigue oscilando."
      ],
      sources: [
        "IDL-Reporteros — Audios CNM (julio 2018) y Mochasueldos (2022-2024).",
        "Fiscalía de la Nación — Carpetas fiscales caso Cuellos Blancos del Puerto y Mochasueldos.",
        "Junta Nacional de Justicia — Informes y resoluciones 2019-2024."
      ]
    }
  },
  {
    id: "petroaudios-2008",
    year: 2008,
    title: "Petroaudios: el segundo García y la primera fuga",
    era: "Post-Fujimori",
    type: "Sobornos políticos",
    summary: [
      "El 5 de octubre de 2008, el programa Cuarto Poder pasó grabaciones de Rómulo León Alegría —un ex-aprista cercano al presidente Alan García— negociando porcentajes sobre concesiones petroleras con un ejecutivo de la empresa noruega Discover Petroleum. Los audios incluían frases inolvidables sobre cómo se cobraba y nombres del entorno presidencial.",
      "El gabinete completo del primer ministro Jorge del Castillo renunció dos días después. La fiscalía abrió investigación. Los implicados se fueron quedando libres por embajadas, demoras y prescripciones. Quince años después no hay ni una sola sentencia firme. Es la versión 2008 de la misma mecánica que operaba en 1869 con el Contrato Dreyfus: vender la concesión de un recurso estratégico antes de hacer el proceso oficial."
    ],
    media: [
      {
        kind: "photo",
        bgMode: "dark",
        label: "Petroaudios · 5 oct 2008",
        caption: "Imagen difundida con la emisión de los petroaudios por el programa Cuarto Poder, 5 de octubre de 2008. Las grabaciones de Rómulo León negociando porcentajes sobre concesiones petroleras con la noruega Discover Petroleum tumbaron al gabinete completo.",
        src: "uploads/petroaudios-cuarto-poder.jpg",
        alt: "Fotograma de los petroaudios emitidos por Cuarto Poder en octubre de 2008"
      },
      {
        kind: "portrait",
        label: "Alan García · 2008",
        caption: "Alan García durante su segundo gobierno (2006–2011). Los petroaudios estallaron en su quinto año y borraron a su gabinete completo. El operador era Rómulo León Alegría, ex-ministro suyo del primer gobierno y compañero de partido desde 1985.",
        src: "uploads/primer-garcia-retrato.jpg",
        alt: "Retrato del presidente peruano Alan García Pérez"
      }
    ],
    extended: [
      "El esquema descubierto por los audios involucraba cinco lotes petroleros costa afuera que Perú-Petro iba a adjudicarle en 2008 a Discover Petroleum, una empresa noruega que había llegado al Perú dos años antes con poca experiencia técnica pero con buenos contactos políticos. Las grabaciones —obtenidas por el contraalmirante (r) Manuel Núñez como parte de una pelea interna en el sector y entregadas a la prensa— capturaron a Rómulo León Alegría (ex-ministro de Pesquería de García, operador histórico del partido) negociando porcentajes con el ejecutivo Alberto Quimper. León hablaba de pagos a 'amigos del Presidente', mencionaba a 'Albertito' (Quimper, que era presidente de Perú-Petro) y a otros funcionarios.",
      "El gobierno reaccionó en dos fases. Primero, el primer ministro Jorge del Castillo presentó la renuncia de todo el gabinete el 9 de octubre y García la aceptó. Yehude Simon asumió como nuevo primer ministro. Segundo, la fiscalía abrió investigaciones y se anularon las adjudicaciones a Discover Petroleum. Rómulo León fue detenido. Quimper fue cesado y luego también detenido. Pero la defensa logró retrasar el proceso con incidente tras incidente. Para 2015, León y Quimper estaban en libertad. El caso siguió en juicio por años. La fiscalía solicitó penas en 2024, pero al cierre del año no había sentencia firme.",
      "La conexión de Alan García con el caso nunca se formalizó judicialmente, pero la cercanía política y familiar de Rómulo León al presidente era pública. Después, durante las investigaciones de Lava Jato (2017-2019), aparecieron evidencias de pagos al entorno presidencial por otros canales (Odebrecht, OAS), sumando una capa nueva al caso. Cuando García se suicidó en abril de 2019, al llegar la policía a detenerlo por Lava Jato, el caso Petroaudios quedó como la antesala formal del colapso. Quiroz lo había anticipado en el epílogo de la edición de 2019 de su libro: la Contraloría había detectado más de 10,000 casos de funcionarios con posibles irregularidades entre 2009 y 2011, pero la Fiscalía no tenía recursos para procesarlos. La línea de continuidad entre el primer y el segundo gobierno de García —entre los expedientes BCCI/Mirage de 1991 y los Petroaudios de 2008— no es casualidad. Es el mismo sistema operando en dos décadas distintas."
    ],
    facts: [
      { label: "Fecha de la emisión",        value: "5 de octubre de 2008 (Cuarto Poder)" },
      { label: "Concesiones canceladas",     value: "5 lotes petroleros costa afuera" },
      { label: "Renuncia del gabinete completo", value: "9 de octubre de 2008 (Del Castillo)" },
      { label: "Estado al 2024",             value: "Sin sentencia firme; algunas prescripciones" }
    ],
    actors: [
      "Alan García (presidente, 2006-2011)",
      "Jorge del Castillo (primer ministro, renunciante)",
      "Rómulo León Alegría (operador aprista, ex-ministro)",
      "Alberto Quimper (presidente de Perú-Petro)",
      "Discover Petroleum (empresa noruega)",
      "Contraalmirante (r) Manuel Núñez (fuente original de las grabaciones)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, epílogo (Incertidumbres de la anticorrupción).",
      "Cuarto Poder, América TV — Emisión del 5 de octubre de 2008.",
      "Procuraduría Especializada Anticorrupción — Carpetas fiscales Petroaudios (2008-2024).",
      "Contraloría General de la República — Informes 2009-2011."
    ],
    parallel: {
      headline: "Petroperú, Lote 192 y los nuevos petroaudios del 2024",
      period: "2022 — 2024",
      body: [
        "La mecánica de las adjudicaciones con conversaciones previas vuelve a aparecer en la gestión reciente del petróleo peruano. Las negociaciones del Lote 192 (Loreto) con la china CNPC y otras operadoras desde 2020, los contratos de la nueva refinería de Talara con Técnicas Reunidas (sobrecostos por 5,000 millones de dólares al 2023), y los acuerdos por el Lote Z-2B han sido cuestionados por la Contraloría por opacidad en los procesos previos a la firma. En 2023, audios filtrados a IDL-Reporteros mostraron a operadores políticos de Petroperú discutiendo condiciones que todavía no se habían publicado oficialmente.",
        "La diferencia con los Petroaudios de 2008 es la dirección. En 2008, una empresa extranjera quería entrar al mercado peruano y negociaba comisiones para que le adjudicaran un lote. En 2024, es una empresa estatal en crisis (Petroperú) la que negocia rescates y subsidios del Estado con un círculo cerrado de contratistas y operadores políticos. Pero la mecánica de captura es idéntica: la decisión real se toma antes del proceso oficial, las comisiones se acuerdan en conversaciones privadas, y la opacidad protege a los actores hasta que una filtración rompe el silencio. Cuando Quiroz advirtió en 2019 sobre 'poderosos intereses listos a arrasar los avances anticorrupción', no pensaba en Discover Petroleum en particular. Pensaba en la mecánica que Discover usó, y que sigue disponible para cualquier nuevo operador que quiera replicarla."
      ],
      sources: [
        "Petroperú — Estados financieros 2018-2024 y reportes de auditoría.",
        "Contraloría General — Informes sobre Lote 192 y Refinería de Talara (2018-2024).",
        "IDL-Reporteros, OjoPúblico — Series sobre Petroperú y contratos petroleros 2022-2024."
      ]
    }
  },

  {
    id: "lavajato-2018",
    year: 2018,
    title: "Lava Jato Perú: cinco presidentes, una caja",
    era: "Post-Fujimori",
    type: "Sobornos políticos",
    summary: [
      "Cuando la Policía Federal de Brasil destapó en marzo de 2014 el 'Caso Lava Jato' contra la constructora Odebrecht y otras empresas, nadie imaginaba que el caso más documentado iba a ser el peruano. En 2016, los ejecutivos brasileños firmaron un acuerdo de colaboración con la fiscalía y confesaron pagos por al menos 29 millones de dólares a funcionarios peruanos entre 2005 y 2014.",
      "El alcance es histórico: cinco presidentes implicados (Toledo, García, Humala, Kuczynski, y la candidata Keiko Fujimori). Cuatro de ellos pasaron por prisión preventiva o estuvieron detenidos en algún momento del proceso. Alan García se suicidó en abril de 2019 cuando los fiscales llegaron a detenerlo. Alejandro Toledo fue condenado en octubre de 2024 a veinte años de cárcel."
    ],
    inline: {
      kind: "photo",
      bgMode: "dark",
      label: "Lava Jato · montaje",
      caption: "Operación Lava Jato: sede de Petrobras, Policía Federal, Sérgio Moro, Deltan Dallagnol y el logotipo de Odebrecht. La trama brasileña que destapó 29 millones de dólares en sobornos confesados a funcionarios peruanos entre 2005 y 2014.",
      src: "uploads/lavajato-montaje.jpg",
      alt: "Montaje visual de la Operación Lava Jato: edificios de Petrobras, Policía Federal de Brasil, Sérgio Moro y logo de Odebrecht"
    },
    media: [
      {
        kind: "poster",
        bgMode: "light",
        label: "Odebrecht · logo",
        caption: "Logotipo corporativo de Odebrecht (2016). La 'División de Operaciones Estructuradas' que pagó sobornos en medio continente operaba como una unidad formal dentro de esta marca.",
        src: "uploads/lavajato-odebrecht-logo.png",
        alt: "Logotipo corporativo de la constructora brasileña Odebrecht"
      },
      {
        kind: "portrait",
        label: "Marcelo Odebrecht",
        caption: "Marcelo Bahia Odebrecht, CEO de la constructora homónima y operador de la 'División de Operaciones Estructuradas': la caja paralela que pagaba sobornos a funcionarios de medio continente.",
        src: "uploads/lavajato-odebrecht-retrato.jpg",
        alt: "Retrato fotográfico de Marcelo Bahia Odebrecht, CEO de Odebrecht"
      }
    ],
    extended: [
      "La 'Caja 2' de Odebrecht era una división formal de la empresa, dirigida desde 2006 por la llamada 'División de Operaciones Estructuradas' bajo Marcelo Odebrecht. Manejaba una caja paralela que se alimentaba con sobreprecios en contratos públicos —entre el 3% y el 5% del valor adjudicado— y se usaba para pagar sobornos a funcionarios y comisiones a operadores políticos. Los pagos viajaban a cuentas en Antigua, Barbados, Andorra y Suiza, controladas por testaferros como Josef Maiman, Adolfo Toledo Manrique (hermano del expresidente) y Jorge Barata, el jefe local de Odebrecht en Lima durante una década.",
      "Los proyectos cuestionados son emblemáticos. La Carretera Interoceánica Sur, tramos 2 y 3 (2005, adjudicación pre-pactada con el círculo de Toledo, sobrecosto final de unos 700 millones de dólares). La Línea 1 del Metro de Lima (2009, continuada bajo García). Olmos (2010, fase agrícola). Costa Verde del Callao (2013). Gasoducto Sur Peruano (2014, adjudicado bajo Humala, cancelado en 2017 sin que el gas llegara nunca al sur). Línea 2 del Metro de Lima (2014, adjudicada bajo Humala, todavía en construcción al 2024 con costos finales sobre los 8,000 millones de dólares cuando el presupuesto inicial era de 5,346). En cada caso, el patrón es el mismo que Quiroz describió para el Contrato Dreyfus de 1869: la decisión está tomada antes del proceso formal, el adjudicatario reparte por adelantado participaciones a los políticos que defenderán la firma, y los sobrecostos posteriores cubren tanto las comisiones como los errores de cálculo.",
      "El estado del caso a 2024 es desigual. Alejandro Toledo: extraditado desde Estados Unidos en 2023, condenado a 20 años en octubre de 2024 por la Interoceánica. Alan García: se suicidó el 17 de abril de 2019, antes de que la policía pudiera detenerlo en su casa. Ollanta Humala: en juicio oral con su esposa Nadine Heredia (refugiada en Brasil), esperando sentencia. Pedro Pablo Kuczynski: con prisión domiciliaria. Keiko Fujimori: en juicio oral, la fiscalía pide 30 años, sentencia pendiente. Pero el patrón institucional que el caso reveló es más importante que las sentencias individuales. Como dijo Quiroz al cerrar su libro: la corrupción persiste porque está ligada 'a una tradición política e institucional con un Poder Ejecutivo demasiado fuerte que mina los contrapesos necesarios'. Lava Jato no es la excepción que confirma la regla. Es la regla documentada en lenguaje judicial moderno."
    ],
    facts: [
      { label: "Sobornos confesados",   value: "USD 29 millones (Perú, 2005-2014)" },
      { label: "Expresidentes implicados", value: "5 (Toledo, García, Humala, PPK, Castillo no Lava Jato pero relacionado)" },
      { label: "Sobrecosto Interoceánica", value: "≈ USD 700 millones" },
      { label: "Condena Toledo (2024)", value: "20 años de prisión" }
    ],
    actors: [
      "Marcelo Odebrecht (CEO, Operaciones Estructuradas)",
      "Jorge Barata (jefe local en Perú, colaborador eficaz)",
      "Alejandro Toledo (presidente 2001-2006, condenado)",
      "Alan García (presidente 2006-2011, suicidio 2019)",
      "Ollanta Humala y Nadine Heredia (presidencia 2011-2016, juicio en curso)",
      "Pedro Pablo Kuczynski (presidente 2016-2018)",
      "Keiko Fujimori (candidata, juicio en curso)"
    ],
    sources: [
      "Acuerdo de Colaboración Odebrecht-Ministerio Público del Perú (2019).",
      "Procuraduría Ad Hoc del caso Lava Jato — Expedientes 2017-2024.",
      "Sentencia Toledo (Sala Penal Nacional, octubre 2024).",
      "IDL-Reporteros, Convoca, OjoPúblico — Archivos Lava Jato 2017-2024."
    ],
    parallel: {
      kicker: "Eco histórico",
      headline: "Quiroz lo advirtió en 2008: 'la corrupción persistirá a menos que se la contenga sistemáticamente'",
      period: "1869 — 2024",
      body: [
        "Lava Jato no nace en 2014 ni la inventó Odebrecht. La mecánica del 'pago antes de la adjudicación' Quiroz la documenta desde el Contrato Dreyfus de 1869: el reparto anticipado de acciones por 60 millones de francos a peruanos estratégicos (Juan Martín Echenique, Francisco de Rivero, Luis Benjamin Cisneros, Fernando Casos) antes del voto del Congreso. El 'Premio del virrey' del siglo XVIII reservaba un porcentaje fijo del cargo para la cúpula. La 'comisión' a Juan Leguía sobre los bonos de Seligman (1928) usaba la misma lógica: el contratista paga por adelantado al político por la decisión que va a tomar después.",
        "Quiroz cerró su libro con una advertencia que vale leer pensando en Lava Jato: 'Para alcanzar un desarrollo real, el Perú y otras sociedades parecidas deben reducir radicalmente las cargas económicas e institucionales que produce la corrupción sistémica, con medios colectivos propios. Los efectos dañinos de una corrupción descontrolada nunca deben subestimarse'. Quiroz murió en 2013. No vio las confesiones de Barata, ni la extradición de Toledo, ni el suicidio de García. Pero su tesis predijo la mecánica con precisión. El sistema corrupto peruano no es accidente, no es excepción, no es 'mala gestión'. Es —desde el virrey Toledo hasta el presidente Toledo, separados por más de cuatro siglos— el modelo operativo del aparato del Estado cuando no encuentra resistencia institucional."
      ],
      sources: [
        "Quiroz, A. — Historia de la corrupción en el Perú (Johns Hopkins UP, 2008; IEP 2013, 2019).",
        "Comparación de casos: cap. 3 (Dreyfus), cap. 4 (Leguía), cap. 7 (Fujimori-Montesinos)."
      ]
    }
  },
  {
    id: "vacunagate-2021",
    year: 2021,
    title: "Vacunagate y el acceso privilegiado de siempre",
    era: "Post-Fujimori",
    type: "Captura del Estado",
    summary: [
      "Febrero de 2021. El Perú llevaba once meses de pandemia con más de 40,000 muertos y todavía no había comprado oficialmente ni una sola vacuna. La periodista Roxana Romero reveló entonces que 487 funcionarios, familiares y allegados —incluido el expresidente Martín Vizcarra, varios ministros, embajadores, rectores y sacerdotes— habían sido vacunados en secreto con dosis 'de cortesía' que Sinopharm había enviado para los ensayos clínicos.",
      "El escándalo no fue una excepción del sistema: fue el sistema operando con normalidad. Al ciudadano común le tocaba la cola, la cifra de muertos y la incertidumbre. Al funcionario le tocaba el acceso por tener el cargo. La indignación pública que ya había derrocado al presidente Manuel Merino en noviembre de 2020 se profundizó y terminó, cuatro meses después, en el voto que llevó a Pedro Castillo a la presidencia."
    ],
    media: [
      {
        kind: "photo",
        bgMode: "light",
        label: "Sinopharm · vacuna",
        caption: "Vial de la vacuna Sinopharm contra el COVID-19. De los 1,200 viales del ensayo clínico que llegaron al Perú entre septiembre y diciembre de 2020, 487 dosis 'extra' acabaron en presidentes, ministros, embajadores y allegados — antes que en cualquier trabajador de salud.",
        src: "uploads/vacunagate-sinopharm-vacuna.jpg",
        alt: "Vial de la vacuna Sinopharm contra el COVID-19, fabricada en China"
      },
      {
        kind: "portrait",
        label: "Vizcarra · primer vacunado",
        caption: "Martín Vizcarra, presidente del Perú 2018–2020. Recibió dosis de Sinopharm en secreto en octubre de 2020 mientras aún era presidente y mientras el sistema sanitario peruano enfrentaba el colapso. La primera dosis fuera de protocolo abrió la lista de los 487. El Congreso lo inhabilitó por diez años en 2021 por este caso.",
        src: "uploads/vacunagate-vizcarra-2018.jpg",
        alt: "Retrato oficial del presidente Martín Vizcarra del Perú en 2018"
      }
    ],
    extended: [
      "La cronología fue así. En enero de 2020 llegó al Perú la farmacéutica china Sinopharm para hacer ensayos clínicos de su candidata vacuna BBIBP-CorV. La Universidad Peruana Cayetano Heredia (UPCH) era la contraparte académica. Hacia octubre de 2020 —cuando el resto del país enfrentaba la segunda ola con el sistema de salud colapsado y oxígeno racionado— las dosis 'de cortesía' empezaron a circular dentro del círculo presidencial. El expresidente Vizcarra, ya inhabilitado por el Congreso pero todavía influyente, fue vacunado el 2 de octubre. Su esposa Maribel Díaz también. La operación se hizo con discreción administrativa: la Cancillería estaba negociando en paralelo con Sinopharm la compra oficial de la vacuna, lo que ponía a los funcionarios involucrados en un evidente conflicto de interés.",
      "La lista de los 487 incluyó figuras de los tres poderes del Estado. Ministros en ejercicio: Pilar Mazzetti (Salud), Elizabeth Astete (Relaciones Exteriores). Rectores universitarios: Carlos Cabrera (UPCH), Aída Hamann (San Marcos). Familiares de funcionarios. Sacerdotes de instituciones católicas vinculadas al gobierno. Personal de la Cancillería que negociaba la compra. En total fueron unas 3,200 dosis aplicadas irregularmente, de las cerca de 12,000 'de cortesía' que envió Sinopharm —las demás se usaron oficialmente en los ensayos. Pero el número técnico importa menos que el patrón social: ante una emergencia sanitaria masiva, el acceso al recurso escaso (la vacuna) se distribuyó por red de contactos institucional, no por necesidad médica ni orden público.",
      "Las consecuencias jurídicas fueron limitadas. Vizcarra fue inhabilitado políticamente por diez años por el Congreso en abril de 2021, sanción que confirmó el Tribunal Constitucional. Las exministras Mazzetti y Astete renunciaron y enfrentan procesos penales aún sin sentencia firme a 2024. La Universidad Cayetano Heredia entró en crisis institucional. Pero Vacunagate fue el espejo de algo más profundo: el acceso privilegiado a recursos del Estado funciona como sistema, no como excepción. Quiroz lo había advertido cuatro siglos antes con una frase que sigue vigente: 'la corrupción adopta múltiples formas y se inventa de nuevo constantemente. Por eso es una de las causas principales del subdesarrollo peruano'. Vacunagate no inventó nada. Solo adaptó la vieja mecánica a una emergencia sanitaria."
    ],
    facts: [
      { label: "Vacunados irregulares", value: "487 personas identificadas" },
      { label: "Período",               value: "Octubre 2020 — Enero 2021" },
      { label: "Dosis irregulares",     value: "≈ 3,200 de 12,000 'de cortesía'" },
      { label: "Inhabilitación Vizcarra", value: "10 años (Congreso, abril 2021)" }
    ],
    actors: [
      "Martín Vizcarra (expresidente, primer vacunado irregular)",
      "Pilar Mazzetti (ministra de Salud)",
      "Elizabeth Astete (ministra de Relaciones Exteriores)",
      "Universidad Peruana Cayetano Heredia (contraparte del ensayo)",
      "Sinopharm (laboratorio chino)",
      "Roxana Romero (periodista que reveló el caso)"
    ],
    sources: [
      "Romero, R. — Reportajes Vacunagate, El Comercio / Cuarto Poder, febrero 2021.",
      "Comisión Investigadora del Congreso — Informe final Vacunagate (2022).",
      "Tribunal Constitucional — Sentencia sobre inhabilitación de Vizcarra (2022).",
      "Defensoría del Pueblo — Informes sobre acceso desigual a vacunas (2021-2022)."
    ],
    parallel: {
      kicker: "Eco histórico",
      headline: "El acceso privilegiado como sistema, no como excepción",
      period: "1581 — 2021",
      body: [
        "La 'cortesía' al funcionario no la inventó Sinopharm. Es una de las constantes más viejas del sistema peruano. En el siglo XVIII, los corregidores cobraban 'derecho de cobijo' por dejar jugar a las cartas en su casa. En el XIX, los consignatarios del guano financiaban candidaturas presidenciales a cambio de contratos. En el Oncenio de Leguía, las donaciones japonesas para 'niños pobres' terminaban en las cuentas de la familia presidencial. Bajo Fujimori, las dosis del SIS 'de cortesía' iban primero al círculo del Servicio de Inteligencia. La estructura es la misma: el funcionario accede primero al recurso escaso porque su cargo le da prioridad, no porque lo necesite más.",
        "Quiroz cerró su libro con una observación que se aplica perfectamente a Vacunagate: el Perú vive 'un continuo de incentivos institucionales e informales que premian la corrupción'. Lo que el caso muestra es que la corrupción del siglo XXI no necesita necesariamente la firma del contratista en una página oculta del contrato. A veces solo necesita una llamada telefónica, una lista en Excel y la confianza de que el sistema institucional va a reaccionar tarde. Vacunagate confirmó eso último: el sistema reaccionó, pero las inhabilitaciones llegaron meses después y solo a algunas figuras visibles. El resto del padrón siguió en funciones."
      ],
      sources: [
        "Quiroz, A. — Historia de la corrupción en el Perú (cierre, capítulo final).",
        "Defensoría del Pueblo — Análisis comparativo sobre privilegios funcionales en emergencias (2021-2022)."
      ]
    }
  }
];
