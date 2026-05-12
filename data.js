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
    id: "castelldosrius-1707",
    year: 1707,
    title: "Castelldosrius y los 100 millones en plata francesa",
    era: "Virreinato",
    type: "Captura del Estado",
    summary: [
      "Manuel de Oms de Santapau, marqués de Castelldosrius, llegó a Lima en 1707 como el primer virrey nombrado por la nueva dinastía borbónica. Había sido embajador de Felipe V en la corte de Luis XIV; había perdido sus propiedades en Barcelona cuando la ciudad cayó bajo el control austriaco; llegó al Perú endeudado, con un séquito inusualmente grande de parientes y dependientes franceses, y con un programa claro: recuperar fortuna.",
      "En tres años montó la operación de contrabando francés más grande del Pacífico sur del siglo XVIII. Su asesor Antonio Marí Ginovés cobraba el 25% de cada introducción ilegal —tres millones de pesos solo en tres barcos. El fiscal del Consejo de Indias en Madrid calculó que en diez años los franceses habían desviado cerca de cien millones de pesos en plata peruana a través del esquema de Castelldosrius y sus socios."
    ],
    media: [
      { kind: "portrait", label: "Castelldosrius", caption: "Manuel de Oms, virrey 1707-1710" },
      { kind: "document", label: "Cargos del fiscal", caption: "Acusación del Consejo de Indias, 1709" }
    ],
    extended: [
      "El nombramiento de Castelldosrius (1702) fue una recompensa política de Felipe V por su lealtad borbónica como embajador en Versalles. Pero el virrey no pudo embarcarse al Perú sino hasta 1706, debido a la guerra naval entre las flotas francesa y británica en el Atlántico. Los cuatro años de espera lo agravaron financieramente: había perdido propiedades en Barcelona cuando la ciudad cayó bajo control austriaco, vivía endeudado en Madrid y solicitó licencia de viaje para un séquito inusualmente grande —familia, parientes lejanos, criados y dependientes franceses— con el que pensaba establecer una corte propia en Lima.",
      "Su llegada en 1707 coincidió con la apertura del Pacífico sur al comercio francés autorizado por Luis XIV para abastecer al virreinato durante la Guerra de Sucesión española. La autorización oficial cubría volúmenes acotados. El esquema real, montado con Antonio Marí Ginovés como cobrador, Ramón de Tamaris (sobrino del virrey) como administrador y socios peninsulares de alto rango (Francisco de Lartiga, Bernardo de Solís Bango, Pedro Pérez de Hircio, Alonso Panizo), permitió que tres barcos franceses desembarcaran ilegalmente mercaderías por aproximadamente tres millones de pesos solo en el primer año documentado. El 25% iba al virrey vía Marí. Otros cobros incluían nombramientos de corregidores interinos a cambio de comisiones, contratos con la facción vasca del Consulado (Phelipe Betancur reemplazó al corregidor titular Francisco Espinosa de los Monteros), y derechos sobre flujos de plata piña hacia barcos franceses.",
      "La denuncia llegó por una vía inusual. La facción del Consulado opuesta al esquema —liderada por Espinosa de los Monteros y un grupo de comerciantes vascos— remitió a Madrid memoriales detallados con nombres, fechas y montos. El fiscal del Consejo de Indias respondió con un cálculo que pasaría a la historia: cien millones de pesos en plata peruana desviados hacia Francia en diez años. El palacio virreinal, escribió, había sido convertido en 'burdel'. Castelldosrius fue separado del cargo en 1709 —sanción casi sin precedentes para un virrey— y falleció en Lima en 1710 mientras esperaba el resultado de su apelación. Su residencia tardía de 1717 no sancionó a sus herederos. El sucesor, Diego Ladrón de Guevara (1710-1716), exobispo de Quito, continuó el sistema con un asesor distinto pero la misma red. La red de contrabando francés sobrevivió a su virrey fundador en casi tres décadas adicionales antes de que Castelfuerte (1724-1736) lograra contenerla parcialmente."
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
        "Castelldosrius operó como puerta de entrada de un Estado extranjero (Francia) al mercado más rentable del virreinato. La operación tenía tres componentes: respaldo diplomático superior, captura del aparato administrativo local, y un cobro fijo del 25% sobre la operación. El modelo se replica hoy con dirección de flujo invertida —ya no es un Estado europeo decadente sino las grandes potencias en ascenso— pero con la misma arquitectura. La concesión del megapuerto de Chancay a COSCO Shipping (China) en 2019 incluyó cláusulas de exclusividad que en 2024 el Indecopi declaró anticompetitivas; el gobierno respondió con decreto de urgencia para 'corregir' a favor del concesionario.",
        "La Hidrovía Amazónica (Sinohydro, 2017), la nueva refinería de Talara (Técnicas Reunidas / España, 2014-2023 con sobrecostos por 5,000 millones de dólares), los lotes petroleros adjudicados a CNPC y otras chinas en 2020-2024, los contratos de fertilizantes con proveedores rusos a través de intermediarios opacos en 2022 —cada uno tiene un patrón análogo al de Castelldosrius. La potencia extranjera respalda a su empresa; el aparato peruano facilita la concesión; un intermediario local cobra una comisión que oscila entre el 3% y el 15% según el sector; las denuncias quedan en revisión por años. La diferencia con 1707 es que ya no hay un Consejo de Indias en Madrid dispuesto a separar al virrey de su cargo. Hay procuradurías y contralorías locales con recursos limitados y una sucesión rápida de gobiernos."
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
    title: "Las alcabalas, los asentistas y el malestar prerebelión",
    era: "Virreinato",
    type: "Fraude fiscal",
    summary: [
      "Las reformas borbónicas elevaron la alcabala —impuesto al comercio interno— del 4% al 6% para financiar el reformado aparato imperial. El cobro se subastaba a particulares llamados asentistas, que pagaban un monto fijo al fisco y se quedaban con el excedente. En la práctica, la tasa efectiva subía al 12-14% una vez añadidos los sobornos al corregidor, los regalos al juez de residencia y las comisiones a la red local del asentista.",
      "El sistema generó dos consecuencias: enriqueció a un puñado de apellidos (Salas, Mendoza, Ureta) que controlaron los asientos durante décadas, y produjo la presión social que estalló en 1780 con la rebelión de Túpac Amaru II. La modernización fiscal borbónica creó, en el camino, su propio antídoto popular."
    ],
    inline: { kind: "photo", label: "Aduana · Quito 1765", caption: "Protesta de los Estancos, grabado popular" },
    media: [
      { kind: "document", label: "Asiento de alcabala", caption: "Subasta de cobro, archivo virreinal" }
    ],
    extended: [
      "El reformismo borbónico necesitaba dinero y lo necesitaba rápido. La España de Carlos III enfrentaba en simultáneo la Guerra de los Siete Años (1756-1763), la reconstrucción naval de Cádiz y la modernización del aparato colonial. La solución más expeditiva para los virreinatos americanos fue elevar y mejorar la recaudación tributaria existente. La alcabala —impuesto medieval castellano al comercio interno— pasó del 4% al 6% y su cobro se rediseñó. En lugar de oficiales reales asalariados, la Corona subastaba el derecho a recaudar durante un período fijo. El postor más alto —el asentista— pagaba el monto subastado por adelantado y se quedaba con lo que recaudara por encima de ese monto durante su gestión.",
      "El sistema funcionaba mediante una arquitectura concéntrica de captura. El asentista ganaba la subasta con conexiones políticas más que con capital propio; financiaba el adelanto con préstamos del Consulado de Comercio de Lima; subarrendaba el cobro en sus distritos a operadores locales; y estos, a su vez, cobraban tasas efectivas muy superiores a la nominal del 6% —según los testimonios contemporáneos, entre el 12% y el 14% sobre el valor real de la transacción comercial. La diferencia entre la tasa nominal y la efectiva era el margen del asentista. Los grandes apellidos del comercio limeño —Salas, Mendoza, Ureta, Aliaga— rotaron en los asientos durante el siglo XVIII manteniendo el sistema en una sola red familiar extendida.",
      "El malestar acumulado por décadas de tasa efectiva creciente se expresó en una secuencia de revueltas que culminó en la rebelión de Túpac Amaru II en 1780. Los motines de Quito (1765), Arequipa (1780) y La Paz (1780-1781) tuvieron entre sus causas inmediatas el aumento de los aforos y la introducción de la aduana interior. La reforma borbónica fue eficaz en términos de recaudación: la Caja Real de Lima triplicó sus ingresos entre 1750 y 1790. Pero el costo institucional —captura del sistema por una elite mercantil cerrada, malestar popular acumulado, deslegitimación del aparato fiscal— fue exactamente lo que detonó la mayor rebelión indígena de los tres siglos coloniales. La 'tercerización tributaria' colonial sentó un patrón que reaparecería con nombres distintos en los siguientes dos siglos."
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
        "El asentista borbónico cobraba al ciudadano con tasa inflada y entregaba al Estado una porción menor. La versión moderna del esquema funciona al revés: el Estado, mediante amnistías y fraccionamientos especiales, perdona o difiere deudas tributarias a grandes contribuyentes a cambio de pagos menores y plazos largos. La Ley 32007 (octubre 2024) sobre extinción de deudas tributarias menores y los sucesivos Decretos Legislativos 1487 (2020) y 1565 (2023) —fraccionamientos especiales— transfirieron al fisco entre 6,000 y 9,000 millones de soles en deudas que un sistema riguroso habría cobrado completas.",
        "El segundo paralelo es el control administrativo de la propia Sunat. Entre 2020 y 2024, sucesivos superintendentes han sido cuestionados por uso político del sistema tributario: investigaciones aceleradas a opositores del gobierno de turno, archivos lentos a aliados, y una rotación de jefaturas regionales que la Defensoría del Pueblo calificó como 'preocupante' en su informe anual de 2023. Como en 1765, la captura del aparato recaudatorio no necesita que el funcionario robe directamente. Basta con que decida —caso por caso— a quién se le cobra rápido, a quién se le perdona, a quién se le difiere. La diferencia entre lo recaudable y lo efectivamente recaudado es el margen capturado, ayer por el asentista y hoy por la red política que controla la administración tributaria."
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
      "En 1758 el científico ilustrado Antonio de Ulloa llegó como gobernador a Huancavelica, mina de mercurio que era la columna del sistema imperial de plata. Encontró cuentas falsificadas, derrumbes deliberados, oficiales reales que vendían el azogue al margen del registro y un soborno extraoficial tasado en 10,000 pesos anuales que el cargo debía entregar al virrey Amat y Junyent.",
      "Ulloa se negó. Lo destituyeron en 1764. El precio del cargo, según las reformas borbónicas, no era oficial — pero estaba calculado al peso, como una alcabala invisible."
    ],
    inline: { kind: "photo", label: "Huancavelica · siglo XVIII", caption: "Mina de Santa Bárbara, grabado de época" },
    media: [
      { kind: "portrait", label: "Virrey Amat y Junyent", caption: "Manuel Amat, virrey 1761-1776" },
      { kind: "document", label: "Discurso · 1749", caption: "Discurso y reflexiones políticas, manuscrito" }
    ],
    extended: [
      "Las reformas borbónicas (1700-1790) intentaron racionalizar el aparato administrativo virreinal y elevar la recaudación. Pero el aparato cobraba en la práctica el doble: una tasa nominal —la que aparecía en los registros— y una efectiva, mucho mayor, que incluía sobornos al asentista, regalos al corregidor, comisiones al juez de residencia y el 'premio' tradicional del virrey. Antonio de Ulloa, oficial de marina y científico ilustrado que ya había viajado con Jorge Juan por América entre 1736 y 1744 redactando informes confidenciales para Madrid, fue enviado en 1758 como gobernador a Huancavelica con instrucciones de reformar la administración de la mina de mercurio que abastecía el proceso de refinación de la plata.",
      "El caso documenta la mecánica con detalle inusual. El gobernador interino que precedió a Ulloa, Pablo de la Vega y Barcena (1755-1758), había ganado más de 30,000 pesos al año por medios ilícitos —cifra extraordinaria considerando que el salario legal de un oidor de Lima era de 4,000 a 5,000 pesos al año, el de un oficial real de 400 pesos al año, y el de un trabajador minero libre de 200 pesos al año. Ulloa rechazó los regalos acostumbrados —barras de plata por el día del santo del virrey, juegos de cartas en su morada como derecho de cobijo— y se negó a entregar el soborno tasado de 10,000 pesos al virrey Amat. El conflicto se elevó al juicio de residencia. Amat, asesorado por el legalmente flexible José Perfecto de Salas, declaró que el reformador era él mismo culpable de los abusos que denunciaba.",
      "Ulloa fue removido en julio de 1764 y enviado a Luisiana. Su fiador, Juan de Alasta, fue encarcelado por venganza y enloqueció en prisión. El cargo de gobernador volvió a la órbita del virrey con el nombramiento de Carlos Beranger, dependiente de Amat. La mina siguió declinando hasta su cierre en 1812; el mercurio se importó desde España. Quiroz subraya la lección: las reformas borbónicas funcionaron donde no chocaron con redes patrimoniales arraigadas, y fracasaron donde sí. La tasa real de la corrupción colonial entre 1750 y 1770 osciló entre el 59% y el 77% del gasto público —medida que solo bajaría brevemente en el ciclo Escobedo-Gil de Taboada (1780-1796), antes de regresar a niveles altos con Pezuela en 1816-1821. El 'Discurso' confidencial que Ulloa y Jorge Juan habían escrito en 1748-49 no se publicó hasta 1826, ya con el Perú independiente, bajo el título sensacionalista de 'Noticias secretas de América'."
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
    title: "El saqueo patriota y los primeros empréstitos turbios",
    era: "Independencia",
    type: "Captura del Estado",
    summary: [
      "La independencia no rompió la mecánica colonial: la trasladó a otros uniformes. San Martín y Monteagudo confiscaron en 1821-1822 propiedades de españoles y criollos realistas por dos millones de pesos para 'la causa patriota'. Sucre, O'Higgins, Echenique y otros oficiales recibieron las haciendas como recompensa. Cochrane, comandante de la flota chilena 'libertadora', se apropió de las reservas peruanas de plata en barras.",
      "Para cubrir el agujero, dos enviados de San Martín —el colombiano García del Río y el médico británico Paroissien— contrataron en Londres dos empréstitos con el banquero Kinder por 1.8 millones de libras. Llegaron al Perú solo 50% de los fondos. En 1826, el primer default republicano. Así nació la 'innovación hispanoamericana' que Quiroz documentó: usar la deuda pública para esconder o lavar corrupción."
    ],
    media: [
      { kind: "photo",    label: "Callao · 1824",        caption: "Vista del puerto del Callao, acuarela" },
      { kind: "document", label: "Empréstito inglés",    caption: "Bono del empréstito de 1824 (£1.2M)" },
      { kind: "portrait", label: "Bernardo de Monteagudo", caption: "Ministro general, gobierno de Bolívar" }
    ],
    extended: [
      "El 'saqueo patriota' se ejecutó en tres olas que Quiroz documenta con archivo. Primero, las confiscaciones de Monteagudo (1821-1822): propiedades agrícolas y urbanas costeras valoradas en dos millones de pesos repartidas como recompensa militar; tesoros de iglesias incautados 'no para salvar la patria sino para pagar espías y obras públicas inútiles'. Segundo, las expropiaciones bolivarianas (1824-1825) a quienes se refugiaron en el Real Felipe; Bolívar mismo fue recompensado por un Congreso servil con más de un millón de pesos en 1826, mientras Sánchez Carrión recibía haciendas. Tercero, el cobro feroz del almirante Cochrane sobre las reservas de plata peruanas, justificado como pago de servicios chilenos a la causa.",
      "Los empréstitos de Londres de 1822 y 1825 son el caso emblemático del nuevo modelo. Riva-Agüero, primer presidente, presionó al Congreso para que 100,000 pesos del primer préstamo fueran a compensación personal suya. Paroissien, comisionado del gobierno, hacía simultáneamente tratos privados con el banquero Kinder. El procurador general de Londres consideró el contrato 'virtualmente nulo por usura'. La emisión nominal: 1,816,000 libras. Recibidos por el Estado peruano: aproximadamente 50%. Lo demás se fue en comisiones, intereses adelantados, costos de transacción y pagos exagerados a oficiales del ejército bolivariano. En 1826 el Perú entró en default; los mercados internacionales se le cerraron hasta finales de los 1840s.",
      "La Aduana del Callao, que concentraba aproximadamente el 80% de los ingresos fiscales del nuevo Estado, fue parte del mismo circuito. El cónsul estadounidense William Tudor escribió en 1824 al secretario de Estado John Quincy Adams: 'Los invasores que vinieron a proclamar la libertad y la independencia eran crueles, rapaces, carentes de principios e incapaces. Sus malos manejos, su despilfarro y su sed de saqueo pronto alienaron los afectos de los habitantes'. El patrón se cristalizó: cada vez que el Estado peruano necesitó dinero rápido, contrató deuda externa en condiciones desfavorables negociadas por intermediarios con conflictos de interés. La forma cambió —de Kinder a Goldman Sachs— pero la mecánica no."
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
        "La 'innovación hispanoamericana' de usar la deuda pública para cubrir déficits originados en mala administración —y, en algunos casos, en corrupción directa— sigue operando. En 2014 el Perú emitió bonos soberanos en yenes y euros con condiciones que la Contraloría cuestionó parcialmente. En 2020-2022, en plena pandemia, se emitieron 7,000 millones de dólares en bonos al ritmo de la urgencia, con prima sobre los rendimientos de mercado y sin la deliberación legislativa habitual. Algunos de esos fondos terminaron en programas como Reactiva Perú, donde la Contraloría identificó —entre 2020 y 2024— créditos otorgados a empresas vinculadas a parientes de funcionarios, empresas de papel y entidades con antecedentes de incumplimiento tributario.",
        "La diferencia con los empréstitos de Kinder no es de mecánica sino de eficiencia. En 1825 el Perú perdía 50% del valor nominal en comisiones e intereses adelantados. En 2024 las pérdidas se trasladaron a la fase de ejecución: contratos directos, ampliaciones de presupuesto, sobrecostos. La deuda externa peruana pasó de 56,000 millones de dólares en 2019 a más de 85,000 millones en 2024. El servicio de esa deuda consume porcentajes crecientes del presupuesto público —el mismo trade-off que documentó Quiroz para 1826, solo que con la firma de Moody's en lugar de la del procurador general de Londres."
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
      "Entre 1842 y 1869 el Estado peruano era dueño de las islas guaneras pero no las explotaba: contrataba consignatarios —casas comerciales que vendían el guano en Europa y EE.UU. a cambio de una comisión. Antony Gibbs & Sons dominó los contratos británicos durante dos décadas; la Compañía Nacional (Pardo, Canevaro, Barreda, Elías) capturó el contrato de 1862 sin licitación.",
      "Pero el escándalo financiero más grave del período fue otro: la Consolidación de la deuda interna (1850-1854) bajo Echenique. El monto reconocido por el Estado pasó de 5 a 24 millones de pesos en doce meses, gracias a expedientes fraudulentos tramitados por la familia y ministros del presidente. El 16% fue directamente a funcionarios venales, el 30% a comisionistas y el 50% se 'lavó' convirtiéndolo en deuda externa nueva."
    ],
    inline: { kind: "photo", label: "Islas de Chincha · 1860", caption: "Extracción de guano, fotografía estereoscópica" },
    media: [
      { kind: "poster",   label: "Anthony Gibbs & Sons",  caption: "Aviso comercial, Londres, 1856" },
      { kind: "portrait", label: "Domingo Elías",         caption: "Consignatario y candidato presidencial" }
    ],
    extended: [
      "El sistema de consignaciones nació de una limitación real: el Estado peruano de 1842 no tenía capacidad técnica ni red comercial para vender guano directamente en Liverpool o Hamburgo. La solución fue contratar agentes que adelantaban dinero al fisco con cargo a ventas futuras, cobrando una comisión nominal del 5-7% que en la práctica se elevaba al 15% una vez descontados los 'gastos accesorios' jamás auditados. Los consignatarios eran simultáneamente acreedores, agentes y operadores políticos: Gibbs y Murrieta operaban como bancos extraoficiales del Estado peruano, y los consignatarios nacionales (Pardo, Canevaro, Barreda, Elías) se convertían en candidatos presidenciales o en sus financistas. El cónsul J. Randolph Clay observó en 1851 que Echenique había 'gastado personalmente mucho más en ganar la elección de lo que podía ganar como presidente'; los consignatarios cubrieron el déficit y cobraron después.",
      "La Consolidación de la deuda interna es el escándalo central del período. La ley de marzo de 1850 abrió un proceso para reconocer deudas históricas del Estado: expropiaciones de la guerra de independencia, préstamos forzosos, salarios impagos, créditos coloniales. Tenía dos defectos fatales: no establecía normas claras para validar deudas insuficientemente sustentadas y permitía endosar libremente los vales emitidos. El resultado, documentado por Quiroz y por la Junta de Examen Fiscal de 1856-1857: la deuda interna reconocida pasó de 5 millones de pesos en 1851 a 24 millones en 1852. Los expedientes más escandalosos —el de Ignacia Novoa, aprobado por 948,500 pesos con la intervención del ministro Torrico; la 'donación' de 1 millón a herederos de Bolívar; el reclamo del conde de Montemar tramitado por el fiscal Paz Soldán— quedaron documentados pero no sancionados.",
      "La 'Conversión' de 1853, ejecutada por Mendiburu desde Londres con Murrieta, Uribarren y Montané, convirtió aproximadamente el 46% de la deuda interna fraudulenta en deuda externa nueva. Como definió Quiroz: 'estas maniobras de conversión se diseñaron para lavar instrumentos financieros manchados por su origen corrupto'. Es la matriz histórica del lavado de dinero peruano. Cuando Castilla y Elías depusieron a Echenique en 1855, intentaron una reforma anticorrupción real (Junta de Examen Fiscal, ley del 29 de diciembre de 1856 que suspendía vales fraudulentos). La presión de diplomáticos y acreedores extranjeros —ingleses y franceses respaldando la 'tabla rasa'— forzó la marcha atrás. La ley del 11 de marzo de 1857 restituyó los acuerdos. El asesinato del cónsul británico Sulivan en agosto del mismo año cerró el episodio. Los reformadores perdieron; los especuladores cobraron. Y al año siguiente, el ministro Ortiz de Zevallos recibió de la Société Générale Maritime un soborno de 50,000 pesos por un contrato de guano —y luego confesó que había repartido otros 70,000 entre congresistas— sin consecuencia procesal."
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
        "La Consolidación funcionaba reconociendo —con criterios laxos y por urgencia— deudas que un sistema riguroso habría descartado. El programa Reactiva Perú (2020-2021), de respuesta a la pandemia, otorgó garantías estatales por unos 60,000 millones de soles a empresas para que pudieran acceder a créditos bancarios. La Contraloría detectó miles de créditos otorgados a empresas vinculadas a parientes de funcionarios, empresas inactivas, deudoras tributarias y entidades en proceso de quiebra. Cuando los créditos no se pagaron, la garantía estatal —la 'consolidación' moderna— pagó.",
        "El segundo paralelo es el rescate de Petroperú entre 2022 y 2024. La empresa estatal de petróleo perdió más de 1,500 millones de dólares en los proyectos de la Refinería de Talara (sobrecostos), el Lote 192 y la operación corriente. Sucesivos gobiernos —Castillo, Boluarte— autorizaron rescates con fondos públicos sin que las auditorías independientes pudieran avanzar al ritmo de las decisiones. Como en el guano: el Estado entrega adelantos para cubrir un agujero, los operadores capturan la mecánica del adelanto, y los costos se trasladan a la siguiente generación contable. Quiroz lo llamó 'la costosa innovación hispanoamericana'. Sigue funcionando."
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
      "La Consolidación de la deuda interna empezó como reforma necesaria —ordenar los reclamos acumulados desde la independencia— y se convirtió, bajo el gobierno de José Rufino Echenique (1851-1855), en el escándalo financiero mejor documentado de la temprana República. En doce meses, la deuda reconocida por el Estado pasó de 5 a 24 millones de pesos.",
      "Tres años después, la 'Conversión' de Mendiburu en Londres tomó el 46% de esa deuda interna falsa y la transformó en deuda externa nueva. La operación fue tan exitosa institucionalmente que se convirtió, según Quiroz, en 'la costosa innovación hispanoamericana': usar la deuda pública para lavar instrumentos financieros manchados por origen corrupto."
    ],
    inline: { kind: "document", label: "Expediente Novoa", caption: "Vale de consolidación por 948,500 pesos" },
    media: [
      { kind: "portrait", label: "José Rufino Echenique", caption: "Presidente del Perú, 1851-1855" },
      { kind: "portrait", label: "Juan Crisóstomo Torrico", caption: "Ministro de Guerra, operador del esquema" }
    ],
    extended: [
      "La Ley del 16 de marzo de 1850 había abierto un proceso para reconocer las deudas históricas pendientes del Estado peruano: expropiaciones de la guerra de independencia, préstamos forzosos, salarios atrasados de funcionarios, créditos coloniales legítimos. Tenía dos defectos fatales que la Junta de Examen Fiscal documentaría después. Primero, no estableció normas claras para validar deudas insuficientemente sustentadas. Segundo, permitió que los vales emitidos como reconocimiento se endosaran libremente, convirtiéndolos en instrumentos de especulación. Cuando Echenique asumió la presidencia en abril de 1851, el sistema estaba preparado para ser usado como vehículo de redistribución corrupta.",
      "El expediente Novoa de Arredondo es el caso emblemático. Doña Ignacia Novoa reclamaba al Estado entre 500,000 y 600,000 pesos como valor estimado de una hacienda confiscada con 500 esclavos más el lucro cesante de treinta y dos años. Domingo Elías —el reformador-eje del capítulo 2 de Quiroz— era su agente y esperaba cobrar 200,000 pesos por intermediar. Echenique le comunicó a Elías personalmente que el reclamo no había cumplido con el plazo oficial. Unos días después, el expediente fue aprobado por la extraordinaria suma de 948,500 pesos con la intervención directa del ministro de Guerra Juan Crisóstomo Torrico. Novoa probablemente recibió 180,000 pesos en vales; el resto se repartió entre intermediarios. Esta operación se replicó en docenas de expedientes: 1 millón de pesos a herederos de Bolívar (tramitado por el ministro venezolano Leocadio Guzmán), reclamos del conde de Montemar via el fiscal Paz Soldán, beneficios a Pío Tristán (suegro de Echenique) por 124,000 pesos. La distribución final documentada por Quiroz: 16% directamente a funcionarios venales y secuaces; 30% indirectamente a comisionistas; 50% convertido en deuda externa mediante la Conversión.",
      "La Conversión —ejecutada por Manuel de Mendiburu desde Londres en 1853 con la casa Murrieta— intercambió vales internos al 6% por bonos externos al 4.5%. Quiroz lo formuló sin ambigüedad: 'estas maniobras de conversión se diseñaron para lavar instrumentos financieros manchados por su origen corrupto durante la consolidación'. La operación benefició a especuladores que habían acumulado vales a bajo precio y los liquidaron al cotizado bono externo. Cuando Castilla y Elías depusieron a Echenique en 1855 tras una guerra civil sangrienta, intentaron revertir el daño con la Junta de Examen Fiscal y la ley del 29 de diciembre de 1856. La presión combinada de diplomáticos británicos y franceses, sumada al asesinato del cónsul inglés Sulivan en agosto de 1857, forzó la marcha atrás. La ley del 11 de marzo de 1857 restauró todos los acuerdos suspendidos. El año siguiente, el ministro Ortiz de Zevallos recibió un soborno de 50,000 pesos de la Société Générale Maritime por un contrato de guano —y luego reveló oficialmente que había repartido otros 70,000 entre congresistas— sin que ello tuviera consecuencia procesal alguna. El patrón quedó instalado: la deuda pública peruana podía ser usada como vehículo para esconder operaciones que un sistema riguroso habría rechazado."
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
        "La Consolidación de 1850-54 funcionaba reconociendo —con criterios laxos y bajo presión de urgencia política— deudas que un sistema riguroso habría descartado. El programa Reactiva Perú, lanzado en abril de 2020 como respuesta a la crisis de la pandemia, otorgó garantías estatales por hasta 60,000 millones de soles a empresas que necesitaban liquidez. La Contraloría detectó entre 2020 y 2024 que miles de créditos fueron otorgados a empresas vinculadas a parientes de funcionarios, empresas inactivas o de fachada, deudoras tributarias crónicas y entidades con antecedentes de incumplimiento. Cuando los créditos no se pagaron, la garantía estatal —la 'consolidación moderna'— pagó.",
        "El segundo paralelo es el rescate continuo de Petroperú entre 2022 y 2024. La empresa estatal acumuló pérdidas superiores a 1,500 millones de dólares por los proyectos de la Refinería de Talara y el Lote 192. Sucesivos gobiernos —Castillo, Boluarte— autorizaron rescates con fondos públicos sin auditorías independientes que avanzaran al ritmo de las decisiones. La mecánica es idéntica a la Conversión de 1853: convertir una deuda problemática en una nueva deuda con respaldo del Estado, con plazos más largos y costos diferidos a la próxima generación contable. Como advirtió Quiroz, la 'innovación hispanoamericana' del lavado de deuda no ha desaparecido. Simplemente cambió de moneda y de jurisdicción."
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
      "En enero de 1869, cuatro días después de que José Balta autorizara al Congreso una licitación 'abierta', el flamante ministro de Hacienda Nicolás de Piérola —veinticinco años, recomendado por el expresidente Echenique— ya había contactado a la casa parisina Dreyfus Frères et Cie. La licitación se realizó con tres propuestas más sobre la mesa, pero Dreyfus ya estaba adelantando dinero al gobierno antes de su presentación formal.",
      "El contrato del 5 de julio incluyó un acuerdo secreto: cambiar el agente financiero peruano en Londres por Henry Schroder & Co., banco elegido por Dreyfus. Y un reparto previo de acciones por 60 millones de francos a peruanos estratégicos para asegurar la ratificación: Juan Martín Echenique (100,000 francos), Francisco de Rivero (500,000), Luis Benjamin Cisneros (190,000), Bogardus, Fernando Casos. Cuando la Corte Suprema declaró el contrato inconstitucional en noviembre, el Ejecutivo simplemente la desautorizó."
    ],
    media: [
      { kind: "portrait", label: "Auguste Dreyfus",   caption: "Casa Dreyfus & Hnos., París" },
      { kind: "document", label: "Contrato · 1869",   caption: "Foja primera del contrato Dreyfus" }
    ],
    extended: [
      "Piérola era pariente distante y aliado político de Echenique, hijo del ministro de Hacienda del corrupto gobierno de 1852-53. Fue una designación que el propio Echenique recomendó. La idea original del empréstito vino del abogado Fernando Palacios, pero el Ejecutivo le añadió dos elementos: contactar a Dreyfus antes de la licitación —desde diciembre de 1868— y enviar a Juan Martín Echenique a París con instrucciones precisas de firmar lo que su padre y Piérola ya habían pre-acordado. El contrato comprometió 2 millones de toneladas de guano, adelantos mensuales de 700,000 soles al gobierno y la cobertura del servicio del empréstito de 1865.",
      "El reparto de acciones documentado por Quiroz revela el método. Dreyfus repartió 60 millones de francos en participaciones antes de la firma: Société Générale (22.5M), Leiden Premsel (22.5M), Dreyfus (15M). Y luego subdistribuyó a peruanos clave para defender la ratificación: Andrés Álvarez Calderón (600,000 francos), el diplomático Francisco de Rivero (500,000), el cónsul peruano en El Havre Luis Benjamin Cisneros (190,000), el viejo consolidado Nicanor González (156,750), el parlamentario Fernando Casos (95,000), el coronel Joaquín Torrico —hermano del notorio Juan Crisóstomo— (47,500), Bogardus (4,750) y el mismo negociador oficial Juan Martín Echenique (100,000). En la batalla legal, la Corte Suprema falló en octubre-noviembre de 1869 que el contrato era inconstitucional. El Banco del Perú ofreció igualar la oferta; el Ejecutivo decretó que sus billetes no serían aceptados en oficinas estatales y arrestó a su gerente Emilio de Althaus. Una comisión parlamentaria votó 8-6 que el contrato era ilegal. Piérola siguió. La Cámara de Diputados terminó aprobándolo 63 contra 33 en noviembre de 1870, después de soborno documentado a parlamentarios.",
      "Las consecuencias son la médula del cap. 3 de Quiroz. Los empréstitos externos negociados por Dreyfus en París —12 millones de libras en 1870, 36.8 millones en 1871— inflaron la deuda hasta niveles que el Perú no podía servir. La 'avalancha de obras públicas' que financiaron —ferrocarriles de Meiggs, muelle del Callao a la Société Générale, Palacio de la Exposición— resultó deficitaria desde el primer día. En enero de 1879 la Peruvian Guano Company —que reemplazó a Dreyfus tras el contrato de 1876— dejó de pagar el servicio de la deuda externa. Tres meses después estallaba la Guerra del Pacífico, con el Perú sin reservas, sin crédito y con buena parte de su flota aún en astilleros impagos. El Contrato Dreyfus es el ejemplo arquetípico del cap. 3 'El sinuoso camino al desastre'."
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
        "El Contrato Dreyfus tenía dos rasgos: la decisión estaba tomada antes del proceso formal y el adjudicatario repartía previamente participaciones entre los actores políticos que defenderían la firma. Ambos rasgos se documentaron en el caso Odebrecht peruano (Lava Jato) cuando los ejecutivos de la constructora brasileña confesaron a partir de 2016 ante la fiscalía. La adjudicación de los tramos 2 y 3 de la Carretera Interoceánica Sur en 2005 fue 'pre-pactada' con el círculo del presidente Alejandro Toledo, según las declaraciones de Jorge Barata y la confirmación documental de pagos al operador Josef Maiman.",
        "Los nombres del reparto cambiaron pero la mecánica no: comisiones a operadores políticos (entre 3% y 5% del valor del contrato), bonos directos a campañas (Humala-Heredia, PPK indirectamente vía Westfield Capital), pagos por modificaciones contractuales post-adjudicación. Cuatro expresidentes han sido investigados por este caso: Toledo (extraditado, condenado en 2024 a 20 años); García (suicidio en 2019 antes de detención preventiva); Humala (juicio en curso 2024); Kuczynski (proceso abierto). En el Contrato Dreyfus el Estado peruano perdió la diferencia entre lo que valía el guano en mercado abierto y lo que cobró por la consignación monopólica. En Lava Jato perdió la diferencia entre el costo real de las obras y los sobrecostos pagados —solo en la Interoceánica, alrededor de 700 millones de dólares. Como en 1869, la Corte Suprema no fue obstáculo: los jueces se sumaron al esquema, salvo excepciones."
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
      "El contratista estadounidense Henry Meiggs llevaba sus sobornos en dos cuadernos —uno verde, uno rojo— que registraban con detalle a qué autoridad, cuánto y cuándo. Su método, confiado a un representante de los acreedores británicos, era 'permitir que las autoridades más altas se vendieran y fijaran su propio precio', y luego añadir el monto al costo total de la obra contratada.",
      "Entre 1868 y 1871 obtuvo siete líneas ferroviarias por 700 millas y 120 millones de soles. Los sobornos sumaron, según los cálculos de Quiroz, más de 11 millones de soles: entre el 8% y el 10% del costo total. Los bonos con que el Estado pagó las obras se vendieron en Europa con descuento creciente hasta el default de 1876."
    ],
    inline: { kind: "photo", label: "Ferrocarril Central · 1872", caption: "Inauguración del FC Lima–La Oroya" },
    media: [
      { kind: "portrait", label: "Henry Meiggs",    caption: "El 'Pizarro yanqui', contratista de ferrocarriles" },
      { kind: "poster",   label: "Bonos · 1875",   caption: "Emisión de bonos respaldados por guano" }
    ],
    extended: [
      "Meiggs llegó al Perú en 1868 con el respaldo de Manuel Polar y Diego Masías (Arequipa), construyó el ferrocarril Arequipa-Mollendo con un arreglo financiero ventajosísimo —pago en efectivo por milla, sin garantía exigida— y desde ahí montó un sistema de captura del proceso de contratación pública. Manuel Argumaniz Muñoz, empresario marginado que postuló infructuosamente al contrato del ferrocarril Jauja-Lima, escribió en sus memorias inéditas que Meiggs ganaba 'derramando el oro hasta a los porteros del Ministerio'. Argumaniz registró también la visita de una señora limeña 'con conexiones' que le propuso pagar para que aprobaran su oferta: 'esa era una costumbre muy arraigada y nada se podía lograr sin recurrir a ello'.",
      "El método industrializado de Meiggs combinaba cuatro tácticas. Contratos a precio cerrado redactados por el propio contratista. Supervisión técnica designada por el propio contratista. Pago en bonos del gobierno al 6% que se descontaban en Europa con quita. Y sobornos registrados con precisión gerencial. El caso del ferrocarril Chimbote-Huaraz documenta la escala: el contrato propuesto original era de 21 millones de soles entre Valdeavellano, Derteano (socio 'silencioso' de Dreyfus) y diez accionistas más. Meiggs absorbió el contrato comprando partes (hasta 600,000 soles cada una) y pagando sobornos a parientes de autoridades clave; el costo final aprobado subió a 24 millones. La inauguración del FC Arequipa-Mollendo en 1871 reunió a mil invitados llevados en tres barcos de guerra y un vapor. El banquete del primer riel del FC Lima-La Oroya (1 de enero de 1870) costó 47,500 soles solo en gastos de hospitalidad para 800 invitados.",
      "El sistema operaba con la complicidad de la banca limeña, que recibía depósitos de Meiggs y de Dreyfus mientras prestaba al Estado los recursos que necesitaba para pagarles. Cuando la Peruvian Guano Company —que reemplazó a Dreyfus en 1876— suspendió pagos por primera vez ese año y definitivamente en enero de 1879, el sistema colapsó. La banca limeña (Banco del Perú, Banco Garantizador, Banco de la Providencia) quedó tomada por créditos incobrables al Estado. Los costos de la corrupción en la década de 1870 alcanzaron, según Quiroz (cuadro A.3), 108 millones de soles totales —el promedio anual más alto del siglo XIX— y un 4.6% del PBI estimado. Cuando estalló la Guerra del Pacífico en 1879, el Perú llegó al conflicto sin reservas, con sus ferrocarriles inconclusos, sin marina renovada (los monitores Manco Cápac y Atahualpa eran de 1864) y con un sistema bancario al borde del colapso. La derrota militar fue consecuencia, no causa, del fracaso financiero."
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
        "El método Meiggs —contrato a precio cerrado redactado por el contratista, supervisión capturada, pago anticipado, sobornos del 8-10% al costo final— reaparece en los grandes proyectos de infraestructura de las últimas dos décadas. La Línea 2 del Metro de Lima, adjudicada en 2014 al consorcio liderado por Odebrecht, lleva diez años en construcción con presupuesto inicial de 5,346 millones de dólares y costos finales proyectados sobre 8,000 millones. El Gasoducto Sur Peruano, adjudicado en 2014 al mismo Odebrecht con Enagás, fue caducado en 2017 después de que la fiscalía documentara sobornos al gobierno de Humala, pero el Estado quedó comprometido por arbitrajes y la planta de Quillabamba quedó como obra muerta.",
        "La Refinería de Talara es el caso más cercano al método Meiggs en proporción. El proyecto original (2008) tenía un costo estimado de 1,500 millones de dólares. La adjudicación a Técnicas Reunidas y subcontratistas, las ampliaciones de alcance, los ajustes por modificación de diseño y los costos financieros de los préstamos llevaron el costo total a más de 6,500 millones para 2023. Los sobrecostos —diferencias entre presupuesto inicial y costo final— se aceptaron por la misma vía que Quiroz documenta en 1875: contratos cuyo precio podía revisarse al alza durante la ejecución, supervisión técnica del propio contratista o de empresas vinculadas, y bonos colocados en el extranjero para financiar la diferencia. El Perú llegó a 2024 con Petroperú al borde del default, exactamente como llegó a 1879 con la Peruvian Guano Company en suspensión de pagos."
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
      "Michael P. Grace fue, en palabras de Quiroz, 'un verdadero y mejorado discípulo del magnate Henry Meiggs'. Donde Meiggs sobornaba al menudeo y al peso, Grace operaba con un sistema austero, recompensas calculadas y relojes de oro. Su carta confidencial a sus sucesores en la oficina de Lima decía: 'sabemos por experiencia que a menos que las insinuaciones se hagan con cautela, frecuentemente recibirán demandas de acomodamiento financiero poco razonables'.",
      "El contrato firmado en 1889 condonó £51 millones de deuda externa peruana a cambio de los ferrocarriles del Estado por 66 años, el guano restante (3 millones de toneladas) y 33 anualidades de £80,000. Tres comisiones especiales, sobornos documentados a parlamentarios y, sobre todo, un decreto ejecutivo del 8 de abril de 1889 que convocó elecciones especiales para reemplazar a los diputados opositores liderados por Quimper, garantizaron su aprobación."
    ],
    media: [
      { kind: "portrait", label: "Michael P. Grace",   caption: "Apoderado de los tenedores de bonos" },
      { kind: "document", label: "Peruvian Corp.",     caption: "Acta de constitución, Londres 1890" },
      { kind: "photo",    label: "FC del Sur",         caption: "Estación de Arequipa, c. 1895" }
    ],
    extended: [
      "El contexto era extremo. El Perú perdió la Guerra del Pacífico con una deuda externa impaga desde 1876, su territorio salitrero anexado por Chile, Lima ocupada por dos años y medio, su flota destruida. La élite económica peruana se había agrupado en torno a Francisco García Calderón durante la ocupación; tras la guerra emergió Andrés Avelino Cáceres, héroe de la resistencia en la sierra, como caudillo militar dominante. González Prada lo caracterizó con dos retratos sucesivos: el héroe de Pucará y el presidente que se entregó a 'la rapiña casera'. El propio cónsul francés escribió en 1893 que el gobierno cacerista era un 'gouvernement de bandits'.",
      "La oposición civilista al contrato fue dura. El senador Manuel Candamo lideró la facción mayoritaria en ambas cámaras contra una entrega de ferrocarriles a 'extranjeros' que recordaría la dominación de la East India Company sobre la India. José María Quimper, junto con un grupo amplio de congresistas, exigió que cualquier acuerdo pasara por licitación abierta. Grace contraatacó con un método que Quiroz documenta minuciosamente: relojes de oro encargados en Nueva York para los parlamentarios y funcionarios que ayudaran 'a nuestra causa'; préstamos personales al primer ministro Pedro del Solar (2,000 libras según las cuentas que Billinghurst publicó después); pagos al líder parlamentario Alejandro Arenas, al ministro José Aranibar, a los parlamentarios Martín Álvarez Delgado (Cuzco) y Wenceslao Venegas (Callao), a los periodistas Rafael Galván y E. J. Casanave, y a los técnicos ministeriales Simón Yrigoyen y Narciso Alayza.",
      "Cuando los votos seguían sin alcanzar, el ejecutivo dio el golpe institucional decisivo. El decreto del 8 de abril de 1889, firmado por Solar y Cáceres, convocó a elecciones especiales para reemplazar a los diputados encabezados por Quimper, congresistas elegidos legalmente que se oponían al contrato. La fórmula —descabezar a la oposición legislativa para garantizar la aprobación de un contrato de Estado— se votó con la mayoría reconfigurada. Jorge Basadre, en su Historia de la República, resumió la operación en dos palabras: 'corrió dinero'. La Peruvian Corporation, formada en 1890 para suceder al Comité de Tenedores, recibió un tercio de las acciones del ferrocarril a La Oroya y 3% de comisión sobre las acciones nuevas repartidas a los antiguos tenedores. Operó los ferrocarriles peruanos hasta los años 70. Quiroz sostiene, sin endulzar nada, que el contrato fue 'muchísimo mejor que el Contrato Dreyfus' y que tuvo un papel importante en la recuperación financiera. Pero también que su firma involucró corrupción documentada y que esa corrupción 'se sumó al alto costo que el país tuvo que pagar para recuperar su calificación crediticia'."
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
        "El Contrato Grace estableció el modelo del 'país-empresa': un solo contratista privado adquiere por décadas una infraestructura estratégica nacional bajo condiciones que el Congreso de turno no debate en profundidad. El paralelo más nítido en 2024 es la concesión del megapuerto de Chancay a la china COSCO Shipping. La empresa firmó en 2019 una concesión por 30 años con el Estado peruano, pero en 2022 la Autoridad Portuaria Nacional reconoció haberle otorgado 'derechos exclusivos' que el Indecopi luego cuestionó en 2024 al detectar que la cláusula bloqueaba a otros operadores. El gobierno respondió con un decreto de urgencia para 'corregir' el contrato a favor de COSCO; el caso terminó frente al Tribunal Constitucional.",
        "El segundo paralelo es la Hidrovía Amazónica, adjudicada en 2017 al consorcio Cohidro (Sinohydro-COHIDRO) para hacer navegables los ríos Amazonas, Marañón, Ucayali y Huallaga, por 600 millones de dólares y 20 años. Comunidades indígenas y la propia Defensoría del Pueblo cuestionaron el estudio de impacto ambiental, los términos económicos y las modificaciones unilaterales posteriores. Como en el Contrato Grace, la justificación gubernamental es siempre la misma: 'sin esto, no hay financiamiento'. Y como entonces, la pregunta queda: ¿qué pierde el Estado en condiciones que no pudo o no quiso negociar mejor? Quiroz dejó la frase como advertencia: el contrato fue funcional, pero el costo de la corrupción siempre se sumó después al precio del rescate."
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
      "Once años (1919-1930) en que el aparato del Estado peruano se convirtió en franquicia familiar. El asesor estadounidense William W. Cumberland, contratado por el propio Leguía para dirigir el Banco Central de Reserva, escribió después: 'Leguía permitió a todos sus asociados aprovecharse de la corrupción a sus anchas. Arruinó las finanzas del Perú tan exhaustivamente como si él mismo hubiese sido el corrupto'.",
      "Las cifras de Quiroz confirman la magnitud: la corrupción de la década de 1920 fue seis veces la de 1910-1919 y quince veces la de 1900-1909. Pasó del 28% al 72% del gasto público, y del 1.1% al 3.8% del PBI. El Oncenio fue, por margen amplio, el periodo más corrupto del siglo XX peruano antes del fujimorato."
    ],
    inline: { kind: "photo", label: "Lima · 1928", caption: "Inauguración de la av. Leguía (hoy Arequipa)" },
    media: [
      { kind: "portrait", label: "Augusto B. Leguía", caption: "Retrato oficial, segunda presidencia" },
      { kind: "poster",   label: "Patria Nueva",     caption: "Propaganda oficial del régimen" }
    ],
    extended: [
      "La 'Patria Nueva' funcionaba con cuatro motores. Primero, un sistema de contratistas norteamericanos privilegiados: la Foundation Company (obras urbanas y de salubridad), Snare & Co. (carreteras y puertos), el ingeniero Charles W. Sutton (proyectos de irrigación). Los ministros operaban como agentes intermedios; el funcionario que aceleraba los pagos cobraba un 'derecho' del 4%. Segundo, un endeudamiento masivo con la banca de Nueva York que financió las obras: 106 millones de dólares en bonos entre 1927 y 1928. Tercero, la familia presidencial directamente colocada en los flujos. Cuarto, un aparato represivo —policía secreta dirigida por el 'doctor' Bernardo Fernández Oliva, ministro de Gobierno Germán Leguía y Martínez 'El Tigre'— que silenciaba a los críticos.",
      "El caso de Juan Leguía Swayne, el hijo más joven del presidente, es el más extraordinariamente documentado de la historia peruana porque las audiencias del Senado de Estados Unidos en 1932 y 1934 expusieron las cuentas con detalle forense. Frederick Strauss y Henry Breck, banqueros de J.W. Seligman & Co., revelaron que para facilitar la aprobación de los bonos peruanos habían pagado comisiones del 0.5% al 0.75% del valor nominal —aproximadamente 415,000 dólares— a Juan Leguía. Un análisis posterior de su cuenta corriente con Seligman mostró depósitos por aproximadamente un millón de dólares en total. Juan Leguía gastaba entre 200,000 y 300,000 dólares anuales durante varios años. En 1934, las audiencias del Senado por la Electric Boat Company expusieron el mecanismo paralelo en compras militares: el comandante Luis Aubry recibía 3% de comisión sobre las ventas y negociaba 'comisiones locales' a tres funcionarios peruanos clave. Cada submarino vendido por la Electric Boat dejaba 15,000 dólares de soborno; en el contrato finalmente cancelado de 1929 la oferta a Juan Leguía era de 20,000 dólares por nave.",
      "El testimonio de Lawrence Spear, vicepresidente de Electric Boat, ante el Senado de EE.UU. resume el sistema con claridad cínica: 'Lo que los estadounidenses llamaban un soborno no era considerado así en América del Sur. Allí, esa transacción era, más bien, una práctica general, una vieja costumbre española de aceitar las vías'. La caída llegó por agotamiento de modelo. El levantamiento de Arequipa del 22 de agosto de 1930, liderado por el comandante Luis M. Sánchez Cerro —ironía amarga, beneficiario previo de ascensos del propio régimen— derrocó a Leguía. El Tribunal de Sanción Nacional creado el 31 de agosto recibió 664 acusaciones formales, procesó solo 75 y produjo menos de diez condenas. José B. Ugarte, director del Ministerio del Gobierno, estimó que aproximadamente 105 millones de soles habían sido mal utilizados en la década. Padre e hijo Leguía murieron antes de sentencia firme. Pero el sistema —presidencialismo absoluto + obras públicas con sobreprecio + endeudamiento externo agresivo + familia presidencial en la caja— quedó como plantilla disponible para futuros usuarios. Quiroz lo dijo en una sola línea: 'algo tan difundido fue incluso exacerbado por el régimen dictatorial de Leguía, en forma similar al accionar de Alberto Fujimori en la década de 1990'."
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
        "El modelo Leguía —familia, círculo cercano y un grupo de contratistas privilegiados operando los flujos del Estado bajo un presidente con poder concentrado— reapareció con velocidad inusual durante el corto gobierno de Pedro Castillo (julio 2021 – diciembre 2022). Las investigaciones fiscales documentaron que su sobrina Yenifer Paredes, su cuñada Yenifer Espinoza, y un grupo de operadores —Bruno Pacheco (exsecretario de la Presidencia), Salatiel Marrufo (Vivienda), Karelim López— operaban una red de cobros sobre adjudicaciones de obras públicas. Los Vladiaudios de Sarratea (la 'casa de Breña' donde funcionaba un gabinete paralelo) mostraron el reparto previo de contratos, en una mecánica idéntica a la de la Foundation Company en 1925.",
        "La diferencia técnica con Leguía es la duración. Leguía tuvo once años para consolidar el sistema; Castillo, dieciséis meses antes del autogolpe fallido del 7 de diciembre de 2022. Pero el patrón fue el mismo: presidente sin partido institucional, gabinete paralelo en una casa privada, contratistas pre-seleccionados, congresistas movidos con dinero o cargos, y familia presidencial directamente en la caja. La diferencia política es que Leguía cayó por golpe militar y murió antes de sentencia; Castillo fue depuesto por sus propios ministros y el Congreso en menos de cuatro horas, está hoy en prisión preventiva con cinco procesos en curso y su pareja Lilia Paredes se refugió en la embajada mexicana. El sistema institucional aprendió a defenderse más rápido; la lógica del cargo público como franquicia, no."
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
      "La International Petroleum Company —subsidiaria canadiense de Standard Oil de New Jersey— operó los yacimientos peruanos de La Brea y Pariñas durante medio siglo pagando regalías que oscilaban en torno al 2% del valor de producción, mientras Venezuela y México cobraban cerca del 50%. El Acta de Talara firmada en 1954 bajo Odría 'regularizó' la situación a favor de la empresa.",
      "Catorce años después, el 13 de agosto de 1968, el presidente Carlos Loret de Mola anunció en televisión que faltaba la 'página 11' del contrato Belaúnde-IPC: el anexo donde se fijaba el precio que IPC pagaría por el petróleo al Estado. Verdadero o fabricado, el escándalo entregó al general Velasco Alvarado el pretexto para el golpe del 3 de octubre. Quiroz sugiere que el motivo real fue otro: enterrar las investigaciones sobre contrabando que comprometían a la cúpula militar."
    ],
    media: [
      { kind: "photo",    label: "Refinería Talara",   caption: "Refinería de la IPC, Talara, c. 1953" },
      { kind: "document", label: "Página once",        caption: "Anexo desaparecido del Acta de Talara" }
    ],
    extended: [
      "Antes del 'caso página 11' está el escándalo paralelo que Quiroz cap. 6 considera el detonante real: el contrabando masivo a través de buques de la marina peruana durante el primer Belaúnde (1963-1968). La revista Caretas y luego el diario El Comercio expusieron en febrero de 1968 los aterrizajes clandestinos de Ripsa S.A. (Rutas Internacionales Peruanas) en pistas del desierto al sur de Lima. La Comisión de Diputados encabezada por el aprista Héctor Vargas Haya recibió más de 500 páginas de denuncias. Vargas Haya documentó en su libro Contrabando (1976) que las rentas tributarias perdidas durante 1963-67 sumaban aproximadamente el 14-15% de los ingresos del gobierno nacional —el equivalente a 11,800 millones de soles anuales, o unos 440 millones de dólares al año.",
      "El caso del BAP Callao reveló la profundidad del esquema. El navío, comandado por oficiales de marina, hacía viajes de Nueva York al Callao 'arrendado' a empresas privadas que importaban mercadería de contrabando. En septiembre de 1965 se localizaron en sus almacenes mercancías por 10.9 millones de soles y 44 millones de soles de impuestos evadidos. El exministro de Marina Florencio Texeira fue procesado y condenado —sanción sin precedentes para un militar—. Pero el ministro de Hacienda Francisco Morales Bermúdez entregó a la Comisión Vargas Haya correspondencia capturada de Novelty Supply y Peikard que implicaba al general Italo Arbulú (ex jefe del Comando Conjunto), al vicealmirante Luis Ponce, a generales, coroneles y tenientes coroneles. Y el informe del inspector general del ejército —firmado por el comandante Juan Velasco Alvarado— exoneró a todos los oficiales 'por insuficiencia de pruebas'.",
      "La narración del Acta de Talara y la página 11 pertenece a este contexto, no es independiente de él. Quiroz documenta que el 'pacto Doig-Vargas Haya' de mayo de 1968 —general Doig anuncia que el mando militar levanta su veto a Haya de la Torre— buscaba congelar la investigación del contrabando. La 'página 11' de Loret de Mola apareció justo cuando esa congelación ya no podía sostenerse. El golpe del 3 de octubre cerró el Congreso, los tanques ocuparon el Palacio de Justicia y, según Vargas Haya, el cuartel general del ejército 'confiscó y saqueó las oficinas y la documentación de la comisión parlamentaria del contrabando'. Velasco gobernaría hasta 1975. En 1970, la policía secreta destruyó la primera edición del libro Contrabando antes de su publicación. La obra solo apareció en 1976, ya bajo Morales Bermúdez."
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
        "El paralelo más nítido del Acta de Talara hoy no es un acuerdo con una empresa privada extranjera, sino la operación inversa: el rescate continuo de Petroperú, empresa estatal con pérdidas acumuladas superiores a 1,500 millones de dólares al cierre de 2023. El proyecto de modernización de la Refinería de Talara, presupuestado originalmente en 1,500 millones de dólares hacia 2008, costó más de 6,500 millones para 2023. Los sobrecostos —contratos con Técnicas Reunidas, modificaciones de alcance, intereses por mora, costos financieros de los préstamos— se aceptaron en sucesivos gobiernos sin que las auditorías de la Contraloría pudieran avanzar al ritmo de las decisiones.",
        "Lo que cambia entre 1954 y 2024 es la dirección del flujo, no su lógica. En 1954 una empresa privada extranjera capturaba el sistema de regalías para pagar menos. En 2024 la empresa estatal acumula pérdidas que el Estado cubre mediante decretos de urgencia, mientras los contratos con proveedores extranjeros mantienen márgenes inflados. El Lote 192, que el Estado retomó después del retiro de Pluspetrol, no ha encontrado operador rentable; el contrato con CNPC y otros ha sido cuestionado por la Contraloría. La 'página 11' sigue siendo el documento clave —solo que ahora es la página 11 del contrato de modernización, o del acuerdo con CNPC, o del decreto de emergencia que extiende garantías estatales a una empresa quebrada."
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
      "Las cifras de Quiroz para 1970-1979 son contundentes: el régimen militar 'revolucionario' (Velasco 1968-1975, Morales Bermúdez 1975-1980) llegó al 42% del gasto público en costos de corrupción y al 4.9% del PBI —el porcentaje más alto del siglo XX peruano. La mecánica fue distinta a la del Oncenio: en lugar de comisiones sobre obras, fue ineficiencia y captura de las nuevas empresas estatales.",
      "La Empresa Pública de Servicios Agropecuarios (EPSA), Pescaperú, Petroperú, Mineroperú, ECASA y otras siglas controlaron sectores enteros de la economía con auditoría suspendida —el Congreso estaba cerrado— y con prensa expropiada en 1974. Cuando EPSA estalló en octubre de 1974, más de cien empleados fueron arrestados y dos ministros renunciaron, pero las pérdidas ya habían sido socializadas."
    ],
    media: [
      { kind: "poster",   label: "ENCI · 1976",       caption: "Logo institucional de la empresa estatal" },
      { kind: "photo",    label: "Cola por aceite",   caption: "Lima, fila de abastecimiento, 1977" }
    ],
    extended: [
      "El régimen militar de 1968 cerró el Congreso, asumió poderes legislativos y judiciales mediante decretos ejecutivos, reorganizó la Corte Suprema con la inconstitucional Ley Orgánica del Poder Judicial (DL 18060) que entregaba al Ejecutivo el nombramiento de jueces, y procedió a expropiar todos los medios de comunicación masiva en 1974. Como observó Quiroz: 'el descubrimiento de los escándalos de corrupción bajo las condiciones institucionales distorsionadas impuestas por el régimen militar quedó, pues, limitado por el control dictatorial del Poder Judicial y los medios'. La ausencia de Poder Legislativo hizo imposible una investigación parlamentaria. La actitud de 'espíritu de cuerpo' impidió que oficiales en activo denunciaran a sus pares.",
      "El caso EPSA documentó la mecánica del fraude estatal. Importación de alimentos básicos (trigo, aceite, leche en polvo) a Cargill, Continental y Bunge con sobreprecios entre el 15% y el 25%; comisiones del 5-8% a cuentas en Panamá o Miami; subsidio al consumidor que llevaba al Estado a vender por debajo del costo de importación; y financiamiento del déficit mediante emisión monetaria que disparó la inflación. El ministro de Comercio Luis Barandiarán fue obligado a renunciar; el general Enrique Valdez Angulo, ministro de Agricultura, fue encarcelado, aunque los cargos terminaron sobreseídos por las dificultades técnicas para separar el fraude del subsidio mal calculado. El caso más paradigmático fue el del general Javier Tantaleán Vanini en Pescaperú: fondos destinados a la empresa se gastaron en jet privados, equipos de fútbol y diversos lujos. Los déficits 'se cubrirían siempre con nueva deuda'.",
      "El segundo gran capítulo es la corrupción militar en compras de armas. Quiroz documenta que el extendido uso y abuso del poder en las Fuerzas Armadas 'tuvo el efecto de incrementar sustancialmente la corrupción'. El informe oficial sobre la compra de tanques y equipos militares soviéticos —con bajo interés y financiación a largo plazo— 'sospechosamente jamás se publicó'. La política proteccionista, lejos de reducir el contrabando, lo intensificó: automóviles, electrodomésticos y televisores en color entraban ilegalmente a tasas crecientes. Cuando Morales Bermúdez depuso a Velasco en agosto de 1975, encarceló a Tantaleán, a Enrique León Velarde y a los 'altecos' —el círculo más íntimo de Velasco— y embargó sus cuentas. Pero el sistema institucional reorganizado bajo la Constitución de 1979 mantuvo defectos estructurales: artículo 211 que permitía decretos especiales del Ejecutivo en materia económica, suspensión de garantías por 60 días renovables, nombramiento presidencial de jueces de la Corte Suprema. Esos defectos, dijo Quiroz, 'contribuyeron a minar los contrapesos cruciales para contener la corrupción desde la década de 1980'."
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
        "El docenio militar mostró que cualquier empresa estatal sin auditoría real reproduce la lógica del corregidor: el funcionario aprovecha la captura del flujo. El programa Qali Warma (alimentación escolar), creado en 2012 con presupuesto creciente —2,000 millones de soles en 2024—, ha sido objeto de denuncias recurrentes por sobreprecios en contratos con proveedores, alimentos en mal estado distribuidos a niños y, en 2024, el reporte de Defensoría del Pueblo identificó intoxicaciones en al menos siete regiones por productos suministrados.",
        "Sedapal —empresa estatal de agua y saneamiento de Lima— acumuló entre 2018 y 2024 más de veinte investigaciones por sobrecostos en contratos de tubería, obras de ampliación y consultorías. La Contraloría detectó en 2023 que el 65% de los procesos de selección por adjudicación directa tenían 'razones cuestionables' para excluir la licitación pública. La Empresa Nacional de Puertos (Enapu), Sima, Sedam Huancayo, Electro Ucayali — el patrón se repite: presupuesto crece, planilla crece, auditorías llegan tarde. En 2024 la Contraloría reportó que más de 10,000 funcionarios públicos tenían procesos administrativos pendientes desde 2009. Velasco habría reconocido el diseño: empresa estatal sin auditoría visible es franquicia con bandera nacional."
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
      "Alan García asumió la presidencia en julio de 1985 con 36 años, el respaldo entusiasta de un APRA que llegaba al Ejecutivo por primera vez en su historia y un mandato declarado de 'salvar al Perú'. Cinco años después, dejaba el cargo con inflación acumulada superior al millón por ciento, bonos externos en default, una guerra interna fuera de control y una agenda de investigaciones contra él que demoraría tres décadas en cerrarse.",
      "Los expedientes documentaron tres ejes: el caso BCCI (sobornos de 3 millones de dólares por depósitos de reservas del BCR en Panamá), los aviones Mirage 2000 con el traficante Abdul-Rahman El-Assir, y el sistema de financiamiento partidario operado por Agustín Mantilla, ministro del Interior, con seis millones de dólares en cuentas en las Islas Vírgenes y un proveedor israelí de armas."
    ],
    inline: { kind: "photo", label: "Lima · 1989", caption: "Marcha contra la inflación, plaza San Martín" },
    media: [
      { kind: "portrait", label: "Alan García",     caption: "Mensaje a la nación, 1987" },
      { kind: "portrait", label: "A. Mantilla",     caption: "Ministro del Interior, 1987-1990" }
    ],
    extended: [
      "El gobierno aprista de 1985-1990 combinó una política económica heterodoxa —límite del 10% de las exportaciones para el pago de deuda externa, controles de cambio múltiples, subsidios cruzados, monopolio estatal de las compras de moneda— con un sistema de favores a un grupo limitado de empresarios conocidos como 'los doce apóstoles'. La política funcionó dos años: el PIB creció 9.5% en 1986 y 6.9% en 1987. Después colapsó. La inflación pasó del 60% anual a más del 7,000% para 1990. Pero antes del colapso, el sistema produjo casos de corrupción de alto vuelo que tardarían décadas en investigarse.",
      "El caso BCCI fue el más documentado internacionalmente. El Bank of Credit and Commerce International, banco con sede en Pakistán y operaciones en Panamá, recibió depósitos por 250 millones de dólares de reservas del Banco Central de Reserva del Perú entre 1985 y 1986. Cuando el BCCI fue cerrado simultáneamente en catorce países en julio de 1991 por lavado y fraude, el fiscal de Manhattan Robert Morgenthau investigó las operaciones peruanas. El 1 de agosto de 1991 reportó que el presidente del BCR Leonel Figueroa y el gerente Héctor Neyra habían recibido sobornos por tres millones de dólares en dos cuentas offshore por arreglar el depósito panameño. Morgenthau sostuvo que García conocía y aprobó las transacciones. El caso fue desestimado por la primera corte penal peruana en 1991 —los jueces habían sido nombrados durante el propio gobierno de García o tenían vínculos sólidos con el APRA—. El autogolpe de Fujimori del 5 de abril de 1992 selló las apelaciones pendientes.",
      "El caso Mirage tuvo trayectoria paralela. La fiscalía documentó reuniones de García con el traficante de armas Abderraman El-Assir y la compra a Francia de catorce aviones Mirage 2000 que el Perú nunca llegó a operar; el sobrecosto vs. el precio de reventa estimado fue de 300 millones de dólares. El caso del tren eléctrico de Lima sumó siete millones de dólares en una cuenta del Barclays Bank de Gran Caimán perteneciente a Alfredo Zanatti, según testimonio del fiscal italiano Vittorio Paraggio en 1993. El caso Mantilla, finalmente, mostró el aparato de financiamiento partidario. Agustín Mantilla, ministro del Interior entre 1987 y 1990, fue captado en video en marzo de 2000 recibiendo 30,000 dólares de Vladimiro Montesinos para financiar la campaña aprista debilitada. Dos compañías incorporadas en las Islas Vírgenes a nombre de Mantilla y su hermano movieron más de seis millones de dólares en la sucursal Miami del Union Bank de Suiza, depositados originalmente por el israelí Discount Bank en 1990 —el banco preferido del traficante de armas Zvi Sudit. García negó toda vinculación con Mantilla, Zanatti, Figueroa y Neyra; escribió en el exilio una autodefensa titulada 'El mundo de Maquiavelo'. Los casos peruanos contra él se desestimaron eventualmente por prescripción y por una resolución favorable de la CIDH. Cuando García volvió a la presidencia en 2006-2011, los expedientes ya estaban en el archivo. Los nuevos —Petroaudios, Caso Construir, Lava Jato— empezaban a abrirse."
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
        "Cuando los ejecutivos de Odebrecht confesaron en 2016-2017 los pagos a funcionarios peruanos entre 2005 y 2014, los nombres de la familia García volvieron al primer plano. Jorge Barata declaró pagos a la campaña presidencial de García en 2006 a través de Luis Nava (su jefe de gabinete). El Ministerio Público abrió en 2017 una investigación por presunto lavado de activos. En abril de 2019, cuando la policía llegó a su domicilio en Miraflores para detenerlo en cumplimiento de orden judicial, García se disparó. La autopsia confirmó suicidio.",
        "Los casos del primer García (1985-1990) y los casos del segundo (2006-2011) están separados por una década pero comparten arquitectura. Tres elementos persistentes: financiamiento partidario opaco (BCCI / Odebrecht), comisiones sobre compras militares o de infraestructura (Mirage / Interoceánica), y operadores intermedios que centralizan los pagos (Mantilla / Nava). La diferencia técnica es que la documentación de Lava Jato fue producida por el propio sistema brasileño bajo acuerdo formal, mientras que la del primer García vino fragmentariamente desde fuentes estadounidenses, italianas y suizas. El sistema sobrevivió tres décadas; el político no. Y eso, exactamente, es lo que Quiroz subrayó en el cierre de su libro: 'la persistencia histórica de la corrupción sistémica ha estado íntimamente ligada a una tradición institucional y política, centrada en un Poder Ejecutivo patrimonial, que minaba los pesos y contrapesos necesarios'."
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
      "El plan estaba listo desde 1988: un grupo de oficiales militares había diseñado un golpe contra García que finalmente no se ejecutó. Vladimiro Montesinos —abogado defensor de narcotraficantes, ex-capitán expulsado del Ejército en 1978, informante de la CIA en los setenta— recogió ese plan, modificó dos elementos clave y lo aplicó cuatro años después con un presidente distinto.",
      "Las modificaciones de Montesinos: políticas económicas neoliberales en lugar de programas militares, y 'democracia dirigida' en lugar de dictadura abierta. El 5 de abril de 1992 Fujimori disolvió el Congreso, intervino el Poder Judicial y entregó al SIN la operación cotidiana del Estado. La inmensa mayoría de las instituciones que defendieron al Perú frente a Sendero Luminoso entre 1992 y 1995 fueron las mismas que, en paralelo, montaron el sistema de corrupción más extenso documentado de la historia republicana."
    ],
    inline: { kind: "photo", label: "5 de abril · 1992", caption: "Tanques frente al Congreso de la República" },
    media: [
      { kind: "portrait", label: "A. Fujimori",      caption: "Mensaje a la nación, 5 abr 1992" },
      { kind: "document", label: "Decreto Ley 25418", caption: "Decreto de 'gobierno de emergencia'" }
    ],
    extended: [
      "La planificación del autogolpe se hizo en el cuartel general del ejército. El general José Valdivia, comandante de la Segunda Región Militar (Lima), y el coronel Alberto Pinto Cárdenas, jefe de inteligencia del ejército, ejecutaron las demostraciones de fuerza la noche del domingo 5 de abril mientras Fujimori transmitía el mensaje grabado por TV. Los comandantes de las otras regiones militares fueron convocados a Lima esa misma noche, como medida preventiva contra un contragolpe. El Congreso fue cerrado indefinidamente; el Poder Judicial, intervenido por más de veinte días; las sedes de los principales medios, ocupadas casi dos días. Y los archivos del Palacio de Justicia y el Ministerio Público —que contenían información delicada sobre casos del primer García y del régimen militar anterior— fueron confiscados y retirados a un lugar secreto donde 'jamás volvieron a aparecer'.",
      "El detonante específico fue Susana Higuchi. Pocos días antes del golpe, la esposa del presidente había denunciado públicamente a sus cuñados Rosa, Pedro y Santiago Fujimori por irregularidades en el manejo de donaciones japonesas. La esposa quedó después, en palabras de Quiroz, 'virtualmente prisionera en el palacio presidencial' mientras Fujimori la declaraba mentalmente inestable. Las ONG familiares APENKAI y AKEN, que su denuncia exponía, canalizaron durante los diez años siguientes aproximadamente 100 millones de dólares en donaciones japonesas y locales —de los cuales solo el 10% llegó a sus destinatarios originales. Fujimori construyó después el aparato familiar paralelo: Aritomi (cuñado) embajador en Tokio usando inmunidad diplomática para mover ingresos, los hijos educados en EE.UU. con al menos 460,000 dólares en efectivo de origen no justificado, y los hermanos administrando la red local.",
      "Lo que vino después, entre abril de 1992 y noviembre de 2000, fue la operación sistemática de la 'arquitectura paralela'. Aproximadamente 250 decretos inconstitucionales firmados; aproximadamente 1,600 personas implicadas en complejas redes de corrupción; aproximadamente 404 millones de dólares drenados directamente por el círculo de Fujimori (ingresos documentados: 1 millón de dólares = 0.3% del total estimado); aproximadamente 246 millones de dólares vinculados a Montesinos en cuentas extranjeras descubiertas en Suiza y otros paraísos. La estimación total de Quiroz para los diez años: costo medio anual entre 14,000 y 20,000 millones de dólares (incluida la inversión extranjera perdida); 50% del gasto gubernamental; 4.5% del PBI. La Constitución de 1993, redactada por una asamblea de 80 representantes en un distrito electoral único, fortaleció al Ejecutivo, debilitó al Legislativo y permitió la reelección. El régimen no cayó por presión institucional. Cayó porque Montesinos guardaba videos de sus propias operaciones —los 2,300 'vladivideos'— y una de esas cintas se filtró el 14 de septiembre de 2000."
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
        "La transmisión grabada de Fujimori en 1992 tenía meses de planificación, comando militar coordinado, jueces ya designados para el día siguiente y decretos preparados. La transmisión grabada de Pedro Castillo el 7 de diciembre de 2022 anunciando la disolución del Congreso fue, en cambio, un acto improvisado al borde de su tercera moción de vacancia, sin respaldo militar y sin un solo aliado institucional. Los comandantes militares y el alto mando policial rechazaron acatar la orden. El propio gabinete del presidente lo abandonó. Castillo fue detenido cuatro horas después por la propia escolta presidencial cuando intentaba refugiarse en la embajada mexicana.",
        "El paralelo importa precisamente porque muestra la diferencia. El autogolpe de 1992 funcionó porque la sociedad civil estaba agotada por el terrorismo, los militares estaban dispuestos, los medios estaban capturables y la estructura institucional —jueces nombrados por el Ejecutivo bajo la Constitución de 1979— era frágil. En 2022 ninguna de las condiciones se replicaba: no hay un Sendero Luminoso justificando excepciones, los militares tienen 30 años más de procesamiento de su rol político tras la CVR, la prensa es difícil de capturar y la Junta Nacional de Justicia (creada en 2019) limita el control ejecutivo sobre los jueces. Quiroz murió en 2013 sin ver el desenlace, pero su tesis se confirma: las instituciones aprenden a defenderse cuando han sido lastimadas lo suficiente. Lo que no aprenden a defenderse es del cargo público como franquicia, que es el otro flanco de la corrupción peruana y sigue casi intacto."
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
      "Vladimiro Montesinos grababa todas sus operaciones desde 'la salita del SIN' con cámaras ocultas como póliza personal contra traiciones. El 14 de septiembre de 2000, una de esas cintas —Kouri recibiendo 15,000 dólares para cambiar de bancada— se emitió por la pequeña estación de cable Canal N. El régimen no cayó: explotó. En sesenta y cinco días el presidente renunció por fax desde Tokio y el asesor estaba en fuga internacional.",
      "El archivo capturado en sucesivas operaciones incluyó aproximadamente 2,300 videos analizados por las comisiones del Congreso, 700 adicionales bajo escrutinio judicial, y una contabilidad detallada de sobornos que documentó la compra de magistrados (Blanca Nélida Colán, Alejandro Rodríguez Medrano), de magnates de medios (Crousillat, Schütz, Winter, Delgado Parker, Calmell del Solar) y de cincuenta y cuatro congresistas oficialistas y tránsfugas."
    ],
    media: [
      { kind: "video",    label: "Kouri–Montesinos",   caption: "Sala del SIN, 5 may 2000" },
      { kind: "portrait", label: "V. Montesinos",     caption: "Asesor presidencial, jefe de facto del SIN" }
    ],
    extended: [
      "El catálogo de sobornos documentados por los Vladivideos cubre prácticamente todas las instituciones del Estado peruano. Compra de magistrados: la fiscal de la Nación Blanca Nélida Colán archivó sistemáticamente acusaciones contra Montesinos durante toda su gestión (1992-2001); el juez de la Corte Suprema Alejandro Rodríguez Medrano convocaba a otros magistrados al SIN para dictar sentencias según instrucciones del asesor; aproximadamente cincuenta jueces de cortes superiores y provinciales colaboraron con la red. Compra de organismos electorales: José Portillo (ONPE) y Alipio Montes de Oca (JNE) visitaban regularmente al asesor en el SIN. Compra del Congreso: pagos mensuales de 10,000 a 20,000 dólares a parlamentarios oficialistas; tarifa de 60,000 dólares pagada a Alberto Kouri y a otros tránsfugas para cambiar de bancada tras las elecciones de 2000.",
      "Los medios de comunicación constituyeron el capítulo más extenso. José Francisco y José Enrique Crousillat (América Televisión, canal 4) recibieron aproximadamente 600,000 dólares mensuales desde 1997, con refinanciamiento de deuda con el Banco Wiese y pagos a través de la Caja de Pensiones Militar Policial. Ernesto Schütz (Panamericana TV, canal 5) negoció en video más de 12 millones de dólares y se conformó con 9 millones. Los hermanos Samuel y Mendel Winter se apropiaron del canal 2 en 1996 tras la persecución contra Baruch Ivcher, despojado de su ciudadanía peruana por orden directa del régimen. Genaro Delgado Parker (canal 13) prometió despedir al periodista César Hildebrandt. La 'escuelita del SIN' —sesiones grabadas en las que Montesinos y los estrategas militares daban instrucciones editoriales a los magnates— funcionó como redacción central paralela.",
      "Las compras militares fueron la fuente principal de los fondos. Tres grupos operaban: W21 Intertechnique (Venero y Duthurburu, 473 millones de dólares), Sutex/SEP International (Sudit y Stone, 248 millones) y los intereses de Joy Way en proveedores chinos (120 millones). El sistema de comisiones era estandarizado: 15% para los agentes + 15% adicional como 'comisión' para Montesinos, compartida con socios militares y políticos. La Caja de Pensiones Militar Policial perdió aproximadamente 500 millones de dólares entre 1992 y 1999 mediante ventas ficticias de bienes raíces sobrevalorados a la propia caja. El caso 'Vaticano' (Demetrio Chávez Peñaherrera, 1991-1993) documentó pagos de 50,000 dólares mensuales por permitir vuelos de narcotráfico desde el alto Huallaga. El cargamento de 174 kilos de cocaína descubierto en el avión presidencial DC-8 (mayo 1996) y los 162 kilos en el BAP Matarani confirman, según colaboradores eficaces, operaciones de exportación de droga gestionadas desde el SIN. Toda esa contabilidad sobrevivió porque Montesinos la filmó. El sistema de control que él inventó para protegerse fue también el sistema que lo derrumbó."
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
        "La diferencia técnica entre 2000 y 2024 es el soporte: lo que Montesinos filmaba en VHS, hoy se graba en celulares y se intercambia por WhatsApp. Pero la lógica documental sigue siendo idéntica. Los audios del caso 'Cuellos Blancos del Puerto' (julio 2018) registraron al consejero del CNM César Hinostroza negociando ascensos, sentencias y favores con el juez supremo Walter Ríos y un grupo de fiscales y jueces. Los 'audios de Sarratea' (2022) capturaron en tiempo real el reparto previo de contratos en la casa de Breña que Pedro Castillo usaba como gabinete paralelo. Los audios del caso 'Mochasueldos' (2022-2024) muestran a congresistas como María Cordero Jon Tay exigiendo a sus trabajadores la devolución de parte del sueldo.",
        "La diferencia política es que en 2000 el régimen colapsó en 65 días tras la emisión del vladivideo Kouri; en 2018-2024 los audios producen condenas individuales pero el sistema institucional sigue funcionando. La fiscalía Colán fue reemplazada; las fiscalías Patricia Benavides (2022-2023), Juan Carlos Villena (2023-2024) y Delia Espinoza (2024) han sido todas objeto de cuestionamientos por captura política. La Junta Nacional de Justicia que reemplazó al CNM en 2019 enfrenta en 2024 un intento de inhabilitación por el Congreso. Como advirtió Quiroz al cerrar su libro: 'los avances anticorrupción pueden pasar a ser permanentes o ser, más bien, arrasados una vez más por subsistentes y poderosos intereses creados'. Veinticuatro años después, la balanza sigue oscilando."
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
      "El 5 de octubre de 2008, el programa Cuarto Poder transmitió grabaciones de un operador político —Rómulo León Alegría, ex-aprista cercano al presidente Alan García— negociando porcentajes sobre concesiones petroleras con un ejecutivo de la empresa noruega Discover Petroleum. Los audios incluían frases de antología sobre la mecánica del cobro y nombres específicos del entorno presidencial.",
      "El gabinete completo del primer ministro Jorge del Castillo renunció dos días después. La fiscalía abrió investigación. Los implicados se fragmentaron por embajadas, demoras judiciales y prescripción. Quince años después, ninguna sentencia firme. Es la versión 2008 de la mecánica que ya operaba en 1869: la concesión de un recurso estratégico vendida antes del proceso formal."
    ],
    media: [
      { kind: "video",    label: "Cuarto Poder · 5 oct 2008", caption: "Emisión de los petroaudios" },
      { kind: "portrait", label: "Rómulo León Alegría",       caption: "Operador aprista, ex-ministro de Pesquería" }
    ],
    extended: [
      "El esquema documentado por los petroaudios involucraba cinco lotes petroleros costa afuera que Perú-Petro adjudicaría en 2008 a Discover Petroleum, empresa noruega que había llegado al Perú dos años antes con una capacidad técnica acreditada limitada pero con contactos políticos sólidos. Las grabaciones —obtenidas por el contraalmirante (r) Manuel Núñez por motivos de pugna interna en el aparato de Hidrocarburos y entregadas a la prensa— capturaron a Rómulo León Alegría (ex-ministro de Pesquería de García, operador histórico del partido) negociando con el ejecutivo Alberto Quimper porcentajes sobre las concesiones. León hablaba de pagos a 'amigos del Presidente', mencionaba a 'Albertito' (Quimper, presidente de Perú-Petro) y a otros funcionarios.",
      "El gobierno reaccionó en dos fases. Primero, el primer ministro Jorge del Castillo presentó la renuncia de todo el gabinete el 9 de octubre. García aceptó. Yehude Simon asumió la jefatura de un nuevo gabinete. Segundo, la fiscalía abrió investigaciones y se anularon las adjudicaciones a Discover Petroleum. Rómulo León fue detenido en preventiva; Quimper fue cesado de Perú-Petro y luego detenido. La defensa intentó —y consiguió— retrasar el proceso con incidentes procesales sucesivos. Para 2015, León estaba en libertad. Quimper también. El caso siguió en juicio por años hasta que la fiscalía solicitó penas en 2024 que aún no habían producido sentencia firme.",
      "La conexión con Alan García nunca se formalizó judicialmente, pero la cercanía política y familiar de Rómulo León al presidente era pública. Más adelante, durante las investigaciones de Lava Jato (2017-2019), surgieron evidencias de pagos paralelos al entorno presidencial por otros canales (Odebrecht, OAS), sumando una capa adicional al caso. Cuando García se suicidó en abril de 2019 al llegar la policía a detenerlo por la línea de investigación de Lava Jato, el caso petroaudios quedó como antesala formal del colapso posterior. Quiroz lo había anticipado en el epílogo de la edición de 2019 de su libro: 'Hacia el final del gobierno de García, la Contraloría había detectado más de 10,000 casos de funcionarios implicados en presuntas irregularidades administrativas, entre enero de 2009 y julio de 2011, aunque su procesamiento se ha visto limitado por escasos recursos a disposición de la Fiscalía de la Nación'. La línea de continuidad entre el primer y el segundo gobierno de García —entre los expedientes BCCI/Mirage de 1991 y los petroaudios de 2008— no es accidental. Es el mismo sistema operando en dos décadas distintas."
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
        "El mecanismo de adjudicación con conversaciones previas vuelve a aparecer en la gestión actual de los recursos petroleros peruanos. Las negociaciones del Lote 192 (Loreto) con CNPC y otras operadoras desde 2020, los contratos de la nueva refinería de Talara con Técnicas Reunidas (sobrecostos por 5,000 millones de dólares al 2023), y los acuerdos con consorcios para el Lote Z-2B han sido cuestionados por la Contraloría por opacidad en los procesos previos a la firma formal. En 2023, audios filtrados a IDL-Reporteros mostraron a operadores políticos de Petroperú discutiendo condiciones que aún no se habían publicado oficialmente.",
        "La diferencia con los petroaudios de 2008 es la dirección del flujo: en 2008 una empresa extranjera quería entrar al mercado peruano y negociaba comisiones para conseguir la adjudicación. En 2024 una empresa estatal en crisis (Petroperú) negocia rescates y subsidios estatales con un círculo limitado de contratistas y operadores políticos. Pero la mecánica de captura es idéntica: la decisión esencial se toma antes del proceso formal, las comisiones se acuerdan en conversaciones privadas, y la opacidad protege a los actores hasta que una filtración —un cuarto poder, un IDL, un OjoPúblico— la rompe. Cuando Quiroz advirtió en 2019 sobre 'subsistentes y poderosos intereses creados' listos a arrasar los avances anticorrupción, no pensaba en Discover Petroleum específicamente. Pensaba en la mecánica que Discover usó, y que sigue disponible para cualquier nuevo operador que la quiera replicar."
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
      "Cuando el Departamento de Estado y la Policía Federal de Brasil destaparon en marzo de 2014 el 'Caso Lava Jato' contra Odebrecht y otras constructoras, no anticiparon que el eslabón más documentado del esquema sería el peruano. Los ejecutivos brasileños, en su acuerdo de colaboración firmado en 2016, confesaron pagos por al menos 29 millones de dólares a funcionarios peruanos entre 2005 y 2014.",
      "El alcance es histórico: cinco presidentes implicados (Toledo, García, Humala, Kuczynski, y la candidata Keiko Fujimori), cuatro de ellos con orden de prisión preventiva o efectivamente detenidos en algún momento del proceso. Alan García se suicidó en abril de 2019 cuando los fiscales llegaron a detenerlo. Alejandro Toledo fue condenado en octubre de 2024 a veinte años de cárcel."
    ],
    inline: { kind: "photo", label: "Interoceánica Sur", caption: "Tramo 2 de la Interoceánica, 2010" },
    media: [
      { kind: "poster",   label: "Odebrecht",         caption: "Logotipo corporativo de la constructora" },
      { kind: "portrait", label: "M. Odebrecht",      caption: "Marcelo Odebrecht ante la PGR brasileña" }
    ],
    extended: [
      "El sistema de la 'Caja 2' de Odebrecht era una división operativa formal de la empresa, dirigida desde 2006 por la 'División de Operaciones Estructuradas' bajo Marcelo Odebrecht. Manejaba una caja paralela alimentada por sobreprecios en contratos públicos —típicamente entre el 3% y el 5% del valor adjudicado— que se utilizaba para pagar sobornos a funcionarios y comisiones a operadores políticos. Los pagos se enviaban a cuentas en Antigua, Barbados, Andorra y Suiza, controladas por testaferros como Josef Maiman, Adolfo Toledo Manrique (hermano del expresidente) y Jorge Barata, el jefe local de Odebrecht en Lima durante una década.",
      "Los proyectos peruanos cuestionados son emblemáticos. Carretera Interoceánica Sur tramos 2 y 3 (2005, adjudicación pre-pactada con el círculo Toledo, sobrecosto final de aproximadamente 700 millones de dólares). Línea 1 del Metro de Lima (2009, continuada bajo García). Olmos (2010, fase agrícola). Costa Verde del Callao (2013). Gasoducto Sur Peruano (2014, adjudicado bajo Humala, finalmente caducado en 2017 sin que el gas llegara nunca al sur). Línea 2 del Metro de Lima (2014, adjudicada bajo Humala, en construcción al 2024 con costos finales sobre los 8,000 millones de dólares cuando el presupuesto inicial era de 5,346). En cada caso, el patrón documentado es similar al que Quiroz describió para el Contrato Dreyfus de 1869: la decisión está tomada antes del proceso formal, el adjudicatario reparte previamente participaciones a los actores políticos que defenderán la firma, y los sobrecostos posteriores absorben tanto las comisiones como los errores de cálculo.",
      "Los desenlaces, a 2024, son irregulares. Alejandro Toledo: extraditado de Estados Unidos en 2023, condenado a 20 años en octubre de 2024 por el caso Interoceánica. Alan García: se suicidó el 17 de abril de 2019 antes de que la policía pudiera detenerlo en su domicilio. Ollanta Humala: en juicio oral con su esposa Nadine Heredia (refugiada en Brasil), sentencia pendiente. Pedro Pablo Kuczynski: con prisión preventiva domiciliaria. Keiko Fujimori: en juicio oral con 30 años solicitados por la fiscalía, sentencia pendiente. Pero el patrón institucional revelado es más significativo que las sentencias individuales. Como observó Quiroz al cerrar su libro: 'la persistencia histórica de la corrupción sistémica ha estado íntimamente ligada a una tradición institucional y política, centrada en un Poder Ejecutivo patrimonial, que minaba los pesos y contrapesos necesarios'. Lava Jato no es la excepción que confirma la regla. Es la regla documentada en formato judicial moderno."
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
        "Lava Jato no nace en 2014 ni se inventa con Odebrecht. La mecánica del 'pago previo a la adjudicación' fue documentada por Quiroz desde el Contrato Dreyfus de 1869: el reparto anticipado de acciones por 60 millones de francos a peruanos estratégicos (Juan Martín Echenique, Francisco de Rivero, Luis Benjamin Cisneros, Fernando Casos) antes del voto del Congreso. La operación del 'Premio del virrey' en el siglo XVIII reservaba un porcentaje fijo del cargo público para la cúpula. La 'Comisión' a Juan Leguía en los bonos de Seligman (1928) operaba con la misma lógica: el contratista paga por adelantado al político por la decisión que tomará después.",
        "Quiroz cerró su libro con una advertencia que vale releer a la luz de Lava Jato: 'Para alcanzar un desarrollo global, el Perú y otras sociedades en vías de desarrollo deben contener y minimizar radicalmente las cargas económicas e institucionales causadas por la corrupción sistémica, a través de medios colectivos de origen local. Los efectos dañinos de una corrupción descontrolada jamás deben ser subestimados'. Quiroz murió en 2013. No vio las confesiones de Barata, ni la extradición de Toledo, ni el suicidio de García. Pero su tesis predijo la mecánica con precisión. El sistema corrupto peruano no es accidente, no es excepción, no es 'mala gestión'. Es —desde Toledo virrey hasta Toledo presidente, separados por más de cuatro siglos— el modelo operativo del aparato del Estado cuando no encuentra resistencia institucional."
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
      "Febrero de 2021. El Perú llevaba once meses de pandemia con más de cuarenta mil muertos registrados y cero vacunas adquiridas oficialmente. La periodista Roxana Romero reveló entonces que 487 funcionarios, familiares y allegados —incluido el expresidente Martín Vizcarra, varios ministros, embajadores, rectores universitarios y sacerdotes— habían sido vacunados en secreto con dosis 'de cortesía' enviadas por Sinopharm entre los ensayos clínicos.",
      "El escándalo no fue una excepción del sistema: fue el sistema operando con normalidad. Mientras al ciudadano común le tocaba la fila, la cifra de muertos y la incertidumbre, al funcionario le tocaba el acceso por su cargo. La indignación pública que ya había derrocado a Manuel Merino en noviembre de 2020 se profundizó hasta encarnar, cuatro meses después, en el voto que llevó a Pedro Castillo a la presidencia."
    ],
    media: [
      { kind: "document", label: "Lista de 487",      caption: "Padrón filtrado de vacunados irregulares" },
      { kind: "photo",    label: "Plaza San Martín",  caption: "Marchas de noviembre 2020" }
    ],
    extended: [
      "Cronológicamente: en enero de 2020 la farmacéutica china Sinopharm llegó al Perú para realizar ensayos clínicos de la candidata vacuna BBIBP-CorV con la Universidad Peruana Cayetano Heredia (UPCH) como contraparte académica. Hacia octubre de 2020 —cuando el resto del país enfrentaba la segunda ola con sistema de salud colapsado y oxígeno racionado— dosis 'de cortesía' empezaron a circular dentro del círculo presidencial. El expresidente Vizcarra, ya inhabilitado políticamente por el Congreso pero aún influyente, fue vacunado el 2 de octubre. Su esposa Maribel Díaz también. La operación se hizo con discreción administrativa: la Cancillería gestionaba en paralelo las negociaciones con Sinopharm para la compra oficial, lo que situaba a los funcionarios involucrados en un evidente conflicto de interés.",
      "La lista de los 487 incluyó figuras de los tres poderes del Estado y de varias instituciones formalmente independientes. Ministros en ejercicio: Pilar Mazzetti (Salud), Elizabeth Astete (Relaciones Exteriores). Rectores universitarios: Carlos Cabrera (UPCH), Aída Hamann (San Marcos). Familiares de funcionarios. Sacerdotes de instituciones católicas vinculadas al gobierno. Personal de la Cancillería implicado en las negociaciones. La cifra final de dosis administradas irregularmente bordea las 3,200 de las aproximadamente 12,000 'de cortesía' enviadas por Sinopharm —el resto fueron destinadas oficialmente al ensayo clínico. Pero la cifra técnica importa menos que el patrón sociológico: ante una emergencia sanitaria masiva, el acceso al recurso escaso (la vacuna) se distribuyó según red de pertenencia institucional, no según necesidad clínica ni orden público.",
      "Las consecuencias jurídicas fueron limitadas. Vizcarra fue inhabilitado políticamente por diez años por el Congreso (abril 2021), sanción que confirmó el Tribunal Constitucional. Las exministras Mazzetti y Astete renunciaron y enfrentan procesos penales aún sin sentencia firme a 2024. La Universidad Cayetano Heredia entró en crisis institucional. Pero el Vacunagate operó como espejo de algo más profundo: el acceso privilegiado a recursos del Estado funciona como sistema, no como excepción. Quiroz, leído desde 2024, había dejado el diagnóstico cuatro siglos antes: 'la corrupción ha asumido múltiples formas, y otras nuevas son inventadas y reinventadas constantemente. Puede decirse así que ella es una de las causas principales del subdesarrollo peruano'. Vacunagate no inventó nada. Solo reformateó el mecanismo a una emergencia sanitaria."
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
        "La 'cortesía' al funcionario no es invención de Sinopharm. Es una de las constantes documentadas más antiguas del sistema peruano. En el siglo XVIII, los corregidores cobraban 'derecho de cobijo' por dejar jugar a las cartas en su casa. En el XIX, los consignatarios del guano financiaban candidaturas presidenciales a cambio de contratos. En el Oncenio de Leguía, las donaciones japonesas a 'niños pobres' terminaban en las cuentas de la familia. Bajo Fujimori, las dosis del SIS 'de cortesía' iban primero al círculo del Servicio de Inteligencia. La estructura es la misma: el funcionario público accede primero al recurso escaso porque su cargo le otorga la prioridad, no porque lo necesite más.",
        "Quiroz cerró su libro con una observación que se aplica con precisión a Vacunagate: 'el presidencialismo sin controles mediante el gobierno por decreto, la democracia dirigida y los pactos electorales oportunistas, el Perú ha vivido un continuo de incentivos institucionales e informales a las ganancias corruptas'. Lo que el caso muestra es que la corrupción del siglo XXI peruano no necesita necesariamente la firma del contratista en una página oculta del contrato. A veces solo necesita una llamada telefónica, una lista en Excel y la confianza de que el sistema institucional reaccionará tarde. Vacunagate confirmó lo último: el sistema reaccionó, pero las inhabilitaciones llegaron meses después y solo a algunas figuras visibles. El resto del padrón siguió en funciones."
      ],
      sources: [
        "Quiroz, A. — Historia de la corrupción en el Perú (cierre, capítulo final).",
        "Defensoría del Pueblo — Análisis comparativo sobre privilegios funcionales en emergencias (2021-2022)."
      ]
    }
  }
];
