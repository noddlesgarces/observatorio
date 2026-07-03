// Contenido real extraído del sitio actual (observatoriodegenero.usm.cl).
// Se usa como respaldo para que el sitio se vea con contenido aunque Sanity
// todavía no esté configurado. Al sembrar el CMS, los datos de Sanity tienen
// prioridad. Las imágenes referencian (hotlink) las del sitio original.

export type CardPost = {
  id: string;
  title: string;
  slug: string;
  date: string; // ISO
  category: string;
  excerpt: string;
  imageUrl: string;
};

const IMG = "https://observatoriodegenero.usm.cl/wp-content/uploads";

export const fallbackPosts: CardPost[] = [
  {
    id: "f1",
    title:
      "Observatorio de Género USM impulsa diálogo sobre los desafíos de género en la universidad contemporánea",
    slug: "dialogo-desafios-genero-universidad-contemporanea",
    date: "2026-04-14",
    category: "noticia",
    excerpt:
      "En el marco de la conmemoración del Día Internacional de la Mujer, la universidad fue escenario de actividades de reflexión sobre los desafíos de género en la educación superior.",
    imageUrl: `${IMG}/2026/04/Foto-11.jpg`,
  },
  {
    id: "f2",
    title:
      "Observatorio de Género USM participa en Feria Científica 8M con actividades de divulgación y reflexión",
    slug: "feria-cientifica-8m-divulgacion-reflexion",
    date: "2026-04-14",
    category: "evento",
    excerpt:
      "El Observatorio se sumó a una feria científica enmarcada en la conmemoración del 8M, con stands de divulgación y espacios de reflexión sobre mujeres en la ciencia.",
    imageUrl: `${IMG}/2026/04/Foto-4-1.jpeg`,
  },
  {
    id: "f3",
    title:
      "Observatorio de Género USM releva investigación sobre salud mental en carreras STEM",
    slug: "investigacion-salud-mental-carreras-stem",
    date: "2026-04-14",
    category: "investigacion",
    excerpt:
      "Una investigación reciente puso el foco en la salud mental del estudiantado en carreras de ciencia, tecnología, ingeniería y matemáticas (STEM).",
    imageUrl: `${IMG}/2026/04/ob1-1.png`,
  },
  {
    id: "f4",
    title:
      "USM y SENAMA realizan primer encuentro interregional de personas mayores gay en Valparaíso",
    slug: "usm-senama-encuentro-interregional-personas-mayores",
    date: "2026-03-12",
    category: "evento",
    excerpt:
      "La universidad, junto al Servicio Nacional del Adulto Mayor (SENAMA), realizó un encuentro intergeneracional inédito en la región de Valparaíso.",
    imageUrl: `${IMG}/2026/03/Foto-6-1-1.jpeg`,
  },
  {
    id: "f5",
    title:
      "“Mi Gabriela”: muestra artística colectiva inaugura homenaje a Gabriela Mistral en la USM",
    slug: "mi-gabriela-muestra-artistica-homenaje-mistral",
    date: "2026-03-12",
    category: "evento",
    excerpt:
      "Se inauguró una muestra artística colectiva en homenaje a Gabriela Mistral, abriendo un espacio de diálogo entre arte, género y memoria.",
    imageUrl: `${IMG}/2026/03/Foto-2.jpeg`,
  },
  {
    id: "f6",
    title:
      "Tecnologías del vínculo en STEM: investigación USM releva estrategias de permanencia de mujeres y diversidades",
    slug: "tecnologias-del-vinculo-permanencia-mujeres-diversidades-stem",
    date: "2026-03-09",
    category: "investigacion",
    excerpt:
      "Una investigación liderada en la universidad analizó estrategias de permanencia de mujeres y diversidades en carreras STEM, bajo el concepto de “tecnologías del vínculo”.",
    imageUrl: `${IMG}/2026/03/Captura-de-pantalla-2026-03-22-152251.png`,
  },
  {
    id: "f7",
    title:
      "Observatorio de Género acompaña jornada que proyecta la creación de la Red de Académicas USM",
    slug: "jornada-creacion-red-de-academicas-usm",
    date: "2026-01-19",
    category: "noticia",
    excerpt:
      "El Observatorio participó en una jornada orientada a proyectar la futura Red de Académicas de la universidad.",
    imageUrl: `${IMG}/2026/03/35-edited.jpeg`,
  },
  {
    id: "f8",
    title:
      "Cierre del proyecto “Orientaciones docentes para acompañar trayectorias de mujeres en STEM”",
    slug: "cierre-proyecto-orientaciones-docentes-trayectorias-mujeres-stem",
    date: "2025-11-18",
    category: "investigacion",
    excerpt:
      "Una charla de cierre presentó las orientaciones docentes desarrolladas para acompañar las trayectorias de mujeres en disciplinas STEM.",
    imageUrl: `${IMG}/2026/03/Imagen-de-WhatsApp-2025-12-15-a-las-15.30.54_9feebcef.jpg`,
  },
  {
    id: "f9",
    title:
      "Directora de Anillo Disonancias se reúne con el Observatorio de Género de Ciencias e Ingeniería",
    slug: "directora-anillo-disonancias-reunion-observatorio",
    date: "2024-08-13",
    category: "noticia",
    excerpt:
      "Investigadoras se reunieron para compartir perspectivas regionales sobre estudios de género en ciencia e ingeniería.",
    imageUrl: `${IMG}/2024/08/IMG_5481.jpg`,
  },
];

export type FallbackTeam = { name: string; role?: string; photoUrl?: string };

export const fallbackTeam: FallbackTeam[] = [
  { name: "Lorena Zuchel", role: "Fundadora e investigadora principal", photoUrl: `${IMG}/2026/03/Foto-Lorena.jpg` },
  { name: "Claudia López", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-2.jpg` },
  { name: "Paulina Santander", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Paulina.jpg` },
  { name: "Andrea Vásquez", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Andrea.jpg` },
  { name: "Pamela Soto", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Pamela.jpeg` },
  { name: "Yesenia Alegre", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-perfil-2.jpg` },
  { name: "Yessica Aguilera", role: "Investigadora", photoUrl: `${IMG}/2024/07/Jessica.jpg` },
  { name: "Claudia Grandón", role: "Investigadora", photoUrl: `${IMG}/2016/07/ClaudiaGrandon-colaboradora.jpeg` },
  { name: "Fernanda Carvajal", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Fernanda.jpg` },
  { name: "Ainhoa Vásquez", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Ainhoa.jpg` },
  { name: "Angela Cifuentes", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Angela.jpeg` },
  { name: "Mariana Paludi", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Mariana.jpeg` },
  { name: "Daniel Manzano", role: "Investigador", photoUrl: `${IMG}/2026/03/Foto-Daniel.jpg` },
  { name: "Heilym Ramírez", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Heilym.png` },
  { name: "Martha Claros", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Martha.jpeg` },
  { name: "Valeria Palma", role: "Investigadora", photoUrl: `${IMG}/2026/03/Sin-titulo-400-x-400-px-1.png` },
  { name: "Claudia Alvarado", role: "Investigadora", photoUrl: `${IMG}/2026/03/Foto-Claudia.jpg` },
  { name: "Cecilia Reyes", role: "Investigadora", photoUrl: `${IMG}/2026/04/CECILIA-REYES-PARA-WEB-400x400-1.png` },
];

// Recursos (Vínculos, Archivos, Investigaciones, Publicaciones, Datos).
// `body` son párrafos de texto plano que el seed convierte a Portable Text.
// `externalUrl` (solo vínculos) hace que la tarjeta abra un enlace externo.
export type FallbackResource = {
  slug: string;
  type: "vinculo" | "archivo" | "investigacion" | "publicacion" | "dato";
  title: string;
  date?: string; // ISO
  description?: string;
  imageUrl?: string;
  externalUrl?: string;
  body?: string[];
};

export const fallbackResources: FallbackResource[] = [
  // ---- Publicaciones ----
  {
    slug: "inequalities-computational-thinking",
    type: "publicacion",
    title:
      "González-Pizarro, F., López, C., Vásquez, A. & Castro, C. (2023). Inequalities in computational thinking among incoming students in a STEM Chilean university",
    date: "2023-01-01",
    description:
      "Artículo publicado en IEEE Transactions on Education sobre desigualdades en pensamiento computacional en estudiantes que ingresan a una universidad STEM chilena.",
    imageUrl: `${IMG}/2026/04/Imagen3.png`,
    body: [
      "Artículo publicado en IEEE Transactions on Education que analiza las desigualdades en pensamiento computacional entre estudiantes que ingresan a una universidad chilena con sello STEM.",
    ],
  },
  {
    slug: "imaginarios-situados-catedra-teorias-feministas",
    type: "publicacion",
    title:
      "Imaginarios Situados: (Haciendo) historia de la Cátedra Teorías Feministas y Equidad de Género en una universidad chilena con sello STEM",
    date: "2026-04-01",
    description:
      "Publicación que reconstruye la historia de la Cátedra Teorías Feministas y Equidad de Género en la USM.",
    imageUrl: `${IMG}/2026/04/Imagen2.jpg`,
    body: [
      "Publicación que reconstruye la historia de la Cátedra Teorías Feministas y Equidad de Género en una universidad chilena con sello STEM.",
    ],
  },
  {
    slug: "desafios-genero-stem-justicia-epistemica",
    type: "publicacion",
    title:
      "Desafíos de género en STEM: contribuciones filosóficas para una justicia epistémica",
    date: "2026-03-23",
    description:
      "Contribuciones filosóficas para pensar la justicia epistémica frente a los desafíos de género en STEM.",
    imageUrl: `${IMG}/2026/03/Captura-de-pantalla-2026-03-23-180859.png`,
    body: [
      "Contribuciones filosóficas para pensar la justicia epistémica frente a los desafíos de género en las disciplinas STEM.",
    ],
  },
  {
    slug: "ppt-observatorio-presentacion",
    type: "publicacion",
    title: "PPT Observatorio de Género: Presentación",
    date: "2026-03-23",
    description: "Presentación institucional del Observatorio de Género.",
    body: ["Presentación institucional del Observatorio de Género en Ciencia e Ingeniería."],
  },
  {
    slug: "discurso-encuentro-vejeces-diversas",
    type: "publicacion",
    title: "Discurso Encuentro vejeces diversas",
    date: "2026-03-12",
    description: "Discurso pronunciado en el encuentro sobre vejeces diversas.",
    body: ["Discurso pronunciado en el marco del encuentro sobre vejeces diversas."],
  },
  {
    slug: "palabras-inaugurales-gabriela-orgullo",
    type: "publicacion",
    title: "Palabras inaugurales Gabriela y Orgullo",
    date: "2026-03-12",
    description:
      "Palabras inaugurales de la muestra en homenaje a Gabriela Mistral y del mes del Orgullo.",
    body: [
      "Palabras inaugurales de la muestra en homenaje a Gabriela Mistral y de las actividades del mes del Orgullo.",
    ],
  },

  // ---- Investigaciones ----
  {
    slug: "orientaciones-docentes-mujeres-stem",
    type: "investigacion",
    title:
      "Elaboración de orientaciones docentes para el acompañamiento de trayectorias de mujeres en STEM",
    date: "2026-03-23",
    description:
      "Orientaciones docentes dirigidas a formadores de carreras técnicas de la UTFSM para acompañar las trayectorias de mujeres en STEM.",
    body: [
      "Proyecto orientado a elaborar orientaciones docentes para el acompañamiento de trayectorias estudiantiles de mujeres en STEM, dirigidas a formadores en carreras técnicas de la UTFSM.",
    ],
  },
  {
    slug: "mas-mujeres-en-ciencia",
    type: "investigacion",
    title:
      "Acompañamiento de trayectorias educativas: «Más mujeres en ciencia» desde un enfoque de género",
    date: "2026-03-23",
    description:
      "Iniciativa de Investigación para el Desarrollo con enfoque de género para acompañar trayectorias educativas.",
    body: [
      "Iniciativa de Investigación para el Desarrollo, con enfoque de género, para el acompañamiento de trayectorias educativas bajo el lema «Más mujeres en ciencia».",
    ],
  },
  {
    slug: "diagnostico-variables-trayectorias-stem",
    type: "investigacion",
    title:
      "Diagnóstico de las variables que condicionan las trayectorias educativas de las estudiantes en áreas STEM",
    date: "2026-03-23",
    description:
      "Estudio diagnóstico sobre las variables que condicionan las trayectorias educativas de las estudiantes en áreas STEM.",
    body: [
      "Estudio titulado «Diagnóstico de las variables que condicionan las trayectorias educativas de las estudiantes en áreas STEM».",
    ],
  },
  {
    slug: "chile-wic-2018",
    type: "investigacion",
    title: "Chile WiC 2018 – 3 días después",
    date: "2018-10-29",
    description:
      "Reflexión tras la organización del VII Encuentro Chileno de Mujeres en Computación.",
    body: [
      "Reflexión escrita a los tres días de organizar el VII Encuentro Chileno de Mujeres en Computación (Chile WiC 2018).",
    ],
  },
  {
    slug: "mujeres-casco-bototos-alalus",
    type: "investigacion",
    title:
      "Nota referente al artículo «Mujeres de Casco y Bototos (y calculadora)», Revista Alalús (1983), UTFSM",
    date: "2016-11-30",
    description:
      "Nota sobre la Revista Alalús, nacida de un taller de periodismo en la UTFSM en los años 80.",
    body: [
      "Nota referente al artículo «Mujeres de Casco y Bototos (y calculadora)» de la Revista Alalús (1983), surgida de un taller de periodismo en la UTFSM.",
    ],
  },
  {
    slug: "metodologias-activas",
    type: "investigacion",
    title: "Sobre usar metodologías activas",
    date: "2016-11-07",
    description:
      "Reflexión desde un coloquio sobre métodos de enseñanza activos, discusión de casos y revisión de pares.",
    body: [
      "Reflexión a partir de un coloquio sobre el uso de metodologías activas de enseñanza, incluyendo discusión de casos y revisión de pares.",
    ],
  },
  {
    slug: "igualdad-nch3262",
    type: "investigacion",
    title: "Igualdad de género, co-responsabilidad, NCh3262",
    date: "2016-11-01",
    description:
      "Notas de un curso de formación de SernamEG para agentes de igualdad.",
    body: [
      "Notas a partir de un curso de formación de SernamEG para agentes de igualdad, sobre la norma NCh3262 de igualdad de género y conciliación.",
    ],
  },
  {
    slug: "jovenes-en-investigacion",
    type: "investigacion",
    title: "Jóvenes en investigación: desafíos a una brecha aún pendiente",
    date: "2016-10-04",
    description:
      "Sobre los resultados del Fondecyt de Iniciación 2016 y la brecha de género en investigación.",
    body: [
      "A propósito de los resultados del concurso Fondecyt de Iniciación 2016, en que 288 proyectos de diversas universidades chilenas fueron seleccionados, se analiza la brecha de género aún pendiente entre jóvenes en investigación.",
    ],
  },
  {
    slug: "mujeres-ingenieria-eeuu-canada-2014",
    type: "investigacion",
    title:
      "En 2014, en Estados Unidos y Canadá, la proporción de mujeres estudiando y graduándose de ingeniería promedia el 20%",
    date: "2016-09-22",
    description:
      "Estudio de la American Society for Engineering Education sobre 368 universidades de EE.UU. y 9 de Canadá.",
    body: [
      "Estudio de la American Society for Engineering Education que, en 2014, cubrió 368 universidades de Estados Unidos y 9 de Canadá, mostrando que la proporción de mujeres estudiando y graduándose de ingeniería promedia el 20%.",
    ],
  },
  {
    slug: "representacion-femenina-docente-utfsm",
    type: "investigacion",
    title:
      "La planta docente de la UTFSM tiene una representación femenina mayor que la académica",
    date: "2016-09-22",
    description:
      "Sobre la representación femenina en la planta docente de los campus de la UTFSM.",
    body: [
      "Análisis sobre la representación femenina en la planta docente de la UTFSM en sus sedes de Santiago, Valparaíso, Viña del Mar y Concepción.",
    ],
  },
  {
    slug: "linea-1-afectos-trayectorias-stem",
    type: "investigacion",
    title: "Línea 1: Afectos, trayectorias e interseccionalidades en STEM",
    date: "2026-04-21",
    description:
      "Línea de investigación integrada, entre otras, por la Dra. Paulina Santander y la Dra. Martha Claros.",
    body: [
      "Línea de investigación «Afectos, trayectorias e interseccionalidades en STEM», integrada, entre otras, por la Dra. Paulina Santander y la Dra. Martha Claros.",
    ],
  },
  {
    slug: "linea-2-democracia-politica",
    type: "investigacion",
    title: "Línea 2: Democracia y política (nombre tentativo)",
    date: "2026-04-21",
    description:
      "Línea de investigación integrada, entre otras, por la Dra. Lorena Zuchel y la Dra. Heilym Ramírez.",
    body: [
      "Línea de investigación «Democracia y política» (nombre tentativo), integrada, entre otras, por la Dra. Lorena Zuchel y la Dra. Heilym Ramírez.",
    ],
  },
  {
    slug: "linea-3-epistemologias-trans-feministas",
    type: "investigacion",
    title:
      "Línea 3: Epistemologías trans-feministas, prácticas sexo-disidentes y masculinidades contemporáneas",
    date: "2026-04-21",
    description:
      "Línea de investigación integrada, entre otras, por la Dra. Fernanda Carvajal y la Dra. Ainhoa Vásquez.",
    body: [
      "Línea de investigación «Epistemologías trans-feministas, prácticas sexo-disidentes y masculinidades contemporáneas», integrada, entre otras, por la Dra. Fernanda Carvajal y la Dra. Ainhoa Vásquez.",
    ],
  },
  {
    slug: "linea-4-salud-cuidados",
    type: "investigacion",
    title: "Línea 4: Salud, organización y cuidados",
    date: "2026-04-21",
    description:
      "Línea de investigación integrada, entre otras, por la Dra. Paulina Santander, la Dra. Angela Cifuentes y el Dr. Daniel Manzano.",
    body: [
      "Línea de investigación «Salud, organización y cuidados», integrada, entre otras, por la Dra. Paulina Santander, la Dra. Angela Cifuentes y el Dr. Daniel Manzano.",
    ],
  },

  // ---- Archivos (hitos históricos) ----
  {
    slug: "1947-primeras-mujeres-utfsm",
    type: "archivo",
    title:
      "1947 · Primeras mujeres estudiantes de la UTFSM: Escuela de Decorado de Interiores",
    date: "1947-01-01",
    description:
      "Registro de las primeras mujeres estudiantes de la UTFSM, en la Escuela de Decorado de Interiores.",
    imageUrl: `${IMG}/2016/09/Imagen-3.png`,
    body: [
      "Registro histórico de las primeras mujeres estudiantes de la UTFSM, en la Escuela de Decorado de Interiores (1947).",
    ],
  },
  {
    slug: "1961-autoridades-mujeres",
    type: "archivo",
    title:
      "1961 · Primera lista de autoridades de la UTFSM que incluye a mujeres",
    date: "1961-01-01",
    description:
      "Primera lista de autoridades de la UTFSM en la que aparecen mujeres.",
    imageUrl: `${IMG}/2016/11/Autoridades-1961_2-678x1024.jpg`,
    body: ["Primera lista de autoridades de la UTFSM que incluye a mujeres (1961)."],
  },
  {
    slug: "1965-primera-ingeniera-utfsm",
    type: "archivo",
    title: "1965 · Primera mujer ingeniera en la UTFSM (discurso del rector)",
    date: "1965-01-01",
    description:
      "Documento del discurso del rector sobre la primera mujer ingeniera titulada en la UTFSM.",
    imageUrl: `${IMG}/2016/09/Captura-de-pantalla-2016-09-21-22.53.45.png`,
    body: [
      "Discurso del rector con motivo de la titulación de la primera mujer ingeniera de la UTFSM (1965).",
    ],
  },
  {
    slug: "1975-primera-ingeniera-electronica",
    type: "archivo",
    title:
      "1975 · Primera mujer que se gradúa de Ingeniera de Ejecución Electrónica (Diario La Tercera Hora)",
    date: "1975-01-01",
    description:
      "Recorte del Diario La Tercera Hora sobre la primera mujer graduada de Ingeniería de Ejecución Electrónica.",
    imageUrl: `${IMG}/2016/09/Captura-de-pantalla-2016-09-21-23.57.09.png`,
    body: [
      "Recorte del Diario La Tercera Hora sobre la primera mujer que se gradúa de Ingeniera de Ejecución Electrónica (1975).",
    ],
  },
  {
    slug: "1983-mujeres-casco-bototos",
    type: "archivo",
    title: "1983 · Mujeres de casco y bototos (y calculadora)",
    date: "1983-01-01",
    description:
      "Reportaje de la Revista Alalús sobre mujeres en la ingeniería de la UTFSM.",
    imageUrl: `${IMG}/2016/11/alalus001-780x1024.jpg`,
    body: ["Reportaje «Mujeres de casco y bototos (y calculadora)» de la Revista Alalús (1983)."],
  },
  {
    slug: "1983-entrevista-1",
    type: "archivo",
    title: "1983 · Entrevista 1 de «Mujeres de casco y bototos (y calculadora)»",
    date: "1983-01-02",
    description: "Primera entrevista del reportaje de la Revista Alalús (1983).",
    imageUrl: `${IMG}/2016/11/alalus003-796x1024.jpg`,
    body: ["Primera entrevista del reportaje «Mujeres de casco y bototos (y calculadora)» (1983)."],
  },
  {
    slug: "1983-entrevista-2",
    type: "archivo",
    title: "1983 · Entrevista 2 de «Mujeres de casco y bototos (y calculadora)»",
    date: "1983-01-03",
    description: "Segunda entrevista del reportaje de la Revista Alalús (1983).",
    imageUrl: `${IMG}/2016/11/alalus007-791x1024.jpg`,
    body: ["Segunda entrevista del reportaje «Mujeres de casco y bototos (y calculadora)» (1983)."],
  },
  {
    slug: "1983-entrevista-3",
    type: "archivo",
    title: "1983 · Entrevista 3 de «Mujeres de casco y bototos (y calculadora)»",
    date: "1983-01-04",
    description: "Tercera entrevista del reportaje de la Revista Alalús (1983).",
    imageUrl: `${IMG}/2016/11/alalus012-780x1024.jpg`,
    body: ["Tercera entrevista del reportaje «Mujeres de casco y bototos (y calculadora)» (1983)."],
  },

  // ---- Vínculos (organizaciones y recursos externos) ----
  {
    slug: "teorias-feministas-usm",
    type: "vinculo",
    title: "Teorías Feministas USM",
    description:
      "Cátedra e iniciativa de teorías feministas en la USM. Instagram: @teoriasfeministas.usm",
    imageUrl: `${IMG}/2026/04/502315664_17854715622462798_7366874024478353559_n.jpg`,
    externalUrl: "https://www.instagram.com/teoriasfeministas.usm/",
  },
  {
    slug: "sindicato-afrodita",
    type: "vinculo",
    title: "Sindicato Afrodita",
    description:
      "Organización sindical feminista. Instagram: @sindicato_afrodita",
    imageUrl: `${IMG}/2026/04/246861175_183671413874786_1494638313189891935_n.jpg`,
    externalUrl: "https://www.instagram.com/sindicato_afrodita/",
  },
  {
    slug: "articulos-de-interes",
    type: "vinculo",
    title: "Artículos de interés",
    description:
      "Recursos como la «Guía ilustrada para una comunicación sin estereotipos de género» del Ministerio Secretaría General de Gobierno.",
    imageUrl: `${IMG}/2016/10/Screen-Shot-2016-11-21-at-12.16.21-PM.png`,
    body: [
      "Selección de artículos y recursos de interés, entre ellos la «Guía ilustrada para una comunicación sin estereotipos de género» del Ministerio Secretaría General de Gobierno de Chile.",
    ],
  },
  {
    slug: "eventos-internacionales-mujeres",
    type: "vinculo",
    title: "Eventos internacionales de mujeres",
    description:
      "Referencias a eventos como el Seminario Fazendo Gênero, encuentro trienal de mujeres de diversos campos.",
    imageUrl: `${IMG}/2016/10/Screen-Shot-2016-11-21-at-11.51.22-AM.png`,
    body: [
      "Referencias a eventos internacionales de mujeres, como el Seminario Fazendo Gênero, encuentro trienal que reúne a mujeres de diversos campos.",
    ],
  },
  {
    slug: "mujeres-en-informatica",
    type: "vinculo",
    title: "Mujeres en la informática",
    description:
      "Women in Technology, organización estadounidense enfocada en el avance de las mujeres en tecnología.",
    imageUrl: `${IMG}/2016/10/Screen-Shot-2016-11-21-at-12.08.52-PM.png`,
    body: [
      "Women in Technology es una organización estadounidense enfocada en promover el avance de las mujeres en la tecnología.",
    ],
  },
];

// Textos por defecto de la portada (Inicio). Se sobrescriben desde el CMS
// (homePage) si existen.
export const fallbackHome = {
  heroBadge: "Universidad Técnica Federico Santa María",
  heroTitle: "Género en la ciencia y la ingeniería",
  heroSubtitle:
    "Un espacio interdisciplinario de reflexión y acción sobre las relaciones de género en la sociedad, observadas a través de la participación en la ciencia y la ingeniería.",
  heroCtaPrimary: "Conócenos",
  heroCtaSecondary: "Ver noticias",
  missionEyebrow: "Quiénes Somos",
  missionTitle: "Conocimiento situado para una academia más justa",
  missionText:
    "Somos una unidad interdisciplinaria de la USM dedicada a la investigación, la reflexión crítica y la acción sobre las relaciones de género en la ciencia y la tecnología. Con más de una década de trabajo, hemos transitado desde el foco en la inclusión hacia una perspectiva intercultural que busca transformar las condiciones estructurales y simbólicas del quehacer académico.",
  missionLinkLabel: "Conoce nuestra historia",
  newsEyebrow: "Actualidad",
  newsTitle: "Últimas noticias",
  newsText:
    "Actividades, investigaciones y reflexiones recientes del Observatorio.",
  newsLinkLabel: "Ver todas",
  resourcesEyebrow: "Recursos",
  resourcesTitle: "Explora nuestro trabajo",
  resourceCards: [
    {
      title: "Investigaciones",
      description: "Proyectos y estudios sobre género en ciencia e ingeniería.",
      href: "/investigaciones",
    },
    {
      title: "Publicaciones",
      description: "Artículos, informes y material académico del Observatorio.",
      href: "/publicaciones",
    },
    {
      title: "Datos",
      description:
        "Indicadores sobre participación de mujeres y diversidades en STEM.",
      href: "/datos",
    },
    {
      title: "Archivos",
      description: "Documentos, registros y memoria de nuestras actividades.",
      href: "/archivos",
    },
  ],
  contactTitle: "¿Quieres colaborar o saber más?",
  contactText:
    "Escríbenos para conocer nuestras investigaciones, actividades y formas de participación.",
  contactButton: "Contáctanos",
};

export const fallbackAbout = {
  intro:
    "El Observatorio de Género en Ciencia e Ingeniería es una unidad interdisciplinaria de la Universidad Técnica Federico Santa María dedicada a la investigación, la reflexión crítica y la acción sobre las relaciones de género en la ciencia y la tecnología.",
  history: [
    "El Observatorio nace de un proyecto interno multidisciplinario (2016–2017, N° 216.32.1) que estudió las trayectorias profesionales de mujeres tituladas de ingeniería de la USM. El proyecto fue liderado por la Dra. Lorena Zuchel, junto a las y los co-investigadores Cecilia Reyes, Claudia López, Paulina Santander y Jorge Cea, con la asistente de investigación Jennifer Ceballos.",
    "La investigación reveló la falta de datos sistematizados sobre la participación de mujeres y dejó en evidencia desigualdades estructurales, lo que impulsó la creación del Observatorio como un espacio permanente de producción de conocimiento.",
    "Con más de diez años de actividad, el Observatorio ha desarrollado investigaciones con financiamiento interno y externo, publicaciones, talleres e iniciativas formativas. Entre ellas destaca el curso «Enfoque de Género para una educación no sexista», dictado en Valparaíso y Santiago en enero de 2019 dentro del diplomado en docencia de la USM.",
  ],
  vision: [
    "El Observatorio ha transitado desde un foco en la inclusión hacia una perspectiva intercultural, que enfatiza la transformación de las condiciones estructurales y simbólicas del quehacer académico para promover espacios más justos, diversos y democráticos.",
    "Su trabajo se sustenta en el conocimiento situado, la interdisciplinariedad y una mirada crítica de la ciencia y la ingeniería.",
  ],
  mission: [
    "Constituirse en un espacio interdisciplinario de reflexión y acción sobre las relaciones de género en la sociedad, observadas a través de la participación en la ciencia y la ingeniería.",
  ],
};
