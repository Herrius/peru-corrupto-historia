/* Casos de corrupción en el Perú (1532–2025) — 15 casos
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
      "El virrey Francisco de Toledo no inventó la codicia, pero sí la arquitectura que la haría imparable. Entre 1569 y 1581 ordenó el cobro del tributo indígena, fijó la mita minera para Potosí y Huancavelica, y delegó toda la operación en los corregidores de indios: funcionarios pagados modestamente por la Corona, pero con licencia tácita para comerciar dentro de sus distritos.",
      "Sobre esa licencia se construyó el primer gran ciclo de corrupción peruano. Dos siglos después, cuando Antonio de Ulloa llegue a denunciarlo, encontrará el mismo diseño en pie: el cargo público convertido en concesión privada y la denuncia como género literario sin consecuencias."
    ],
    inline: { kind: "document", label: "Cédula real · 1581", caption: "Ordenanzas de Toledo, fragmento" },
    media: [
      { kind: "portrait", label: "Virrey F. de Toledo", caption: "Francisco de Toledo, V virrey del Perú" },
      { kind: "photo",    label: "Potosí · Cerro Rico",  caption: "Cerro Rico de Potosí, grabado anónimo" }
    ],
    extended: [
      "Toledo asumió el virreinato con un mandato claro: maximizar la producción argentífera del Cerro Rico. Para lograrlo necesitaba dos cosas que la Corona no podía darle directamente —mano de obra masiva y administración local barata— y las obtuvo creando dos instituciones que sobrevivirían a su gobierno por más de dos siglos: la mita minera, que reclutaba cuotas obligatorias de trabajadores indígenas, y el corregimiento de indios, que entregaba a un funcionario el cobro del tributo y la justicia ordinaria dentro de un distrito. El diseño combinaba poder político, recaudatorio y comercial en una sola persona. En la teoría era eficiencia. En la práctica, como advertirían Guamán Poma de Ayala hacia 1615 y el sargento Juan de Aponte en 1622, era una franquicia.",
      "El mecanismo concreto se documentó hasta el cansancio. Los corregidores cobraban el tributo a más indios de los que oficialmente reportaban —doble contabilidad protegida por la complicidad pagada de caciques y curas— y completaban su ingreso con el reparto forzado: venta obligatoria de mercancías y mulas a precios exorbitantes, casi siempre a crédito que jamás se cobraba en condiciones normales. La 'plata piña' (sin sellar, sin quintar) salía del circuito oficial hacia el contrabando, vía Panamá o, más tarde, Buenos Aires. Cuando un corregidor terminaba su mandato, el juez de residencia encargado de auditarlo solía pertenecer al mismo círculo de patronazgo, o cobraba para que la pesquisa se diluyera en tecnicismos. Antonio de Ulloa y Jorge Juan, comisionados por Madrid en 1735, calcularon que el sistema enriquecía a virreyes, oidores y corregidores en proporciones que iban del medio millón al millón de pesos por gestión.",
      "Las consecuencias se miden en dos escalas. En la corta, la rebelión de Túpac Amaru II en 1780 atacó frontalmente al corregidor y al reparto, y obligó a las reformas borbónicas a abolir formalmente el cargo en 1784 sustituyéndolo por el sistema de intendencias. En la larga, el modelo institucional sobrevivió a su nombre: los subdelegados de las intendencias reprodujeron las mismas prácticas, la venta de oficios persistió hasta 1812, y el patrimonialismo del Ejecutivo —el virrey y su séquito decidiendo quién accede a qué renta— se transfirió intacto a la República. Según los cálculos de Quiroz, entre 1700 y 1719 los costos de la corrupción colonial llegaron al 88% del gasto público registrado. No fue un periodo excepcional: fue el cimiento."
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
        "El corregidor toledano era un funcionario modestamente pagado por la Corona que monetizaba el cargo cobrando una tajada del tributo y del comercio forzado que él mismo administraba. La práctica del 'mochasueldo' descubierta en el Congreso peruano entre 2022 y 2024 reproduce el diseño con precisión: el congresista contrata personal con presupuesto público y exige a sus trabajadores devolver mensualmente entre 30% y 50% del sueldo a cambio de mantenerlos en el puesto.",
        "Para julio de 2024 la Fiscalía investigaba a más de veinticinco congresistas — entre ellos María Cordero Jon Tay (Fuerza Popular, condenada), Magaly Ruiz, Rosselli Amuruz y Jorge Flores Ancachi — por este esquema. El caso paralelo 'Los Niños' añadió la otra mitad del corregidor: votar como bloque y designar autoridades en ministerios a cambio de favores políticos y económicos durante el gobierno de Pedro Castillo (2021-2022). Quinientos años después, el mecanismo —cargo público convertido en franquicia personal— se mantiene; lo que cambió es que la operación ahora se filma con celular en lugar de quedar archivada en el Consejo de Indias. El archivo final, sin embargo, sigue siendo parecido: la mayoría de los procesos avanza con lentitud, las sanciones rara vez alcanzan al núcleo del esquema, y el siguiente periodo legislativo encuentra a la institución intacta."
      ],
      sources: [
        "Fiscalía de la Nación — Carpetas fiscales caso 'Mochasueldos', 2022-2024.",
        "Comisión de Ética del Congreso — Informes sobre María Cordero, Magaly Ruiz, Rosselli Amuruz, Jorge Flores Ancachi.",
        "IDL-Reporteros y Sudaca — Reportajes 'Los Niños' (2022-2023)."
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
      "El juicio de residencia y la visita eran, en teoría, los dos grandes mecanismos de control de la Corona sobre sus virreyes, oidores y corregidores. En la práctica funcionaban como un trámite ceremonial: el juez encargado de auditar al funcionario saliente pertenecía al mismo círculo de patronazgo y resolvía el caso por prescripción, tecnicismo o multa simbólica.",
      "En 1662 una carta anónima al rey describió el problema con precisión: 'las cartas que informaban al rey sobre malos administradores no llegaban a su destino porque eran entregadas a las mismas autoridades a las que denunciaban'. Tres siglos después, el diagnóstico sigue siendo reconocible."
    ],
    media: [
      { kind: "document", label: "Expediente · Larecaja", caption: "Auto de visita archivado, c. 1702" },
      { kind: "poster",   label: "Real Audiencia",        caption: "Sello de la Real Audiencia de Lima" }
    ],
    extended: [
      "La visita y el juicio de residencia eran herencia medieval castellana adaptada al virreinato. Cada funcionario al final de su gestión debía someterse a una auditoría pública en la que cualquier vecino podía presentar cargos. Sobre el papel era un sistema sólido. En la operación, los costos del visitador los pagaba indirectamente el inspeccionado —hospedaje, alimentación, regalos— y el juez de residencia, designado desde Lima, solía haber sido amigo, deudor o socio comercial del corregidor que auditaba. El historiador Felipe Guamán Poma ya describía hacia 1615 a estos jueces como 'lobos y canes' del mismo rebaño.",
      "Los casos documentados por Quiroz son extensos. El conde del Villar (1584-1589) fue acusado por su sobrino Diego de Portugal, su hijo Jerónimo de Torres y su secretario Juan Bello como mediadores de sobornos; cayó solo cuando lo excomulgó la Inquisición. El marqués de Mancera (1639-1648) fue residenciado con cargos por asignar 343,000 pesos en salarios a sus criados; los cargos se diluyeron por prescripción. Castelldosrius (1707-1710) fue separado de su cargo —caso casi único— pero su residencia tardía de 1717 no sancionó a sus herederos. La pauta común: el expediente sobrevive, el castigo no.",
      "El mecanismo se reformó tarde y mal. Las reformas borbónicas intentaron sustituir el juicio de residencia por la visita general y por las intendencias (1784). El visitador José Antonio de Areche, llegado al Perú en 1777 con copia personal del 'Discurso' confidencial de Ulloa, encontró 'difundida corrupción e hipocresía' en la nobleza criolla peruana y exigió al virrey Guirior despedir a sus asesores. Guirior se negó. Areche logró eventualmente que removieran a Guirior, pero el sistema sobrevivió: los nuevos subdelegados de las intendencias reprodujeron las prácticas del corregidor. La capacidad de cualquier sistema autoritativo de auditarse a sí mismo dependía, entonces como ahora, de que el auditor no compartiera mesa con el auditado."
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
        "El sistema de la visita virreinal asumía que un funcionario nombrado por el poder central podía auditar limpiamente a otro funcionario del mismo poder central. La operación 'Cuellos Blancos del Puerto', destapada en julio de 2018 por IDL-Reporteros, mostró cómo seguía siendo válido el supuesto inverso: un consejero del Consejo Nacional de la Magistratura (César Hinostroza), un juez supremo (Walter Ríos) y un grupo de fiscales y jueces negociaban en audios sentencias, ascensos y archivos a cambio de favores. El órgano encargado de elegir jueces era, en los hechos, una franquicia.",
        "El caso desembocó en la disolución del CNM y su reemplazo por la Junta Nacional de Justicia, pero la Comisión de Ética del Congreso siguió funcionando con la lógica vieja: investiga a sus miembros con sus miembros. Entre 2021 y 2024 archivó denuncias contra Patricia Chirinos, Luis Cordero Jon Tay, Pasión Dávila y otros, casi siempre por mayoría política antes que por evidencia. La residencia del virrey Mancera y la denuncia contra Magaly Ruiz comparten una arquitectura: el órgano que audita pertenece al mismo gremio que el auditado. La sanción, cuando llega, llega después y reducida."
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
    title: "Amat, Huancavelica y el soborno tasado",
    era: "Virreinato",
    type: "Cargos vendibles",
    summary: [
      "En 1758 el científico ilustrado Antonio de Ulloa llegó como gobernador a Huancavelica, mina de mercurio que era la columna del sistema imperial de plata. Encontró cuentas falsificadas, derrumbes deliberados, oficiales reales que vendían el azogue al margen del registro y un soborno extraoficial tasado en 10,000 pesos anuales que el cargo debía entregar al virrey Amat y Junyent.",
      "Ulloa se negó. Lo destituyeron en 1764. El precio del cargo, según las reformas borbónicas, no era oficial — pero estaba calculado al peso, como una alcabala invisible."
    ],
    inline: { kind: "photo", label: "Huancavelica · siglo XVIII", caption: "Mina de Santa Bárbara, grabado de época" },
    media: [
      { kind: "document", label: "Asiento de alcabala", caption: "Subasta de cobro, archivo virreinal" },
      { kind: "portrait", label: "Virrey Amat y Junyent", caption: "Manuel Amat, virrey 1761-1776" }
    ],
    extended: [
      "Las reformas borbónicas (1700-1790) intentaron racionalizar el aparato administrativo virreinal y elevar la recaudación. Se elevó la alcabala del 4% al 6%, se reorganizaron las cajas reales, se instituyó el sistema de intendencias (1784) y se abolieron progresivamente las ventas hereditarias de oficios. Pero el aparato cobraba en práctica el doble: una tasa nominal —la que aparecía en los registros— y una efectiva, mucho mayor, que incluía sobornos al asentista, regalos al corregidor, comisiones al juez de residencia y el 'premio' tradicional del virrey.",
      "El caso de Huancavelica documenta la mecánica con detalle inusual. El gobernador interino que precedió a Ulloa, Pablo de la Vega y Barcena (1755-1758), había ganado más de 30,000 pesos al año por medios ilícitos —cifra extraordinaria considerando que el salario legal de un oidor de Lima era de 4,000 a 5,000 pesos al año, el de un oficial real de 400 pesos al año, y el de un trabajador minero libre de 200 pesos al año. Ulloa rechazó los regalos acostumbrados —barras de plata por el día del santo del virrey, juegos de cartas en su morada como derecho de cobijo— y se negó a entregar el soborno tasado de 10,000 pesos al virrey Amat. El conflicto se elevó al juicio de residencia. Amat, asesorado por el legalmente flexible José Perfecto de Salas, declaró que el reformador era él mismo culpable de los abusos que denunciaba.",
      "Ulloa fue removido en julio de 1764 y enviado a Luisiana. Su fiador, Juan de Alasta, fue encarcelado por venganza y enloqueció en prisión. El cargo de gobernador volvió a la órbita del virrey con el nombramiento de Carlos Beranger, dependiente de Amat. La mina siguió declinando hasta su cierre en 1812; el mercurio se importó desde España. Quiroz subraya la lección: las reformas borbónicas funcionaron donde no chocaron con redes patrimoniales arraigadas, y fracasaron donde sí. La tasa real de la corrupción colonial entre 1750 y 1770 osciló entre el 59% y el 77% del gasto público —medida que solo bajaría brevemente en el ciclo Escobedo-Taboada (1780-1796), antes de regresar a niveles altos con Pezuela en 1816-1821."
    ],
    facts: [
      { label: "Soborno tasado del cargo", value: "10,000 pesos anuales (gobernador → virrey)" },
      { label: "Salario legal del oidor",  value: "4,000 — 5,000 pesos al año" },
      { label: "Tasa nominal alcabala",    value: "6% (post-reforma borbónica)" },
      { label: "Tasa efectiva con sobornos", value: "12 — 14% en operación" }
    ],
    actors: [
      "Antonio de Ulloa (gobernador-reformador, 1758-1764)",
      "Manuel Amat y Junyent (virrey, 1761-1776)",
      "José Perfecto de Salas (asesor legal del virrey)",
      "Pablo de la Vega y Barcena (gobernador interino corrupto)",
      "José de Gálvez y Jorge Escobedo (arquitectos de la reforma borbónica)"
    ],
    sources: [
      "Quiroz, A. — Historia de la corrupción en el Perú, cap. 1 (Huancavelica, círculos de patronazgo virreinales).",
      "Ulloa, A. — Relación de gobierno de Huancavelica (1763, manuscrito).",
      "Ulloa, A. — Informes a Carlos III (Cádiz, 1771).",
      "Moreno Cebrián, A. y Sala i Vila, N. — El 'premio' de ser virrey."
    ],
    parallel: {
      headline: "El 'diezmo' a los gobernadores regionales y los Cofres de la Gestión",
      period: "2014 — 2024",
      body: [
        "El sistema borbónico tasaba informalmente el cargo: el gobernador entregaba 10,000 pesos al virrey, el corregidor entregaba 'regalos' al gobernador, el cacique pagaba a su corregidor. Cada eslabón cobraba a su subordinado y entregaba a su superior. El esquema reaparece con nombres modernos en los casos de César Álvarez (Áncash, 2014, condenado por organización criminal y cobro de cupos a empresas de obra pública), Edwin Oviedo (Lambayeque, 'Los Wachiturros'), y más recientemente en las investigaciones a los gobernadores regionales de Cusco y Cajamarca por porcentajes fijos sobre contratos.",
        "La diferencia con Amat no es estructural; es contable. En 1764 el premio del virrey se anotaba en libros privados y se transportaba en barras de plata. En 2024 viaja por transferencias a empresas de fachada, suele estar entre el 8% y el 15% del valor del contrato y se reporta como 'consultoría' o 'gastos administrativos'. La Contraloría detectó entre 2009 y 2021 más de 10,000 casos de funcionarios con presuntas irregularidades; pocos llegaron a sentencia firme. Como en Huancavelica, el cargo público sigue siendo —en buena parte del aparato regional— una concesión rentable disfrazada de servicio."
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
    title: "Corrupción en la Aduana del Callao",
    era: "Independencia",
    type: "Fraude fiscal",
    summary: [
      "Recién instaurada la república, la Aduana del Callao —principal fuente de ingresos del Estado naciente— operaba con registros dobles. Comerciantes ingleses y criollos peruanos pactaban subvaluaciones con los oficiales de turno.",
      "El Estado se financiaba con empréstitos externos para cubrir lo que la aduana, en teoría suficiente, no recaudaba. La deuda inglesa de 1824 nace, en parte, de este agujero."
    ],
    media: [
      { kind: "photo",    label: "Callao · 1824",        caption: "Vista del puerto del Callao, acuarela" },
      { kind: "document", label: "Empréstito inglés",    caption: "Bono del empréstito de 1824 (£1.2M)" },
      { kind: "portrait", label: "Bernardo de Monteagudo", caption: "Ministro general, gobierno de Bolívar" }
    ],
    extended: [
      "[PLACEHOLDER] Por qué la Aduana del Callao concentraba más del 80% de los ingresos fiscales del nuevo Estado: la base productiva interna estaba destruida por la guerra de independencia y el comercio exterior era casi el único motor.",
      "[PLACEHOLDER] Mecánica del fraude: doble factura, sobornos a inspectores, mercancías 'avariadas' que cruzaban sin pagar arancel completo. La burocracia colonial sobrevivió con métodos colonialistas.",
      "[PLACEHOLDER] Conexión con el primer default republicano (1826) y con la dependencia inglesa que marcará el siglo XIX peruano."
    ],
    facts: [
      { label: "% de ingresos fiscales", value: "≈ 80% del total nacional" },
      { label: "Empréstito de Londres",  value: "£1.2 millones (1824)" },
      { label: "Comisiones estimadas",   value: "10 — 18% del aforo" },
      { label: "Default",                value: "1826 — primer impago republicano" }
    ],
    actors: ["Oficiales de aduana", "Casas comerciales inglesas", "Consulado de Lima"],
    sources: [
      "[PLACEHOLDER] Quiroz, A. — Historia de la corrupción en el Perú, cap. IV.",
      "[PLACEHOLDER] Bonilla, H. — Un siglo a la deriva."
    ]
  },
  {
    id: "consignatarios-1849",
    year: 1849,
    title: "Los consignatarios del guano",
    era: "Era del Guano",
    type: "Contratos públicos",
    summary: [
      "El Estado peruano, dueño del guano de las islas, lo entregaba a particulares —los consignatarios— para que lo vendieran en Europa a cambio de una comisión. La selección de consignatarios fue, desde el inicio, una operación política.",
      "Casas comerciales como Gibbs y, después, la Casa Dreyfus, capturaron contratos sucesivos. La riqueza guanera financió palacios privados antes que infraestructura pública."
    ],
    inline: { kind: "photo", label: "Islas de Chincha · 1860", caption: "Extracción de guano, fotografía estereoscópica" },
    media: [
      { kind: "poster",   label: "Anthony Gibbs & Sons",  caption: "Aviso comercial, Londres, 1856" },
      { kind: "portrait", label: "Domingo Elías",         caption: "Consignatario y candidato presidencial" }
    ],
    extended: [
      "[PLACEHOLDER] Cómo nació el sistema: por qué el Estado, en lugar de explotar directamente las islas, prefirió contratar 'agentes de venta' en Europa. La respuesta corta: el Estado no tenía capacidad técnica ni financiera. La larga: los agentes ya estaban sentados en los ministerios.",
      "[PLACEHOLDER] Ciclo del dinero: comisión nominal del 5-7%, comisión real cercana al 15% una vez descontados 'gastos accesorios' jamás auditados. Los consignatarios cobraban antes de vender, financiando con esos adelantos sus propios negocios.",
      "[PLACEHOLDER] Impacto político: surgimiento de la 'plutocracia' limeña, candidaturas presidenciales financiadas por consignatarios (Elías, Pezet), y el vínculo opaco entre Hacienda y banca privada."
    ],
    facts: [
      { label: "Ingresos del guano",     value: "≈ 750 millones de pesos (1845-1879)" },
      { label: "Comisión nominal",       value: "5 – 7%" },
      { label: "Comisión efectiva",      value: "≈ 15%" },
      { label: "Casas dominantes",       value: "Gibbs (1849-69), Dreyfus (1869-76)" }
    ],
    actors: ["Anthony Gibbs & Sons", "Domingo Elías", "Manuel Pardo", "Casa Dreyfus & Hnos."],
    sources: [
      "[PLACEHOLDER] Hunt, S. — Guano y la Era de la Prosperidad Falaz.",
      "[PLACEHOLDER] Mathew, W. M. — The House of Gibbs and the Peruvian Guano Monopoly."
    ]
  },
  {
    id: "dreyfus-1869",
    year: 1869,
    title: "El Contrato Dreyfus",
    era: "Era del Guano",
    type: "Contratos públicos",
    summary: [
      "El gobierno de José Balta firmó con la casa francesa Dreyfus & Hnos. un contrato para la venta exclusiva de dos millones de toneladas de guano. El acuerdo se negoció sin licitación pública y enfureció a los consignatarios nacionales.",
      "Aunque trajo liquidez inmediata, comprometió ingresos futuros y abrió un litigio internacional que duró décadas. Es el primer gran contrato 'país-empresa' del Perú republicano."
    ],
    media: [
      { kind: "portrait", label: "Auguste Dreyfus",   caption: "Casa Dreyfus & Hnos., París" },
      { kind: "document", label: "Contrato · 1869",   caption: "Foja primera del contrato Dreyfus" }
    ],
    extended: [
      "[PLACEHOLDER] Anatomía de la negociación: cómo Nicolás de Piérola, ministro de Hacienda, viajó a París con instrucciones acotadas y volvió con un contrato que comprometía dos décadas de ingresos del Estado.",
      "[PLACEHOLDER] Los consignatarios nacionales —desplazados— iniciaron juicio y obtuvieron sentencia favorable de la Corte Suprema. Balta ignoró la sentencia. Primer choque documentado entre poderes en la historia republicana.",
      "[PLACEHOLDER] Legado: el contrato financió ferrocarriles que el país no pudo amortizar, lo que aceleró el endeudamiento de 1870-1876 y el default que precedió a la Guerra del Pacífico."
    ],
    facts: [
      { label: "Volumen comprometido", value: "2,000,000 toneladas de guano" },
      { label: "Adelanto inmediato",   value: "73 millones de soles" },
      { label: "Sin licitación",       value: "Adjudicación directa" },
      { label: "Litigio",              value: "Tenedores nacionales vs. Estado, 1869-1880" }
    ],
    actors: ["Auguste Dreyfus", "José Balta", "Nicolás de Piérola", "Consignatarios nacionales"],
    sources: [
      "[PLACEHOLDER] Basadre, J. — Historia de la República, vol. VI.",
      "[PLACEHOLDER] Vizcarra, C. — The Peruvian Guano Trade."
    ]
  },
  {
    id: "crisis-guano-1875",
    year: 1875,
    title: "La quiebra de los ferrocarriles",
    era: "Era del Guano",
    type: "Captura del Estado",
    summary: [
      "Con el guano comprometido, el Estado siguió contratando ferrocarriles —Meiggs, principalmente— que costaban el doble de su valor real. Los sobrecostos se pagaban con bonos respaldados por guano que ya no existía.",
      "La bancarrota de 1876 fue, en términos modernos, una captura del Estado: contratistas, banqueros y políticos cobrando por obras que el país no podía sostener. La Guerra del Pacífico encontró a un Perú quebrado."
    ],
    inline: { kind: "photo", label: "Ferrocarril Central · 1872", caption: "Inauguración del FC Lima–La Oroya" },
    media: [
      { kind: "portrait", label: "Henry Meiggs",    caption: "El 'Pizarro yanqui', contratista de ferrocarriles" },
      { kind: "poster",   label: "Bonos · 1875",   caption: "Emisión de bonos respaldados por guano" }
    ],
    extended: [
      "[PLACEHOLDER] La 'fiebre del ferrocarril': 9 líneas contratadas entre 1869 y 1875, con sobrecostos promedio del 90% sobre presupuestos comparables en otros países. Meiggs cobraba antes de poner el primer riel.",
      "[PLACEHOLDER] Mecánica del sobreprecio: contratos a 'precio cerrado' redactados por el propio contratista, supervisión técnica nula, pagos en bonos que se descontaban en Europa con quita.",
      "[PLACEHOLDER] Default técnico de 1876, suspensión de obras, ruina de la banca limeña (Banco del Perú, Garantizador). El Perú llega a 1879 sin reservas, sin marina renovada y sin ferrocarriles operativos."
    ],
    facts: [
      { label: "Ferrocarriles contratados", value: "9 líneas (1869-1875)" },
      { label: "Sobrecosto promedio",       value: "≈ 90%" },
      { label: "Deuda externa al colapso",  value: "£37 millones" },
      { label: "Default",                   value: "1876" }
    ],
    actors: ["Henry Meiggs", "Banca limeña", "Casa Dreyfus", "Congreso peruano"],
    sources: [
      "[PLACEHOLDER] Stewart, W. — Henry Meiggs, Yankee Pizarro.",
      "[PLACEHOLDER] Quiroz, A. — Historia de la corrupción, cap. V."
    ]
  },
  {
    id: "grace-1889",
    year: 1889,
    title: "El Contrato Grace",
    era: "Reconstrucción",
    type: "Contratos públicos",
    summary: [
      "Tras la Guerra del Pacífico, el Perú no podía pagar su deuda externa. El Contrato Grace canceló la deuda a cambio de entregar a los tenedores de bonos los ferrocarriles del Estado por 66 años.",
      "Para unos, salvó la economía; para otros, fue la entrega definitiva de la infraestructura nacional a intereses extranjeros, con sobornos documentados a parlamentarios."
    ],
    media: [
      { kind: "portrait", label: "Michael P. Grace",   caption: "Apoderado de los tenedores de bonos" },
      { kind: "document", label: "Peruvian Corp.",     caption: "Acta de constitución, Londres 1890" },
      { kind: "photo",    label: "FC del Sur",         caption: "Estación de Arequipa, c. 1895" }
    ],
    extended: [
      "[PLACEHOLDER] Contexto post-guerra: territorio mutilado, deuda impagable, ningún consenso interno. Cáceres asume la presidencia con la consigna de 'reconstruir', pero la única reconstrucción posible es la del crédito externo.",
      "[PLACEHOLDER] Términos del contrato: condonación de £51 millones a cambio de ferrocarriles por 66 años, navegación del lago Titicaca, 3 millones de toneladas de guano y 33 anualidades de £80,000. Comisiones reportadas a 14 parlamentarios.",
      "[PLACEHOLDER] La Peruvian Corporation —creada por los tenedores— operó la red ferroviaria hasta los años 70. Pocas veces un solo contrato definió tantas décadas de geografía económica."
    ],
    facts: [
      { label: "Deuda condonada",       value: "£51 millones" },
      { label: "Concesión",             value: "Ferrocarriles por 66 años" },
      { label: "Guano comprometido",    value: "3 millones de toneladas" },
      { label: "Sobornos reportados",   value: "≈ 14 parlamentarios" }
    ],
    actors: ["Michael P. Grace", "Andrés A. Cáceres", "Tenedores de bonos", "Peruvian Corporation"],
    sources: [
      "[PLACEHOLDER] Miller, R. — The Peruvian Corporation in Peru.",
      "[PLACEHOLDER] Basadre, J. — Historia de la República, vol. IX."
    ]
  },
  {
    id: "leguia-1920",
    year: 1920,
    title: "El Oncenio de Leguía",
    era: "República Aristocrática",
    type: "Captura del Estado",
    summary: [
      "Augusto B. Leguía gobernó once años con un Estado convertido en franquicia familiar. Concesiones petroleras, contratos de obras públicas y aduanas pasaron por filtros personales del presidente y su entorno.",
      "Su yerno y sus hijos administraron buena parte de los pagos de la 'Patria Nueva'. La comisión investigadora estimó comisiones por el 15% del presupuesto nacional."
    ],
    inline: { kind: "photo", label: "Lima · 1928", caption: "Inauguración de la av. Leguía (hoy Arequipa)" },
    media: [
      { kind: "portrait", label: "Augusto B. Leguía", caption: "Retrato oficial, segunda presidencia" },
      { kind: "poster",   label: "Patria Nueva",     caption: "Propaganda oficial del régimen" }
    ],
    extended: [
      "[PLACEHOLDER] El modelo de la 'Patria Nueva': obras públicas masivas, endeudamiento agresivo con la banca norteamericana, modernización urbana y control férreo del Congreso a través de reelecciones constitucionales.",
      "[PLACEHOLDER] El círculo familiar: Juan Leguía (hijo), Augusto Leguía Swayne, Foundation Co., Vanderlip. Comisiones por contrato de obra: 8-18%. El caso emblemático: el contrato de la Foundation Co. para el saneamiento de Lima.",
      "[PLACEHOLDER] Comisión investigadora de 1930-1931: identificó al menos US$ 35 millones desviados. Leguía murió en prisión en 1932 sin condena firme. Los expedientes circulan aún hoy entre historiadores."
    ],
    facts: [
      { label: "Duración",            value: "1919 — 1930 (11 años)" },
      { label: "Comisiones estimadas",value: "≈ 15% del gasto público anual" },
      { label: "Endeudamiento",       value: "US$ 100 millones en bonos en EE.UU." },
      { label: "Caída",               value: "Golpe de Sánchez Cerro, agosto 1930" }
    ],
    actors: ["A. B. Leguía", "Juan Leguía Swayne", "Foundation Company", "International Petroleum Co."],
    sources: [
      "[PLACEHOLDER] Karno, H. — Augusto B. Leguía: The Oligarchy and the Modernization of Peru.",
      "[PLACEHOLDER] Comisión investigadora del Senado, Informe final, 1931."
    ]
  },
  {
    id: "talara-1954",
    year: 1954,
    title: "Acta de Talara y la IPC",
    era: "República Aristocrática",
    type: "Sobornos políticos",
    summary: [
      "La International Petroleum Company operaba los yacimientos de La Brea y Pariñas pagando regalías ínfimas al Estado peruano. Durante el ochenio de Odría, sucesivos acuerdos legalizaron la situación.",
      "Funcionarios del Ministerio de Fomento recibieron pagos directos para suavizar inspecciones. El caso se reabriría en 1968, cuando la 'página once' del contrato desaparecida desencadenó el golpe de Velasco."
    ],
    media: [
      { kind: "photo",    label: "Refinería Talara",   caption: "Refinería de la IPC, Talara, c. 1953" },
      { kind: "document", label: "Página once",        caption: "Anexo desaparecido del Acta de Talara" }
    ],
    extended: [
      "[PLACEHOLDER] Historia del yacimiento: concesión original de 1826, traspaso a la IPC (subsidiaria de Standard Oil) en 1913, dudas sobre la legalidad del título —la concesión cubría 10 hectáreas, no las 41,000 efectivamente explotadas.",
      "[PLACEHOLDER] Mecánica del 'arreglo Talara': el Acta de 1954 reconocía la propiedad de la IPC a cambio de regalías marginales. Pagos a funcionarios del Ministerio de Fomento y a directores del Congreso documentados en archivos desclasificados.",
      "[PLACEHOLDER] El 'caso de la página once' (1968): el acuerdo Belaúnde-IPC se firmó con un anexo crítico faltante. Velasco usó el escándalo para legitimar el golpe del 3 de octubre."
    ],
    facts: [
      { label: "Regalía pagada",      value: "≈ 2% del valor de producción" },
      { label: "Comparable región",   value: "≈ 50% en Venezuela y México" },
      { label: "Concesión nominal",   value: "10 hectáreas (vs. 41,000 reales)" },
      { label: "Desenlace",           value: "Nacionalización, octubre 1968" }
    ],
    actors: ["International Petroleum Co.", "Standard Oil of NJ", "Manuel A. Odría", "F. Belaúnde Terry"],
    sources: [
      "[PLACEHOLDER] Pinelo, A. — The Multinational Corporation as a Force in Latin American Politics: A Case Study of the International Petroleum Company.",
      "[PLACEHOLDER] Cotler, J. — Clases, Estado y nación en el Perú."
    ]
  },
  {
    id: "enci-1976",
    year: 1976,
    title: "Sobreprecios en ENCI",
    era: "Militarismo",
    type: "Fraude fiscal",
    summary: [
      "La Empresa Nacional de Comercialización de Insumos importaba alimentos básicos. Auditorías posteriores revelaron sobreprecios sistemáticos en la compra de trigo, aceite y leche en polvo.",
      "Los proveedores extranjeros pagaban comisiones a oficiales en retiro y funcionarios civiles. Los subsidios mal calculados generaron pérdidas que se trasladaron al Tesoro."
    ],
    media: [
      { kind: "poster",   label: "ENCI · 1976",       caption: "Logo institucional de la empresa estatal" },
      { kind: "photo",    label: "Cola por aceite",   caption: "Lima, fila de abastecimiento, 1977" }
    ],
    extended: [
      "[PLACEHOLDER] El experimento estatista del SINAMOS y de la segunda fase del gobierno militar: ENCI, EPSA, ECASA y otras siglas operando como monopolios paraestatales sobre cadenas alimentarias completas.",
      "[PLACEHOLDER] Mecánica del sobreprecio: contratos negociados con traders globales (Cargill, Bunge, Continental) a precios FOB ya inflados. Comisión típica: 5-8% pagada a cuentas en Panamá o Miami.",
      "[PLACEHOLDER] El subsidio cruzado: el Estado vendía al consumidor por debajo del costo de importación. La pérdida se cubría con emisión monetaria, alimentando la inflación que estalló en 1978."
    ],
    facts: [
      { label: "Sobreprecio promedio",  value: "≈ 20% en importaciones clave" },
      { label: "Subsidio al consumidor",value: "30 — 60% bajo costo" },
      { label: "Déficit asociado",      value: "≈ 4% del PIB anual" },
      { label: "Cierre",                value: "Liquidación, decreto 1991" }
    ],
    actors: ["ENCI", "Cargill", "Continental Grain", "Oficiales en retiro"],
    sources: [
      "[PLACEHOLDER] Thorp, R. — Economic Management and Economic Development in Peru and Colombia.",
      "[PLACEHOLDER] Contraloría General de la República, Informe ENCI 1981."
    ]
  },
  {
    id: "autogolpe-1992",
    year: 1992,
    title: "Autogolpe y el SIN",
    era: "Transición democrática",
    type: "Captura del Estado",
    summary: [
      "El 5 de abril de 1992, Alberto Fujimori disolvió el Congreso e intervino el Poder Judicial. Bajo el pretexto de combatir el terrorismo, el Servicio de Inteligencia Nacional, comandado por Vladimiro Montesinos, se convirtió en aparato paralelo del Estado.",
      "El SIN compraba congresistas, jueces y propietarios de medios. La arquitectura institucional de la corrupción de los noventa se monta en estos meses: cuentas en el extranjero, planillas paralelas, contratos militares con comisiones."
    ],
    inline: { kind: "photo", label: "5 de abril · 1992", caption: "Tanques frente al Congreso de la República" },
    media: [
      { kind: "portrait", label: "A. Fujimori",      caption: "Mensaje a la nación, 5 abr 1992" },
      { kind: "document", label: "Decreto Ley 25418", caption: "Decreto de 'gobierno de emergencia'" }
    ],
    extended: [
      "[PLACEHOLDER] Anatomía del autogolpe: el rol de Hermoza Ríos en el comando militar, la captura simultánea del Palacio de Justicia y del Congreso, la planificación logística por el SIN desde 1991.",
      "[PLACEHOLDER] La 'arquitectura paralela': cuentas en Suiza y Caimán, planillas dobles en el SIN, sistemas de pago a militares de alto rango, comisiones por compras militares a Rusia y Bielorrusia.",
      "[PLACEHOLDER] La nueva Constitución de 1993, redactada bajo presión, blindó el modelo. La caída no llegaría por presión institucional sino por el golpe documental de los vladivideos en 2000."
    ],
    facts: [
      { label: "Fecha",                value: "5 de abril de 1992" },
      { label: "Presupuesto del SIN",  value: "≈ US$ 1,000 millones (1992-2000)" },
      { label: "Constitución",         value: "Nueva carta, 1993" },
      { label: "Caída del régimen",    value: "Noviembre 2000" }
    ],
    actors: ["A. Fujimori", "V. Montesinos", "N. Hermoza Ríos", "Fuerzas Armadas"],
    sources: [
      "[PLACEHOLDER] Degregori, C. I. — La década de la antipolítica.",
      "[PLACEHOLDER] CVR, Informe Final, tomo III."
    ]
  },
  {
    id: "vladivideos-2000",
    year: 2000,
    title: "Los vladivideos",
    era: "Transición democrática",
    type: "Sobornos políticos",
    summary: [
      "El 14 de septiembre de 2000, Canal N emitió un video donde Vladimiro Montesinos entregaba US$ 15,000 al congresista Alberto Kouri a cambio de cambiar de bancada. Era apenas el primero de más de 2,500 videos.",
      "Las cintas documentaron, en formato casi notarial, la compra de congresistas, jueces, dueños de canales, generales y empresarios. Es probablemente el archivo de corrupción mejor documentado de América Latina."
    ],
    media: [
      { kind: "video",    label: "Kouri–Montesinos",   caption: "Sala del SIN, 5 may 2000" },
      { kind: "portrait", label: "V. Montesinos",     caption: "Asesor presidencial, jefe de facto del SIN" }
    ],
    extended: [
      "[PLACEHOLDER] El archivo: 2,500+ videos VHS guardados por Montesinos como póliza personal. La 'salita del SIN' grabada con cámaras ocultas. Tarifas conocidas: congresista que cambia de bancada US$ 15K; juez que voltea sentencia, hasta US$ 100K.",
      "[PLACEHOLDER] La cadena de filtración: el congresista Luis Iberico recibe la cinta de Matilde Pinchi Pinchi; la entrega a Canal N; la emisión inicia la caída. En 8 semanas, el régimen colapsa.",
      "[PLACEHOLDER] Los procesos: más de 1,500 personas investigadas, casi 300 condenadas. La Procuraduría Anticorrupción se convierte en modelo institucional. Resta pendiente la pregunta: ¿se procesó al sistema o solo a sus operadores visibles?"
    ],
    facts: [
      { label: "Videos hallados",       value: "≈ 2,500 cintas" },
      { label: "Personas procesadas",   value: "≈ 1,500" },
      { label: "Condenas firmes",       value: "≈ 270" },
      { label: "Dinero recuperado",     value: "US$ 184 millones (a 2010)" }
    ],
    actors: ["V. Montesinos", "A. Kouri", "Matilde Pinchi Pinchi", "Canal N / Luis Iberico"],
    sources: [
      "[PLACEHOLDER] Bowen, S. & Holligan, J. — El espía imperfecto.",
      "[PLACEHOLDER] Procuraduría Ad Hoc, expedientes 001-2001 a 2300-2010."
    ]
  },
  {
    id: "lavajato-2018",
    year: 2018,
    title: "Lava Jato Perú",
    era: "Post-Fujimori",
    type: "Sobornos políticos",
    summary: [
      "Las confesiones de Odebrecht revelaron pagos por al menos US$ 29 millones a funcionarios peruanos entre 2005 y 2014, a cambio de adjudicaciones como la Interoceánica Sur, la Línea 1 del Metro y la Costa Verde del Callao.",
      "El caso implicó a cuatro expresidentes —Toledo, García, Humala y PPK— y a la candidata Keiko Fujimori. Es la mayor operación judicial anticorrupción de la historia peruana."
    ],
    inline: { kind: "photo", label: "Interoceánica Sur", caption: "Tramo 2 de la Interoceánica, 2010" },
    media: [
      { kind: "poster",   label: "Odebrecht",         caption: "Logotipo corporativo de la constructora" },
      { kind: "portrait", label: "M. Odebrecht",      caption: "Marcelo Odebrecht ante la PGR brasileña" }
    ],
    extended: [
      "[PLACEHOLDER] La operación 'Lava Jato' brasileña y su rama peruana: la Caja 2 de Odebrecht, las cuentas en Antigua y Barbados, los testaferros y operadores como Jorge Barata.",
      "[PLACEHOLDER] Obras emblemáticas: Interoceánica Sur (sobrecosto US$ 700M), Línea 1 del Metro de Lima, Olmos, Costa Verde Callao. Patrón común: licitaciones con bases hechas a medida y comisiones del 3-5% en cada contrato.",
      "[PLACEHOLDER] El estado actual: condenas firmes (Toledo, Humala parcial), suicidio de Alan García (2019), procesos pendientes contra K. Fujimori y PPK. La pregunta abierta: si el modelo de la 'Caja 2' fue excepción o estándar de la industria."
    ],
    facts: [
      { label: "Sobornos confesados",   value: "US$ 29 millones (Perú)" },
      { label: "Período",               value: "2005 — 2014" },
      { label: "Expresidentes",         value: "4 implicados (Toledo, García, Humala, PPK)" },
      { label: "Obra emblemática",      value: "Interoceánica Sur — sobrecosto ≈ US$ 700M" }
    ],
    actors: ["Odebrecht", "Jorge Barata", "A. Toledo", "A. García", "O. Humala", "PPK", "K. Fujimori"],
    sources: [
      "[PLACEHOLDER] IDL-Reporteros — Archivo Lava Jato 2017-2024.",
      "[PLACEHOLDER] Procuraduría Ad Hoc, expedientes Odebrecht."
    ]
  },
  {
    id: "vacunagate-2021",
    year: 2021,
    title: "Vacunagate",
    era: "Post-Fujimori",
    type: "Captura del Estado",
    summary: [
      "En febrero de 2021, mientras el país enfrentaba la pandemia con cero vacunas distribuidas, se reveló que 487 funcionarios, familiares y allegados —incluido el expresidente Martín Vizcarra— habían sido vacunados en secreto con dosis 'de cortesía' enviadas por Sinopharm durante los ensayos clínicos.",
      "El escándalo destapó cómo el acceso privilegiado opera incluso en una emergencia sanitaria, y reactivó la indignación ciudadana que ya había derrocado a Manuel Merino tres meses antes."
    ],
    media: [
      { kind: "document", label: "Lista de 487",      caption: "Padrón filtrado de vacunados irregulares" },
      { kind: "photo",    label: "Plaza San Martín",  caption: "Marchas de noviembre 2020" }
    ],
    extended: [
      "[PLACEHOLDER] Cronología: enero 2020, llegada de Sinopharm para ensayo clínico; octubre 2020, dosis 'de cortesía' empiezan a circular en el círculo presidencial; febrero 2021, la periodista Roxana Romero filtra el padrón.",
      "[PLACEHOLDER] Los 487: ministros, congresistas, embajadores, sacerdotes, esposos e hijos. La UPCH y la Cancillería como cuellos de botella administrativos. Vizcarra, ya inhabilitado, aparece en el primer lote.",
      "[PLACEHOLDER] Consecuencia política: inhabilitación de funcionarios, renuncias del Gabinete, agudización del clima anti-establishment que terminó eligiendo a Pedro Castillo cuatro meses después."
    ],
    facts: [
      { label: "Vacunados irregulares", value: "487 personas identificadas" },
      { label: "Período",               value: "Octubre 2020 — Enero 2021" },
      { label: "Dosis usadas",          value: "≈ 3,200 (de 12,000 'de cortesía')" },
      { label: "Sanciones",             value: "Inhabilitaciones políticas; procesos penales en curso" }
    ],
    actors: ["M. Vizcarra", "Sinopharm", "Universidad Cayetano Heredia", "Cancillería"],
    sources: [
      "[PLACEHOLDER] Romero, R. — Reportajes Vacunagate, El Comercio / Cuarto Poder, feb 2021.",
      "[PLACEHOLDER] Comisión Vacunagate del Congreso, Informe final, 2022."
    ]
  }
];
