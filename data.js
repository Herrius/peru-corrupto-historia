/* Casos de corrupción en el Perú (1532–2025) — 20 casos, bilingüe ES/EN
 *
 * Estructura bilingüe:
 *   id, year, era, type        → claves lógicas (no se traducen aquí)
 *   i18n.es / i18n.en          → title, summary, extended, facts, actors, sources, parallel
 *   inline.i18n.es / .en       → label, caption, alt
 *   media[].i18n.es / .en      → label, caption, alt
 */
window.CORRUPCION_DATA = [
  {
    id: "toledo-1581",
    year: 1581,
    era: "Virreinato",
    type: "Cargos vendibles",
    i18n: {
      es: {
        title: "Toledo y el repartimiento de indios",
        summary: [
          "En 1581, el virrey Francisco de Toledo terminó de organizar el Perú colonial con un sistema que iba a marcar al país por siglos. Obligó a los pueblos indígenas a trabajar en las minas (la mita), inventó un impuesto que solo pagaban los nativos (el tributo) y puso a un funcionario en cada zona para cobrarlos: el corregidor.",
          "El truco estaba en el sueldo del corregidor: era bajo a propósito. La Corona daba por sentado que el funcionario iba a 'complementar' lo que ganaba quedándose con parte del dinero recaudado. Doscientos años después, cuando el científico Antonio de Ulloa fue a denunciar el robo, encontró el sistema intacto. Hoy los historiadores lo señalan como el origen de la corrupción peruana."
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
      en: {
        title: "Toledo and the Repartimiento of Indians",
        summary: [
          "In 1581, viceroy Francisco de Toledo finished engineering colonial Peru with a system that would shape the country for centuries. He compelled indigenous communities to labor in the mines (the mita), invented a tax paid only by natives (the tributo), and placed an officer in every district to collect it: the corregidor.",
          "The trick lay in the corregidor's salary: deliberately meager. The Crown took for granted that the officer would 'supplement' his pay by pocketing part of what he collected. Two hundred years later, when the scientist Antonio de Ulloa came to denounce the looting, he found the system intact. Today historians point to it as the origin of Peruvian corruption."
        ],
        extended: [
          "Toledo arrived in Peru in 1569 with a clear mission from Spain: extract as much silver as possible from the Cerro Rico de Potosí. For that he needed two things —vast manpower and someone collecting taxes in every village— and he designed two institutions to deliver them. The mita: each indigenous community was required to send, in rotating turns, a fixed quota of men to work the mines for almost no pay under conditions that killed many. And the corregidor: a Spaniard placed in charge of several indigenous villages, wielding the powers of police, judge and tax collector all at once.",
          "Why did this system rot so deeply? Because the corregidor received a minimal salary from the Crown —Spain refused to spend more— while at the same time being allowed to 'do business' in his jurisdiction. In practice that meant: taxing more indigenous people than he officially reported and keeping the difference; forcing communities to buy goods he brought in at inflated prices; paying off the judge who audited him at the end of his term so nothing irregular would surface. The indigenous chronicler Felipe Guamán Poma de Ayala denounced it with drawings as early as 1615. Sergeant Juan de Aponte described it in 1622. The naval officers Jorge Juan and Antonio de Ulloa wrote a secret report to the king in 1748 with names, dates and figures. Spain read it… and did almost nothing.",
          "The system lasted three centuries. The Túpac Amaru II rebellion of 1780 attacked it head-on; Spain tried to reform it in 1784 by replacing corregidores with intendentes and abolished the sale of offices in 1812. But the new officials reproduced the same vices. When Peru became independent in 1821, it inherited a state where holding public office was understood, culturally, as an opportunity for personal enrichment. Presidents came and went, viceroys disappeared, but that idea outlived them all. The numbers historian Alfonso Quiroz calculated are brutal: in some colonial decades (1700-1719), the equivalent of 88% of all government spending was lost to corruption."
        ],
        facts: [
          { label: "Active period",          value: "1573 — 1812 (sale of offices)" },
          { label: "Institutions created",   value: "Mining mita, corregimiento, indigenous tributo" },
          { label: "Historical cost peak",   value: "≈ 88% of public spending (1700-1719)" },
          { label: "Formal abolition",       value: "Corregimientos: 1784 · Sale of offices: 1812" }
        ],
        actors: [
          "Francisco de Toledo (5th viceroy, architect of the system)",
          "Corregidores de indios (local operators)",
          "Regional caciques (complicit indigenous intermediaries)",
          "Felipe Guamán Poma de Ayala (first whistleblower, c. 1615)",
          "Juan de Aponte (memorial to the king, 1622)",
          "Antonio de Ulloa and Jorge Juan (Discurso y reflexiones políticas, 1748-49)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, IEP, 3ª ed. 2019, ch. 1.",
          "Juan, J. y Ulloa, A. — Discurso y reflexiones políticas (1748-49) / Noticias secretas de América (Londres, 1826).",
          "Guamán Poma de Ayala, F. — Nueva corónica y buen gobierno (c. 1615).",
          "Aponte, J. de — Representación al rey sobre la reformación del Perú (1622)."
        ],
        parallel: {
          headline: "Mochasueldos and 'Los Niños' in Congress",
          period: "2021 — 2024",
          body: [
            "The colonial corregidor had a simple trick: the official salary was low, but the post gave him access to state money he could 'manage' as if it were his own. Today that trick is called mochasueldo (salary-clipping). Between 2022 and 2024 it surfaced that dozens of Peruvian congressmembers were forcing their own staff to kick back between 30% and 50% of their salary every month; whoever refused lost the job. The prosecutor's office investigated more than 25 legislators, among them María Cordero (already convicted), Magaly Ruiz and Rosselli Amuruz.",
            "The other parallel case was nicknamed 'Los Niños' (The Kids): a clique of congressmembers who voted in lockstep for Pedro Castillo's government in exchange for being allowed to place their friends in ministries. The underlying mechanic is the same as the corregidor's: using public office as a private business. What changes across 493 years is the tooling —silver bars then, bank transfers now— and the speed of exposure, since everything is now filmed on a phone. What does not change is the final disposition: most cases crawl forward, sanctions rarely reach the bosses of the scheme, and the next Congress finds the system intact."
          ],
          sources: [
            "Fiscalía de la Nación — Carpetas fiscales caso 'Mochasueldos', 2022-2024.",
            "Comisión de Ética del Congreso — Informes sobre María Cordero, Magaly Ruiz, Rosselli Amuruz, Jorge Flores Ancachi.",
            "IDL-Reporteros y Sudaca — Reportajes 'Los Niños' (2022-2023)."
          ]
        }
      }
    },
    inline: {
      kind: "document",
      src: "uploads/toledo-leyes-indias-1681.jpg",
      i18n: {
        es: {
          label: "Leyes de Indias · 1681",
          caption: "Frontispicio de la Recopilación de Leyes de Indias (1681). El derecho colonial codificó el sistema de Toledo: mita, tributo, corregidor. Grabado anónimo, dominio público.",
          alt: "Frontispicio alegórico de la Recopilación de Leyes de los Reynos de las Indias, 1681, con columnas de Hércules y escudo Habsburgo"
        },
        en: {
          label: "Leyes de Indias · 1681",
          caption: "Frontispiece of the Recopilación de Leyes de Indias (1681). Colonial law codified Toledo's system: mita, tributo, corregidor. Anonymous engraving, public domain.",
          alt: "Allegorical frontispiece of the Recopilación de Leyes de los Reynos de las Indias, 1681, with the Pillars of Hercules and the Habsburg coat of arms"
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/toledo-virrey-retrato.jpg",
        i18n: {
          es: {
            label: "Virrey F. de Toledo",
            caption: "Francisco de Toledo, V virrey del Perú (1569–1581). Diseñó el sistema mita–tributo–corregidor que duró 200 años. Óleo anónimo, siglo XVI · Museo Nacional de Antropología del Perú.",
            alt: "Retrato del virrey Francisco Álvarez de Toledo, óleo anónimo del siglo XVI"
          },
          en: {
            label: "Viceroy F. de Toledo",
            caption: "Francisco de Toledo, 5th viceroy of Peru (1569–1581). Designed the mita–tributo–corregidor system that lasted 200 years. Anonymous oil painting, 16th century · Museo Nacional de Antropología del Perú.",
            alt: "Portrait of viceroy Francisco Álvarez de Toledo, anonymous 16th-century oil painting"
          }
        }
      },
      {
        kind: "photo",
        src: "uploads/toledo-virgen-cerro-potosi-1720.jpg",
        i18n: {
          es: {
            label: "Virgen del Cerro · 1720",
            caption: "La Virgen del Cerro de Potosí (1720). La montaña que devora indígenas también es Virgen María. Sincretismo andino al servicio del extractivismo. Anónimo cusqueño · Museo Nacional de Arte, La Paz.",
            alt: "La Virgen del Cerro de Potosí, pintura andina anónima de 1720, con la montaña antropomorfizada como cuerpo de la Virgen María"
          },
          en: {
            label: "Virgen del Cerro · 1720",
            caption: "The Virgin of the Mountain of Potosí (1720). The mountain that devours indigenous miners is also the Virgin Mary. Andean syncretism in the service of extraction. Anonymous Cusco school · Museo Nacional de Arte, La Paz.",
            alt: "The Virgin of the Mountain of Potosí, anonymous Andean painting from 1720, with the mountain anthropomorphized as the body of the Virgin Mary"
          }
        }
      }
    ]
  },
  {
    id: "castelldosrius-1707",
    year: 1707,
    era: "Virreinato",
    type: "Captura del Estado",
    i18n: {
      es: {
        title: "Castelldosrius y los 100 millones en plata francesa",
        summary: [
          "Castelldosrius llegó al Perú en 1707 quebrado. Había perdido sus tierras en Barcelona durante una guerra europea y necesitaba recuperar dinero rápido. Le ayudó que llegaba como virrey —el cargo más alto del Perú colonial— y que España estaba aliada con Francia. Esa alianza significaba que barcos franceses podían entrar a los puertos peruanos. Algunos pagaban impuestos. Otros, los que él protegía, no.",
          "En tres años, Castelldosrius armó la red de contrabando francés más grande del Pacífico de aquella época. Su asesor cobraba el 25% de cada cargamento ilegal —solo en tres barcos, tres millones de pesos. Madrid lo separó del cargo en 1709, algo casi sin precedentes para un virrey. Pero ya era tarde: el cálculo final fue que en diez años los franceses se habían llevado cien millones de pesos en plata peruana."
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
      en: {
        title: "Castelldosrius and the 100 Million in French Silver",
        summary: [
          "Castelldosrius arrived in Peru in 1707 broke. He had lost his lands in Barcelona during a European war and needed to recover money fast. It helped that he arrived as virrey (viceroy) —the highest office in colonial Peru— and that Spain was allied with France. That alliance meant French ships could enter Peruvian ports. Some paid duties. The ones he protected did not.",
          "In three years, Castelldosrius assembled the largest French smuggling network in the Pacific of his time. His adviser collected 25% of every illegal cargo —three million pesos from just three ships. Madrid removed him from office in 1709, almost unprecedented for a viceroy. But it was too late: the final estimate was that in ten years the French had carried away one hundred million pesos in Peruvian silver."
        ],
        extended: [
          "Felipe V, the first Bourbon king of Spain, named Castelldosrius viceroy in 1702 as a reward for his service as ambassador in France. But the journey to Peru was delayed four years by the naval war against England. During that wait, Castelldosrius lost almost everything: his lands in Barcelona fell into enemy hands, his debts grew, and by the time he finally set sail in 1706 he traveled with an enormous retinue —relatives, servants and French dependents— that he would have to support in Lima.",
          "The mechanism he used was elegant. Spain was at war and had permitted France to trade with Peruvian ports to supply them. The authorization covered small quantities. Castelldosrius charged 25% to let the rest through. His adviser Antonio Marí Ginovés kept the books. His nephew Ramón de Tamaris administered the operation. A group of allied Spanish merchants (Lartiga, Solís Bango, Pérez de Hircio, Panizo) received the illegal goods and distributed them in the Peruvian market. From three documented French ships alone, the viceroy pocketed the equivalent of 750,000 pesos —at a time when a senior officer's salary was around 4,000 a year. He also charged separately for naming interim corregidores and for letting unstamped silver (untaxed) leave for French ships.",
          "The case was broken open by a group of Basque merchants from the Lima Consulado who were being displaced by the Castelldosrius network. They sent detailed reports to Madrid with names and figures. The prosecutor of the Consejo de Indias calculated that, in ten years, the French had taken close to one hundred million pesos in silver out of Peru. He wrote that the viceregal palace had become 'a brothel'. Spain did something unusual: it removed Castelldosrius from office in 1709. But the viceroy died in Lima in 1710 before the case was resolved. When the trial was finally held in 1717, his heirs went free. The next viceroy, Diego Ladrón de Guevara, continued with the same network. Changing the boss did not change the system: French smuggling kept operating for almost three more decades."
        ],
        facts: [
          { label: "Diverted silver (prosecutor estimate)", value: "≈ 100 million pesos over 10 years" },
          { label: "Viceroy's commission",                  value: "25% of the value of French contraband" },
          { label: "Arrival / removal",                     value: "1707 — 1709 (2 years in office)" },
          { label: "Sanction on heirs",                     value: "None (belated residencia of 1717)" }
        ],
        actors: [
          "Manuel de Oms, marqués de Castelldosrius (viceroy)",
          "Antonio Marí Ginovés (adviser, 25% collector)",
          "Ramón de Tamaris (viceroy's nephew, administrator)",
          "Peninsular partners: Lartiga, Solís Bango, Pérez de Hircio, Panizo",
          "Phelipe Betancur (interim corregidor imposed by the scheme)",
          "Francisco Espinosa de los Monteros (whistleblower, Basque faction of the Consulado)",
          "Prosecutor of the Consejo de Indias (author of the 100 million estimate)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 1 (Plata y contrabando).",
          "Moreno Cebrián, A. y Sala i Vila, N. — El 'premio' de ser virrey, pp. 45, 110-111, 269-270.",
          "Malamud, C. — Cádiz y Saint Malo en el comercio colonial peruano.",
          "Archivo General de Indias, Gobierno, Lima, leg. 482 (Fiscal Ríos, 1710)."
        ],
        parallel: {
          headline: "Foreign Lobby in Strategic Sectors: COSCO, Sinohydro, Repsol",
          period: "2019 — 2024",
          body: [
            "Castelldosrius did the following: a foreign power (France) wanted into the Peruvian market; he, as viceroy, opened the door in exchange for a cut. Today the scheme repeats with different powers. In 2019, Peru handed over the Chancay megaport in concession to the Chinese company COSCO Shipping. In 2024, Indecopi found that the contract gave COSCO exclusive rights —barring any other operator from using the port— that violated antitrust law. The government responded with an emergency decree to 'correct' the contract in favor of COSCO, not Peru.",
            "Similar cases abound. The Chinese company Sinohydro has managed the Hidrovía Amazónica since 2017 amid environmental and financial objections. The new Talara refinery, contracted to Spain's Técnicas Reunidas, cost 5 billion dollars more than budgeted. Various oil blocks were awarded to Chinese firms (CNPC) between 2020 and 2024. The pattern is always the same: a foreign power backs its company, the Peruvian apparatus facilitates the concession, someone in the middle collects a commission, and the complaints take years to investigate. The difference from 1707 is that there is no longer a Consejo de Indias willing to remove the viceroy from office: there are local procuradurías and contralorías with little budget and a lot of government turnover."
          ],
          sources: [
            "OEFA, Indecopi, Autoridad Portuaria Nacional — Expedientes sobre Chancay (2022-2024).",
            "Defensoría del Pueblo — Hidrovía Amazónica (2018, updated 2022).",
            "Contraloría General — Auditoría Refinería de Talara (2018, 2021, 2023)."
          ]
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/castelldosrius-virrey-retrato.jpg",
        i18n: {
          es: {
            label: "Castelldosrius · 1707",
            caption: "Manuel de Oms y de Santa Pau, I marqués de Castelldosrius (1651–1710). Llegó al Perú quebrado y en dos años montó la red de contrabando francés más grande del Pacífico. Retrato anónimo s.XVIII.",
            alt: "Retrato del marqués de Castelldosrius, virrey del Perú entre 1707 y 1710"
          },
          en: {
            label: "Castelldosrius · 1707",
            caption: "Manuel de Oms y de Santa Pau, 1st marqués de Castelldosrius (1651–1710). Arrived in Peru broke and in two years set up the largest French smuggling network in the Pacific. Anonymous portrait, 18th century.",
            alt: "Portrait of the marqués de Castelldosrius, viceroy of Peru between 1707 and 1710"
          }
        }
      },
      {
        kind: "document",
        bgMode: "paper",
        src: "uploads/castelldosrius-frezier-relation-1716.webp",
        i18n: {
          es: {
            label: "Frézier · París, 1716",
            caption: "Portada de la 'Relation du voyage de la Mer du Sud' de Amédée-François Frézier, ingeniero militar enviado por Luis XIV a espiar los puertos peruanos (1712–1714). Dedicado al Duque de Orleans, Regente de Francia. París, 1716 — el manual del contrabando del que Castelldosrius cobraba el 25%.",
            alt: "Portada del libro 'Relation du voyage de la Mer du Sud aux côtes du Chily et du Pérou' de Amédée-François Frézier, París 1716"
          },
          en: {
            label: "Frézier · Paris, 1716",
            caption: "Title page of the 'Relation du voyage de la Mer du Sud' by Amédée-François Frézier, military engineer dispatched by Louis XIV to spy on the Peruvian ports (1712–1714). Dedicated to the Duke of Orléans, Regent of France. Paris, 1716 — the handbook of the smuggling trade from which Castelldosrius took his 25%.",
            alt: "Title page of 'Relation du voyage de la Mer du Sud aux côtes du Chily et du Pérou' by Amédée-François Frézier, Paris 1716"
          }
        }
      }
    ]
  },
  {
    id: "visitas-1700",
    year: 1700,
    era: "Virreinato",
    type: "Manipulación judicial",
    i18n: {
      es: {
        title: "Visitas inefectivas y la captura de la justicia colonial",
        summary: [
          "España tenía dos formas de controlar a sus funcionarios en América: la 'visita' (una inspección sorpresa) y el 'juicio de residencia' (un examen obligatorio al final del cargo). Sobre el papel, parecía un buen sistema. En la práctica, el juez que iba a auditar al funcionario era casi siempre su amigo, su deudor o su socio. Los expedientes se resolvían con multas pequeñas, prescripciones convenientes o tecnicismos.",
          "En 1662, una carta anónima al rey lo resumió perfectamente: 'las cartas que denunciaban a los funcionarios malos no llegaban al rey porque las entregaban a los mismos funcionarios que estaban siendo denunciados'. Tres siglos y medio después, la frase sigue sonando familiar."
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
      en: {
        title: "Ineffective Visitas and the Capture of Colonial Justice",
        summary: [
          "Spain had two ways to control its officials in the Americas: the visita (a surprise inspection) and the juicio de residencia (a mandatory review at the end of an officer's term). On paper, it looked like a sound system. In practice, the judge sent to audit the officer was almost always his friend, his debtor, or his business partner. Files were closed with small fines, convenient statutes of limitations, or technicalities.",
          "In 1662, an anonymous letter to the king summed it up perfectly: 'the letters denouncing bad officials never reached the king because they were handed to the very officials being denounced.' Three and a half centuries later, the line still rings familiar."
        ],
        extended: [
          "The system came from medieval Spain: any officer, on leaving office, had to undergo a juicio de residencia where any neighbor could file complaints against him. It was a good idea. The problem was in the details. The judge who traveled from Lima to audit a village's corregidor was housed, fed and entertained by that same corregidor for weeks. At the end, he wrote a favorable report. Felipe Guamán Poma de Ayala, the indigenous chronicler, described it in 1615 with a blunt metaphor: judge and audited were 'wolves and dogs' of the same flock.",
          "The cases are long. The Conde del Villar (viceroy between 1584 and 1589) was accused of accepting bribes through his son, his nephew and his secretary; he only fell when the Inquisition excommunicated him. The Marqués de Mancera (viceroy between 1639 and 1648) handed out 343,000 pesos in salaries to his servants and the complaint was shelved for 'prescription'. Castelldosrius (1707-1710) was removed from office —an almost unique case— but when his juicio de residencia was finally held in 1717, he was dead and his heirs went unpunished. The pattern is always the same: the file survives, the punishment does not.",
          "The Bourbons tried to fix the system. In 1777 the visitador José Antonio de Areche arrived in Peru with clear instructions and a secret copy of Antonio de Ulloa's report on viceregal corruption. Areche denounced what he found —'corruption and hypocrisy' in the criollo nobility— and demanded that viceroy Guirior dismiss his advisers. Guirior refused. In the end Areche succeeded in having the viceroy removed, but the system survived: new officials reproduced the old vices. The lesson is old and simple: no system can audit itself when auditor and audited share the same table."
        ],
        facts: [
          { label: "Files shelved",          value: "≈ 70% without effective sanction" },
          { label: "Typical duration",       value: "8 — 14 years per case" },
          { label: "Usual fine",             value: "10 — 15% of the amount denounced" },
          { label: "Paradigmatic case",      value: "Unfinished visita of Juan Cornejo (1662-1666)" }
        ],
        actors: [
          "Royal visitadores (Cornejo 1662; Areche 1777-1782)",
          "Oidores of the Real Audiencia de Lima (judge and party)",
          "Corregidores de indios (audited)",
          "Anonymous letter to king Felipe IV (1662, key source)",
          "Antonio de Ulloa and Jorge Juan (whistleblowers on useless visitas)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 1 (juicios de residencia, círculos de patronazgo virreinales).",
          "Archivo General de Indias, Audiencia de Lima, legs. 470-475 (residencias de virreyes y oidores).",
          "Carta anónima al rey Felipe IV (1662), citada en Quiroz ch. 1.",
          "Lohmann Villena, G. — El corregidor de indios en el Perú bajo los Austrias."
        ],
        parallel: {
          headline: "'Cuellos Blancos del Puerto' and the Paralyzed Ethics Committees",
          period: "2018 — 2024",
          body: [
            "The colonial system trusted that one state officer could honestly audit another state officer. In 2018, IDL-Reporteros broke a case that showed the assumption still fails. The audio recordings of the 'Cuellos Blancos del Puerto' case captured a counselor of the Consejo Nacional de la Magistratura (César Hinostroza), a Supreme Court judge (Walter Ríos) and a group of prosecutors negotiating verdicts, promotions and case dismissals in exchange for favors. The body charged with selecting and overseeing judges was, in practice, a business.",
            "The case ended with the dissolution of the CNM and its replacement by the Junta Nacional de Justicia. But the basic problem persists. Congress's own Comisión de Ética, charged with investigating fellow congressmembers, operates on the same colonial logic: the auditor belongs to the same guild as the audited. Between 2021 and 2024 it shelved complaints against Patricia Chirinos, Luis Cordero Jon Tay, Pasión Dávila and others, almost always by political majority rather than for lack of evidence. The 1648 residencia of viceroy Mancera and the 2024 dismissal of the complaint against Magaly Ruiz share the same architecture. Sanctions, when they arrive, arrive late and watered down."
          ],
          sources: [
            "IDL-Reporteros — Audios CNM, July 2018 (case 'Cuellos Blancos del Puerto').",
            "Comisión Permanente del Congreso — Resoluciones de archivamiento, 2021-2024.",
            "Junta Nacional de Justicia — Ley 30916 (creation, February 2019)."
          ]
        }
      }
    },
    media: [
      {
        kind: "document",
        src: "uploads/visitas-audiencia-real-guaman-poma-1615.png",
        i18n: {
          es: {
            label: "Guamán Poma · La Audiencia · 1615",
            caption: "La Real Audiencia dibujada por Felipe Guamán Poma de Ayala en 1615. El cronista indígena denunció desde adentro la jerarquía judicial: jueces y auditados, 'lobos y canes' del mismo rebaño. Nueva Corónica y Buen Gobierno, fol. 488 · Real Biblioteca Danesa, Copenhague.",
            alt: "Dibujo de la Real Audiencia (1615) por Felipe Guamán Poma de Ayala: el presidente y oidores en el centro, fiscal, alguacil y alcaldes alrededor"
          },
          en: {
            label: "Guamán Poma · La Audiencia · 1615",
            caption: "The Real Audiencia drawn by Felipe Guamán Poma de Ayala in 1615. The indigenous chronicler denounced the judicial hierarchy from within: judges and audited, 'wolves and dogs' of the same flock. Nueva Corónica y Buen Gobierno, fol. 488 · Royal Danish Library, Copenhagen.",
            alt: "Drawing of the Real Audiencia (1615) by Felipe Guamán Poma de Ayala: the president and oidores at center, prosecutor, bailiff and alcaldes around them"
          }
        }
      },
      {
        kind: "poster",
        bgMode: "light",
        src: "uploads/visitas-escudo-lima-colonial.svg",
        i18n: {
          es: {
            label: "Escudo colonial · Lima",
            caption: "Escudo colonial de Lima otorgado por Carlos V (1537): tres coronas reales, águilas Habsburgo y el lema 'Hoc signum vere regum est'. Bajo este sello la Real Audiencia 'auditaba' a sus propios miembros.",
            alt: "Antiguo escudo colonial de Lima con tres coronas doradas, dos águilas negras y lema en latín 'Hoc signum vere regum est'"
          },
          en: {
            label: "Colonial Coat of Arms · Lima",
            caption: "Lima's colonial coat of arms granted by Charles V (1537): three royal crowns, Habsburg eagles and the motto 'Hoc signum vere regum est'. Under this seal the Real Audiencia 'audited' its own members.",
            alt: "Old colonial coat of arms of Lima with three golden crowns, two black eagles and the Latin motto 'Hoc signum vere regum est'"
          }
        }
      }
    ]
  },
  {
    id: "alcabalas-1765",
    year: 1765,
    era: "Virreinato",
    type: "Fraude fiscal",
    i18n: {
      es: {
        title: "Las alcabalas, los asentistas y el malestar prerebelión",
        summary: [
          "Las reformas borbónicas subieron la alcabala —el impuesto al comercio dentro del virreinato— del 4% al 6%. Pero el Estado no lo cobraba directamente. Subastaba el cobro a particulares llamados 'asentistas': el que ofrecía más pagaba por adelantado y se quedaba con todo lo que recaudara durante su mandato. La tasa oficial era 6%. La que terminaba pagando el comerciante en la calle era 12% o 14%, una vez sumados los sobornos al cobrador local.",
          "El sistema enriqueció a un grupo cerrado de familias —Salas, Mendoza, Ureta— que rotaron los contratos durante décadas. Y acumuló un malestar popular que estalló en 1780 con la rebelión de Túpac Amaru II. La modernización fiscal de los Borbones creó, sin querer, su propio enemigo."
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
      en: {
        title: "The Alcabalas, the Asentistas and the Prerebellion Discontent",
        summary: [
          "The Bourbon reforms raised the alcabala —the tax on commerce within the viceroyalty— from 4% to 6%. But the state did not collect it directly. It auctioned collection rights to private parties called asentistas: the highest bidder paid up front and kept whatever he could collect during his term. The official rate was 6%. The one merchants ended up paying on the street was 12% or 14%, once the bribes to the local collector were added in.",
          "The system enriched a closed group of families —Salas, Mendoza, Ureta— who rotated the contracts for decades. And it stockpiled the popular resentment that exploded in 1780 with the Túpac Amaru II rebellion. The Bourbon fiscal modernization, without meaning to, manufactured its own enemy."
        ],
        extended: [
          "Spain needed silver urgently. Carlos III was paying simultaneously for the Seven Years' War, the rebuilding of his fleet, and the modernization of the colonies. The fastest way to raise money was to raise commercial taxes in the Americas. The alcabala —an old tax, medieval in origin— went from 4% to 6%. And the way of collecting it changed. Instead of a salaried state officer doing the collecting, the Crown auctioned the right. The auction winner paid the amount he had bid up front to Madrid and kept whatever he managed to collect during his term. That winner was called an asentista.",
          "The system created a tempting margin for abuse. The asentista won the auction more by his political connections than by his capital; he borrowed from Lima's Consulado de Comercio to pay the advance to the Crown; he subcontracted collection in each province to local operators; and those operators, on the street, charged rates well above the official 6%. Period testimony speaks of 12% to 14% effective per transaction. The difference between what the merchant paid and what the asentista handed over to the state was the business. The surnames that controlled this business in the 18th century —Salas, Mendoza, Ureta, Aliaga— stayed locked in a single family network for decades.",
          "Decades of accumulated discontent erupted in a chain of riots: Quito in 1765, Arequipa and La Paz in 1780, and above all the great rebellion of Túpac Amaru II in 1780. The reform had worked as a revenue measure (the Caja Real de Lima tripled its income between 1750 and 1790), but the institutional cost was enormous: a fiscal system captured by a few families, a population fed up with paying rising rates to corrupt collectors, and a loss of legitimacy that helped feed the largest indigenous rebellion of the three colonial centuries. The idea of outsourcing collection to private parties —letting a private operator collect state taxes in exchange for a cut— inaugurated a pattern that would resurface under different names over the next two centuries."
        ],
        facts: [
          { label: "Nominal rate",                value: "6% (post-reform)" },
          { label: "Effective operating rate",    value: "12 — 14%" },
          { label: "Asientos per year in viceroyalty", value: "≈ 24 contracts" },
          { label: "Direct detonator",            value: "Túpac Amaru II rebellion (1780)" }
        ],
        actors: [
          "Asentistas (rotating surnames: Salas, Mendoza, Ureta, Aliaga)",
          "Royal Hacienda officers (delegated collection)",
          "Consulado de Lima (financier of the advances)",
          "Provincial cabildos (local resistance)",
          "José Antonio de Areche (visitador, attempted reform 1777-1782)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 1 (Bourbon reforms).",
          "O'Phelan Godoy, S. — Un siglo de rebeliones anticoloniales.",
          "Klein, H. — The American Finances of the Spanish Empire.",
          "TePaske, J. y Klein, H. — The Royal Treasuries of the Spanish Empire."
        ],
        parallel: {
          headline: "Tax outsourcing: amnesties, payment plans and 'Sunat for friends'",
          period: "2020 — 2024",
          body: [
            "The colonial asentista charged the citizen an inflated rate and handed the state a smaller share. The modern version runs the other way around: the state forgives or defers tax debts of large taxpayers in exchange for reduced payments and long deadlines. Amnesties and 'special payment plans' approved by recent laws (Ley 32007 of 2024, Decretos Legislativos 1487 of 2020 and 1565 of 2023) cost the treasury between 6 billion and 9 billion soles in debts a strict system would have collected in full.",
            "The second parallel is the political management of Sunat. Between 2020 and 2024, several superintendents have been questioned for using the tax system to reward or punish: fast investigations of the sitting government's opponents, slow files for its allies, regional manager rotations that the Defensoría del Pueblo flagged as 'troubling' in 2023. As in 1765, capturing the revenue apparatus does not require the officer to steal directly. It is enough that he decides —case by case— who gets charged quickly, who is forgiven, who gets more time. That gap between what could be collected and what actually is collected is the margin. Yesterday the asentista pocketed it. Today the political group controlling the tax administration does."
          ],
          sources: [
            "Sunat — Memorias institucionales 2020-2024 y notas de prensa sobre fraccionamientos.",
            "Defensoría del Pueblo — Informe anual sobre administración pública 2023.",
            "OjoPúblico — Series sobre amnistías tributarias y captura política de Sunat (2022-2024)."
          ]
        }
      }
    },
    inline: {
      kind: "photo",
      src: "uploads/alcabalas-sangarara-tupac-amaru.jpg",
      i18n: {
        es: {
          label: "Sangarará · 4 noviembre 1780",
          caption: "Batalla de Sangarará: la primera gran victoria de la rebelión de Túpac Amaru II contra el ejército colonial. El malestar fiscal acumulado por las alcabalas y los asentistas borbónicos —tasa nominal 6%, tasa real 12-14%— estalló aquí en armas.",
          alt: "Pintura de la batalla de Sangarará (1780): Túpac Amaru II a caballo encabezando a los rebeldes indígenas frente a la iglesia en llamas"
        },
        en: {
          label: "Sangarará · 4 November 1780",
          caption: "Battle of Sangarará: the first major victory of the Túpac Amaru II rebellion against the colonial army. The fiscal resentment accumulated by the alcabalas and the Bourbon asentistas —nominal rate 6%, real rate 12-14%— erupted here in arms.",
          alt: "Painting of the battle of Sangarará (1780): Túpac Amaru II on horseback leading indigenous rebels in front of a burning church"
        }
      }
    },
    media: [
      {
        kind: "poster",
        bgMode: "light",
        src: "uploads/alcabalas-escudo-borbon-papel-sellado.jpg",
        i18n: {
          es: {
            label: "Sello borbónico · papel sellado",
            caption: "Escudo de armas de los Borbones impreso sobre papel sellado del virreinato. Bajo este timbre se firmaban las cédulas de alcabala y los contratos de asiento que subastaban el cobro de impuestos a particulares. El sello del rey legitimaba la corona y los corregidores cobraban el 14%.",
            alt: "Escudo de armas de la casa de Borbón impreso sobre papel sellado del virreinato del Perú, siglo XVIII"
          },
          en: {
            label: "Bourbon Seal · stamped paper",
            caption: "Coat of arms of the Bourbons printed on viceregal stamped paper. Under this seal were signed the alcabala writs and the asiento contracts that auctioned tax collection to private parties. The king's seal legitimized the crown and the corregidores charged 14%.",
            alt: "Coat of arms of the House of Bourbon printed on stamped paper of the viceroyalty of Peru, 18th century"
          }
        }
      }
    ]
  },
  {
    id: "amat-huancavelica-1764",
    year: 1764,
    era: "Virreinato",
    type: "Cargos vendibles",
    i18n: {
      es: {
        title: "Amat, Huancavelica y el soborno tasado",
        summary: [
          "En 1758, España envió al Perú a uno de sus mejores hombres: Antonio de Ulloa, científico y marino, con la misión de poner orden en Huancavelica, la mina de mercurio más importante del imperio (el mercurio servía para procesar la plata). Lo que encontró fue un sistema de robo organizado: cuentas falsas, derrumbes provocados para esconder pérdidas, oficiales que vendían el mercurio por su cuenta. Y un soborno fijo de 10,000 pesos al año que el gobernador del lugar debía entregarle al virrey Amat.",
          "Ulloa se negó a pagar. Lo destituyeron en 1764. El soborno no estaba escrito en ningún papel oficial. Pero estaba tasado al centavo, como si fuera un impuesto más."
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
      en: {
        title: "Amat, Huancavelica and the Tariffed Bribe",
        summary: [
          "In 1758, Spain sent one of its best men to Peru: Antonio de Ulloa, scientist and naval officer, charged with cleaning up Huancavelica, the most important mercury mine in the empire (mercury was needed to refine silver). What he found was a system of organized theft: falsified accounts, cave-ins triggered to hide losses, officers selling mercury on the side. And a fixed bribe of 10,000 pesos a year that the local governor was expected to deliver to viceroy Amat.",
          "Ulloa refused to pay. They removed him in 1764. The bribe was not written on any official paper. But it was tariffed to the cent, as if it were just another tax."
        ],
        extended: [
          "Spain, under the Bourbons, tried to modernize the administration of its colonies between 1700 and 1790. They raised taxes, reorganized the accounts, curbed the sale of offices. In theory, the apparatus was supposed to collect what was due and hand it over intact. In practice, it collected double: an official rate that appeared in the books, and a real rate —which included bribes to the officer, gifts to the corregidor, commissions to the auditing judge, and the traditional 'premio' of the viceroy. To fix all of this, Madrid sent Antonio de Ulloa to Peru, a scientific naval officer who already knew the viceroyalty well and had already written a secret report to the king detailing what was wrong.",
          "Ulloa reached Huancavelica in 1758. To grasp the scale of the theft, one figure suffices: his predecessor, Pablo de la Vega y Barcena, had earned more than 30,000 pesos a year off the books. That was six times the salary of an oidor in Lima (one of the best-paid posts in the viceroyalty), 75 times the salary of an ordinary royal officer, and 150 times what a free miner earned. Ulloa started by rejecting the customs of the office: the silver bars sent to the viceroy on his saint's day, the card games in the governor's house as an informal entitlement, and above all the fixed bribe of 10,000 pesos a year to viceroy Amat. The viceroy, with the help of his legal adviser José Perfecto de Salas, counterattacked by accusing Ulloa himself of being corrupt.",
          "In July 1764 Ulloa was removed and sent to Louisiana. His personal guarantor, Juan de Alasta, was jailed in revenge and went mad in prison. The governorship returned to the viceroy's orbit, given to a trusted man. The mine kept declining until it closed in 1812. The confidential report that Ulloa and his colleague Jorge Juan had written in 1748-49 about all this corruption was never published in Spain; it only surfaced in 1826, with Peru already independent, in a pirated London edition under the sensational title 'Noticias secretas de América'. The lesson Quiroz underlines is important: the Bourbon reforms worked where they did not collide with already-installed networks of power. Where they did collide, they lost. Between 1750 and 1770, colonial corruption was eating between 59% and 77% of everything the government spent."
        ],
        facts: [
          { label: "Tariffed bribe of the post", value: "10,000 pesos a year (governor → viceroy)" },
          { label: "Legal oidor salary",          value: "4,000 — 5,000 pesos a year" },
          { label: "Predecessor's illegal take",  value: "+30,000 pesos a year (Vega y Barcena)" },
          { label: "Ulloa's removal",             value: "July 1764, reassigned to Louisiana" }
        ],
        actors: [
          "Antonio de Ulloa (reformer-governor, 1758-1764)",
          "Manuel Amat y Junyent (viceroy, 1761-1776)",
          "José Perfecto de Salas (the viceroy's legal adviser)",
          "Pablo de la Vega y Barcena (corrupt interim governor)",
          "Jorge Juan (coauthor of the Discurso, by then in Madrid)",
          "José de Gálvez and Jorge Escobedo (later architects of the Bourbon reform)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 1 (Huancavelica, círculos de patronazgo virreinales).",
          "Juan, J. y Ulloa, A. — Discurso y reflexiones políticas (1748-49) / Noticias secretas de América (Londres, 1826).",
          "Ulloa, A. — Relación de gobierno de Huancavelica (1763, manuscript).",
          "Moreno Cebrián, A. y Sala i Vila, N. — El 'premio' de ser virrey."
        ],
        parallel: {
          headline: "The 'tithe' to regional governors (Áncash, Lambayeque, Cusco)",
          period: "2014 — 2024",
          body: [
            "The colonial system worked as a chain: the corregidor paid the governor, the governor the viceroy, the viceroy sent his share to Spain. Every link collected from below and handed up above. The structure resurfaces today in the cases against regional governors: César Álvarez in Áncash (2014, convicted of leading a criminal organization that collected kickbacks from construction firms), Edwin Oviedo in Lambayeque ('Los Wachiturros'), and more recently the regional governors of Cusco and Cajamarca under investigation for charging fixed percentages on every public-works contract.",
            "What changes from 1764 is not the mechanic but the way the money moves. In Amat's time, the viceroy's 'premio' was noted in private ledgers and shipped in silver bars. Today it travels through bank transfers to shell companies, usually runs between 8% and 15% of the contract value, and is invoiced as 'consulting' or 'administrative expenses'. The Contraloría detected more than 10,000 cases of officers with possible irregularities between 2009 and 2021. Almost none reached a sentence. As in Huancavelica, public office remains, across much of the regions, a business dressed up as a service."
          ],
          sources: [
            "Procuraduría Anticorrupción — Casos César Álvarez (Áncash), Edwin Oviedo (Lambayeque), Edwin Donayre.",
            "Contraloría General de la República — Informes de control 2009-2024.",
            "IDL-Reporteros, OjoPúblico — Series sobre cupos en obra pública regional."
          ]
        }
      }
    },
    inline: {
      kind: "photo",
      src: "uploads/amat-huancavelica-carceleta-mina.jpg",
      i18n: {
        es: {
          label: "Carceleta · Mina Belén",
          caption: "Carceleta colonial de la Mina del Mercurio (Mina Belén), Santa Bárbara, Huancavelica. Aquí se encerraba a los mineros mitayos que se negaban a entrar a la mina del azogue, llamada por los cronistas 'la mina de la muerte'.",
          alt: "Carceleta colonial de piedra en la mina de Santa Bárbara, Huancavelica — prisión donde se castigaba a los mitayos que se resistían al trabajo forzado"
        },
        en: {
          label: "Carceleta · Belén Mine",
          caption: "Colonial cell at the Mercury Mine (Mina Belén), Santa Bárbara, Huancavelica. Here mitayo miners who refused to enter the mercury mine —called by chroniclers 'the mine of death'— were locked up.",
          alt: "Colonial stone cell at the Santa Bárbara mine in Huancavelica, the prison used to punish mitayos who resisted forced labor"
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/amat-virrey-pedro-diaz-1773.jpg",
        i18n: {
          es: {
            label: "Virrey Amat · 1773",
            caption: "Don Manuel de Amat y Junyent, virrey del Perú 1761–1776. Heredó un soborno tasado al centavo y destituyó al funcionario que se negó a pagarlo. Óleo de Pedro José Díaz, Lima 1773 · Museu Nacional d'Art de Catalunya, Barcelona.",
            alt: "Retrato del virrey Manuel de Amat y Junyent en 1773 por el pintor peruano Pedro José Díaz, vestido de gala con la Cruz de San Genaro"
          },
          en: {
            label: "Viceroy Amat · 1773",
            caption: "Don Manuel de Amat y Junyent, viceroy of Peru 1761–1776. Inherited a bribe tariffed to the cent and removed the officer who refused to pay it. Oil by Pedro José Díaz, Lima 1773 · Museu Nacional d'Art de Catalunya, Barcelona.",
            alt: "Portrait of viceroy Manuel de Amat y Junyent in 1773 by the Peruvian painter Pedro José Díaz, in formal dress with the Cross of San Genaro"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/amat-ulloa-retrato.jpg",
        i18n: {
          es: {
            label: "Antonio de Ulloa",
            caption: "Antonio de Ulloa (1716–1795), marino y científico español. Gobernador-reformador de Huancavelica entre 1758 y 1764. Se negó a pagar el soborno tasado del cargo; el virrey Amat lo destituyó y lo desterró a Luisiana. Coautor del 'Discurso y reflexiones políticas' (1749).",
            alt: "Retrato de Antonio de Ulloa, marino y reformador ilustrado español del siglo XVIII"
          },
          en: {
            label: "Antonio de Ulloa",
            caption: "Antonio de Ulloa (1716–1795), Spanish naval officer and scientist. Reformer-governor of Huancavelica between 1758 and 1764. He refused to pay the tariffed bribe of the post; viceroy Amat removed him and banished him to Louisiana. Coauthor of the 'Discurso y reflexiones políticas' (1749).",
            alt: "Portrait of Antonio de Ulloa, 18th-century Spanish Enlightenment naval officer and reformer"
          }
        }
      }
    ]
  },
  {
    id: "aduana-callao-1824",
    year: 1824,
    era: "Independencia",
    type: "Captura del Estado",
    i18n: {
      es: {
        title: "El saqueo patriota y los primeros empréstitos turbios",
        summary: [
          "La independencia cambió las banderas, no las costumbres. San Martín y su ministro Monteagudo confiscaron en 1821-1822 propiedades de españoles y criollos realistas por dos millones de pesos 'para la causa patriota'. Las haciendas se repartieron como premio entre los generales: Sucre, O'Higgins, Echenique. El almirante chileno Cochrane se quedó con las reservas de plata que estaban en el Callao.",
          "El nuevo Estado peruano estaba quebrado. Dos enviados de San Martín fueron a Londres a pedir prestado y consiguieron 1.8 millones de libras con un banquero llamado Kinder. Pero entre comisiones, intereses adelantados y mal manejo, solo llegó al Perú la mitad. En 1826, el país declaró que no podía pagar. Fue el primer default de la historia republicana. Y así nació lo que Quiroz llamó 'la innovación hispanoamericana': usar la deuda externa para esconder corrupción."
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
      en: {
        title: "The Patriot Plunder and the First Tainted Loans",
        summary: [
          "Independence changed the flags, not the customs. San Martín and his minister Monteagudo confiscated the properties of Spanish residents and royalist criollos in 1821-1822 for two million pesos 'for the patriot cause'. The haciendas were doled out as rewards among the generals: Sucre, O'Higgins, Echenique. The Chilean admiral Cochrane pocketed the silver reserves held in El Callao.",
          "The new Peruvian state was broke. Two emissaries of San Martín went to London to borrow and secured 1.8 million pounds from a banker named Kinder. But between commissions, prepaid interest and mismanagement, only half ever reached Peru. In 1826, the country declared it could not pay. It was the first default of republican history. And so was born what Quiroz called 'the Hispanic-American innovation': using foreign debt to launder corruption."
        ],
        extended: [
          "The 'patriot plunder' had three phases. First, Monteagudo's confiscations between 1821 and 1822: Spanish and royalist criollo properties valued at two million pesos were seized and handed out as rewards among the officers of the independence army. Church treasures were also looted, not to 'save the homeland' but —according to contemporary testimony— to pay spies and useless public works. Second, Bolívar's expropriations between 1824 and 1825 targeting those who took refuge in the Real Felipe fortress in Callao. Bolívar was 'thanked' by a servile Congress with more than a million pesos. His minister Sánchez Carrión received haciendas. Third, the Chilean admiral Cochrane carried off the Peruvian silver reserves as payment for his military services.",
          "The best-documented case is the London loans of 1822 and 1825. The first president, Riva-Agüero, pressured Congress to redirect 100,000 pesos of the first loan into his own pocket as 'personal compensation'. One of the commissioners, the British doctor Paroissien, was doing private business with the same banker (Kinder) with whom he was negotiating on behalf of the Peruvian state. London's Attorney General said the contract was 'practically void for usury'. On paper, Peru borrowed 1,816,000 pounds. In reality, only half ever arrived. The rest stayed in commissions, prepaid interest, transaction fees and inflated payments to army officers. In 1826 Peru could not pay and international markets closed their doors until the late 1840s.",
          "The Callao customs house, which produced 80% of the new state's revenue, was part of the same circuit. The U.S. consul William Tudor wrote a harsh letter in 1824 to Secretary of State John Quincy Adams: 'The invaders who came to proclaim liberty and independence were cruel, rapacious, unprincipled and incapable. Their misrule, their squandering and their thirst for plunder soon alienated the inhabitants.' The pattern was installed from day one: every time the Peruvian state needed money quickly, it borrowed abroad on unfavorable terms negotiated by intermediaries with conflicts of interest. The form changed over the centuries —from Kinder to Goldman Sachs— but the mechanic did not."
        ],
        facts: [
          { label: "% of fiscal revenue from customs", value: "≈ 80% of national total" },
          { label: "London loans (1822-25)",          value: "£1,816,000 nominal, ~50% actually received" },
          { label: "Patriot confiscations",            value: "≈ 2 million pesos (central coast)" },
          { label: "First republican default",         value: "1826 (markets closed until 1849)" }
        ],
        actors: [
          "José de San Martín and Bernardo Monteagudo (confiscations 1821-22)",
          "Simón Bolívar and José Faustino Sánchez Carrión (expropriations 1824-25)",
          "Thomas Cochrane (appropriation of silver reserves)",
          "Juan García del Río and James Paroissien (loan negotiators)",
          "Thomas Kinder (usurious banker-contractor in London)",
          "José de la Riva-Agüero (first president, self-awarded 100,000 pesos)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 2 (saqueo patriota, préstamos turbios).",
          "Tudor, W. — Dispatch to Secretary of State John Quincy Adams, May 1824.",
          "Marichal, C. — Una historia de las crisis de la deuda en América Latina, 1820-1990.",
          "Bonilla, H. — Un siglo a la deriva."
        ],
        parallel: {
          headline: "Peruvian sovereign bonds and recycled financial dependency",
          period: "2014 — 2024",
          body: [
            "The idea of borrowing abroad to cover gaps that often come from mismanagement —or outright theft— remains the model. In 2014 Peru issued bonds in yen and euros on terms the Contraloría questioned. In 2020-2022, in the midst of the pandemic, 7 billion dollars in bonds were issued at above-market rates and without the customary legislative debate. Some of that money fed programs like Reactiva Perú, where the Contraloría found, between 2020 and 2024, that many credits ended up at companies linked to relatives of officials, shell firms, or tax debtors with records.",
            "What separates this from Kinder's loans in 1825 is not the mechanic but the details. In 1825 Peru lost 50% of the loan to commissions and prepaid interest. In 2024 the losses have migrated to the moment of spending the money: direct contracts, budget expansions, cost overruns. Peru's external debt went from 56 billion dollars in 2019 to over 85 billion in 2024. Servicing that debt consumes a larger slice of the budget every year. It is the same problem Quiroz described for 1826, except that the banker's signature is no longer the Attorney General of London but Moody's."
          ],
          sources: [
            "Ministerio de Economía y Finanzas — Estadísticas de deuda pública 2014-2024.",
            "Contraloría General de la República — Informes Reactiva Perú I y II.",
            "OjoPúblico, Ojo Biónico — Series sobre créditos Reactiva (2020-2023)."
          ]
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/aduana-cochrane-retrato.jpg",
        i18n: {
          es: {
            label: "Lord Cochrane",
            caption: "Thomas Cochrane, X conde de Dundonald (1775–1860), almirante británico al servicio de la independencia chilena y peruana. Saqueó las reservas de plata del Callao como pago propio. Cuando San Martín le exigió devolverlas, respondió que era 'su salario de guerra'.",
            alt: "Retrato del almirante británico Thomas Cochrane, X conde de Dundonald, durante su servicio naval en Chile y Perú"
          },
          en: {
            label: "Lord Cochrane",
            caption: "Thomas Cochrane, 10th Earl of Dundonald (1775–1860), British admiral in the service of Chilean and Peruvian independence. He plundered the Callao silver reserves as his own pay. When San Martín demanded their return, he answered they were 'his war salary'.",
            alt: "Portrait of the British admiral Thomas Cochrane, 10th Earl of Dundonald, during his naval service in Chile and Peru"
          }
        }
      },
      {
        kind: "document",
        bgMode: "paper",
        src: "uploads/aduana-el-peruano-1825.jpg",
        i18n: {
          es: {
            label: "El Peruano · 1825",
            caption: "Primera edición de El Peruano (1825), diario oficial fundado al año siguiente del empréstito de Londres. La república nació con 1.8 millones de libras de deuda y la mitad del dinero ya 'extraviada' antes de llegar al país.",
            alt: "Portada de la primera edición del diario oficial El Peruano, 1825"
          },
          en: {
            label: "El Peruano · 1825",
            caption: "First edition of El Peruano (1825), the official gazette founded the year after the London loan. The republic was born owing 1.8 million pounds, half of it already 'lost' before reaching the country.",
            alt: "Front page of the first edition of the official gazette El Peruano, 1825"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/aduana-monteagudo-retrato.jpg",
        i18n: {
          es: {
            label: "Bernardo de Monteagudo",
            caption: "Bernardo de Monteagudo (1789–1825), ministro general de San Martín y luego de Bolívar. Operó las confiscaciones de bienes realistas y la negociación con Cochrane. Retrato del siglo XIX.",
            alt: "Retrato de Bernardo de Monteagudo, ministro general durante la independencia del Perú"
          },
          en: {
            label: "Bernardo de Monteagudo",
            caption: "Bernardo de Monteagudo (1789–1825), general minister to San Martín and later to Bolívar. Ran the confiscations of royalist property and the negotiations with Cochrane. 19th-century portrait.",
            alt: "Portrait of Bernardo de Monteagudo, general minister during the independence of Peru"
          }
        }
      }
    ]
  },
  {
    id: "consignatarios-1849",
    year: 1849,
    era: "Era del Guano",
    type: "Contratos públicos",
    i18n: {
      es: {
        title: "Consignatarios del guano y la Consolidación de la deuda",
        summary: [
          "El guano era el petróleo del siglo XIX. Las islas frente a la costa peruana acumulaban toneladas de excremento de aves que valía oro como fertilizante en Europa. El Estado peruano era dueño, pero no sabía venderlo. Así que firmaba contratos con casas comerciales europeas —los 'consignatarios'— para que vendieran el guano por él a cambio de una comisión. La inglesa Gibbs dominó esos contratos durante dos décadas. Después llegó la 'Compañía Nacional' (Pardo, Canevaro, Barreda, Elías) que se quedó con el siguiente contrato sin licitación.",
          "Pero el escándalo más grave del período no fue el guano: fue la Consolidación de la deuda interna entre 1850 y 1854, durante el gobierno de José Rufino Echenique. En solo doce meses, la deuda 'reconocida' por el Estado pasó de 5 a 24 millones de pesos, gracias a expedientes falsos tramitados por la familia y los ministros del presidente. De ese dinero, el 16% fue directo a funcionarios corruptos, el 30% a intermediarios, y el 50% se 'lavó' convirtiéndolo en deuda externa nueva."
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
      en: {
        title: "Guano Consignees and the Consolidation of the Internal Debt",
        summary: [
          "Guano was the oil of the 19th century. The islands off the Peruvian coast stockpiled tons of bird droppings that sold like gold as fertilizer in Europe. The Peruvian state owned them but did not know how to sell. So it signed contracts with European trading houses —the consignatarios— to sell the guano on its behalf for a commission. The English firm Gibbs dominated those contracts for two decades. Then came the 'Compañía Nacional' (Pardo, Canevaro, Barreda, Elías), which took the next contract without a tender.",
          "But the gravest scandal of the period was not the guano: it was the Consolidación of the internal debt between 1850 and 1854, under José Rufino Echenique. In just twelve months, the debt 'recognized' by the state went from 5 to 24 million pesos, thanks to fake claims processed by the president's family and ministers. Of that money, 16% went straight to corrupt officials, 30% to intermediaries, and 50% was 'laundered' by converting it into new external debt."
        ],
        extended: [
          "The consignment system existed for a simple reason: the Peruvian state of 1842 had neither the commercial network nor the technical staff to sell guano directly in Liverpool or Hamburg. The solution was to hire European agents who advanced money to the state and then paid themselves back from the sales. The official commission was 5% to 7%. The real one, once unaudited 'accessory expenses' were added, climbed to 15%. These agents were simultaneously lenders, sellers and political operators. Gibbs and Murrieta functioned as Peru's unofficial banks. The Peruvian consignatarios (Pardo, Canevaro, Barreda, Elías) became presidential candidates or financiers of candidates. In 1851 the U.S. consul wrote that Echenique 'had personally spent on winning the elections much more than he would earn as president'. The consignatarios put up the difference and collected later.",
          "The great scandal of the period is the Consolidación of the internal debt. The law of March 1850 opened a process to recognize old debts of the state: confiscations from the war of independence, forced loans, unpaid salaries, colonial-era credits. The idea was to bring order to the chaos. The problem lay in two details. First, the law did not require strict proof to validate debts. Second, the certificates issued were freely transferable, so they became objects of speculation. In twelve months, the 'recognized' debt went from 5 to 24 million pesos. The worst cases: doña Ignacia Novoa received 948,500 pesos (brokered by minister Torrico) for a hacienda confiscated together with its slaves; the heirs of Bolívar 'received' 1 million; the conde de Montemar was processed through prosecutor Paz Soldán. All documented, none punished.",
          "In 1853, Mendiburu traveled to London and, with the houses Murrieta, Uribarren and Montané, converted 46% of that fake internal debt into new external debt. Quiroz put it bluntly: 'these operations were designed to launder financial instruments tainted by their corrupt origin'. It is the first documented money-laundering operation in Peruvian history. When Castilla and Elías overthrew Echenique in 1855 and tried to roll everything back (with the Junta de Examen Fiscal and the law of 29 December 1856), British and French diplomats pressed in favor of the creditors who had benefited. The law of 11 March 1857 restored the payments. That August the British consul Sulivan was murdered in his own house. The reformers lost, the speculators cashed in, and the following year minister Ortiz de Zevallos took a 50,000-peso bribe on another guano contract —and admitted he had distributed another 70,000 among congressmembers— with no criminal consequences."
        ],
        facts: [
          { label: "Guano revenues 1845-79",   value: "≈ 750 million pesos" },
          { label: "'Consolidated' internal debt", value: "5 million (1851) → 24 million (1852)" },
          { label: "Where the certificates went", value: "16% to officials; 30% to brokers; 50% converted to external debt" },
          { label: "Dominant houses",          value: "Gibbs (1842-69), Dreyfus (1869-76)" }
        ],
        actors: [
          "José Rufino Echenique (president, 1851-1855)",
          "Juan Crisóstomo Torrico (minister of War, operator of the Consolidación)",
          "Manuel de Mendiburu (negotiator of the Conversion in London)",
          "Domingo Elías (reformer-pivot of Quiroz ch. 2, denouncer of Echenique)",
          "Ramón Castilla (forced into the 1857 'clean slate')",
          "Antony Gibbs & Sons, Murrieta, Uribarren, Montané (colluding consignees)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 2 (Consolidación, Conversión, manumisión).",
          "Junta de Examen Fiscal — Informes (Lima, 1856-1857).",
          "Comisión Especial de Crédito Público — Informe (1856).",
          "Mathew, W. M. — The House of Gibbs and the Peruvian Guano Monopoly.",
          "Hunt, S. — Guano y la Era de la Prosperidad Falaz."
        ],
        parallel: {
          headline: "Reactiva Perú, Petroperú and the contemporary 'consolidación'",
          period: "2020 — 2024",
          body: [
            "The Consolidación worked like this: the state recognized old debts under weak criteria and the pressure of urgency. The Reactiva Perú program (2020-2021), created as a response to the pandemic, did something similar: it granted state guarantees for 60 billion soles to allow firms to take out loans. The Contraloría found that thousands of those loans ended up at companies linked to relatives of officials, inactive shell firms, chronic tax debtors and businesses already bankrupt. When the loans went unpaid, the state guarantee —the modern 'consolidación'— ended up paying.",
            "The other parallel is Petroperú between 2022 and 2024. The state oil company lost more than 1.5 billion dollars to cost overruns at the Talara refinery, problems at Block 192 and deficient operations. The Castillo and Boluarte governments authorized public-money bailouts without waiting for independent audits to review them. The logic is the same as in the guano era: the state pays in advance to fill a hole, a few operators exploit the mechanics of the advance, and the final bill is passed on to the next generation. Quiroz called it 'the costly Hispanic-American innovation'. It still works."
          ],
          sources: [
            "Contraloría General de la República — Informes Reactiva Perú (2020-2024).",
            "OjoPúblico — Investigaciones sobre Reactiva (2020-2023).",
            "Petroperú — Estados financieros 2018-2024; auditorías de Procuraduría Especializada."
          ]
        }
      }
    },
    inline: {
      kind: "photo",
      src: "uploads/consignatarios-chincha-guano-1865.jpg",
      i18n: {
        es: {
          label: "Chincha · 1865",
          caption: "Las islas de Chincha en su pico extractivo: cargueros europeos esperando depósitos de guano. La fertilidad de las aves marinas peruanas financió el primer estado fiscal republicano. Dibujo de 1865.",
          alt: "Islas de Chincha durante la extracción intensiva de guano hacia 1865, con cargueros europeos y trabajadores chinos en el muelle"
        },
        en: {
          label: "Chincha · 1865",
          caption: "The Chincha Islands at peak extraction: European freighters waiting for guano loads. The fertility of Peru's seabirds financed the first republican fiscal state. Drawing from 1865.",
          alt: "The Chincha Islands during the intensive extraction of guano around 1865, with European freighters and Chinese workers at the pier"
        }
      }
    },
    media: [
      {
        kind: "photo",
        bgMode: "dark",
        src: "uploads/consignatarios-deposito-guano.jpg",
        i18n: {
          es: {
            label: "Depósito de guano",
            caption: "Capas de guano de aves marinas acumuladas sobre las islas peruanas. El recurso que España extrajo en plata, la república independiente lo extrajo en excremento fosilizado.",
            alt: "Depósitos masivos de guano sobre las islas peruanas, fotografía histórica"
          },
          en: {
            label: "Guano deposit",
            caption: "Layers of seabird guano piled up on the Peruvian islands. The resource Spain extracted as silver, the independent republic extracted as fossilized droppings.",
            alt: "Massive guano deposits on the Peruvian islands, historical photograph"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/consignatarios-domingo-elias.jpg",
        i18n: {
          es: {
            label: "Domingo Elías",
            caption: "Domingo Elías (1805–1867), consignatario del guano, hacendado y candidato presidencial. Encarnación del modelo: el contratista que controla la materia prima y luego compra al Estado.",
            alt: "Retrato fotográfico de Domingo Elías, consignatario del guano y político peruano del siglo XIX"
          },
          en: {
            label: "Domingo Elías",
            caption: "Domingo Elías (1805–1867), guano consignee, hacienda owner and presidential candidate. The model embodied: the contractor who controls the raw material and then buys the state.",
            alt: "Photographic portrait of Domingo Elías, guano consignee and 19th-century Peruvian politician"
          }
        }
      }
    ]
  },
  {
    id: "consolidacion-1851",
    year: 1853,
    era: "Era del Guano",
    type: "Fraude fiscal",
    i18n: {
      es: {
        title: "Consolidación y conversión: el primer lavado republicano",
        summary: [
          "La Consolidación de la deuda interna empezó bien: era una reforma necesaria para ordenar los reclamos acumulados contra el Estado desde la independencia. Pero bajo el gobierno de José Rufino Echenique (1851-1855) se convirtió en el escándalo financiero mejor documentado de los primeros años de la República. En solo doce meses, la deuda 'reconocida' por el Estado pasó de 5 a 24 millones de pesos.",
          "Tres años después, otro funcionario llamado Mendiburu viajó a Londres y convirtió el 46% de esa deuda interna falsa en deuda externa nueva. La operación funcionó tan bien para los ladrones que se volvió, según Quiroz, 'la costosa innovación hispanoamericana': usar la deuda pública para lavar dinero de origen corrupto."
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
      en: {
        title: "Consolidación and Conversion: the First Republican Laundering",
        summary: [
          "The Consolidación of the internal debt began well: it was a necessary reform to sort out the claims accumulated against the state since independence. But under José Rufino Echenique (1851-1855) it became the best-documented financial scandal of the early Republic. In just twelve months, the debt 'recognized' by the state went from 5 to 24 million pesos.",
          "Three years later, another officer named Mendiburu traveled to London and converted 46% of that fake internal debt into new external debt. The operation worked so well for the thieves that it became, according to Quiroz, 'the costly Hispanic-American innovation': using public debt to launder money of corrupt origin."
        ],
        extended: [
          "The law of 16 March 1850 opened a process to recognize the old debts the Peruvian state had outstanding: confiscations from the war of independence, forced loans, unpaid officers' salaries, colonial-era credits. The idea was reasonable: tidy up decades of claims. But the law had two grave flaws that the Junta de Examen Fiscal would later document. First, it did not require strict proof: anyone could file a claim and see whether it passed. Second, the certificates issued were freely transferable, which turned them into speculative instruments. When Echenique took office in April 1851, the system was set up for abuse.",
          "The case of doña Ignacia Novoa de Arredondo is the perfect example. She claimed between 500,000 and 600,000 pesos as the value of a confiscated hacienda with 500 slaves plus what she would have earned over 32 years. Her agent was Domingo Elías, who expected 200,000 for brokering. President Echenique personally told Elías the deadline had expired. Days later, the Minister of War Juan Crisóstomo Torrico pushed through approval of the claim for the enormous sum of 948,500 pesos. Doña Ignacia probably received 180,000; the rest was split among intermediaries. The same operation was repeated in dozens of files: 1 million to the heirs of Bolívar (handled by Venezuelan minister Leocadio Guzmán), the conde de Montemar through prosecutor Paz Soldán, 124,000 to the president's father-in-law, Pío Tristán. The final split, according to Quiroz: 16% to direct corrupt officials; 30% to intermediaries; 50% laundered into external debt.",
          "That laundering leg was executed by Mendiburu in 1853 from London with the house Murrieta: he swapped the 6% internal-debt certificates for 4.5% external bonds. Speculators who had bought the cheap certificates collected the solid external bond. When Castilla and Elías overthrew Echenique in 1855 after a bloody civil war, they tried to reverse everything with the Junta de Examen Fiscal and the law of 29 December 1856. But British and French diplomats lobbied in favor of the benefiting creditors. In August 1857 the British consul Sulivan was murdered in his home. The law of 11 March 1857 had already restored all the payments. The following year, minister Ortiz de Zevallos took a 50,000-peso bribe from a French firm on another guano contract. He admitted having distributed another 70,000 among congressmembers. No one was prosecuted. The pattern was installed: Peruvian public debt could be used as a vault to hide operations an honest system would have rejected."
        ],
        facts: [
          { label: "Recognized debt 1851 → 1852", value: "5 million → 24 million pesos" },
          { label: "Novoa de Arredondo file",     value: "948,500 pesos approved (brokered by Torrico)" },
          { label: "1853 Conversion",             value: "≈ 46% of internal debt shifted to external" },
          { label: "Frustrated anticorruption reform", value: "Law of 11 March 1857 ('clean slate')" }
        ],
        actors: [
          "José Rufino Echenique (president, 1851-1855)",
          "Juan Crisóstomo Torrico (minister of War, principal operator)",
          "Manuel de Mendiburu (negotiator of the Conversion in London)",
          "Domingo Elías (later whistleblower, reformer-pivot of ch. 2)",
          "José Gregorio Paz Soldán (Supreme Court prosecutor, file processor)",
          "Leocadio Guzmán (Venezuelan minister, processor of Bolívar's heirs)",
          "Pío Tristán (president's father-in-law, beneficiary)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 2 (Consolidación, Conversión, manumisión).",
          "Junta de Examen Fiscal — Informes (Lima, 1856-1857).",
          "Comisión Especial de Crédito Público — Informe (1856).",
          "Márquez, J. A. — La orjia financiera del Perú."
        ],
        parallel: {
          headline: "Reactiva Perú and state-guaranteed loans to insolvent companies",
          period: "2020 — 2024",
          body: [
            "The Consolidación worked by accepting, with weak criteria, debts a serious system would have rejected. The Reactiva Perú program, created in April 2020 to respond to the pandemic, did something similar: it granted state guarantees for 60 billion soles to firms so they could take out loans. Between 2020 and 2024, the Contraloría uncovered thousands of credits given to companies linked to relatives of officials, inactive shell firms, chronic tax debtors and already-bankrupt businesses. When the loans defaulted, the state guarantee —the modern 'consolidación'— ended up paying.",
            "The other case is the continuous bailout of Petroperú between 2022 and 2024. The state company piled up losses above 1.5 billion dollars on the Talara refinery and Block 192. The Castillo and Boluarte governments authorized public-money rescues without waiting for independent audits. The logic is the same as Mendiburu's Conversion in 1853: turn a problematic debt into a new debt, with state backing, longer terms and costs passed on to the next accounting generation. As Quiroz warned, the 'Hispanic-American innovation' of laundering debt has not disappeared. It only changed currency and jurisdiction."
          ],
          sources: [
            "Contraloría General de la República — Informes Reactiva Perú (2020-2024).",
            "Petroperú — Estados financieros 2018-2024; auditorías de Procuraduría Especializada.",
            "OjoPúblico, Convoca — Series sobre Reactiva y Petroperú (2020-2024)."
          ]
        }
      }
    },
    inline: {
      kind: "document",
      bgMode: "paper",
      src: "uploads/consolidacion-caricatura-williez.jpg",
      i18n: {
        es: {
          label: "Caricatura · Williez",
          caption: "Caricatura política de Williez contra el gobierno de Echenique (c.1855). El expediente Novoa (948,500 pesos por una hacienda confiscada) y los Borbones del Sumario fueron caricaturizados antes de ser juzgados. Las cortes nunca llegaron.",
          alt: "Caricatura política del siglo XIX contra el régimen de José Rufino Echenique"
        },
        en: {
          label: "Caricature · Williez",
          caption: "Political caricature by Williez against the Echenique government (c.1855). The Novoa file (948,500 pesos for a confiscated hacienda) and the Borbones del Sumario were caricatured before being tried. The courts never came.",
          alt: "19th-century political caricature against the regime of José Rufino Echenique"
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/consolidacion-echenique-retrato.jpg",
        i18n: {
          es: {
            label: "Echenique · 1851",
            caption: "José Rufino Echenique (1808–1887), presidente del Perú 1851–1855. Bajo su gobierno la deuda 'reconocida' pasó de 5 a 24 millones de pesos en doce meses; el 16% fue a funcionarios, el 30% a intermediarios.",
            alt: "Retrato del presidente peruano José Rufino Echenique en uniforme militar"
          },
          en: {
            label: "Echenique · 1851",
            caption: "José Rufino Echenique (1808–1887), president of Peru 1851–1855. Under his government the 'recognized' debt went from 5 to 24 million pesos in twelve months; 16% went to officials, 30% to intermediaries.",
            alt: "Portrait of Peruvian president José Rufino Echenique in military uniform"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/consolidacion-torrico-retrato.jpg",
        i18n: {
          es: {
            label: "Torrico · ministro",
            caption: "Juan Crisóstomo Torrico, ministro de Guerra y principal operador del esquema. Por sus manos pasó el expediente Novoa (948,500 pesos por una hacienda confiscada) entre muchos otros.",
            alt: "Retrato de Juan Crisóstomo Torrico, militar y ministro peruano del siglo XIX"
          },
          en: {
            label: "Torrico · minister",
            caption: "Juan Crisóstomo Torrico, Minister of War and principal operator of the scheme. The Novoa file (948,500 pesos for a confiscated hacienda), among many others, passed through his hands.",
            alt: "Portrait of Juan Crisóstomo Torrico, 19th-century Peruvian soldier and minister"
          }
        }
      }
    ]
  },
  {
    id: "dreyfus-1869",
    year: 1869,
    era: "Era del Guano",
    type: "Contratos públicos",
    i18n: {
      es: {
        title: "El Contrato Dreyfus",
        summary: [
          "En enero de 1869, el presidente José Balta nombró ministro de Hacienda al joven Nicolás de Piérola, de veinticinco años, recomendado por el expresidente Echenique. Cuatro días después, el Congreso autorizó al Ejecutivo a hacer una licitación 'abierta' para vender el guano peruano. Pero Piérola ya había contactado a una casa francesa, Dreyfus Frères, y Dreyfus ya estaba adelantando dinero al gobierno antes incluso de presentar su oferta formal.",
          "El contrato firmado el 5 de julio incluyó un acuerdo secreto y un reparto previo. Antes de la firma, Dreyfus distribuyó acciones por 60 millones de francos entre peruanos clave para asegurar que el Congreso aprobara: el hijo del expresidente Echenique (100,000 francos), el diplomático Rivero (500,000), el cónsul Cisneros (190,000) y varios más. Cuando la Corte Suprema declaró el contrato inconstitucional en noviembre, el Ejecutivo simplemente la ignoró."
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
      en: {
        title: "The Dreyfus Contract",
        summary: [
          "In January 1869, president José Balta named as Minister of Hacienda the 25-year-old Nicolás de Piérola, recommended by former president Echenique. Four days later, Congress authorized the Executive to launch an 'open' bid to sell Peruvian guano. But Piérola had already approached a French house, Dreyfus Frères, and Dreyfus was already advancing money to the government before even submitting a formal offer.",
          "The contract signed on July 5 included a secret addendum and a pre-distribution of shares. Before signing, Dreyfus distributed shares worth 60 million francs among key Peruvians to secure congressional approval: the son of former president Echenique (100,000 francs), the diplomat Rivero (500,000), the consul Cisneros (190,000) and several others. When the Supreme Court ruled the contract unconstitutional in November, the Executive simply ignored it."
        ],
        extended: [
          "Piérola was 25 years old and a distant relative of former president Echenique, and the son of the Minister of Hacienda of the corrupt 1852-53 government. Balta named him on Echenique's direct recommendation. The original loan idea came from the lawyer Fernando Palacios. But the Executive added two important touches: contacting Dreyfus from December 1868 —before the official tender— and sending Echenique's son to Paris with instructions to sign what had already been pre-agreed. The contract committed 2 million tons of guano, monthly advances of 700,000 soles to the government, and the coverage of the external debt inherited from 1865.",
          "The pre-distribution of shares is the heart of the case. Dreyfus distributed 60 million francs in shares before signing: 22.5 million for Société Générale, 22.5 for Leiden Premsel, 15 for himself. And he then distributed shares to key Peruvians to secure congressional approval: 600,000 francs for Andrés Álvarez Calderón, 500,000 for the diplomat Francisco de Rivero, 190,000 for consul Luis Benjamin Cisneros, 156,750 for the operator Nicanor González, 95,000 for the parliamentarian Fernando Casos, 47,500 for colonel Joaquín Torrico, and 100,000 for the official negotiator Juan Martín Echenique himself. When the Supreme Court ruled in October and November 1869 that the contract was unconstitutional, the Banco del Perú offered to match the bid. The Executive responded by decreeing that Banco del Perú notes would not be accepted in state offices and arrested its general manager. A parliamentary commission voted 8 to 6 that the contract was illegal. Piérola pressed on. A year later, in November 1870, the Chamber of Deputies approved the contract 63 to 33, after documented bribes to parliamentarians.",
          "The consequences are central. Dreyfus negotiated in Paris loans of 12 million pounds in 1870 and 36.8 million in 1871. The debt reached levels Peru could not pay. The money funded an 'avalanche of public works' —Meiggs's railways, the Callao pier for Société Générale, the Palacio de la Exposición— that lost money from day one. In January 1879, the company that had replaced Dreyfus in 1876 (Peruvian Guano Company) stopped paying the external debt. Three months later the War of the Pacific broke out. Peru reached the conflict with no reserves, no credit, and warships still unfinished in shipyards demanding their money. That is why Quiroz titled the chapter that tells the story 'The Winding Road to Disaster'."
        ],
        facts: [
          { label: "Volume committed",        value: "2,000,000 tons of guano" },
          { label: "Monthly advance",         value: "700,000 soles (total 2.4 million)" },
          { label: "Shares distributed",      value: "60 million francs before signing" },
          { label: "Final House vote",        value: "63 in favor, 33 against (Nov. 1870)" }
        ],
        actors: [
          "Auguste Dreyfus (Dreyfus Frères et Cie., Paris)",
          "José Balta (president, 1868-1872)",
          "Nicolás de Piérola (Minister of Hacienda, 25 years old)",
          "José Rufino Echenique (mentor, rehabilitated ex-president)",
          "Juan Martín Echenique (official negotiator, direct beneficiary)",
          "Henry Schroder & Co. (new financial agent in London, chosen by Dreyfus)",
          "Manuel Pardo and the displaced national consignees"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 3 (El infame Contrato Dreyfus).",
          "Dreyfus Frères et Cie. — Contrato del 5 de julio de 1869 y acuerdo complementario secreto.",
          "Corte Suprema del Perú — Sentencia de inconstitucionalidad, oct.-nov. 1869.",
          "Basadre, J. — Historia de la República del Perú, vol. VI."
        ],
        parallel: {
          headline: "Odebrecht-Interoceánica: pre-distribution of the award",
          period: "2005 — 2024",
          body: [
            "The Dreyfus Contract had two key features: the decision was already made before the formal process, and the winning firm distributed money in advance among the politicians who would defend the signature. Both features appear, identical, in the Peruvian Odebrecht case (Lava Jato). When the Brazilian construction firm's executives began confessing in 2016 to prosecutors, they reported that the awarding of the Carretera Interoceánica Sur (sections 2 and 3) in 2005 was 'pre-arranged' with the circle of president Alejandro Toledo. Payment was channeled through the operator Josef Maiman.",
            "The names changed but the mechanic did not: commissions to political operators (between 3% and 5% of the contract), direct payments to campaigns (Humala-Heredia, PPK through Westfield Capital), charges for post-award modifications. Four former presidents have been investigated: Toledo (extradited and sentenced to 20 years in 2024); García (took his own life in 2019 before arrest); Humala (trial underway); Kuczynski (case open). In 1869, Peru lost the difference between what guano was worth on the open market and what it collected by selling it monopolistically. Under Lava Jato it lost the difference between the real cost of the works and the inflated cost paid: in the Interoceánica alone, around 700 million dollars. As in 1869, the Supreme Court was no obstacle: with few exceptions, judges joined the scheme."
          ],
          sources: [
            "Procuraduría Ad Hoc del caso Lava Jato — Acuerdos de colaboración con Odebrecht (2016-2019).",
            "Sentencia contra Alejandro Toledo (Sala Penal Nacional, October 2024, 20 years).",
            "IDL-Reporteros — Archivo Lava Jato 2017-2024."
          ]
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/dreyfus-auguste-retrato.jpg",
        i18n: {
          es: {
            label: "Auguste Dreyfus",
            caption: "Auguste Dreyfus (1827–1897), jefe de la casa Dreyfus Frères et Cie., París. Distribuyó 60 millones de francos en acciones antes de firmar el contrato del guano para asegurar la aprobación del Congreso peruano.",
            alt: "Retrato fotográfico de Auguste Dreyfus, financiero francés"
          },
          en: {
            label: "Auguste Dreyfus",
            caption: "Auguste Dreyfus (1827–1897), head of Dreyfus Frères et Cie., Paris. He distributed 60 million francs in shares before signing the guano contract to secure approval by the Peruvian Congress.",
            alt: "Photographic portrait of Auguste Dreyfus, French financier"
          }
        }
      },
      {
        kind: "document",
        bgMode: "paper",
        src: "uploads/dreyfus-contrato-portada.jpg",
        i18n: {
          es: {
            label: "Contrato Dreyfus · 1869",
            caption: "Foja del Contrato Dreyfus suscrito el 5 de julio de 1869 entre el gobierno peruano y la casa Dreyfus Frères. Declarado inconstitucional por la Corte Suprema en noviembre del mismo año; el Ejecutivo simplemente la ignoró.",
            alt: "Portada del Contrato Dreyfus de 1869 entre el gobierno peruano y la casa Dreyfus Frères et Cie de París"
          },
          en: {
            label: "Dreyfus Contract · 1869",
            caption: "Page of the Dreyfus Contract signed on 5 July 1869 between the Peruvian government and the Dreyfus Frères house. Declared unconstitutional by the Supreme Court in November of that year; the Executive simply ignored the ruling.",
            alt: "Front page of the 1869 Dreyfus Contract between the Peruvian government and the Dreyfus Frères et Cie house of Paris"
          }
        }
      }
    ]
  },
  {
    id: "crisis-guano-1875",
    year: 1875,
    era: "Era del Guano",
    type: "Captura del Estado",
    i18n: {
      es: {
        title: "Meiggs, los cuadernos verdes y la quiebra",
        summary: [
          "Henry Meiggs era un constructor estadounidense que llegó al Perú en 1868. Llevaba dos cuadernos —uno verde, uno rojo— donde anotaba con detalle a qué autoridad sobornaba, cuánto y cuándo. Le contó a un banquero británico cómo funcionaba su método: 'dejar que las autoridades más altas se vendan y pongan su propio precio'. Después, simplemente sumaba lo pagado al costo total de la obra. El que terminaba pagando los sobornos era el Estado.",
          "Entre 1868 y 1871, Meiggs se quedó con siete contratos de ferrocarriles, 700 millas en total, por 120 millones de soles. Los sobornos sumaron más de 11 millones —entre el 8% y el 10% del costo total. El Estado pagaba con bonos que se vendían en Europa cada vez más baratos. En 1876 el Perú entró en default. Tres años después, sin reservas y sin barcos de guerra terminados, perdió la Guerra del Pacífico."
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
      en: {
        title: "Meiggs, the Green Notebooks and the Bankruptcy",
        summary: [
          "Henry Meiggs was an American contractor who arrived in Peru in 1868. He carried two notebooks —one green, one red— where he kept detailed records of which official he had bribed, how much, and when. He told a British banker how his method worked: 'let the highest authorities sell themselves and set their own price'. He then simply added what he had paid to the total cost of the project. The one who ended up paying the bribes was the state.",
          "Between 1868 and 1871, Meiggs took seven railway contracts, 700 miles in all, worth 120 million soles. The bribes added up to more than 11 million —between 8% and 10% of the total cost. The state paid with bonds that sold in Europe at ever-deeper discounts. In 1876 Peru defaulted. Three years later, with no reserves and no completed warships, it lost the War of the Pacific."
        ],
        extended: [
          "Meiggs arrived in Peru in 1868 with the backing of Arequipa businessmen and built the Arequipa-Mollendo railway under an extraordinarily favorable arrangement: he was paid per mile constructed, in cash, without having to post collateral. From there he assembled his system for capturing the public-contracts process. A businessman named Manuel Argumaniz Muñoz, who bid against Meiggs and lost the Jauja-Lima railway contract, left unpublished memoirs describing it this way: Meiggs won by 'throwing gold even at the doormen of the ministry'. Argumaniz also recounts that a Lima lady 'with connections' visited him to suggest that he pay: it was a custom so entrenched that without it, nothing got done.",
          "Meiggs turned corruption into an industrial method with four steps. One: he drafted the 'fixed-price' contracts himself. Two: he named the technical supervisors himself. Three: he collected in 6% government bonds that he then traded at a discount in Europe. Four: he recorded every bribe with managerial precision. The case of the Chimbote-Huaraz railway shows the scale: the original contract was 21 million soles divided among Valdeavellano, Derteano (Dreyfus's silent partner) and ten other shareholders. Meiggs bought them out one by one —up to 600,000 soles per share— and bribed relatives of key authorities. Final cost rose to 24 million. The openings were spectacular celebrations. The Arequipa-Mollendo opening in 1871 ferried a thousand guests aboard three warships and a steamer. The banquet for the first rail of the Lima-La Oroya line (January 1, 1870) cost 47,500 soles just to feed 800 guests.",
          "The system worked with the complicity of the Lima banks, which received deposits from Meiggs and Dreyfus on one side, and lent the state the money the state owed Meiggs and Dreyfus on the other. When the company that replaced Dreyfus in 1876 (Peruvian Guano Company) stopped servicing the external debt, everything collapsed. The Peruvian banks (Banco del Perú, Banco Garantizador, Banco de la Providencia) were left holding uncollectable loans to the state. In all, according to Quiroz's calculations, the costs of corruption in the 1870s totaled 108 million soles. It was the highest annual average of the entire 19th century: 4.6% of GDP. When the War of the Pacific broke out in 1879, Peru reached the conflict with no reserves, with half-finished railways, with already-aging warships (the monitors Manco Cápac and Atahualpa dated from 1864) and a banking system on the verge of collapse. The military defeat was a consequence, not a cause, of the financial failure."
        ],
        facts: [
          { label: "Railways contracted",      value: "7 lines, 700 miles (1868-1871)" },
          { label: "Total cost",               value: "120 million soles" },
          { label: "Documented bribes",        value: "+11 million soles (8-10% of cost)" },
          { label: "% of GDP in corruption 1870-79", value: "≈ 4.6% (19th-century record)" }
        ],
        actors: [
          "Henry Meiggs (contractor, the 'green notebooks')",
          "José Balta (president, 1868-1872, assassinated)",
          "Manuel Polar and Diego Masías (Arequipa backers, first contract)",
          "Auguste Dreyfus (cofinancier of the system)",
          "Dionisio Derteano (Dreyfus's 'silent' partner, Chimbote-Huaraz)",
          "Gutiérrez brothers (coup plotters, killers of Balta, lynched by Lima)",
          "Manuel Argumaniz Muñoz (sidelined businessman, witness)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 3 (Avalancha de obras públicas).",
          "Argumaniz, M. — Memorias (unpublished manuscript).",
          "Stewart, W. — Henry Meiggs, Yankee Pizarro.",
          "Basadre, J. — Historia de la República del Perú, vol. VI."
        ],
        parallel: {
          headline: "Line 2, Southern Gas Pipeline, Talara Refinery: today's Meiggses",
          period: "2010 — 2024",
          body: [
            "The Meiggs method —fixed-price contract drafted by the contractor, captured supervision, advance payment, an 8% to 10% bribe added to the final cost— is alive in recent large infrastructure projects. Line 2 of the Lima Metro, awarded in 2014 to a consortium led by Odebrecht, has been under construction for ten years: the initial budget was 5.346 billion dollars and it is now expected to end up costing more than 8 billion. The Southern Gas Pipeline, awarded in 2014 to the same Odebrecht with Enagás, was canceled in 2017 when prosecutors documented the bribes paid to the Humala government. But the state was left paying arbitration awards and the Quillabamba plant abandoned.",
            "The Talara refinery is the case that most resembles the Meiggs method in proportion. The original project (2008) was budgeted at 1.5 billion dollars. But the award to Spain's Técnicas Reunidas, the scope expansions, the design adjustments and the loan's financial costs raised the total to more than 6.5 billion by 2023. The cost overruns were accepted through the same channel Quiroz documents in 1875: contracts whose price could be raised during execution, technical supervision named by the contractor itself, and bonds placed abroad to finance the gap. Peru arrived in 2024 with Petroperú on the brink of default, exactly as it arrived in 1879 with the Peruvian Guano Company in suspension of payments. History rhymes; it does not repeat."
          ],
          sources: [
            "Procuraduría Anticorrupción — Casos Odebrecht, Línea 2 del Metro y Gasoducto Sur (2017-2024).",
            "Contraloría General de la República — Auditoría Refinería de Talara (2018, 2021, 2023).",
            "Petroperú — Estados financieros 2018-2024."
          ]
        }
      }
    },
    inline: {
      kind: "photo",
      src: "uploads/crisis-guano-fc-central.jpg",
      i18n: {
        es: {
          label: "FC Central · Lima–Oroya",
          caption: "El Ferrocarril Central del Perú (Lima–La Oroya), una de las siete obras que Meiggs adjudicó vía sobornos por más de 11 millones de soles. El Estado pagaba con bonos respaldados por guano que en Europa se cotizaban cada vez más bajos.",
          alt: "Ferrocarril Central del Perú entre Lima y La Oroya, obra adjudicada al contratista Henry Meiggs en el siglo XIX"
        },
        en: {
          label: "Central Railway · Lima–Oroya",
          caption: "The Central Railway of Peru (Lima–La Oroya), one of the seven works Meiggs secured through more than 11 million soles in bribes. The state paid with guano-backed bonds that traded ever lower in Europe.",
          alt: "Central Railway of Peru between Lima and La Oroya, work awarded to contractor Henry Meiggs in the 19th century"
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/crisis-guano-meiggs-retrato.jpg",
        i18n: {
          es: {
            label: "Henry Meiggs",
            caption: "Henry Meiggs (1811–1877), contratista estadounidense conocido como el 'Pizarro yanqui'. Llevaba dos cuadernos —uno verde, uno rojo— donde anotaba sobornos a autoridades peruanas. Recomendaba 'dejar que las autoridades más altas se vendan y pongan su propio precio'.",
            alt: "Retrato fotográfico de Henry Meiggs, contratista estadounidense de ferrocarriles en el Perú"
          },
          en: {
            label: "Henry Meiggs",
            caption: "Henry Meiggs (1811–1877), American contractor known as the 'Yankee Pizarro'. He kept two notebooks —one green, one red— where he recorded bribes to Peruvian authorities. He recommended 'letting the highest authorities sell themselves and set their own price'.",
            alt: "Photographic portrait of Henry Meiggs, American railway contractor in Peru"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/dreyfus-balta-presidente.jpg",
        i18n: {
          es: {
            label: "José Balta · presidente",
            caption: "José Balta (1814–1872), presidente del Perú durante el contrato Dreyfus y las obras de Meiggs. Fue asesinado en julio de 1872 en medio de la revolución de los hermanos Gutiérrez. La crisis del guano lo enterró con la república.",
            alt: "Retrato del presidente peruano José Balta"
          },
          en: {
            label: "José Balta · president",
            caption: "José Balta (1814–1872), president of Peru during the Dreyfus Contract and the Meiggs works. He was assassinated in July 1872 during the Gutiérrez brothers' uprising. The guano crisis buried him together with the republic.",
            alt: "Portrait of Peruvian president José Balta"
          }
        }
      }
    ]
  },
  {
    id: "grace-1889",
    year: 1889,
    era: "Reconstrucción",
    type: "Contratos públicos",
    i18n: {
      es: {
        title: "El Contrato Grace",
        summary: [
          "Michael P. Grace era, según Quiroz, 'un discípulo mejorado de Meiggs'. Donde Meiggs sobornaba a bulto y por toneladas, Grace operaba con cálculo, austeridad y relojes de oro como regalo. En una carta a sus colegas de Lima les advertía: 'sabemos por experiencia que si no hacen las insinuaciones con cautela, van a recibir demandas de dinero poco razonables'.",
          "El contrato firmado en 1889, tras la derrota en la Guerra del Pacífico, perdonó 51 millones de libras de deuda externa peruana. A cambio, los acreedores se quedaron con los ferrocarriles del Estado por 66 años, los 3 millones de toneladas de guano que quedaban y 33 pagos anuales de 80,000 libras. Para que el Congreso lo aprobara hizo falta un decreto del Ejecutivo que reemplazó a los diputados opositores con elecciones especiales convocadas a propósito."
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
      en: {
        title: "The Grace Contract",
        summary: [
          "Michael P. Grace was, in Quiroz's words, 'an improved disciple of Meiggs'. Where Meiggs bribed in bulk and by the ton, Grace operated with calculation, austerity and gold watches as gifts. In a letter to his colleagues in Lima he warned: 'we know from experience that if the insinuations are not made cautiously, you will receive unreasonable demands for money'.",
          "The contract signed in 1889, after the defeat in the War of the Pacific, forgave 51 million pounds of Peruvian external debt. In exchange, the bondholders kept the state railways for 66 years, the 3 million remaining tons of guano and 33 annual payments of 80,000 pounds. Securing congressional approval required an executive decree that replaced the opposition deputies through specially convened elections."
        ],
        extended: [
          "The context was brutal. Peru had lost the War of the Pacific in 1883, its external debt had been unpaid since 1876, Chile had taken the saltpeter provinces, Lima had been occupied for two and a half years, and its fleet was destroyed. The economic elite had regrouped during the occupation around Francisco García Calderón. After the war came Andrés Avelino Cáceres, the military hero of the highland resistance. González Prada described him in two portraits: the hero of Pucará and the president given over to 'domestic plunder'. The French consul in Lima wrote in 1893 that the Cáceres government was 'a government of bandits'.",
          "Opposition in Congress was strong. Senator Manuel Candamo led the civilista majority in both chambers: he argued that handing the railways over to foreigners recalled the East India Company's domination of India. José María Quimper and a broad group of deputies demanded that any agreement go through open bidding. Grace responded with a method Quiroz documents in detail: gold watches ordered from New York for parliamentarians who helped 'our cause'; personal loans to prime minister Pedro del Solar (2,000 pounds, a figure later revealed by Billinghurst himself); payments to parliamentary leader Alejandro Arenas, to minister Aranibar, to deputies Álvarez Delgado (Cuzco) and Venegas (Callao), to journalists such as Galván and Casanave, and to ministerial technocrats Yrigoyen and Alayza.",
          "But the votes still fell short. So the Executive struck the decisive blow. On 8 April 1889, Solar and Cáceres signed a decree calling special elections to replace the deputies led by Quimper —that is, expelling the opposition congressmembers and substituting them with new government-aligned ones— and, with that reshaped majority, approved the contract. Historian Jorge Basadre summed up the operation in two words: 'money flowed'. The Peruvian Corporation, created in 1890 to manage the assigned assets, operated the Peruvian railways into the 1970s. Quiroz does not sweeten it: the Grace Contract was 'much better than the Dreyfus Contract' and helped financial recovery. But it was signed with documented corruption, and that corruption added to the high price Peru paid to recover its international credit."
        ],
        facts: [
          { label: "Debt forgiven",          value: "£51 million" },
          { label: "Railway concession",     value: "66 years (Peruvian Corporation)" },
          { label: "Guano committed",        value: "3 million tons + 33 annuities of £80,000" },
          { label: "Key operation",          value: "Decree of 8/4/1889 replaced opposition deputies" }
        ],
        actors: [
          "Michael P. Grace (proxy for the bondholders)",
          "Andrés A. Cáceres (president 1886-1890, 1894-1895)",
          "Pedro del Solar (prime minister, beneficiary of personal loans)",
          "Manuel Candamo (civilista leader of the opposition)",
          "José María Quimper (opposition parliamentary leader, beheaded by decree)",
          "Peruvian Corporation (railway operator into the 1970s)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 4 (El Contrato Grace).",
          "Basadre, J. — Historia de la República del Perú, vol. IX.",
          "Miller, R. — The Peruvian Corporation in Peru.",
          "González Prada, M. — Pájinas libres (1894) y Horas de lucha (1908)."
        ],
        parallel: {
          headline: "Chancay megaport (COSCO) and contracts without bidding",
          period: "2019 — 2024",
          body: [
            "The Grace Contract created a template: a single private company acquires for decades a key piece of national infrastructure, on terms that the Congress of the moment does not seriously debate. The clearest parallel in 2024 is the concession of the Chancay megaport to China's COSCO Shipping. The company signed a 30-year concession in 2019. In 2022, the National Port Authority acknowledged having granted COSCO 'exclusive rights' that Indecopi challenged in 2024 for shutting out other operators. The government responded with an emergency decree to 'correct' the contract in favor of COSCO; the case ended up at the Constitutional Court.",
            "The other parallel is the Hidrovía Amazónica, awarded in 2017 to the Cohidro consortium (with Sinohydro) to make the Amazonas, Marañón, Ucayali and Huallaga rivers navigable: 600 million dollars over 20 years. Indigenous communities and the Defensoría del Pueblo challenged the environmental impact study, the financial terms and the post-signature changes to the contract. As in 1889, the official justification is always the same: 'without this, there is no financing'. And as then, the pending question remains: how much does the state lose under terms it could not or would not negotiate better? Quiroz left it as a warning: the contract worked, but the cost of corruption was always added later to the price of the rescue."
          ],
          sources: [
            "OEFA, Indecopi, Autoridad Portuaria Nacional — Expedientes sobre Megapuerto Chancay (2022-2024).",
            "Defensoría del Pueblo — Informe sobre Hidrovía Amazónica (2018, updated 2022).",
            "OjoPúblico, Convoca — Series sobre concesiones COSCO y Sinohydro (2023-2024)."
          ]
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/grace-michael-retrato.jpg",
        i18n: {
          es: {
            label: "Michael P. Grace",
            caption: "Michael P. Grace (1842–1920), apoderado de los tenedores de bonos británicos y operador del contrato que lleva su nombre. Quiroz lo llamó 'un discípulo mejorado de Meiggs': donde Meiggs sobornaba a bulto, Grace operaba con cálculo, austeridad y relojes de oro como regalo.",
            alt: "Retrato fotográfico de Michael P. Grace, operador del Contrato Grace en el Perú"
          },
          en: {
            label: "Michael P. Grace",
            caption: "Michael P. Grace (1842–1920), proxy for the British bondholders and operator of the contract that bears his name. Quiroz called him 'an improved disciple of Meiggs': where Meiggs bribed in bulk, Grace operated with calculation, austerity and gold watches as gifts.",
            alt: "Photographic portrait of Michael P. Grace, operator of the Grace Contract in Peru"
          }
        }
      },
      {
        kind: "photo",
        bgMode: "paper",
        src: "uploads/grace-wr-co-callao-1926.png",
        i18n: {
          es: {
            label: "W.R. Grace & Co. · Callao",
            caption: "Nuevo local de W.R. Grace & Co. en el Callao (1926). Tres décadas después del Contrato, la firma ya era el operador comercial más grande del Perú: ferrocarriles, navieras, banca, azúcar, mercurio. Lo que empezó como rescate de deuda terminó como red de control.",
            alt: "Edificio de la firma W.R. Grace & Co. en el Callao, fotografía de 1926"
          },
          en: {
            label: "W.R. Grace & Co. · Callao",
            caption: "New W.R. Grace & Co. premises in Callao (1926). Three decades after the Contract, the firm was already Peru's largest commercial operator: railways, shipping lines, banking, sugar, mercury. What began as a debt rescue ended as a network of control.",
            alt: "Building of the W.R. Grace & Co. firm in Callao, 1926 photograph"
          }
        }
      },
      {
        kind: "photo",
        src: "uploads/grace-arequipa-estacion.jpg",
        i18n: {
          es: {
            label: "FC del Sur · Arequipa (hoy)",
            caption: "Estación del Ferrocarril del Sur en Arequipa, fotografía de 2007. El edificio data de c.1870 — la misma estructura que el Contrato Grace cedió a la Peruvian Corporation en 1889. Los acreedores ingleses se quedaron con los ferrocarriles peruanos durante 66 años; el edificio sigue en pie, hoy operado por PeruRail.",
            alt: "Edificio histórico de la estación de Arequipa, construido en el siglo XIX, fotografiado en 2007"
          },
          en: {
            label: "Southern Railway · Arequipa (today)",
            caption: "Southern Railway station in Arequipa, photographed in 2007. The building dates from c.1870 — the same structure handed to the Peruvian Corporation under the Grace Contract in 1889. The English creditors kept the Peruvian railways for 66 years; the building still stands, today operated by PeruRail.",
            alt: "Historic building of the Arequipa railway station, built in the 19th century, photographed in 2007"
          }
        }
      }
    ]
  },
  {
    id: "leguia-1920",
    year: 1920,
    era: "República Aristocrática",
    type: "Captura del Estado",
    i18n: {
      es: {
        title: "El Oncenio de Leguía",
        summary: [
          "Augusto B. Leguía gobernó el Perú durante once años (1919-1930) y convirtió al Estado en negocio familiar. El asesor estadounidense William Cumberland, al que el propio Leguía había contratado para dirigir el Banco Central, escribió después: 'Leguía permitió a todos sus amigos aprovecharse de la corrupción a sus anchas. Arruinó las finanzas del Perú como si él mismo hubiera sido el corrupto'.",
          "Los números son claros. La corrupción de los años veinte fue seis veces la de la década anterior y quince veces la de 1900-1909. Pasó del 28% al 72% del gasto público, y del 1.1% al 3.8% del PBI. El Oncenio de Leguía fue, sin margen para discusión, el periodo más corrupto del siglo XX peruano antes del fujimorato."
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
      en: {
        title: "The Oncenio of Leguía",
        summary: [
          "Augusto B. Leguía governed Peru for eleven years (1919-1930) and turned the state into a family business. The American adviser William Cumberland, whom Leguía himself had hired to direct the Banco Central, later wrote: 'Leguía allowed all his friends to take advantage of corruption to their hearts' content. He ruined the finances of Peru as if he himself had been the corrupt one'.",
          "The numbers are stark. Corruption in the 1920s was six times that of the previous decade and fifteen times that of 1900-1909. It rose from 28% to 72% of public spending, and from 1.1% to 3.8% of GDP. The Oncenio of Leguía was, beyond debate, the most corrupt period of Peru's 20th century before the Fujimori regime."
        ],
        extended: [
          "Leguía's 'Patria Nueva' ran on four engines. First, a group of American contractors with preferential treatment: the Foundation Company (urban and sanitation works), Snare & Co. (roads and ports), engineer Charles W. Sutton (irrigation projects). Ministers were intermediaries; the officer who accelerated payments charged 4% as his 'right'. Second, massive debt with New York banks: 106 million dollars in bonds in 1927-28 alone. Third, the president's family placed directly inside the cash flows. Fourth, a secret police directed by 'doctor' Fernández Oliva and a Minister of the Interior nicknamed 'El Tigre' (the president's cousin) who silenced critics.",
          "The case of Juan Leguía Swayne, the president's youngest son, is the best-documented corruption case in Peruvian history, because the U.S. Senate hearings of 1932 and 1934 exposed his accounts in forensic detail. The bankers Frederick Strauss and Henry Breck, of J.W. Seligman & Co., confessed that to secure Peru's approval of the bonds in the United States they paid Juan Leguía commissions of 0.5% to 0.75% of nominal value —about 415,000 dollars. A later analysis of his Seligman account showed deposits of approximately one million dollars. Juan Leguía spent between 200,000 and 300,000 dollars a year for several years. In 1934, other Senate hearings on the Electric Boat Company exposed the same pattern in military procurement: the Peruvian commander Luis Aubry received a 3% commission on sales and negotiated 'local commissions' for three key officials. Each submarine Electric Boat sold carried a 15,000-dollar bribe. In the canceled contract of 1929, Juan Leguía was offered 20,000 dollars per vessel.",
          "Lawrence Spear, vice president of Electric Boat, told the U.S. Senate with cynicism: 'What we Americans call a bribe is not considered so in South America. It is an old Spanish custom of greasing things along'. The fall came from exhaustion. On 22 August 1930 a military uprising broke out in Arequipa, led by commander Luis M. Sánchez Cerro —who, paradoxically, had been promoted by Leguía himself. The Tribunal de Sanción Nacional created on 31 August received 664 accusations, processed only 75 and handed down fewer than ten convictions. A director of the Ministry of the Interior calculated that some 105 million soles had been embezzled. Father and son Leguía died before any final sentence. But the template —unchecked presidentialism, overpriced public works, aggressive external debt, the presidential family at the till— was left ready to be recycled. Quiroz summed it up in one sentence: 'something so widespread was actually aggravated by the Leguía dictatorship, in a manner similar to Alberto Fujimori's actions in the 1990s'."
        ],
        facts: [
          { label: "Duration",                  value: "1919 — 1930 (11 years)" },
          { label: "Corruption / public spending", value: "28% (1910-19) → 72% (1920-29)" },
          { label: "U.S. bonds",                value: "106 million USD (1927-28)" },
          { label: "Commission to Juan Leguía", value: "≈ 415,000 USD (Seligman account)" }
        ],
        actors: [
          "Augusto B. Leguía (president, 1919-1930)",
          "Juan Leguía Swayne (son, broker, bribed by Seligman and Electric Boat)",
          "Germán Leguía y Martínez 'El Tigre' (Minister of the Interior, enforcer)",
          "Foundation Company, Snare & Co., Electric Boat, J.W. Seligman & Co. (contractors and banks)",
          "William W. Cumberland (American adviser, later whistleblower)",
          "Commander Luis M. Sánchez Cerro (coup leader of 1930)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 4 (Escándalos del Oncenio).",
          "U.S. Senate — Hearings on Sale of Foreign Bonds (1932) and on the Munitions Industry (1934).",
          "Tribunal de Sanción Nacional — Informe final, 1931 (Bonta Chávez, Ugarte).",
          "Cumberland, W. W. — Reminiscences (manuscript at U.S. National Archives)."
        ],
        parallel: {
          headline: "Pedro Castillo and the recycled presidential-family model",
          period: "2021 — 2024",
          body: [
            "The Leguía model —a president with concentrated power, family placed at the till, an inner circle and a group of privileged contractors— reappeared with unusual speed during the short government of Pedro Castillo (July 2021 to December 2022). Prosecutors documented that his niece Yenifer Paredes, his sister-in-law Yenifer Espinoza, and a group of operators —Bruno Pacheco (secretary of the Presidency), Salatiel Marrufo (Housing), Karelim López— ran a network collecting kickbacks on public-works awards. The Sarratea recordings —the 'casa de Breña' where a parallel cabinet operated— showed the pre-distribution of contracts, just like the Foundation Company in 1925.",
            "The difference from Leguía is duration. Leguía had eleven years to build the system; Castillo had sixteen months before his failed self-coup of 7 December 2022. But the pattern is identical: a president without an institutional party, a parallel cabinet in a private house, pre-selected contractors, congressmembers moved with money or posts, the presidential family directly at the till. The political difference is that Leguía fell to a military coup and died before sentence; Castillo was deposed by his own ministers and Congress in less than four hours, is now in pretrial detention with five cases pending, and his wife Lilia Paredes took refuge in the Mexican embassy. The institutional system learned to defend itself faster. The logic of public office as personal business did not."
          ],
          sources: [
            "Fiscalía de la Nación — Carpetas fiscales contra Pedro Castillo, Bruno Pacheco, Yenifer Paredes (2022-2024).",
            "Comisión de Fiscalización del Congreso — Informe 'Vladiaudios de Sarratea' (2022).",
            "IDL-Reporteros, Cuarto Poder, Panorama — Series 2022."
          ]
        }
      }
    },
    inline: {
      kind: "photo",
      src: "uploads/leguia-firma-constitucion-1920.jpg",
      i18n: {
        es: {
          label: "Firma · Constitución 1920",
          caption: "Augusto B. Leguía firmando la Constitución de 1920. La carta magna fundacional del Oncenio: amplió las facultades del Ejecutivo, redibujó el calendario electoral a favor del presidente y abrió la puerta al endeudamiento masivo con Wall Street. Once años después, la mansión presidencial sería saqueada por la misma gente que vio esta firma.",
          alt: "Augusto B. Leguía firmando la Constitución del Perú de 1920, momento fundacional del Oncenio"
        },
        en: {
          label: "Signing · 1920 Constitution",
          caption: "Augusto B. Leguía signing the 1920 Constitution. The founding charter of the Oncenio: it expanded executive powers, redrew the electoral calendar in the president's favor and opened the door to massive borrowing from Wall Street. Eleven years later, the presidential mansion would be sacked by the same people who watched this signature.",
          alt: "Augusto B. Leguía signing the 1920 Constitution of Peru, the founding moment of the Oncenio"
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/leguia-retrato-oficial.jpg",
        i18n: {
          es: {
            label: "Augusto B. Leguía",
            caption: "Augusto B. Leguía (1863–1932), presidente del Perú durante once años (1919–1930). Convirtió al Estado en negocio familiar. La corrupción de los años veinte multiplicó por 6 a la década anterior y por 15 a la de 1900–1909.",
            alt: "Retrato oficial de Augusto B. Leguía, presidente del Perú entre 1919 y 1930"
          },
          en: {
            label: "Augusto B. Leguía",
            caption: "Augusto B. Leguía (1863–1932), president of Peru for eleven years (1919–1930). He turned the state into a family business. The corruption of the 1920s was six times that of the previous decade and fifteen times that of 1900–1909.",
            alt: "Official portrait of Augusto B. Leguía, president of Peru between 1919 and 1930"
          }
        }
      },
      {
        kind: "photo",
        src: "uploads/leguia-plaza-san-martin-1921.jpg",
        i18n: {
          es: {
            label: "Plaza San Martín · 1921",
            caption: "Construcción de la Plaza San Martín en Lima, 1921. Obra emblemática del Oncenio: financiada con deuda externa de Wall Street, ejecutada por la Foundation Company, con 'derecho' del 4% para el funcionario que aceleraba pagos.",
            alt: "Plaza San Martín de Lima en construcción en 1921 durante el Oncenio de Leguía"
          },
          en: {
            label: "Plaza San Martín · 1921",
            caption: "Construction of Plaza San Martín in Lima, 1921. Flagship work of the Oncenio: financed with Wall Street debt, executed by the Foundation Company, with a 4% 'right' for the officer who accelerated payments.",
            alt: "Lima's Plaza San Martín under construction in 1921 during the Oncenio of Leguía"
          }
        }
      },
      {
        kind: "photo",
        src: "uploads/leguia-saqueo-casa-1930.jpg",
        i18n: {
          es: {
            label: "Saqueo · 1930",
            caption: "Saqueo de la casa de Leguía en Lima, agosto de 1930. La población irrumpió en la mansión presidencial al día siguiente de la caída del régimen. Once años de Patria Nueva terminaron así. Tres años después, las audiencias del Senado de EE.UU. expusieron las cuentas del hijo del presidente.",
            alt: "Saqueo de la residencia de Augusto B. Leguía en Lima tras su caída en agosto de 1930"
          },
          en: {
            label: "Sacking · 1930",
            caption: "Sacking of Leguía's house in Lima, August 1930. Crowds broke into the presidential mansion the day after the regime fell. Eleven years of Patria Nueva ended like this. Three years later, the U.S. Senate hearings would expose the president's son's accounts.",
            alt: "Sacking of Augusto B. Leguía's residence in Lima after his fall in August 1930"
          }
        }
      }
    ]
  },
  {
    id: "talara-1968",
    year: 1968,
    era: "Militarismo",
    type: "Sobornos políticos",
    i18n: {
      es: {
        title: "La página 11, el contrabando militar y el golpe de Velasco",
        summary: [
          "La International Petroleum Company, una empresa que era en realidad una filial de la estadounidense Standard Oil, operó los yacimientos peruanos de La Brea y Pariñas durante medio siglo pagando regalías ínfimas: alrededor del 2% del valor del petróleo. Para comparar, Venezuela y México cobraban cerca del 50%. El Acta de Talara firmada en 1954 bajo Odría 'regularizó' esa situación tan ventajosa para la empresa.",
          "Catorce años después, el 13 de agosto de 1968, el funcionario peruano Carlos Loret de Mola anunció en televisión que faltaba una página del contrato firmado con IPC: la famosa 'página 11', donde se establecía el precio que la empresa pagaba por el petróleo. Real o fabricado, el escándalo le dio al general Velasco Alvarado la justificación para dar un golpe de Estado el 3 de octubre. Pero según Quiroz, el motivo verdadero fue otro: enterrar una investigación sobre contrabando que comprometía a la cúpula del propio ejército."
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
      en: {
        title: "Page 11, Military Smuggling and Velasco's Coup",
        summary: [
          "The International Petroleum Company, which was in fact a subsidiary of America's Standard Oil, operated the Peruvian oil fields of La Brea and Pariñas for half a century paying minimal royalties: around 2% of the value of the oil. For comparison, Venezuela and Mexico were charging close to 50%. The Acta de Talara, signed in 1954 under Odría, 'regularized' that highly favorable situation for the company.",
          "Fourteen years later, on 13 August 1968, the Peruvian official Carlos Loret de Mola announced on television that a page of the IPC contract was missing: the famous 'page 11', which established the price the company paid for the oil. Real or fabricated, the scandal gave general Velasco Alvarado the justification to stage a coup on 3 October. But according to Quiroz, the real motive was another: to bury a smuggling investigation that compromised the top brass of the army itself."
        ],
        extended: [
          "Before 'page 11' there is a larger scandal that Quiroz considers the true trigger of the coup: massive smuggling through Peruvian navy ships during Belaúnde's first government (1963-1968). In February 1968, Caretas magazine and then El Comercio uncovered the clandestine landings of the firm Ripsa S.A. on desert airstrips south of Lima. A House commission led by the aprista Héctor Vargas Haya received more than 500 pages of complaints. Vargas Haya calculated in his book 'Contrabando' (1976) that between 1963 and 1967 some 11.8 billion soles a year were lost to customs evasion and bribery, or about 440 million dollars a year. That was 14% or 15% of annual national income.",
          "The case of the BAP Callao exposed the depth of the system. That navy vessel made New York-Callao runs 'rented out' to private firms that used it to import contraband goods. In September 1965, merchandise worth 10.9 million soles and 44 million in evaded taxes was found in its holds. The former Minister of the Navy Florencio Texeira was prosecuted and convicted —an unprecedented sanction for a military officer. But the Minister of Hacienda Francisco Morales Bermúdez handed the Vargas Haya commission captured correspondence implicating a general (Italo Arbulú, former head of the Joint Command), a vice admiral (Luis Ponce), other generals, colonels and lieutenant colonels. The report by the army's inspector general —signed by commander Juan Velasco Alvarado— exonerated them all for 'lack of evidence'.",
          "'Page 11' must be read in this context, not apart from it. In May 1968, general Doig announced that the military command was lifting its historical veto on Haya de la Torre: a political pact to freeze the smuggling investigation, which was advancing dangerously. When that pact did not hold, Loret de Mola announced 'page 11' and handed the coup-plotting faction of the army the pretext it needed. On 3 October the tanks shut down Congress, occupied the Palace of Justice and —according to Vargas Haya himself— the army 'confiscated and ransacked the offices and documents of the parliamentary commission investigating the smuggling'. Velasco ruled until 1975. In 1970, the secret police destroyed the first edition of Vargas Haya's book before it could circulate. The book only appeared in 1976, already under Morales Bermúdez."
        ],
        facts: [
          { label: "IPC royalty paid",         value: "≈ 2% of production value" },
          { label: "Venezuela/Mexico comparable", value: "≈ 50%" },
          { label: "Rents lost 1963-67",       value: "≈ 14-15% of annual national income" },
          { label: "Immediate outcome",        value: "Coup of 3 October 1968" }
        ],
        actors: [
          "International Petroleum Company (subsidiary of Standard Oil)",
          "Carlos Loret de Mola (head of EPF, 13/8/1968 announcement)",
          "Fernando Belaúnde Terry (president, deposed)",
          "Héctor Vargas Haya (aprista deputy, reformer-pivot of Quiroz ch. 6)",
          "Florencio Texeira (former Minister of the Navy, sanctioned)",
          "Juan Velasco Alvarado (signed exoneration of generals, later coup leader)",
          "Francisco Morales Bermúdez (collaborating Minister of Hacienda)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 6 (Asaltos a la democracia).",
          "Vargas Haya, H. — Contrabando (1976, censored in 1970, published in 1976).",
          "Comisión de Diputados (1968) — More than 500 pages of complaints.",
          "Pinelo, A. — The Multinational Corporation as a Force in Latin American Politics."
        ],
        parallel: {
          headline: "Petroperú, the new Talara and looting by state means",
          period: "2018 — 2024",
          body: [
            "The clearest Talara parallel today is not a contract with a foreign company. It is the opposite: the ongoing bailout of Petroperú, the state oil company, which closed 2023 with accumulated losses of more than 1.5 billion dollars. The modernization of the Talara refinery, budgeted in 2008 at 1.5 billion dollars, ended up costing more than 6.5 billion by 2023. The cost overruns —the contract with Spain's Técnicas Reunidas, scope expansions, interest on delays, financial costs of the loans— were approved across successive governments without the Contraloría's audits ever catching up.",
            "What changes between 1954 and 2024 is not the logic but the direction. In 1954, a private foreign company captured the royalty system to pay less. In 2024, a state company piles up losses that the state covers with emergency decrees, while contracts with foreign suppliers preserve inflated margins. Block 192, which the state recovered when Pluspetrol withdrew, cannot find a profitable operator; the contract with China's CNPC and others have been questioned by the Contraloría. 'Page 11' is still the key document of the case —only now it is page 11 of the modernization contract, or of the CNPC agreement, or of the decree granting state guarantees to a bankrupt company."
          ],
          sources: [
            "Petroperú — Estados financieros 2018-2024.",
            "Contraloría General — Informes especiales sobre Refinería de Talara y Lote 192.",
            "OjoPúblico, Convoca — Series sobre Petroperú (2022-2024)."
          ]
        }
      }
    },
    media: [
      {
        kind: "photo",
        bgMode: "dark",
        src: "uploads/talara-refineria.jpg",
        i18n: {
          es: {
            label: "Refinería · Talara (hoy)",
            caption: "Refinería de Talara, Piura, fotografía de 2014 tomada por EITI (la iniciativa global de transparencia en industrias extractivas). Sobre estos mismos pozos operó la International Petroleum Company entre 1913 y 1968 pagando regalías del 2%, frente al 50% que cobraban Venezuela y México. La 'página once' detonó la expropiación; las instalaciones quedaron, los términos cambiaron.",
            alt: "Vista aérea de la refinería de Talara, Piura, en 2014, hoy operada por Petroperú"
          },
          en: {
            label: "Refinery · Talara (today)",
            caption: "Talara refinery, Piura, photographed in 2014 by EITI (the global transparency initiative for extractive industries). Over these same fields the International Petroleum Company operated between 1913 and 1968, paying royalties of 2% against the 50% charged by Venezuela and Mexico. 'Page eleven' triggered the expropriation; the facilities remained, the terms changed.",
            alt: "Aerial view of the Talara refinery, Piura, in 2014, today operated by Petroperú"
          }
        }
      },
      {
        kind: "document",
        bgMode: "paper",
        src: "uploads/talara-stamp-1936.jpg",
        i18n: {
          es: {
            label: "Talara · Estampilla 1936",
            caption: "Estampilla peruana de 1936 con la torre petrolera de Talara. Cuando se imprimió, la International Petroleum Company ya operaba los yacimientos peruanos pagando regalías del 2%. Treinta y dos años después, la 'página once' justificaría el golpe de Velasco.",
            alt: "Estampilla peruana de 1936 con la imagen de un pozo petrolero en Talara"
          },
          en: {
            label: "Talara · 1936 Stamp",
            caption: "Peruvian postage stamp from 1936 showing the Talara oil derrick. When it was printed, the International Petroleum Company was already operating the Peruvian oil fields paying 2% royalties. Thirty-two years later, 'page eleven' would justify the Velasco coup.",
            alt: "Peruvian postage stamp from 1936 with the image of an oil well in Talara"
          }
        }
      }
    ]
  },
  {
    id: "enci-1976",
    year: 1976,
    era: "Militarismo",
    type: "Fraude fiscal",
    i18n: {
      es: {
        title: "EPSA, Pescaperú y el docenio militar",
        summary: [
          "Los números de Quiroz para los años 1970-1979 son claros: la dictadura militar 'revolucionaria' (Velasco entre 1968 y 1975, Morales Bermúdez entre 1975 y 1980) llegó al 42% del gasto público y al 4.9% del PBI en corrupción —el porcentaje más alto del siglo XX peruano. La mecánica fue distinta a la de Leguía: no fueron comisiones sobre obras, sino ineficiencia masiva y captura de las nuevas empresas estatales.",
          "EPSA (alimentos), Pescaperú, Petroperú, Mineroperú, ECASA y muchas otras siglas controlaron sectores enteros de la economía sin auditoría real: el Congreso estaba cerrado y la prensa había sido expropiada en 1974. Cuando estalló el escándalo de EPSA en octubre de 1974, arrestaron a más de cien empleados y renunciaron dos ministros, pero las pérdidas ya las habían pagado los ciudadanos."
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
      en: {
        title: "EPSA, Pescaperú and the Military Twelve Years",
        summary: [
          "Quiroz's numbers for 1970-1979 are clear: the 'revolutionary' military dictatorship (Velasco from 1968 to 1975, Morales Bermúdez from 1975 to 1980) reached 42% of public spending and 4.9% of GDP in corruption —the highest percentage of Peru's 20th century. The mechanic was different from Leguía's: not commissions on public works, but massive inefficiency and capture of the new state companies.",
          "EPSA (food), Pescaperú, Petroperú, Mineroperú, ECASA and many other acronyms controlled entire sectors of the economy without real audit: Congress was closed and the press had been expropriated in 1974. When the EPSA scandal broke in October 1974, more than a hundred employees were arrested and two ministers resigned, but the losses had already been paid by citizens."
        ],
        extended: [
          "The 1968 military coup closed Congress. The Executive assumed by decree all legislative and judicial power. It reorganized the Supreme Court with an unconstitutional law that allowed the government itself to appoint the judges. And in 1974 it expropriated all mass media. With no Congress, no free press and judges under control, denouncing corruption was practically impossible. Quiroz summed it up: 'breaking scandals in these conditions was limited by the dictatorial control of the Judiciary and the media'. The idea of 'esprit de corps' within the army kept any officer from denouncing another.",
          "The EPSA case showed how state fraud worked. The agency imported staples (wheat, oil, powdered milk) from firms like Cargill, Continental and Bunge, paying markups of 15% to 25%. Commissions of 5% to 8% went to accounts in Panama or Miami. At the same time, the state sold those foods to consumers below import cost so they looked cheap. The gap was covered by printing money, which fueled inflation. Minister of Commerce Luis Barandiarán had to resign; general Valdez Angulo, Minister of Agriculture, was jailed but his case ended dismissed because technically it was hard to separate the fraud from a miscalculated subsidy. The most scandalous case was that of general Javier Tantaleán Vanini at Pescaperú: he spent company funds on private jets, soccer teams and assorted luxuries. The losses were covered with more debt.",
          "The other great chapter is military corruption in arms purchases. Quiroz documents that the Armed Forces' unlimited power 'substantially increased corruption'. The official report on the purchase of Soviet tanks at soft rates 'suspiciously was never published'. Protectionist policy, instead of curbing smuggling, expanded it: cars, appliances and color televisions came in illegally at a rising pace. When Morales Bermúdez overthrew Velasco in August 1975, he jailed Tantaleán, Enrique León Velarde and the 'altecos' —Velasco's inner circle— and seized their accounts. But the 1979 Constitution that was drafted afterward kept significant defects: it allowed the president to issue economic decrees at will, suspend guarantees for renewable 60-day periods, and appoint Supreme Court judges. Quiroz wrote that those defects 'undermined the checks that would be crucial for curbing corruption from 1980 onward'."
        ],
        facts: [
          { label: "Corruption / GDP 1970-79", value: "≈ 4.9% (20th-century record)" },
          { label: "Corruption / spending 1970-79", value: "≈ 42% of public spending" },
          { label: "EPSA case",                value: "+100 arrested, 2 ministers resign (1974)" },
          { label: "Key state companies",      value: "EPSA, Pescaperú, Petroperú, Mineroperú, ECASA" }
        ],
        actors: [
          "Juan Velasco Alvarado (president 1968-1975)",
          "Francisco Morales Bermúdez (president 1975-1980)",
          "General Javier Tantaleán Vanini (Pescaperú, 'La Misión')",
          "Enrique León Velarde (alteco, vice minister of the Interior 1971)",
          "Luis Barandiarán (Minister of Commerce, EPSA)",
          "General Enrique Valdez Angulo (Minister of Agriculture, EPSA)",
          "Héctor Vargas Haya (book Contrabando censored in 1970)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 6 ('Revolución' militar).",
          "Vargas Haya, H. — Contrabando (1976) and Yo acuso (1980).",
          "Cotler, J. — Clases, Estado y nación en el Perú.",
          "Thorp, R. — Economic Management and Economic Development in Peru and Colombia."
        ],
        parallel: {
          headline: "Qali Warma, Sedapal and the capture of the new state agencies",
          period: "2018 — 2024",
          body: [
            "The twelve years of military government showed that every state company without real audit operates like the colonial corregidor: the officer exploits his control of the money flow. The Qali Warma program (school meals for poor children), created in 2012, managed a budget of 2 billion soles in 2024. For years it has accumulated complaints over markup contracts with suppliers, spoiled food delivered to children, and in 2024 the Defensoría del Pueblo reported food poisonings in at least seven regions from program products.",
            "Sedapal, Lima's state water and sewage company, accumulated more than twenty investigations between 2018 and 2024 for cost overruns in pipeline contracts, expansion works and consultancies. The Contraloría found in 2023 that 65% of direct-award selections had 'questionable reasons' to skip public bidding. The Empresa Nacional de Puertos (Enapu), Sima, Sedam Huancayo, Electro Ucayali: the pattern repeats. The budget grows, the payroll grows, the audits arrive late. In 2024 the Contraloría reported that more than 10,000 public officers had administrative cases pending since 2009. Velasco would have recognized the design: a state company without visible audit is a business under a national flag."
          ],
          sources: [
            "Defensoría del Pueblo — Informes Qali Warma 2018-2024.",
            "Contraloría General de la República — Reportes anuales 2019-2024.",
            "OjoPúblico, Convoca — Series sobre Sedapal, Enapu, Qali Warma."
          ]
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/enci-velasco-1971.jpg",
        i18n: {
          es: {
            label: "Velasco · 1971",
            caption: "Juan Velasco Alvarado (1909–1977), presidente del Gobierno Revolucionario de la Fuerza Armada entre 1968 y 1975. Cerró el Congreso, expropió la prensa y nacionalizó la economía. La corrupción del docenio militar alcanzó el 42% del gasto público — el porcentaje más alto del siglo XX peruano.",
            alt: "Retrato oficial del general Juan Velasco Alvarado en 1971, presidente del Gobierno Revolucionario peruano"
          },
          en: {
            label: "Velasco · 1971",
            caption: "Juan Velasco Alvarado (1909–1977), president of the Gobierno Revolucionario de la Fuerza Armada between 1968 and 1975. He closed Congress, expropriated the press and nationalized the economy. Corruption during the military twelve years reached 42% of public spending — the highest percentage of Peru's 20th century.",
            alt: "Official portrait of general Juan Velasco Alvarado in 1971, president of the Peruvian Revolutionary Government"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/enci-tantalean-vanini.jpg",
        i18n: {
          es: {
            label: "Tantaleán Vanini · Pescaperú",
            caption: "Gral. Javier Tantaleán Vanini, jefe de Pescaperú y miembro del círculo de Velasco. Gastó fondos de la empresa estatal en jets privados, un equipo de fútbol (Defensor Lima) y lujos personales. El caso paradigmático de la captura del Estado bajo el docenio militar: una empresa pública convertida en cuenta corriente del general que la presidía.",
            alt: "Retrato del general Javier Tantaleán Vanini, jefe de Pescaperú durante el gobierno militar peruano"
          },
          en: {
            label: "Tantaleán Vanini · Pescaperú",
            caption: "Gen. Javier Tantaleán Vanini, head of Pescaperú and member of Velasco's circle. He spent state-company funds on private jets, a soccer team (Defensor Lima) and personal luxuries. The paradigmatic case of state capture under the military twelve years: a public company turned into the checking account of the general who chaired it.",
            alt: "Portrait of general Javier Tantaleán Vanini, head of Pescaperú during the Peruvian military government"
          }
        }
      }
    ]
  },
  {
    id: "primer-garcia-1988",
    year: 1988,
    era: "Transición democrática",
    type: "Sobornos políticos",
    i18n: {
      es: {
        title: "BCCI, Mirage y Mantilla: el primer aprismo en Hacienda",
        summary: [
          "Alan García llegó a la presidencia en julio de 1985 con 36 años, el respaldo entusiasta del APRA —que ganaba el Ejecutivo por primera vez en su historia— y la promesa de 'salvar al Perú'. Cinco años después, dejaba el cargo con una inflación acumulada de más de un millón por ciento, la deuda externa en default, una guerra interna descontrolada y una lista de investigaciones en su contra que iban a tardar tres décadas en cerrarse.",
          "Los expedientes principales fueron tres: el caso BCCI (un soborno de 3 millones de dólares por depositar reservas del Banco Central en un banco de Panamá), los aviones Mirage 2000 negociados con el traficante de armas Abdul-Rahman El-Assir, y la red de financiamiento partidario dirigida por su ministro del Interior Agustín Mantilla, con 6 millones de dólares en cuentas en las Islas Vírgenes a través de un proveedor israelí de armas."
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
            "Los casos del primer García (1985-1990) y los del segundo (2006-2011) están separados por una década, pero comparten la misma estructura. Tres elementos se repiten: financiamiento partidario por canales opacos (BCCI / Odebrecht), comisiones sobre compras militares o de infraestructura (Mirage / Interoceánica), y operadores intermedios que centralizan los pagos (Mantilla / Nava). La diferencia es que los documentos de Lava Jato vinieron del propio sistema judicial brasileño bajo acuerdos formales; los del primer García llegaron fragmentariamente desde fuentes estadounidenses, italianas y suizas. El sistema sobrevivió tres décadas; el político no. Eso es lo que Quiroz subrayó al cerrar su libro: la corrupción persiste 'porque está ligada a una tradición política e institucional con un Ejecutivo demasiado fuerte que mina los contrapesos necesarios'."
          ],
          sources: [
            "Procuraduría Ad Hoc del caso Lava Jato — Declaraciones de Jorge Barata (2017-2019).",
            "Sentencia y resoluciones sobre el caso Nava-García (2019-2024).",
            "Convoca, IDL-Reporteros — Series sobre Lava Jato Perú 2017-2024."
          ]
        }
      },
      en: {
        title: "BCCI, Mirage and Mantilla: the First Aprismo at the Treasury",
        summary: [
          "Alan García reached the presidency in July 1985 at 36 years old, with the enthusiastic backing of the APRA —winning the Executive for the first time in its history— and a promise to 'save Peru'. Five years later, he left office with accumulated inflation above one million percent, the external debt in default, an out-of-control internal war, and a list of investigations against him that would take three decades to close.",
          "The main files were three: the BCCI case (a 3-million-dollar bribe for depositing Central Bank reserves in a Panamanian bank), the Mirage 2000 fighter jets negotiated with the arms trafficker Abdul-Rahman El-Assir, and the party financing network run by his Minister of the Interior Agustín Mantilla, with 6 million dollars in British Virgin Islands accounts via an Israeli arms supplier."
        ],
        extended: [
          "The 1985-1990 aprista government combined two strategies. On one hand, an economic policy outside the textbooks: Peru would only pay 10% of its exports as foreign debt, there would be multiple controlled exchange rates, cross subsidies, and a state monopoly on dollar purchases. On the other hand, a system of favors for a closed group of businessmen known as 'the twelve apostles'. The strategy worked for two years: GDP grew 9.5% in 1986 and 6.9% in 1987. Then it collapsed. Inflation, which had been at 60% a year, rose to more than 7,000% by 1990. Before the collapse, the system produced corruption cases that would take decades to investigate.",
          "The BCCI case was the most documented internationally. The Bank of Credit and Commerce International was a bank headquartered in Pakistan with operations in Panama. Between 1985 and 1986, the Banco Central de Reserva of Peru deposited 250 million dollars in that Panamanian bank. When BCCI was shut down in July 1991 in fourteen countries simultaneously for laundering and fraud, Manhattan prosecutor Robert Morgenthau investigated the Peruvian operations. On 1 August 1991 he reported that the BCR's president (Leonel Figueroa) and general manager (Héctor Neyra) had received 3 million dollars in bribes in two offshore accounts for arranging the deposit. Morgenthau said García knew and had approved the transactions. The first Peruvian criminal court dismissed the case in 1991 —the judges had been appointed during García's own government or had strong APRA ties. Fujimori's self-coup of 5 April 1992 closed the pending appeals.",
          "The Mirage case followed a parallel path. Prosecutors documented García's meetings with the arms trafficker Abderraman El-Assir over the purchase of fourteen Mirage 2000 jets from France that Peru never actually used. The overcost, compared with what Peru could have recovered by reselling them, was around 300 million dollars. The case of the Lima electric train added another 7 million dollars to a Barclays Bank account in Grand Cayman in the name of García's friend Alfredo Zanatti, according to the testimony of Italian prosecutor Vittorio Paraggio in 1993. The Mantilla case closed the picture. Agustín Mantilla, Minister of the Interior between 1987 and 1990, was filmed in March 2000 receiving 30,000 dollars from Vladimiro Montesinos to finance the weakened aprista campaign. Two British Virgin Islands companies in Mantilla's and his brother's names moved more than 6 million dollars through a UBS branch in Miami; the money had originally been deposited from Israel's Discount Bank in 1990, the preferred bank of the arms trafficker Zvi Sudit. García denied any connection. In exile he wrote a self-defensive book titled 'El mundo de Maquiavelo'. The Peruvian cases against him were dismissed for prescription or by favorable IACHR rulings. When García returned to the presidency between 2006 and 2011, the old files were already shelved. The new ones —Petroaudios, Caso Construir, Lava Jato— were just opening."
        ],
        facts: [
          { label: "BCCI bribes",           value: "USD 3 million (Figueroa-Neyra) on a 250 million deposit" },
          { label: "Mirage overcost",       value: "≈ USD 300 million (prosecutor estimate)" },
          { label: "Lima electric train",   value: "USD 7 million to Barclays Grand Cayman account" },
          { label: "Mantilla / Sudit accounts", value: "USD 6 million in British Virgin Islands (UBS Miami)" }
        ],
        actors: [
          "Alan García (president, 1985-1990)",
          "Agustín Mantilla (Minister of the Interior, 1987-1990)",
          "Leonel Figueroa and Héctor Neyra (BCR, bribed by BCCI)",
          "Abderraman El-Assir (arms trafficker, Mirage case)",
          "Alfredo Zanatti (García's friend, Grand Cayman account)",
          "Robert Morgenthau (Manhattan DA, BCCI denunciation 1991)",
          "Fernando Olivera (chair of the Comisión Olivera, 1990-1991)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 6 (Los medios de Alan García).",
          "Comisión Olivera del Congreso — Informe sobre Mirage y BCCI (1991).",
          "Paraggio, V. — Statement as Italian prosecutor on Tralima (Lima, November 1993).",
          "Morgenthau, R. — Hearings on the BCCI case in the U.S. Senate (1991-1992)."
        ],
        parallel: {
          headline: "Lava Jato confirms García: Odebrecht's Caja 2 and campaign payments",
          period: "2017 — 2024",
          body: [
            "When Odebrecht executives began confessing in 2016 and 2017 to payments to Peruvian officials between 2005 and 2014, García's name surfaced again. Jorge Barata testified that there had been payments to García's 2006 presidential campaign through Luis Nava, his chief of staff. The Public Prosecutor's Office opened a money-laundering investigation in 2017. In April 2019, when police arrived at his home in Miraflores with an arrest warrant, García shot himself. The autopsy confirmed suicide.",
            "The cases of the first García (1985-1990) and the second (2006-2011) are separated by a decade but share the same structure. Three elements recur: party financing through opaque channels (BCCI / Odebrecht), commissions on military or infrastructure purchases (Mirage / Interoceánica), and intermediate operators who centralize the payments (Mantilla / Nava). The difference is that the Lava Jato documents came from the Brazilian judiciary itself under formal agreements; those of the first García arrived in fragments from American, Italian and Swiss sources. The system survived three decades; the politician did not. That is what Quiroz emphasized in closing his book: corruption persists 'because it is bound to a political and institutional tradition with an Executive that is too strong and undermines the necessary checks'."
          ],
          sources: [
            "Procuraduría Ad Hoc del caso Lava Jato — Statements by Jorge Barata (2017-2019).",
            "Sentence and rulings on the Nava-García case (2019-2024).",
            "Convoca, IDL-Reporteros — Series on Lava Jato Peru 2017-2024."
          ]
        }
      }
    },
    inline: {
      kind: "photo",
      bgMode: "light",
      src: "uploads/primer-garcia-cinco-millones-intis.jpg",
      i18n: {
        es: {
          label: "5 000 000 intis · 1991",
          caption: "Billete de 5 millones de intis emitido en 1991. La hiperinflación del primer aprismo borró la moneda: en cinco años, la inflación acumulada superó el millón por ciento. Cada uno de estos billetes valía menos que el papel en el que se imprimía.",
          alt: "Billete peruano de 5 millones de intis emitido en 1991 durante la hiperinflación del primer gobierno aprista"
        },
        en: {
          label: "5,000,000 intis · 1991",
          caption: "A 5-million-inti banknote issued in 1991. The hyperinflation of the first aprismo erased the currency: in five years, accumulated inflation surpassed one million percent. Each of these banknotes was worth less than the paper it was printed on.",
          alt: "Peruvian 5-million-inti banknote issued in 1991 during the hyperinflation of the first aprista government"
        }
      }
    },
    media: [
      {
        kind: "photo",
        src: "uploads/primer-garcia-moncloa-1987.jpg",
        i18n: {
          es: {
            label: "Alan García · Moncloa · 1987",
            caption: "Alan García con Felipe González en el Palacio de la Moncloa, 30 de enero de 1987. Año y medio antes del estallido del caso BCCI, García recorría capitales europeas presentándose como el líder joven del 'no pago' de la deuda externa. Llegó a los 36 años prometiendo 'salvar al Perú'; dejó el país con un millón por ciento de inflación acumulada y tres procesos abiertos: BCCI, Mirage y Mantilla.",
            alt: "Alan García abrazando al presidente español Felipe González en el Palacio de la Moncloa, 30 de enero de 1987, durante el primer gobierno aprista"
          },
          en: {
            label: "Alan García · Moncloa · 1987",
            caption: "Alan García with Felipe González at the Palacio de la Moncloa, 30 January 1987. A year and a half before the BCCI case broke, García toured European capitals presenting himself as the young leader of the 'non-payment' of the foreign debt. He arrived at 36 promising to 'save Peru'; he left the country with a million percent of accumulated inflation and three open cases: BCCI, Mirage and Mantilla.",
            alt: "Alan García embracing Spanish president Felipe González at the Palacio de la Moncloa on 30 January 1987, during the first aprista government"
          }
        }
      },
      {
        kind: "poster",
        bgMode: "light",
        src: "uploads/primer-garcia-millon-intis-1990.jpg",
        i18n: {
          es: {
            label: "1 000 000 intis · 1990",
            caption: "Billete de un millón de intis (1990). La inflación de los años 1985–1990 fue, según Quiroz, una de las dos peores del siglo XX peruano. La moneda 'inti' fue reemplazada por el 'nuevo sol' al año siguiente.",
            alt: "Billete peruano de un millón de intis de 1990, símbolo de la hiperinflación del primer gobierno de Alan García"
          },
          en: {
            label: "1,000,000 intis · 1990",
            caption: "A one-million-inti banknote (1990). The inflation of 1985–1990 was, according to Quiroz, one of the two worst of Peru's 20th century. The 'inti' currency was replaced by the 'nuevo sol' the following year.",
            alt: "Peruvian one-million-inti banknote from 1990, a symbol of the hyperinflation of Alan García's first government"
          }
        }
      }
    ]
  },
  {
    id: "autogolpe-1992",
    year: 1992,
    era: "Transición democrática",
    type: "Captura del Estado",
    i18n: {
      es: {
        title: "Autogolpe del 5 de abril y la captura del Estado",
        summary: [
          "El autogolpe del 5 de abril de 1992 no fue solo una crisis institucional. Fue el acto legal que habilitó la red de corrupción más grande y mejor documentada de la historia republicana. Fujimori disolvió el Congreso, intervino el Poder Judicial y le entregó al SIN —Servicio de Inteligencia Nacional— el manejo diario del Estado. Sin contrapesos, sin fiscalía, sin prensa libre y sin Congreso, el camino quedó abierto.",
          "Entre 1992 y el año 2000, el círculo de Fujimori desvió aproximadamente 404 millones de dólares; su asesor Vladimiro Montesinos acumuló otros 246 millones en cuentas en Suiza y paraísos fiscales. Las cifras que Quiroz reconstruyó: el 50% del gasto público perdido en corrupción, 4.5% del PBI, entre 14,000 y 20,000 millones de dólares de costo medio anual. El régimen no cayó por presión institucional: cayó porque Montesinos grababa todas sus reuniones como póliza personal —los 2,300 'vladivideos'— y uno de ellos se filtró el 14 de septiembre del 2000."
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
      en: {
        title: "The Self-Coup of April 5 and the Capture of the State",
        summary: [
          "The self-coup of 5 April 1992 was not merely an institutional crisis. It was the legal act that enabled the largest and best-documented corruption network in republican history. Fujimori dissolved Congress, intervened in the Judiciary and handed the SIN —Servicio de Inteligencia Nacional— the day-to-day running of the state. With no checks, no prosecutor, no free press and no Congress, the way was clear.",
          "Between 1992 and 2000, Fujimori's inner circle diverted approximately 404 million dollars; his adviser Vladimiro Montesinos accumulated another 246 million in accounts in Switzerland and other tax havens. The figures Quiroz reconstructed: 50% of public spending lost to corruption, 4.5% of GDP, between 14 and 20 billion dollars in mean annual cost. The regime did not fall to institutional pressure: it fell because Montesinos was filming all his meetings as personal insurance —the 2,300 'vladivideos'— and one of them leaked on 14 September 2000."
        ],
        extended: [
          "The self-coup was planned at army headquarters. General José Valdivia (commander of the Lima Military Region) and colonel Alberto Pinto Cárdenas (head of army intelligence) carried out the demonstrations of force on the night of Sunday 5 April while Fujimori broadcast a recorded message on television. The military commanders of other regions were summoned to Lima that same night, as a precaution against a counter-coup. Congress was closed indefinitely; the Judiciary was intervened for more than twenty days; the headquarters of the main media were occupied for almost two days. And the files of the Palace of Justice and the Public Prosecutor's Office —which contained information on cases from the first García government and the previous military regime— were confiscated and taken to a secret location where 'they never reappeared'.",
          "The immediate trigger was Susana Higuchi. Days before the coup, the president's wife had publicly denounced her own brothers-in-law Rosa, Pedro and Santiago Fujimori for irregularities in the handling of Japanese donations. After the coup, Higuchi —according to Quiroz— was 'virtually a prisoner in the presidential palace' while Fujimori declared her mentally unstable. The family NGOs that her complaint exposed (called APENKAI and AKEN) channeled over the next ten years some 100 million dollars in Japanese and local donations. Of that money, only 10% reached the original recipients. Fujimori later assembled the family apparatus: his brother-in-law Aritomi as ambassador in Tokyo using diplomatic immunity to move money, the children educated in the United States with at least 460,000 dollars in unexplained cash, and his siblings running the local network.",
          "What came between April 1992 and November 2000 was the systematic operation of the parallel system. About 250 unconstitutional decrees signed; some 1,600 people implicated in the corruption networks; around 404 million dollars diverted directly by Fujimori's circle (his documented official income was 1 million = 0.3% of the total); some 246 million dollars linked to Montesinos found in accounts in Switzerland and other tax havens. Quiroz's overall calculation for the ten years: mean annual cost between 14 and 20 billion dollars (including foreign investment Peru lost due to its damaged reputation); 50% of government spending; 4.5% of GDP. The 1993 Constitution, drafted by an assembly of 80 representatives elected in a single national district, strengthened the Executive, weakened Congress and allowed re-election. The regime did not fall to institutional pressure. It fell because Montesinos kept videos of his own operations —the 2,300 'vladivideos'— and one leaked on 14 September 2000."
        ],
        facts: [
          { label: "Self-coup date",            value: "5 April 1992" },
          { label: "Unconstitutional decrees",  value: "≈ 250 (1992-2000)" },
          { label: "Mean annual cost",          value: "USD 14 — 20 billion (Quiroz)" },
          { label: "% public spending lost to corruption", value: "≈ 50% (table A.6)" }
        ],
        actors: [
          "Alberto Fujimori (president, 1990-2000)",
          "Vladimiro Montesinos (presidential adviser, de facto head of the SIN)",
          "General Nicolás Hermoza Ríos (Army Commander, 1991-1998)",
          "General José Valdivia (II Military Region, executor of the self-coup)",
          "Colonel Alberto Pinto Cárdenas (military intelligence)",
          "Susana Higuchi (trigger denouncer, virtual prisoner)",
          "Fujimori family: Aritomi, Rosa, Pedro, Santiago, Juana Fujimori"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 7 (Conspiraciones corruptas).",
          "Comisión de la Verdad y la Reconciliación — Informe Final (2003), vol. III.",
          "Procuraduría Ad Hoc Anticorrupción — Expedientes 001-2001 a 2300-2010.",
          "Bowen, S. y Holligan, J. — El espía imperfecto."
        ],
        parallel: {
          headline: "Pedro Castillo's failed self-coup (7/12/2022)",
          period: "2022",
          body: [
            "Fujimori's recorded broadcast on 5 April 1992 had behind it months of planning, coordinated military commands, judges already named for the next day and decrees ready. Pedro Castillo's recorded broadcast on 7 December 2022, announcing the dissolution of Congress, was exactly the opposite: an improvised act hours away from his third vacancy motion, with no military backing and not a single institutional ally. The military commanders and the police high command refused to obey the order. The president's own cabinet abandoned him. Castillo was arrested four hours later by his own security detail while trying to take refuge in the Mexican embassy.",
            "The parallel matters precisely because it shows the difference. The 1992 self-coup worked because society was exhausted by terrorism, the military was willing, the media were capturable, and the institutional structure —judges appointed by the Executive under the 1979 Constitution— was fragile. In 2022 none of those conditions existed: there is no Shining Path to justify exceptions, the military carries 30 years of processing its political role after the CVR, the media are harder to capture, and the Junta Nacional de Justicia (created in 2019) limits Executive control over judges. Quiroz died in 2013 without seeing this outcome, but his thesis was confirmed: institutions learn to defend themselves once they have been hurt enough. What they have not yet learned to defend themselves against is public office as personal business, the other flank of Peruvian corruption, which remains almost intact."
          ],
          sources: [
            "Fiscalía de la Nación — Acusación contra Pedro Castillo por rebelión, 2023.",
            "Comisión Permanente del Congreso — Resolución de vacancia 7/12/2022.",
            "Junta Nacional de Justicia — Ley 30916 (February 2019)."
          ]
        }
      }
    },
    inline: {
      kind: "photo",
      src: "uploads/autogolpe-congreso-edificio.jpg",
      i18n: {
        es: {
          label: "Congreso de la República",
          caption: "El Palacio del Congreso de la República, Lima. La madrugada del 5 de abril de 1992 los tanques rodearon este edificio mientras Fujimori anunciaba la disolución por cadena nacional. Bajo la 'emergencia', el SIN tomó el manejo diario del Estado.",
          alt: "Edificio del Palacio del Congreso de la República del Perú en Lima"
        },
        en: {
          label: "Congress of the Republic",
          caption: "The Palace of Congress of the Republic, Lima. In the early hours of 5 April 1992 tanks surrounded this building while Fujimori announced the dissolution over national broadcast. Under the 'emergency', the SIN took over the day-to-day running of the state.",
          alt: "Building of the Palace of Congress of the Republic of Peru in Lima"
        }
      }
    },
    media: [
      {
        kind: "portrait",
        src: "uploads/autogolpe-fujimori-retrato.jpg",
        i18n: {
          es: {
            label: "A. Fujimori",
            caption: "Alberto Fujimori, presidente del Perú 1990–2000. El 5 de abril de 1992 disolvió el Congreso, intervino el Poder Judicial y entregó el manejo del Estado al SIN de Montesinos. Diez años después, los Vladivideos mostrarían el resultado.",
            alt: "Retrato del presidente Alberto Fujimori del Perú"
          },
          en: {
            label: "A. Fujimori",
            caption: "Alberto Fujimori, president of Peru 1990–2000. On 5 April 1992 he dissolved Congress, intervened in the Judiciary and handed the running of the state to Montesinos's SIN. Ten years later, the Vladivideos would show the result.",
            alt: "Portrait of president Alberto Fujimori of Peru"
          }
        }
      },
      {
        kind: "document",
        bgMode: "paper",
        src: "uploads/autogolpe-el-peruano-1976.png",
        i18n: {
          es: {
            label: "El Peruano · gazette",
            caption: "Diario oficial El Peruano (1976). El Decreto Ley 25418 del 6 de abril de 1992 —'gobierno de emergencia y reconstrucción nacional'— fue publicado en este diario al día siguiente del autogolpe. Toda la arquitectura constitucional del Perú quedó suspendida en un boletín.",
            alt: "Portada del diario oficial El Peruano usado como ejemplo de gaceta gubernamental peruana"
          },
          en: {
            label: "El Peruano · gazette",
            caption: "Official gazette El Peruano (1976). Decree-Law 25418 of 6 April 1992 —'emergency and national reconstruction government'— was published in this gazette the day after the self-coup. The entire constitutional architecture of Peru was suspended in a bulletin.",
            alt: "Front page of the official gazette El Peruano used as an example of a Peruvian government bulletin"
          }
        }
      }
    ]
  },
  {
    id: "vladivideos-2000",
    year: 2000,
    era: "Transición democrática",
    type: "Sobornos políticos",
    i18n: {
      es: {
        title: "Los Vladivideos y la caída cinematográfica",
        summary: [
          "Vladimiro Montesinos grababa todas sus reuniones en una sala del SIN con cámaras ocultas, como póliza personal contra una traición. El 14 de septiembre del año 2000, uno de esos videos —el congresista Alberto Kouri recibiendo 15,000 dólares para cambiar de bancada— salió al aire por el canal de cable Canal N. El régimen no cayó: explotó. En sesenta y cinco días, Fujimori renunció a la presidencia por fax desde Tokio y Montesinos estaba huyendo del país.",
          "El archivo final, recuperado en operaciones sucesivas, incluyó cerca de 2,300 videos analizados por el Congreso y otros 700 bajo investigación judicial. Documentaron la compra de magistrados (la fiscal Blanca Nélida Colán, el juez supremo Alejandro Rodríguez Medrano), de dueños de canales de televisión (los Crousillat, Schütz, los hermanos Winter, Delgado Parker, Calmell del Solar) y de 54 congresistas oficialistas y tránsfugas."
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
      en: {
        title: "The Vladivideos and the Cinematic Fall",
        summary: [
          "Vladimiro Montesinos filmed all his meetings in an SIN room with hidden cameras, as personal insurance against betrayal. On 14 September 2000, one of those tapes —congressman Alberto Kouri receiving 15,000 dollars to switch parties— went on air on the cable channel Canal N. The regime did not fall: it exploded. In sixty-five days, Fujimori resigned the presidency by fax from Tokyo and Montesinos was fleeing the country.",
          "The final archive, recovered in successive operations, included about 2,300 videos analyzed by Congress and another 700 under judicial investigation. They documented the purchase of magistrates (prosecutor Blanca Nélida Colán, supreme court judge Alejandro Rodríguez Medrano), of television channel owners (the Crousillats, Schütz, the Winter brothers, Delgado Parker, Calmell del Solar) and of 54 government-aligned and turncoat congressmembers."
        ],
        extended: [
          "The bribes documented by the Vladivideos touched practically every institution of the state. Magistrates: prosecutor-general Blanca Nélida Colán systematically shelved all accusations against Montesinos for ten years; supreme court judge Alejandro Rodríguez Medrano summoned other judges to the SIN to issue rulings under the adviser's instructions; about fifty judges from superior and provincial courts collaborated with the network. Electoral bodies: José Portillo (head of ONPE) and Alipio Montes de Oca (head of JNE) visited Montesinos at the SIN regularly. Congress: monthly payments of 10,000 to 20,000 dollars to government-aligned parliamentarians. Congressman Alberto Kouri and other turncoats, after the 2000 elections, were paid 60,000 dollars to switch parties.",
          "The most extensive chapter was the media. The Crousillats (father and son, owners of América Televisión, channel 4) received some 600,000 dollars a month from 1997, with debt refinancing at Banco Wiese and payments through the Caja de Pensiones Militar Policial. Ernesto Schütz (Panamericana TV, channel 5) negotiated on video more than 12 million dollars and settled for 9. The brothers Samuel and Mendel Winter took over channel 2 in 1996, after the persecution of Baruch Ivcher, whom the government stripped of Peruvian citizenship. Genaro Delgado Parker (channel 13) promised to fire journalist César Hildebrandt. The 'little school of the SIN' —filmed meetings in which Montesinos and the military strategists gave editorial instructions to the channel owners— operated as a parallel central newsroom.",
          "The money came mostly from military procurement. Three groups operated: W21 Intertechnique (Venero and Duthurburu, 473 million dollars), Sutex/SEP International (Sudit and Stone, 248 million), and the Chinese suppliers of Joy Way (120 million). The commission system was standard: 15% for the intermediary agents and an additional 15% for Montesinos, which he split with his military and political partners. The Caja de Pensiones Militar Policial lost some 500 million dollars between 1992 and 1999 through fictitious sales of overvalued real estate to the pension fund itself. The 'Vaticano' case (the drug trafficker Demetrio Chávez Peñaherrera, 1991-1993) documented payments of 50,000 dollars a month to allow drug flights from the upper Huallaga to pass. The 174 kilos of cocaine found on the presidential plane in May 1996 and the 162 kilos on the BAP Matarani revealed that the SIN was also operating drug exports. All of it survived because Montesinos was filming it. The control system he invented to protect himself was also what brought him down."
        ],
        facts: [
          { label: "Videos analyzed",       value: "≈ 2,300 (Congress) + 700 (judicial)" },
          { label: "Persons prosecuted",    value: "≈ 1,250 (as of July 2003)" },
          { label: "Money seized",          value: "USD 225 million (plus 1 billion in process)" },
          { label: "Montesinos convictions", value: "+30 counts, 25 years in prison (as of 2010)" }
        ],
        actors: [
          "Vladimiro Montesinos (presidential adviser, de facto head of the SIN)",
          "Matilde Pinchi Pinchi (assistant, effective collaborator)",
          "Alberto Kouri (congressman of the first public vladivideo)",
          "Luis Iberico and Canal N (the leak chain)",
          "Crousillat, Schütz, Winter, Delgado Parker (bribed media moguls)",
          "Blanca Nélida Colán (colluding prosecutor-general)",
          "José Ugaz (anticorruption procurador of the transition)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, ch. 7 (Redes de corrupción).",
          "Procuraduría Ad Hoc Anticorrupción — Expedientes 001-2001 a 2300-2010.",
          "Bowen, S. y Holligan, J. — El espía imperfecto.",
          "Skylight Pictures — State of Fear (documentary with original Vladivideos)."
        ],
        parallel: {
          headline: "Cuellos Blancos del Puerto and the new 'vladivideos'",
          period: "2018 — 2024",
          body: [
            "The difference between 2000 and 2024 is only the medium: what Montesinos filmed on VHS is now recorded on cellphones and forwarded by WhatsApp. But the documentary logic is exactly the same. The audio of the 'Cuellos Blancos del Puerto' case (July 2018) caught CNM counselor César Hinostroza negotiating promotions, verdicts and favors with a supreme court judge and a group of prosecutors. The 'Sarratea audios' (2022) captured in real time the pre-distribution of contracts at the Breña house Pedro Castillo used as a parallel cabinet. The audio of the 'Mochasueldos' case (2022-2024) shows congresswoman María Cordero Jon Tay demanding part of her staff's salaries.",
            "The political difference does matter. In 2000, the regime collapsed in 65 days after the first vladivideo. In 2018-2024, the audio leads to individual convictions, but the institutional system keeps running much as before. Prosecutor Colán was replaced, but the prosecutors-general that followed —Patricia Benavides, Juan Carlos Villena, Delia Espinoza— have all been questioned for political capture. The Junta Nacional de Justicia, created in 2019 to replace the CNM, faces in 2024 a congressional attempt to disqualify it. As Quiroz warned at the close of his book: 'anticorruption gains can become permanent, or be swept away once more by powerful interests that remain alive'. Twenty-four years later, the scale still tilts back and forth."
          ],
          sources: [
            "IDL-Reporteros — Audios CNM (July 2018) and Mochasueldos (2022-2024).",
            "Fiscalía de la Nación — Carpetas fiscales caso Cuellos Blancos del Puerto y Mochasueldos.",
            "Junta Nacional de Justicia — Informes y resoluciones 2019-2024."
          ]
        }
      }
    },
    media: [
      {
        kind: "document",
        bgMode: "paper",
        src: "uploads/vladivideos-plan-verde.jpg",
        i18n: {
          es: {
            label: "Plan Verde · 1989",
            caption: "Fragmento del 'Plan Verde', informe de inteligencia militar de 1989 que diseñó el golpe que finalmente operaron Fujimori y Montesinos en 1992. La hoja de coordinación final muestra que el SIN era el cerebro: el presidente, la cara.",
            alt: "Documento del Plan Verde, hoja de coordinación de inteligencia militar peruana de 1989"
          },
          en: {
            label: "Plan Verde · 1989",
            caption: "Fragment of the 'Plan Verde', a 1989 military intelligence report that designed the coup Fujimori and Montesinos eventually executed in 1992. The final coordination sheet shows that the SIN was the brain: the president, the face.",
            alt: "Document from Plan Verde, coordination sheet of Peruvian military intelligence from 1989"
          }
        }
      },
      {
        kind: "photo",
        src: "uploads/vladivideos-usura-doc-graffiti.jpg",
        i18n: {
          es: {
            label: "Memoria callejera · Lima 2012",
            caption: "Sticker con el rostro de Montesinos pegado en un hidrante de Miraflores, Lima (2012). 'USURA-TQC' juega con su nombre y su condena por usura. Doce años después de la caída del régimen, el asesor presidencial cumplía múltiples condenas firmes y su cara seguía circulando por las calles como advertencia. La memoria urbana es la última instancia.",
            alt: "Sticker callejero de estilo propaganda con el rostro de Vladimiro Montesinos y el texto USURA-TQC pegado en un hidrante rojo en Miraflores, Lima, 2012"
          },
          en: {
            label: "Street memory · Lima 2012",
            caption: "Sticker with Montesinos's face pasted on a fire hydrant in Miraflores, Lima (2012). 'USURA-TQC' plays on his name and his usury conviction. Twelve years after the regime's fall, the presidential adviser was serving multiple final convictions and his face was still circulating in the streets as a warning. Urban memory is the last instance.",
            alt: "Street sticker in propaganda style showing Vladimiro Montesinos's face and the text USURA-TQC pasted on a red fire hydrant in Miraflores, Lima, 2012"
          }
        }
      }
    ]
  },
  {
    id: "petroaudios-2008",
    year: 2008,
    era: "Post-Fujimori",
    type: "Sobornos políticos",
    i18n: {
      es: {
        title: "Petroaudios: el segundo García y la primera fuga",
        summary: [
          "El 5 de octubre de 2008, el programa Cuarto Poder pasó grabaciones de Rómulo León Alegría —un ex-aprista cercano al presidente Alan García— negociando porcentajes sobre concesiones petroleras con un ejecutivo de la empresa noruega Discover Petroleum. Los audios incluían frases inolvidables sobre cómo se cobraba y nombres del entorno presidencial.",
          "El gabinete completo del primer ministro Jorge del Castillo renunció dos días después. La fiscalía abrió investigación. Los implicados se fueron quedando libres por embajadas, demoras y prescripciones. Quince años después no hay ni una sola sentencia firme. Es la versión 2008 de la misma mecánica que operaba en 1869 con el Contrato Dreyfus: vender la concesión de un recurso estratégico antes de hacer el proceso oficial."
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
      en: {
        title: "Petroaudios: the Second García and the First Escape",
        summary: [
          "On 5 October 2008, the program Cuarto Poder aired recordings of Rómulo León Alegría —a former aprista close to president Alan García— negotiating percentages on oil concessions with an executive of the Norwegian firm Discover Petroleum. The audio included unforgettable lines about how the money was collected and named figures in the presidential entourage.",
          "Prime minister Jorge del Castillo's entire cabinet resigned two days later. The Public Prosecutor opened an investigation. The accused walked free one by one through embassies, delays and statute-of-limitations expirations. Fifteen years later there is not a single final sentence. It is the 2008 version of the same mechanic that operated in 1869 with the Dreyfus Contract: selling the concession of a strategic resource before the official process begins."
        ],
        extended: [
          "The scheme exposed by the audio involved five offshore oil blocks that Perú-Petro was about to award in 2008 to Discover Petroleum, a Norwegian firm that had arrived in Peru two years earlier with little technical experience but good political contacts. The recordings —obtained by retired vice admiral Manuel Núñez as part of an internal sectoral fight and handed to the press— captured Rómulo León Alegría (García's former Minister of Fisheries, historic party operator) negotiating percentages with executive Alberto Quimper. León spoke of payments to 'friends of the President', and mentioned 'Albertito' (Quimper, then president of Perú-Petro) and other officials.",
          "The government responded in two phases. First, prime minister Jorge del Castillo tendered the cabinet's full resignation on 9 October and García accepted it. Yehude Simon took over as new prime minister. Second, the Public Prosecutor opened investigations and the awards to Discover Petroleum were canceled. Rómulo León was detained. Quimper was dismissed and later detained as well. But the defense managed to delay the process with one motion after another. By 2015, León and Quimper were free. The case continued in trial for years. The prosecutor requested sentences in 2024, but by year-end there was no final judgment.",
          "Alan García's connection to the case was never formally established in court, but Rómulo León's political and personal closeness to the president was public. Later, during the Lava Jato investigations (2017-2019), evidence emerged of payments to the presidential entourage through other channels (Odebrecht, OAS), adding a new layer to the case. When García shot himself in April 2019, as police arrived to arrest him over Lava Jato, the Petroaudios case stood as the formal antechamber of the collapse. Quiroz had anticipated it in the epilogue of the 2019 edition of his book: the Contraloría had detected more than 10,000 cases of officials with possible irregularities between 2009 and 2011, but the Fiscalía did not have the resources to process them. The line of continuity between García's first and second governments —between the 1991 BCCI/Mirage files and the 2008 Petroaudios— is no accident. It is the same system operating in two different decades."
        ],
        facts: [
          { label: "Broadcast date",             value: "5 October 2008 (Cuarto Poder)" },
          { label: "Canceled concessions",       value: "5 offshore oil blocks" },
          { label: "Full cabinet resignation",   value: "9 October 2008 (Del Castillo)" },
          { label: "Status as of 2024",          value: "No final sentence; some statute-of-limitations expirations" }
        ],
        actors: [
          "Alan García (president, 2006-2011)",
          "Jorge del Castillo (prime minister, resigning)",
          "Rómulo León Alegría (aprista operator, former minister)",
          "Alberto Quimper (president of Perú-Petro)",
          "Discover Petroleum (Norwegian firm)",
          "Vice admiral (r) Manuel Núñez (original source of the recordings)"
        ],
        sources: [
          "Quiroz, A. — Historia de la corrupción en el Perú, epilogue (Incertidumbres de la anticorrupción).",
          "Cuarto Poder, América TV — Broadcast of 5 October 2008.",
          "Procuraduría Especializada Anticorrupción — Carpetas fiscales Petroaudios (2008-2024).",
          "Contraloría General de la República — Informes 2009-2011."
        ],
        parallel: {
          headline: "Petroperú, Block 192 and the new petroaudios of 2024",
          period: "2022 — 2024",
          body: [
            "The mechanic of awards with prior conversations returns in the recent management of Peruvian oil. Negotiations on Block 192 (Loreto) with China's CNPC and other operators since 2020, the new Talara refinery contracts with Técnicas Reunidas (cost overruns of 5 billion dollars by 2023), and the agreements on Block Z-2B have been questioned by the Contraloría for opacity in the processes prior to signing. In 2023, audio leaked to IDL-Reporteros showed Petroperú's political operators discussing terms not yet officially published.",
            "The difference from the 2008 Petroaudios is direction. In 2008, a foreign firm wanted into the Peruvian market and negotiated commissions to secure a block. In 2024, it is a state company in crisis (Petroperú) that negotiates bailouts and subsidies with a closed circle of contractors and political operators. But the capture mechanic is identical: the real decision is taken before the official process, commissions are agreed in private conversations, and opacity protects the actors until a leak breaks the silence. When Quiroz warned in 2019 about 'powerful interests ready to sweep away anticorruption gains', he was not thinking of Discover Petroleum in particular. He was thinking of the mechanic Discover used, which remains available to any new operator who wants to replicate it."
          ],
          sources: [
            "Petroperú — Estados financieros 2018-2024 y reportes de auditoría.",
            "Contraloría General — Informes sobre Lote 192 y Refinería de Talara (2018-2024).",
            "IDL-Reporteros, OjoPúblico — Series sobre Petroperú y contratos petroleros 2022-2024."
          ]
        }
      }
    },
    media: [
      {
        kind: "photo",
        bgMode: "dark",
        src: "uploads/petroaudios-cuarto-poder.jpg",
        i18n: {
          es: {
            label: "Petroaudios · 5 oct 2008",
            caption: "Imagen difundida con la emisión de los petroaudios por el programa Cuarto Poder, 5 de octubre de 2008. Las grabaciones de Rómulo León negociando porcentajes sobre concesiones petroleras con la noruega Discover Petroleum tumbaron al gabinete completo.",
            alt: "Fotograma de los petroaudios emitidos por Cuarto Poder en octubre de 2008"
          },
          en: {
            label: "Petroaudios · 5 Oct 2008",
            caption: "Still from the broadcast of the petroaudios on the program Cuarto Poder, 5 October 2008. The recordings of Rómulo León negotiating percentages on oil concessions with Norway's Discover Petroleum brought down the entire cabinet.",
            alt: "Still from the petroaudios broadcast on Cuarto Poder in October 2008"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/primer-garcia-retrato.jpg",
        i18n: {
          es: {
            label: "Alan García · 2008",
            caption: "Alan García durante su segundo gobierno (2006–2011). Los petroaudios estallaron en su quinto año y borraron a su gabinete completo. El operador era Rómulo León Alegría, ex-ministro suyo del primer gobierno y compañero de partido desde 1985.",
            alt: "Retrato del presidente peruano Alan García Pérez"
          },
          en: {
            label: "Alan García · 2008",
            caption: "Alan García during his second government (2006–2011). The petroaudios broke in his fifth year and wiped out his entire cabinet. The operator was Rómulo León Alegría, his former minister from the first government and party comrade since 1985.",
            alt: "Portrait of Peruvian president Alan García Pérez"
          }
        }
      }
    ]
  },
  {
    id: "lavajato-2018",
    year: 2018,
    era: "Post-Fujimori",
    type: "Sobornos políticos",
    i18n: {
      es: {
        title: "Lava Jato Perú: cinco presidentes, una caja",
        summary: [
          "Cuando la Policía Federal de Brasil destapó en marzo de 2014 el 'Caso Lava Jato' contra la constructora Odebrecht y otras empresas, nadie imaginaba que el caso más documentado iba a ser el peruano. En 2016, los ejecutivos brasileños firmaron un acuerdo de colaboración con la fiscalía y confesaron pagos por al menos 29 millones de dólares a funcionarios peruanos entre 2005 y 2014.",
          "El alcance es histórico: cinco presidentes implicados (Toledo, García, Humala, Kuczynski, y la candidata Keiko Fujimori). Cuatro de ellos pasaron por prisión preventiva o estuvieron detenidos en algún momento del proceso. Alan García se suicidó en abril de 2019 cuando los fiscales llegaron a detenerlo. Alejandro Toledo fue condenado en octubre de 2024 a veinte años de cárcel."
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
      en: {
        title: "Lava Jato Peru: Five Presidents, One Cashbox",
        summary: [
          "When Brazil's Federal Police broke open the 'Lava Jato Case' in March 2014 against the construction firm Odebrecht and other companies, no one imagined the most documented case would be the Peruvian one. In 2016, the Brazilian executives signed a cooperation agreement with prosecutors and confessed to payments of at least 29 million dollars to Peruvian officials between 2005 and 2014.",
          "The reach is historic: five presidents implicated (Toledo, García, Humala, Kuczynski, and the candidate Keiko Fujimori). Four of them went through pretrial detention or were detained at some point in the process. Alan García shot himself in April 2019 when prosecutors arrived to arrest him. Alejandro Toledo was sentenced in October 2024 to twenty years in prison."
        ],
        extended: [
          "Odebrecht's 'Caja 2' was a formal division of the company, directed from 2006 by the so-called 'Structured Operations Division' under Marcelo Odebrecht. It ran a parallel cashbox fed by markups on public contracts —between 3% and 5% of the awarded value— and used to pay bribes to officials and commissions to political operators. Payments traveled to accounts in Antigua, Barbados, Andorra and Switzerland, controlled by frontmen such as Josef Maiman, Adolfo Toledo Manrique (the former president's brother) and Jorge Barata, Odebrecht's local chief in Lima for a decade.",
          "The challenged projects are emblematic. The Carretera Interoceánica Sur, sections 2 and 3 (2005, pre-arranged award with Toledo's circle, final overcost of around 700 million dollars). Line 1 of the Lima Metro (2009, continued under García). Olmos (2010, agricultural phase). Costa Verde del Callao (2013). Gasoducto Sur Peruano (2014, awarded under Humala, canceled in 2017 with the gas never reaching the south). Line 2 of the Lima Metro (2014, awarded under Humala, still under construction in 2024 with final costs above 8 billion dollars on an initial budget of 5.346 billion). In each case, the pattern is the same Quiroz described for the 1869 Dreyfus Contract: the decision is made before the formal process, the winner distributes shares in advance to the politicians who will defend the signature, and later cost overruns cover both the commissions and the miscalculations.",
          "The status of the case as of 2024 is uneven. Alejandro Toledo: extradited from the United States in 2023, sentenced to 20 years in October 2024 for the Interoceánica. Alan García: shot himself on 17 April 2019, before police could arrest him at his home. Ollanta Humala: in oral trial with his wife Nadine Heredia (taking refuge in Brazil), awaiting sentence. Pedro Pablo Kuczynski: under house arrest. Keiko Fujimori: in oral trial, with prosecutors requesting 30 years, sentence pending. But the institutional pattern the case revealed is more important than the individual sentences. As Quiroz put it in closing his book: corruption persists because it is bound 'to a political and institutional tradition with an Executive that is too strong and undermines the necessary checks'. Lava Jato is not the exception that proves the rule. It is the rule documented in modern judicial language."
        ],
        facts: [
          { label: "Confessed bribes",         value: "USD 29 million (Peru, 2005-2014)" },
          { label: "Former presidents implicated", value: "5 (Toledo, García, Humala, PPK; Castillo not Lava Jato but related)" },
          { label: "Interoceánica overcost",   value: "≈ USD 700 million" },
          { label: "Toledo sentence (2024)",   value: "20 years in prison" }
        ],
        actors: [
          "Marcelo Odebrecht (CEO, Structured Operations)",
          "Jorge Barata (local chief in Peru, effective collaborator)",
          "Alejandro Toledo (president 2001-2006, convicted)",
          "Alan García (president 2006-2011, suicide 2019)",
          "Ollanta Humala and Nadine Heredia (presidency 2011-2016, trial underway)",
          "Pedro Pablo Kuczynski (president 2016-2018)",
          "Keiko Fujimori (candidate, trial underway)"
        ],
        sources: [
          "Acuerdo de Colaboración Odebrecht-Ministerio Público del Perú (2019).",
          "Procuraduría Ad Hoc del caso Lava Jato — Expedientes 2017-2024.",
          "Sentencia Toledo (Sala Penal Nacional, October 2024).",
          "IDL-Reporteros, Convoca, OjoPúblico — Archivos Lava Jato 2017-2024."
        ],
        parallel: {
          kicker: "Historical echo",
          headline: "Quiroz warned in 2008: 'corruption will persist unless it is systematically contained'",
          period: "1869 — 2024",
          body: [
            "Lava Jato was not born in 2014, nor did Odebrecht invent it. The 'pay-before-the-award' mechanic Quiroz documents from the 1869 Dreyfus Contract: the prior distribution of shares worth 60 million francs to strategic Peruvians (Juan Martín Echenique, Francisco de Rivero, Luis Benjamin Cisneros, Fernando Casos) before the congressional vote. The 18th-century 'Premio del virrey' reserved a fixed percentage of the office for the upper echelons. The 'commission' to Juan Leguía on the Seligman bonds (1928) used the same logic: the contractor pays the politician in advance for the decision he will take later.",
            "Quiroz closed his book with a warning worth reading with Lava Jato in mind: 'To achieve real development, Peru and other similar societies must radically reduce the economic and institutional burdens that systemic corruption produces, by their own collective means. The damaging effects of unchecked corruption should never be underestimated'. Quiroz died in 2013. He did not see Barata's confessions, or Toledo's extradition, or García's suicide. But his thesis predicted the mechanic with precision. The Peruvian corrupt system is not an accident, not an exception, not 'mismanagement'. It is —from viceroy Toledo to president Toledo, separated by more than four centuries— the operating model of the state apparatus when it meets no institutional resistance."
          ],
          sources: [
            "Quiroz, A. — Historia de la corrupción en el Perú (Johns Hopkins UP, 2008; IEP 2013, 2019).",
            "Case comparisons: ch. 3 (Dreyfus), ch. 4 (Leguía), ch. 7 (Fujimori-Montesinos)."
          ]
        }
      }
    },
    inline: {
      kind: "photo",
      bgMode: "dark",
      src: "uploads/lavajato-montaje.jpg",
      i18n: {
        es: {
          label: "Lava Jato · montaje",
          caption: "Operación Lava Jato: sede de Petrobras, Policía Federal, Sérgio Moro, Deltan Dallagnol y el logotipo de Odebrecht. La trama brasileña que destapó 29 millones de dólares en sobornos confesados a funcionarios peruanos entre 2005 y 2014.",
          alt: "Montaje visual de la Operación Lava Jato: edificios de Petrobras, Policía Federal de Brasil, Sérgio Moro y logo de Odebrecht"
        },
        en: {
          label: "Lava Jato · montage",
          caption: "Operation Lava Jato: Petrobras headquarters, Federal Police, Sérgio Moro, Deltan Dallagnol and the Odebrecht logo. The Brazilian plot that uncovered 29 million dollars in confessed bribes to Peruvian officials between 2005 and 2014.",
          alt: "Visual montage of Operation Lava Jato: Petrobras buildings, Brazilian Federal Police, Sérgio Moro and the Odebrecht logo"
        }
      }
    },
    media: [
      {
        kind: "poster",
        bgMode: "light",
        src: "uploads/lavajato-odebrecht-logo.png",
        i18n: {
          es: {
            label: "Odebrecht · logo",
            caption: "Logotipo corporativo de Odebrecht (2016). La 'División de Operaciones Estructuradas' que pagó sobornos en medio continente operaba como una unidad formal dentro de esta marca.",
            alt: "Logotipo corporativo de la constructora brasileña Odebrecht"
          },
          en: {
            label: "Odebrecht · logo",
            caption: "Corporate logo of Odebrecht (2016). The 'Structured Operations Division' that paid bribes across half a continent operated as a formal unit inside this brand.",
            alt: "Corporate logo of the Brazilian construction firm Odebrecht"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/lavajato-odebrecht-retrato.jpg",
        i18n: {
          es: {
            label: "Marcelo Odebrecht",
            caption: "Marcelo Bahia Odebrecht, CEO de la constructora homónima y operador de la 'División de Operaciones Estructuradas': la caja paralela que pagaba sobornos a funcionarios de medio continente.",
            alt: "Retrato fotográfico de Marcelo Bahia Odebrecht, CEO de Odebrecht"
          },
          en: {
            label: "Marcelo Odebrecht",
            caption: "Marcelo Bahia Odebrecht, CEO of the eponymous construction firm and operator of the 'Structured Operations Division': the parallel cashbox that paid bribes to officials across half a continent.",
            alt: "Photographic portrait of Marcelo Bahia Odebrecht, CEO of Odebrecht"
          }
        }
      }
    ]
  },
  {
    id: "vacunagate-2021",
    year: 2021,
    era: "Post-Fujimori",
    type: "Captura del Estado",
    i18n: {
      es: {
        title: "Vacunagate y el acceso privilegiado de siempre",
        summary: [
          "Febrero de 2021. El Perú llevaba once meses de pandemia con más de 40,000 muertos y todavía no había comprado oficialmente ni una sola vacuna. La periodista Roxana Romero reveló entonces que 487 funcionarios, familiares y allegados —incluido el expresidente Martín Vizcarra, varios ministros, embajadores, rectores y sacerdotes— habían sido vacunados en secreto con dosis 'de cortesía' que Sinopharm había enviado para los ensayos clínicos.",
          "El escándalo no fue una excepción del sistema: fue el sistema operando con normalidad. Al ciudadano común le tocaba la cola, la cifra de muertos y la incertidumbre. Al funcionario le tocaba el acceso por tener el cargo. La indignación pública que ya había derrocado al presidente Manuel Merino en noviembre de 2020 se profundizó y terminó, cuatro meses después, en el voto que llevó a Pedro Castillo a la presidencia."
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
      },
      en: {
        title: "Vacunagate and the Old Privileged Access",
        summary: [
          "February 2021. Peru was eleven months into the pandemic with more than 40,000 dead and had not yet officially purchased a single vaccine. The journalist Roxana Romero then revealed that 487 officials, relatives and associates —including former president Martín Vizcarra, several ministers, ambassadors, university rectors and priests— had been vaccinated in secret with 'courtesy' doses that Sinopharm had sent for the clinical trials.",
          "The scandal was not an exception to the system: it was the system operating normally. The ordinary citizen got the line, the death toll and the uncertainty. The official got access by virtue of his post. The public outrage that had already brought down president Manuel Merino in November 2020 deepened and ended, four months later, in the vote that took Pedro Castillo to the presidency."
        ],
        extended: [
          "The chronology was this. In January 2020 the Chinese pharmaceutical company Sinopharm arrived in Peru to run clinical trials of its candidate vaccine BBIBP-CorV. The Universidad Peruana Cayetano Heredia (UPCH) was the academic counterpart. By October 2020 —while the rest of the country faced the second wave with the health system collapsed and oxygen rationed— the 'courtesy' doses began to circulate inside the presidential circle. Former president Vizcarra, already removed by Congress but still influential, was vaccinated on 2 October. So was his wife Maribel Díaz. The operation was conducted with administrative discretion: the Chancellery was negotiating in parallel with Sinopharm the official purchase of the vaccine, placing the officials involved in obvious conflict of interest.",
          "The list of 487 included figures from all three branches of government. Sitting ministers: Pilar Mazzetti (Health), Elizabeth Astete (Foreign Affairs). University rectors: Carlos Cabrera (UPCH), Aída Hamann (San Marcos). Relatives of officials. Priests from Catholic institutions tied to the government. Chancellery staff negotiating the purchase. In all, some 3,200 doses were administered irregularly out of the roughly 12,000 'courtesy' doses Sinopharm sent —the rest were used officially in the trials. But the technical number matters less than the social pattern: in the face of a mass health emergency, access to the scarce resource (the vaccine) was distributed through an institutional contact network, not by medical need or public order.",
          "The legal consequences were limited. Vizcarra was politically barred for ten years by Congress in April 2021, a sanction confirmed by the Constitutional Court. Former ministers Mazzetti and Astete resigned and face criminal cases still without final sentence as of 2024. The Universidad Cayetano Heredia entered an institutional crisis. But Vacunagate mirrored something deeper: privileged access to state resources works as a system, not as an exception. Quiroz had warned of it four centuries earlier with a line that still applies: 'corruption takes many forms and reinvents itself constantly. That is why it is one of the main causes of Peruvian underdevelopment'. Vacunagate invented nothing. It simply adapted the old mechanic to a health emergency."
        ],
        facts: [
          { label: "Irregular vaccine recipients", value: "487 identified persons" },
          { label: "Period",                       value: "October 2020 — January 2021" },
          { label: "Irregular doses",              value: "≈ 3,200 of 12,000 'courtesy' doses" },
          { label: "Vizcarra disqualification",    value: "10 years (Congress, April 2021)" }
        ],
        actors: [
          "Martín Vizcarra (former president, first irregular recipient)",
          "Pilar Mazzetti (Minister of Health)",
          "Elizabeth Astete (Minister of Foreign Affairs)",
          "Universidad Peruana Cayetano Heredia (trial counterpart)",
          "Sinopharm (Chinese laboratory)",
          "Roxana Romero (journalist who broke the case)"
        ],
        sources: [
          "Romero, R. — Vacunagate reports, El Comercio / Cuarto Poder, February 2021.",
          "Comisión Investigadora del Congreso — Informe final Vacunagate (2022).",
          "Tribunal Constitucional — Sentence on Vizcarra disqualification (2022).",
          "Defensoría del Pueblo — Informes sobre acceso desigual a vacunas (2021-2022)."
        ],
        parallel: {
          kicker: "Historical echo",
          headline: "Privileged access as a system, not an exception",
          period: "1581 — 2021",
          body: [
            "'Courtesy' to the official was not invented by Sinopharm. It is one of the oldest constants of the Peruvian system. In the 18th century, corregidores collected a 'cobijo' fee for letting card games be held in their houses. In the 19th, guano consignees financed presidential candidacies in exchange for contracts. During Leguía's Oncenio, Japanese donations for 'poor children' ended up in the presidential family's accounts. Under Fujimori, the 'courtesy' doses from the public health insurance went first to the Intelligence Service's circle. The structure is the same: the official reaches the scarce resource first because his post gives him priority, not because he needs it more.",
            "Quiroz closed his book with an observation that fits Vacunagate perfectly: Peru lives 'a continuum of institutional and informal incentives that reward corruption'. What the case shows is that 21st-century corruption does not necessarily need the contractor's signature on a hidden page of the contract. Sometimes all it needs is a phone call, an Excel spreadsheet and the confidence that the institutional system will react late. Vacunagate confirmed that last point: the system reacted, but the disqualifications came months later and only against some visible figures. The rest of the list remained in office."
          ],
          sources: [
            "Quiroz, A. — Historia de la corrupción en el Perú (closing, final chapter).",
            "Defensoría del Pueblo — Comparative analysis on official privileges in emergencies (2021-2022)."
          ]
        }
      }
    },
    media: [
      {
        kind: "photo",
        bgMode: "light",
        src: "uploads/vacunagate-sinopharm-vacuna.jpg",
        i18n: {
          es: {
            label: "Sinopharm · vacuna",
            caption: "Vial de la vacuna Sinopharm contra el COVID-19. De los 1,200 viales del ensayo clínico que llegaron al Perú entre septiembre y diciembre de 2020, 487 dosis 'extra' acabaron en presidentes, ministros, embajadores y allegados — antes que en cualquier trabajador de salud.",
            alt: "Vial de la vacuna Sinopharm contra el COVID-19, fabricada en China"
          },
          en: {
            label: "Sinopharm · vaccine",
            caption: "Vial of the Sinopharm COVID-19 vaccine. Of the 1,200 clinical-trial vials that reached Peru between September and December 2020, 487 'extra' doses ended up in presidents, ministers, ambassadors and associates — before any healthcare worker.",
            alt: "Vial of the Sinopharm COVID-19 vaccine, manufactured in China"
          }
        }
      },
      {
        kind: "portrait",
        src: "uploads/vacunagate-vizcarra-2018.jpg",
        i18n: {
          es: {
            label: "Vizcarra · primer vacunado",
            caption: "Martín Vizcarra, presidente del Perú 2018–2020. Recibió dosis de Sinopharm en secreto en octubre de 2020 mientras aún era presidente y mientras el sistema sanitario peruano enfrentaba el colapso. La primera dosis fuera de protocolo abrió la lista de los 487. El Congreso lo inhabilitó por diez años en 2021 por este caso.",
            alt: "Retrato oficial del presidente Martín Vizcarra del Perú en 2018"
          },
          en: {
            label: "Vizcarra · first vaccinated",
            caption: "Martín Vizcarra, president of Peru 2018–2020. He received Sinopharm doses in secret in October 2020 while still in office and while the Peruvian health system was facing collapse. The first off-protocol dose opened the list of 487. Congress disqualified him for ten years in 2021 over this case.",
            alt: "Official portrait of Peruvian president Martín Vizcarra in 2018"
          }
        }
      }
    ]
  }
];
