// Contenido de /RDM-DIVISION-SONIDO: solo audio, música, diseño sonoro y foley.
// Fuentes: IMDb y carpeta de Drive (Cecilia), Bandcamp y spacerpunk.github.io
// (Nicolás), matiascrochi.myportfolio.com (Matías). Imágenes, videos y audio
// se sirven desde esas plataformas; no hay copias en el repositorio.

export const SERVICIOS = [
  { etapa: "Edición y limpieza de diálogos", equipo: "Matías" },
  { etapa: "Diseño y edición de FX + ambientes", equipo: "Cecilia · Nicolás · Matías" },
  { etapa: "Grabación, edición y sincronización de Foley", equipo: "Cecilia" },
  { etapa: "Música original y musicalización", equipo: "Nicolás" },
  { etapa: "Mezcla final", equipo: "Nicolás" },
  { etapa: "Doblaje y audiolibros", equipo: "Matías" },
];

export const EQUIPO = [
  {
    anchor: "foley",
    nombre: "Cecilia Fagoaga",
    rol: "Diseño sonoro y Foley",
    url: "https://www.imdb.com/name/nm14398099/",
  },
  {
    anchor: "musica",
    nombre: "Nicolás Requena",
    rol: "Diseño sonoro, musicalización y mezcla",
    url: "https://spacerpunk.github.io/",
  },
  {
    anchor: "dialogos",
    nombre: "Matías Crochi",
    rol: "Diseño sonoro y diálogos",
    url: "https://matiascrochi.myportfolio.com/audio",
  },
];

/* ---------- Cecilia ---------- */

export const DRIVE_FOLDER =
  "https://drive.google.com/drive/folders/19jmsO2QNcW90FjS0CRWjuoJ0Woyu0ATw";

export const CECI_VIDEOS = [
  { id: "1n2H4ksYhmNI_7-5E4K22v4UhHZkYn_mX", titulo: "DNA do Crime T2", tipo: "Foley edit / fragmento" },
  { id: "1nMV_lAu-QUcaQ9QKGHGejGH1lMhyacyQ", titulo: "EPDO — Intro", tipo: "Foley edit" },
  { id: "1-MHzpEhsMfi8b48qF4G1EPJjLAfsFlO1", titulo: "EPDO — Safe box", tipo: "Foley edit" },
  { id: "1GBLOkKivkr0PqtokT5Os8fVVMVIz26EH", titulo: "Ambientes y Foley", tipo: "AMB + Foley edit" },
  { id: "1xx1NxeIIzRcO5aoCrifaRcXFdcIpqjrm", titulo: "Exteriores", tipo: "Diseño sonoro" },
  { id: "1NsHQnFgaQOHT3eLtbV2WX5_dmDkKcXq9", titulo: "Cortometraje", tipo: "Diseño sonoro / fragmento" },
  { id: "1d6MsanTwO3vii61qkK_ZZFIhK-61uDrS", titulo: "Prueba 01", tipo: "Diseño sonoro" },
  { id: "1cS4NboEyUTHssq1tNm9Pq1hK_OZWMP-G", titulo: "Prueba 02", tipo: "Diseño sonoro" },
];

export const CECI_DOCS = [
  { id: "k6QEtPm8VLY", titulo: "The Massacre That Changed American Schools" },
  { id: "XH32psFPxao", titulo: "How North Korean Became The Worlds Deadliest Hackers" },
  { id: "kVlbMBqoa3A", titulo: "The Bank Robbery That Changed American Policing Forever" },
];

const GRAB = "Grabación de Foley";
const GRAB_AD = "Grabación adicional de Foley";
const EDIT = "Edición de Foley";
const MIX = "Mezcla de Foley";

// Créditos publicados en IMDb (títulos originales), en el orden de IMDb.
export const CREDITOS = [
  { id: "tt34675596", titulo: "Cape Fear", rol: GRAB_AD, anio: "2026", nota: "Serie · 4 ep." },
  { id: "tt14362262", titulo: "El encargado", rol: GRAB, anio: "2023–26", nota: "Serie · 3 ep." },
  { id: "tt29494111", titulo: "Envidiosa", rol: GRAB, anio: "2026", nota: "Serie · 8 ep." },
  { id: "tt39773309", titulo: "El último gigante", rol: GRAB, anio: "2026" },
  { id: "tt39014107", titulo: "El regreso de la fantástica Livia", rol: "Diseño de sonido", anio: "2025", nota: "Corto" },
  { id: "tt22014400", titulo: "La muerte de un comediante", rol: EDIT, anio: "2025" },
  { id: "tt34467643", titulo: "Tremembé", rol: EDIT, anio: "2025", nota: "Serie · 2 ep." },
  { id: "tt38091266", titulo: "Os Donos do Jogo", rol: EDIT, anio: "2025", nota: "Serie · 7 ep." },
  { id: "tt34381317", titulo: "Perrengue Fashion", rol: EDIT, anio: "2025" },
  { id: "tt37531036", titulo: "Belén", rol: GRAB, anio: "2025" },
  { id: "tt31219594", titulo: "Las muertas", rol: GRAB_AD, anio: "2025", nota: "Miniserie · 3 ep." },
  { id: "tt35301431", titulo: "Homem com H", rol: MIX, anio: "2025" },
  { id: "tt27740241", titulo: "El Eternauta", rol: MIX, anio: "2025", nota: "Serie · 5 ep." },
  { id: "tt35938180", titulo: "Mensaje en una botella", rol: MIX, anio: "2025" },
  { id: "tt29368988", titulo: "Campamento con mamá", rol: EDIT, anio: "2024" },
  { id: "tt26458495", titulo: "Por donde pasa el silencio", rol: MIX, anio: "2024" },
  { id: "tt26258388", titulo: "Despierta Mamá", rol: EDIT, anio: "2024" },
  { id: "tt21265744", titulo: "El verano más largo del mundo", rol: GRAB, anio: "2024" },
  { id: "tt21443754", titulo: "Betânia", rol: GRAB, anio: "2024" },
  { id: "tt22459586", titulo: "DNA do Crime", rol: "Grabación y edición de Foley", anio: "2023", nota: "Serie · 8 ep." },
  { id: "tt18077484", titulo: "Los Wánabis", rol: MIX, anio: "2023" },
  { id: "tt31048686", titulo: "Unicornio", rol: MIX, anio: "2023" },
  { id: "tt26218080", titulo: "Picture", rol: GRAB, anio: "2023", nota: "Corto" },
  { id: "tt18558306", titulo: "Los delincuentes", rol: GRAB_AD, anio: "2023" },
  { id: "tt26228678", titulo: "Hurt", rol: GRAB, anio: "2023", nota: "Corto" },
];

/* ---------- Nicolás ---------- */

const art = (id) => `https://f4.bcbits.com/img/a${id}_2.jpg`;
const album = (path) => `https://spacerpunk.bandcamp.com/album/${path}`;

export const SCORES = [
  {
    bandcamp: "1551301957",
    titulo: "La Grieta",
    tipo: "Cortometraje western",
    anio: "2019",
    art: art("1974587039"),
    url: album("la-grieta-original-music-from-the-short-film"),
  },
  {
    bandcamp: "3437222390",
    titulo: "¡NO!",
    tipo: "Cortometraje de terror",
    anio: "2018",
    art: art("3713453241"),
    url: album("no-original-short-film-soundtrack"),
  },
  {
    bandcamp: "2839383669",
    titulo: "Abismo: Nomofobia",
    tipo: "Serie",
    anio: "2017",
    art: art("4272537450"),
    url: album("abismo-nomofobia-music-from-the-original-series"),
  },
  {
    bandcamp: "801470852",
    titulo: "Zafiro",
    tipo: "Cortometraje",
    anio: "2018",
    art: art("0126212532"),
    url: album("zafiro-m-sica-original-del-cortometraje"),
  },
  {
    bandcamp: "4291951533",
    titulo: "30 Días",
    tipo: "Serie animada",
    anio: "2019",
    art: art("1413677149"),
    url: album("30-dias-main-theme"),
  },
  {
    bandcamp: "4158688992",
    titulo: "Scoring LagFiles",
    tipo: "Serie animada",
    anio: "2020",
    art: art("0802782317"),
    url: album("scoring-lagfiles"),
  },
  {
    bandcamp: "1672106986",
    titulo: "Lintu",
    tipo: "Videojuego",
    anio: "2019",
    art: art("3309553507"),
    url: album("lintu-music-for-videogame"),
  },
  {
    bandcamp: "765318260",
    titulo: "ATEA",
    tipo: "Marca de indumentaria",
    anio: "2024",
    art: art("1654696790"),
    url: album("atea-tracks"),
  },
];

export const DISCOS = [
  { titulo: "...---...", anio: "2025", url: album("-") },
  { titulo: "Terminus", anio: "2021", url: album("terminus") },
  { titulo: "Controlled Machines (Deckard 88)", anio: "2020", url: album("controlled-machines-2") },
  { titulo: "Isolation", anio: "2020", url: album("isolation") },
  { titulo: "Goodbye on a Train Station", anio: "2019", url: album("goodbye-on-a-train-station") },
  { titulo: "And Then There Was Nothing", anio: "2017", url: album("and-then-there-was-nothing") },
  { titulo: "Pale Blue Album", anio: "2015", url: album("pale-blue-album") },
  { titulo: "Photograph of a Black Hole", anio: "2014", url: album("photograph-of-a-black-hole") },
];

export const TRAYECTORIA_NICO = [
  { puesto: "Compositor musical — Spacerpunk", periodo: "2011 – hoy" },
  { puesto: "Director de audio — Tungsteno Films", periodo: "2015 – 2020" },
];

export const LINKS_NICO = [
  { label: "Bandcamp", url: "https://spacerpunk.bandcamp.com/music" },
  { label: "Spotify", url: "https://open.spotify.com/intl-es/artist/6pUpuBZFid3AGpgTOnrIYr" },
  { label: "spacerpunk.github.io", url: "https://spacerpunk.github.io/" },
];

/* ---------- Matías ---------- */

const CDN = "https://cdn.myportfolio.com/e7ac445b-5af4-4867-9939-45f82bd30e3f";

export const DOBLAJE = {
  collage: `${CDN}/15e1a9f4-169d-45ba-8587-1e808227c134_rw_1920.png?h=a8f04dfb72de2c5b18952dcb9df5fc54`,
  video:
    "https://www-ccv.adobe.io/v1/player/ccv/CpsH3gAzvP7/embed?bgcolor=%2311141B&lazyLoading=true&api_key=BehancePro2View",
  url: "https://matiascrochi.myportfolio.com/doblaje",
  titulos: [
    "Amar é para os Fortes",
    "Il Re",
    "Diablo IV",
    "Gary and His Demons",
    "Science's Greatest Mysteries",
    "Detroit Muscle",
    "Trigger Point",
    "Carcass",
    "The Adventures of Pim & Pom",
    "Balkan Ninnisi",
    "Yargi: Family Secrets",
    "High School",
    "Tayo Bus Kecil",
    "Maraşlı",
    "Outer Range",
    "The Hong Konger",
    "Winter Gold",
  ],
};

const libro = (titulo, img, path) => ({
  titulo,
  img: `${CDN}/${img}`,
  url: `https://www.penguinlibros.com/ar/${path}`,
});

export const AUDIOLIBROS = [
  libro("Artificial", "eec95890-9f96-47f8-855f-fcf772b34603_rw_600.jpg?h=690e3be00e1870de4f1e43147e177620", "tematicas/330179-audiolibro-artificial-9788419642820"),
  libro("Esperándolo a Tito", "d9b9b8b8-5372-4040-9fe0-fdce0d75caaf_rw_600.png?h=8cf810b6e00f78b9141e55452ffce654", "audiolibros-de-literatura-contemporanea/305519-audiolibro-esperandolo-a-tito-9789877389357"),
  libro("Ser feliz era esto", "01857581-bb20-4078-b023-1e76915eb9a4_rw_600.jpg?h=04358a5d7d6b1d98dbde00e25a2d4b24", "audiolibros-de-literatura-contemporanea/311563-audiolibro-ser-feliz-era-esto-9789877389036"),
  libro("Mala lengua", "fd18a397-eff2-40ff-bacd-8275a05f172e_rw_600.jpg?h=f8e5a68919aa6629835dfa4252a88d39", "tematicas/302772-audiolibro-mala-lengua-9789563842968"),
  libro("Mi fiesta es mía", "bc2ecf01-5d1a-4dc2-9ec7-6026e2b8302b_rw_600.jpg?h=a3372fd10af4b1b708d12a5cf471653d", "tematicas/338948-audiolibro-mi-fiesta-es-mia-9786125115133"),
  libro("Perronejo", "f0319dad-7979-4c56-b60f-163760cca8b0_rw_600.jpg?h=5249d719e7ec4b8bc6d2f883250fbe7a", "tematicas/337990-ebook-perronejo-9786125115164"),
  libro("El juguete rabioso", "f54af218-bd1c-47e5-a16f-dbae56e2ebbe_rw_600.jpg?h=637c4b044232e383762d3b921f323ff7", "grandes-clasicos-en-audiolibro/296438-audiolibro-el-juguete-rabioso-9789505612147"),
  libro("Grandes historias de la cocina argentina", "d4144b0c-48ff-4358-ab5c-cc391148f0ae_rw_600.jpg?h=81fa2d83eacaf5c0980ade4c3c8d902f", "audiolibros-de-cocina/295482-audiolibro-grandes-historias-de-la-cocina-argentina-9789500766807"),
  libro("Evo: Operación Rescate", "9b89c63f-6c32-4da3-a036-c734d22875d3_rw_600.jpg?h=9129b111273d9f66797ceeed69eec01c", "audiolibros-de-economia-politica-y-actualidad/281853-audiolibro-evo-operacion-rescate-9789500766418"),
  libro("Historia de Garabombo, el invisible", "58b6801f-d45d-4d3b-ba94-01911101bc3d_rw_600.jpg?h=d5afd772466a5dd0592928dde129c035", "tematicas/304966-audiolibro-historia-de-garabombo-el-invisible-9786125020222"),
  libro("La dama blanca", "f50f3836-522c-4efd-9b4b-a1d82d76f3b2_rw_600.jpg?h=81f8f9e47453104a3729f8772730f9d0", "audiolibros-infantiles/308452-audiolibro-la-dama-blanca-9789877389470"),
  libro("Querida Violeta", "6e1099c5-007d-4ea4-81d8-c82908db4a17_rw_600.jpg?h=57193951ffcc920658d435936c024d5c", "tematicas/276021-audiolibro-querida-violeta-9789566026884"),
  libro("Relatos de una mujer borracha 2", "130e8c0a-2dbb-422e-9b7c-00e6ec47ca9e_rw_600.jpg?h=6e0f195a350d4f094b88599df37ea57b", "tematicas/280953-audiolibro-relatos-de-una-mujer-borracha-2-9789566129127"),
];

export const TRAYECTORIA_MATIAS = [
  { puesto: "Editor y mezclador de audiolibros — Penguin Random House", periodo: "2021 – 2024" },
  { puesto: "Re-recording mixer y editor — Caja de Ruidos", periodo: "2021 – 2024" },
];
