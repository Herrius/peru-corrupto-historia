# Historia Corrupta · 493 años de corrupción en el Perú

> Scrollytelling editorial sobre 493 años de corrupción estructural en el Perú, del Virreinato (1532) a 2025. Veinte casos documentados, cada uno con su "eco contemporáneo".

**🔗 Sitio publicado:** https://peru-corrupto-historia.pages.dev/

![Hero — Fundación de Lima, José Effio, 1897](uploads/hero-fundacion-lima-effio-1897.jpg)

## ✦ Tesis

No es un gobierno. Es una arquitectura.

Una línea continua une las prácticas del Virreinato con los escándalos de hoy. Los nombres, las monedas y los regímenes cambian; el método se repite. El sitio recorre 20 casos en orden cronológico, mostrando que cada práctica colonial tiene un "eco contemporáneo" todavía operando.

## ✦ Stack técnico

- **Frontend:** HTML5 + CSS3 + JavaScript vanilla — sin frameworks, sin build step, sin dependencias
- **Tipografía:** Google Fonts (Archivo Black, Archivo, IBM Plex Sans)
- **Hosting:** Cloudflare Pages — ancho de banda ilimitado en plan gratuito
- **Imágenes:** Wikimedia Commons (CC/PD) en su mayoría, con sustituciones semánticas documentadas en captions

## ✦ Estructura

```
.
├── index.html       # Layout, head con SEO + Open Graph + Twitter Card, modals
├── styles.css       # ~1500 líneas, custom properties, grid, sin preprocesador
├── app.js           # Render, filtros, lightbox, scroll spy, accesibilidad
├── data.js          # Los 20 casos en window.CORRUPCION_DATA
└── uploads/         # ~50 MB de imágenes case-related
```

## ✦ Decisiones editoriales

1. **Tono accesible:** frases cortas, verbos concretos, una idea por oración. Reescrito desde drafts académicos iniciales.
2. **Imágenes como evidencia:** cada slot tiene una imagen específica que cuenta el caso. Cuando no existe la foto original (personajes contemporáneos sin retrato público), se usan **sustituciones semánticas** con captions explícitas.
3. **Honestidad temporal:** cuando la foto es contemporánea pero documenta un edificio histórico (refinería Talara, estación FC Sur Arequipa, edificio Grace en Callao), la caption lo aclara con sufijo `(hoy)`.
4. **493 años, no 500:** la cifra precisa importa más que el redondeo retórico.
5. **Quiroz como voz, no como adorno:** las cifras del libro (% del gasto público, USD desviados) son centrales en los sumarios.

## ✦ Patrones técnicos reutilizables

- **Lightbox custom** — Click en cualquier `.ph__img` abre visor a viewport con caption heredada del `figcaption`. Cierre por Escape, click backdrop o botón. Focus management.
- **Sistema `bgMode`** — Variantes de fondo (`light`, `dark`, `paper`) para imágenes con transparencia, escudos heráldicos, documentos manuscritos. Definidas en CSS, declaradas en `data.js`.
- **Filtros por chips** — Dimming en lugar de hide preserva la línea temporal aunque se filtre.
- **Detail panel modal** — Lateral, con navegación por flechas, conserva el flujo visual del sitio.
- **Scrollbars internas ocultas** — Mantiene únicamente el scrollbar principal del browser para no fragmentar la afordancia.
- **Open Graph configurado** — Preview rico en WhatsApp / LinkedIn / Telegram / Twitter al compartir.

## ✦ Los 20 casos

| Era | Año | Caso |
|-----|-----|------|
| Virreinato | 1581 | Toledo y el repartimiento de indios |
| Virreinato | 1700 | Visitas inefectivas y la captura de la justicia colonial |
| Virreinato | 1707 | Castelldosrius y los 100 millones en plata francesa |
| Virreinato | 1764 | Amat, Huancavelica y el soborno tasado |
| Virreinato | 1765 | Las alcabalas, los asentistas y el malestar prerebelión |
| Independencia | 1824 | El saqueo patriota y los primeros empréstitos turbios |
| Era del Guano | 1849 | Consignatarios del guano y la Consolidación de la deuda |
| Era del Guano | 1853 | Consolidación y conversión: el primer lavado republicano |
| Era del Guano | 1869 | El Contrato Dreyfus |
| Era del Guano | 1875 | Meiggs, los cuadernos verdes y la quiebra |
| Reconstrucción | 1889 | El Contrato Grace |
| Rep. Aristocrática | 1920 | El Oncenio de Leguía |
| Militarismo | 1968 | La página 11 y el golpe de Velasco |
| Militarismo | 1976 | EPSA, Pescaperú y el docenio militar |
| Transición | 1988 | BCCI, Mirage y Mantilla: el primer aprismo en Hacienda |
| Transición | 1992 | Autogolpe del 5 de abril y la captura del Estado |
| Transición | 2000 | Los Vladivideos y la caída cinematográfica |
| Post-Fujimori | 2008 | Petroaudios: el segundo García y la primera fuga |
| Post-Fujimori | 2018 | Lava Jato Perú: cinco presidentes, una caja |
| Post-Fujimori | 2021 | Vacunagate y el acceso privilegiado de siempre |

## ✦ Cómo correr localmente

```bash
git clone https://github.com/Herrius/peru-corrupto-historia.git
cd peru-corrupto-historia
# Abrí index.html con cualquier servidor estático local
python3 -m http.server 8000
# Visitar http://localhost:8000
```

No hay build, no hay npm, no hay backend. Tres archivos (`index.html`, `styles.css`, `app.js`) + un `data.js` con el contenido.

## ✦ Cómo añadir un caso

1. Editar `data.js` y agregar un objeto al array `window.CORRUPCION_DATA` siguiendo el schema:

```js
{
  id: "kebab-case-id",
  year: 2025,
  title: "Título del caso",
  era: "Post-Fujimori",
  type: "Captura del Estado",
  summary: ["Párrafo 1...", "Párrafo 2..."],
  inline: { kind: "photo", label: "...", caption: "...", src: "uploads/...", alt: "..." },
  media: [
    { kind: "portrait", label: "...", caption: "...", src: "uploads/...", alt: "..." }
  ],
  extended: ["..."],
  facts: [{ label: "...", value: "..." }],
  actors: ["..."],
  sources: ["..."],
  parallel: {
    kicker: "Eco contemporáneo",
    headline: "...",
    period: "AAAA — AAAA",
    body: ["..."]
  }
}
```

2. Agregar imagen(es) a `uploads/`.
3. Listo. No hace falta editar más.

## ✦ Fuentes

- **Quiroz, Alfonso W.** — *Historia de la corrupción en el Perú* (IEP, 2013). Base principal.
- **Convoca**, **OjoPúblico**, **IDL-Reporteros** — para los casos contemporáneos (2000–2024).
- **Wikimedia Commons** — imágenes en dominio público / CC.
- **Archivo General de Indias (PARES)**, **BNE Biblioteca Digital Hispánica**, **Memoria Chilena** — documentos coloniales y republicanos.

## ✦ Créditos

- **Investigación, diseño y código:** Enrique Ubaldo Porras
- **Fecha:** Mayo 2026
- **Contacto:** enriqueubaldo97@gmail.com

## ✦ Licencia

- **Código** (`index.html`, `styles.css`, `app.js`, `data.js`): MIT License — usalo libremente con atribución.
- **Textos editoriales y captions:** © 2026 Enrique Ubaldo Porras. Síntesis original basada en Quiroz et al. Cita la fuente si los reutilizás.
- **Imágenes** en `uploads/`: licencias variadas (Dominio Público / CC BY-SA / CC0). La atribución está en cada caption del sitio. Si vas a reutilizar una, consultá su procedencia en Wikimedia Commons.

---

*"493 años después, la pregunta no es cuándo cambió. Es por qué nunca cambió."*
