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

export type TeamLinks = {
  website?: string;
  scholar?: string;
  linkedin?: string;
  orcid?: string;
};

export type FallbackTeam = {
  name: string;
  slug: string;
  role?: string;
  photoUrl?: string;
  degrees?: string[];
  bio?: string[];
  researchAreas?: string;
  links?: TeamLinks;
};

export const fallbackTeam: FallbackTeam[] = [
  {
    name: "Lorena Zuchel",
    slug: "team-lorena",
    role: "Miembro fundadora del Observatorio de Género y académica del Departamento de Estudios Humanísticos USM",
    photoUrl: `${IMG}/2026/03/Foto-Lorena.jpg`,
    degrees: [
      "Bachiller en Filosofía y Humanidades, Universidad Alberto Hurtado",
      "Licenciada en Filosofía, Universidad Alberto Hurtado",
      "Doctora en Filosofía, Universidad de Deusto",
    ],
    bio: [
      "Es bachiller en filosofía y humanidades y licenciada en filosofía por la Universidad Alberto Hurtado, y doctora en filosofía por la Universidad de Deusto. Ha ejercido como profesora de filosofía en pregrado y postgrado en varias universidades chilenas, enseñando principalmente historia de la filosofía, ética y filosofía latinoamericana. Ha sido investigadora responsable y patrocinante de proyectos Fondecyt del Gobierno de Chile.",
      "Ha escrito artículos y capítulos de libros, con especial dedicación en el pensamiento de Ignacio Ellacuría y de Raúl Fornet-Betancourt. Ha coeditado varios libros, entre ellos Contrabandos: Escrituras y Políticas en la frontera entre Bolivia y Chile (2016), La universidad chilena en los albores del siglo XX (2016), DesHechos: lo que no se ve de lo tecnológico como desafío (2017) e Interculturalidad y Reconocimiento (2019). Es coordinadora de Las Américas de la Escuela Internacional de Filosofía Intercultural.",
    ],
    researchAreas: "Filosofía intercultural y feminismo interseccional",
    links: { website: "https://utfsm.academia.edu/LorenaZuchel" },
  },
  {
    name: "Claudia López",
    slug: "claudia-lopez",
    role: "Profesora asociada UTFSM e investigadora principal en CENIA",
    photoUrl: `${IMG}/2026/03/Foto-2.jpg`,
    degrees: [
      "Ph.D. in Information Sciences and Technology (2016), University of Pittsburgh",
      "Magíster en Ciencia de la Ingeniería Informática (2006), Universidad Técnica Federico Santa María",
      "Ingeniería Civil Informática (2006), Universidad Técnica Federico Santa María",
    ],
    bio: [
      "Es ingeniera civil en informática y obtuvo su doctorado en Ciencias y Tecnologías de la Información en la Universidad de Pittsburgh. Su investigación se enfoca en la inteligencia artificial (IA) centrada en las personas y la interacción humano-computador (HCI). Le interesa particularmente cómo los ciudadanos perciben la IA, mejorar su transparencia y promover un enfoque sociotécnico de la IA en el discurso público.",
    ],
    researchAreas: "IA centrada en las personas e interacción humano-computador (HCI)",
    links: {
      website: "https://claudialopezmoncada.com/",
      scholar: "https://scholar.google.com/citations?user=vw1dhvcAAAAJ&hl=en",
      linkedin: "https://www.linkedin.com/in/claudia-lopez-0218164",
    },
  },
  {
    name: "Paulina Santander",
    slug: "paulina-santander",
    role: "Docente adjunta del Departamento de Estudios Humanísticos y cofundadora del Observatorio de Género",
    photoUrl: `${IMG}/2026/03/Foto-Paulina.jpg`,
    degrees: [
      "Psicóloga y Licenciada en Psicología (2010), Universidad de Valparaíso",
      "Magíster en Comunicación y Educación (2014), Universidad Autónoma de Barcelona",
      "Doctora en Psicología (2018), Pontificia Universidad Católica de Valparaíso",
    ],
    bio: [
      "Es docente adjunta del Departamento de Estudios Humanísticos de la UTFSM y cofundadora del Observatorio de Género en Ciencias e Ingeniería. Es psicóloga, magíster en Comunicación y Educación, y doctora en Psicología por la Pontificia Universidad Católica de Valparaíso.",
      "Sus líneas de investigación se centran en las trayectorias estudiantiles del área STEM desde un enfoque interseccional de género, así como en género y emprendimiento, con especial énfasis en mujeres microempresarias. Además, posee un área de trabajo en vinculación con el medio orientada a género, brechas digitales y microemprendimiento.",
    ],
    researchAreas: "Género y STEM; emprendimiento y género",
    links: { scholar: "https://scholar.google.com/citations?user=InFZfZsAAAAJ&hl=es" },
  },
  {
    name: "Andrea Vásquez",
    slug: "andrea-vasquez",
    role: "Docente adjunta del Departamento de Informática USM y jefa de la unidad de educación a distancia",
    photoUrl: `${IMG}/2026/03/Foto-Andrea.jpg`,
    degrees: [
      "Ingeniera Civil de Computación",
      "Doctora en Ciencias de la Ingeniería, mención informática educativa, Pontificia Universidad Católica",
    ],
    bio: [
      "Es docente adjunta del Departamento de Informática de la USM y coordina el curso de Programación en Casa Central, que atiende a más de 900 estudiantes por semestre. Sus publicaciones recientes se centran en la investigación formativa en STEM. Fue la primera directora de acompañamiento estudiantil en la USM, liderando iniciativas de apoyo académico y psicoeducativo orientadas a mejorar la retención y la titulación oportuna. Actualmente ejerce como jefa de la unidad de educación a distancia.",
    ],
    researchAreas: "Tecnología educativa, enseñanza de la computación y aprendizaje colaborativo apoyado por computador",
    links: { scholar: "https://scholar.google.com/citations?hl=en&user=ld-uISgAAAAJ" },
  },
  {
    name: "Pamela Soto",
    slug: "pamela-soto-2",
    role: "Directora de Género e investigadora del Observatorio de Género USM",
    photoUrl: `${IMG}/2026/03/Foto-Pamela.jpeg`,
    degrees: ["Profesora y Licenciada en Filosofía", "Doctora en Filosofía"],
    bio: [
      "Doctora en Filosofía y directora de género en la USM. Es investigadora principal del Proyecto Anillo ATE220035, titulado Biopolítica, género y creación: nuevas formas de gobierno de la vida y las relaciones sociales de género. Integra la Red de Filósofas Feministas en Chile.",
      "En 2023 publicó el libro María Zambrano. Los tiempos de la democracia con Editorial Herder de Barcelona, y cuenta con publicaciones en revistas nacionales e internacionales de filosofía política.",
    ],
    researchAreas: "Género y democracia, mujeres en STEM, y la obra de María Zambrano",
    links: { orcid: "https://orcid.org/0000-0002-0316-0726" },
  },
  {
    name: "Yesenia Alegre",
    slug: "yesenia-alegre-valencia",
    role: "Investigadora postdoctoral del Departamento de Estudios Humanísticos e investigadora del Observatorio de Género (USM)",
    photoUrl: `${IMG}/2026/03/Foto-perfil-2.jpg`,
    degrees: [
      "Socióloga",
      "Magíster en Estudios Culturales, Universidad ARCIS",
      "Doctora en Estudios Interdisciplinarios sobre Pensamiento, Cultura y Sociedad, Universidad de Valparaíso",
    ],
    bio: [
      "Es socióloga y doctora, con magíster en Estudios Culturales. Se desempeña como académica e investigadora en las áreas de Género y Sexualidades, Estudios Feministas y Trans, y Trayectorias de Mujeres en STEM.",
      "Actualmente trabaja como investigadora postdoctoral en la USM y colabora profesionalmente con el Sindicato Afrodita de Valparaíso.",
    ],
    researchAreas: "Género y Sexualidades; Estudios Feministas y Trans; Trayectorias de Mujeres en STEM",
    links: {
      scholar: "https://scholar.google.com/citations?user=WJ9yG7YAAAAJ&hl=es",
      linkedin: "https://www.linkedin.com/in/yesenia-alegre-valencia-87081253/",
    },
  },
  {
    name: "Yessica Aguilera",
    slug: "yessica-alicia-aguilera-fuentes",
    role: "Integrante del Observatorio de Género en Ciencia e Ingeniería (USM)",
    photoUrl: `${IMG}/2024/07/Jessica.jpg`,
    degrees: [
      "Profesora de Inglés, Universidad de Concepción",
      "Magíster en Innovación Curricular y Evaluación, Universidad del Desarrollo",
      "Doctorado en Educación, Universidad Católica de la Santísima Concepción",
    ],
    bio: [
      "Es Profesora de Inglés con posgrados en innovación curricular, evaluación y educación. Su carrera se centra en mejorar los procesos de enseñanza-aprendizaje en educación superior, especialmente mediante estrategias pedagógicas innovadoras y sistemas de evaluación formativa y sumativa.",
      "Ha participado en proyectos de investigación sobre docencia y en estudios de género, particularmente en el análisis de las trayectorias académicas de estudiantes mujeres en carreras técnicas. Su trabajo integra una mirada crítica sobre las desigualdades educativas, buscando promover la inclusión, permanencia y éxito académico con perspectiva de género.",
    ],
    researchAreas: "Innovación curricular en educación superior; evaluación de los aprendizajes; didáctica del inglés; género y educación",
  },
  {
    name: "Claudia Grandón",
    slug: "claudia-grandon",
    role: "Colaboradora del Observatorio de Género en Ciencia e Ingeniería (USM)",
    photoUrl: `${IMG}/2016/07/ClaudiaGrandon-colaboradora.jpeg`,
    degrees: [
      "Ingeniera en Prevención de Riesgos",
      "Magíster en Higiene Ocupacional, Universidad Politécnica de Cataluña",
    ],
    bio: [
      "Es una profesional del área de Ingeniería en Prevención de Riesgos con formación de posgrado y diplomados en docencia universitaria, higiene ocupacional, gestión de riesgos de desastres y gestión logística. Obtuvo su Magíster en Higiene Ocupacional en la Universidad Politécnica de Cataluña y un Diplomado en Docencia Universitaria Basada en Competencias para la Formación Técnica en la UTFSM.",
      "Trabaja en docencia y gestión académica en educación superior, y participa en la Mesa Regional de Vigilancia de Salud Ocupacional y en la Mesa Regional de Educación Superior para la Reducción del Riesgo de Desastres. Dirige el proyecto de investigación docente sobre orientaciones para el acompañamiento de trayectorias estudiantiles de mujeres en STEM en carreras técnicas de la UTFSM.",
    ],
    researchAreas: "Género y prevención de riesgos; trayectorias de mujeres en STEM",
  },
  {
    name: "Fernanda Carvajal",
    slug: "fernanda-carvajal",
    role: "Investigadora Asistente del CONICET y del Instituto de Investigación en Estudios de Género (UBA)",
    photoUrl: `${IMG}/2026/03/Foto-Fernanda.jpg`,
    degrees: [
      "Socióloga, Pontificia Universidad Católica de Chile",
      "Magíster en Comunicación y Cultura, Universidad de Buenos Aires",
      "Doctora en Ciencias Sociales, Universidad de Buenos Aires",
    ],
    bio: [
      "Actualmente desarrolla un Fondecyt de Iniciación titulado «Huellas trans*históricas. Insistencias y desestabilizaciones en los dispositivos legales y narrativos de control de la diferencia sexo-genérica en Chile 1960-1990», radicado en el Observatorio de Género en Ciencia e Ingeniería de la USM.",
      "Es autora del libro «La Convulsión coliza» (Yeguas del Apocalipsis 1987-1997) (Metales Pesados, 2023) y ha publicado artículos en revistas nacionales e internacionales. Integra la Red Conceptualismos del Sur y el Programa Sexo y Revolución del CeDInCI (UNSAM). Ha colaborado en la constitución de archivos comunitarios y de arte contemporáneo, como el Archivo de las Yeguas del Apocalipsis, el Archivo Colectivo de Acciones de Arte (CADA) y el Archivo del Sindicato Afrodita.",
    ],
    researchAreas: "Biopolítica; Estudios Feministas, Queer y Trans; Estética y Política",
    links: {
      website: "https://uba.academia.edu/FernandaCarvajal",
      orcid: "https://orcid.org/0000-0001-8259-4532",
    },
  },
  {
    name: "Ainhoa Vásquez",
    slug: "ainhoa-vasquez-mejias",
    role: "Académica del Departamento de Estudios Humanísticos de la UTFSM",
    photoUrl: `${IMG}/2026/03/Foto-Ainhoa.jpg`,
    degrees: ["Doctora en Literatura, Pontificia Universidad Católica de Chile"],
    bio: [
      "Doctora en Literatura por la Pontificia Universidad Católica de Chile. Es académica del Departamento de Estudios Humanísticos de la Universidad Técnica Federico Santa María.",
      "Ha publicado más de cuarenta artículos y capítulos de libros sobre narcocultura y violencia de género desde los estudios culturales. Es autora de los libros «Narcocultura. Masculinidad precaria, violencia y espectáculo» (Paidós, 2024), «No mirar: Tres razones para defender las narcoseries» (2020) y «Feminicidio en Chile: Una realidad ficcionada» (Cuarto Propio, 2015).",
    ],
    researchAreas: "Narcocultura, literatura latinoamericana contemporánea, música urbana, estudios de género y estudios culturales",
    links: { scholar: "https://scholar.google.com/citations?user=eyfajWsAAAAJ&hl=es" },
  },
  {
    name: "Angela Cifuentes",
    slug: "angela-cifuentes-astete",
    role: "Investigadora Postdoctoral en Género, UTFSM (Campus San Joaquín)",
    photoUrl: `${IMG}/2026/03/Foto-Angela.jpeg`,
    degrees: [
      "Psicóloga, Universidad de Santiago de Chile",
      "Magíster en Psicología Clínica de Adultos, Universidad de Chile",
      "Doctora en Ciencias Sociales, Universidad de Chile",
      "Doctora en Antropología y Comunicación, Universitat Rovira i Virgili (co-tutela)",
    ],
    bio: [
      "Actualmente es Investigadora Postdoctoral en Género en la Universidad Técnica Federico Santa María, Campus San Joaquín, y docente de la cátedra «Teorías Feministas y Equidad de Género» en el Departamento de Estudios Humanísticos USM.",
      "Se adjudicó un proyecto FONDECYT Postdoctoral ANID 2026 sobre cuidado de la salud mental estudiantil en universidades chilenas. Es Investigadora Asociada del LaPSoS (Universidad de Chile), miembro externo del MARC (Universitat Rovira i Virgili) e integrante de la red Non conformes. Durante 15 años se ha desempeñado como psicóloga clínica/psicoanalista en contextos institucionales públicos y privados.",
    ],
    researchAreas: "Epistemologías feministas y economías afectivas; salud mental; psicoanálisis y feminismos; estudios sobre ciencia, tecnología y sociedad",
    links: {
      scholar: "https://scholar.google.com/citations?user=WKhfxoEAAAAJ&hl=es",
      linkedin: "https://www.linkedin.com/in/angela-cifuentes-b95a8422",
      orcid: "https://orcid.org/0000-0002-1908-9178",
    },
  },
  {
    name: "Mariana Paludi",
    slug: "mariana-i-paludi",
    role: "Profesora Asistente (tenure-track), Departamento de Ingeniería Comercial UTFSM",
    photoUrl: `${IMG}/2026/03/Foto-Mariana.jpeg`,
    degrees: [
      "Licenciada en Administración de Empresas, Universidad de Buenos Aires",
      "Magíster en Estudios Organizacionales, Universidad de San Andrés",
      "PhD in Management, Saint Mary's University (Canadá)",
    ],
    bio: [
      "Mariana I. Paludi es académica e investigadora en el área de Comportamiento Organizacional y Estudios Organizacionales Críticos, y Profesora Asistente en el Departamento de Ingeniería Comercial de la Universidad Técnica Federico Santa María.",
      "Su trayectoria es internacional y transdisciplinaria, con formación en Argentina, Chile y Canadá. Combina docencia, investigación y vinculación con el medio, enfatizando enfoques feministas, decoloniales y críticos aplicados al estudio de organizaciones, trabajo y desigualdades de género.",
    ],
    researchAreas: "Género, feminismos y organizaciones; diversidad, equidad e inclusión; estudios organizacionales críticos; feminismo decolonial",
    links: {
      website: "https://marianapaludi.com/",
      scholar: "https://scholar.google.es/citations?hl=es&user=5c2i-VsAAAAJ",
      linkedin: "https://www.linkedin.com/in/mariana-i-paludi-5405866",
    },
  },
  {
    name: "Daniel Manzano",
    slug: "daniel-manzano",
    role: "Docente de Ciencias Sociales y Coordinador docente del Departamento de Estudios Humanísticos, Campus Santiago UTFSM",
    photoUrl: `${IMG}/2026/03/Foto-Daniel.jpg`,
    bio: [
      "Docente del área de Ciencias Sociales del Departamento de Estudios Humanísticos y, desde 2024, Coordinador docente del mismo Departamento en Campus Santiago de la UTFSM.",
      "Su trayectoria abarca docencia e investigación en Sociología de la Salud, Sociología Política y de las organizaciones, buscando comprender los cambios socioculturales en torno a los procesos de salud-enfermedad y la acción política del empresariado sanitario en las políticas públicas. Ha publicado sobre el empresariado de la salud, el subsidio a la demanda y la relación entre la industria farmacéutica y las agrupaciones de pacientes.",
    ],
    researchAreas: "Sociología de la salud, salud pública, antropología médica y comunicaciones en salud",
    links: {
      scholar: "https://scholar.google.com/citations?hl=es&user=zBYr_yQAAAAJ",
      linkedin: "https://www.linkedin.com/in/daniel-fernando-manzano-m%C3%A9ndez-419961169",
    },
  },
  {
    name: "Heilym Ramírez",
    slug: "heilym-camila-ramirez-rico",
    role: "Académica UTFSM",
    photoUrl: `${IMG}/2026/03/Foto-Heilym.png`,
    degrees: [
      "Ingeniera Electrónica",
      "Magíster en Ciencias de la Ingeniería con Mención en Ingeniería Eléctrica",
      "Doctora en Ingeniería Eléctrica",
    ],
    bio: [
      "Doctora en Ingeniería Eléctrica e Ingeniera Electrónica, académica en la Universidad Técnica Federico Santa María. Ha desarrollado investigación aplicada y experimental en visión por computador y sistemas inteligentes, con validaciones en escenarios reales como transporte público y entornos urbanos, integrando técnicas de estimación de pose, aprendizaje supervisado y modelos de detección basados en deep learning.",
      "Cuenta con experiencia sostenida en docencia universitaria de pregrado y posgrado, dirección de tesis y formación de capital humano avanzado. Mantiene colaboraciones académicas con universidades e instituciones nacionales e internacionales y participa en el desarrollo de propuestas de investigación orientadas a la transferencia de conocimiento y al impacto social de la Inteligencia Artificial.",
    ],
    researchAreas: "Inteligencia Artificial, con énfasis en aprendizaje automático y profundo aplicado al reconocimiento de actividades humanas, interacciones sociales y visión por computador",
    links: {
      scholar: "https://scholar.google.es/citations?user=yeUCP8UAAAAJ&hl=es",
      linkedin: "https://www.linkedin.com/in/heilym",
      orcid: "https://orcid.org/0000-0002-7593-2123",
    },
  },
  {
    name: "Martha Claros",
    slug: "martha-claros-vargas",
    role: "Académica Depto. de Ingeniería de Minas, Metalurgia y Materiales UTFSM",
    photoUrl: `${IMG}/2026/03/Foto-Martha.jpeg`,
    degrees: ["Ingeniera Química", "Doctora en Ingeniería de Procesos de Minerales"],
    bio: [
      "Doctora en Ingeniería de Procesos Minerales. Realizó un posdoctorado de cuatro años en Europa y tiene experiencia académica e investigativa en varias instituciones de educación superior. Actualmente trabaja a jornada completa en el Departamento de Ingeniería de Minas, Metalurgia y Materiales de la UTFSM, desempeñándose en docencia, investigación y vinculación con el medio.",
    ],
    researchAreas: "Síntesis y caracterización de metales, óxidos metálicos y materiales nanoestructurados compuestos, con aplicaciones en ingeniería y procesos de minerales",
    links: {
      scholar: "https://scholar.google.cl/citations?hl=en&user=mjJJ5ZQAAAAJ",
      linkedin: "http://www.linkedin.com/in/martha-claros",
    },
  },
  {
    name: "Valeria Palma",
    slug: "valeria-danae-palma-onetto",
    role: "Académica Depto. de Química y Medio Ambiente UTFSM sede Concepción",
    photoUrl: `${IMG}/2026/03/Sin-titulo-400-x-400-px-1.png`,
    degrees: [
      "Licenciada en Ciencias con Mención en Biología, Universidad de Valparaíso",
      "Magíster en Ciencias Biológicas, Universidad de Chile",
      "Doctora en Etología, Université Sorbonne París Nord",
    ],
    bio: [
      "Valeria Palma es entomóloga e investigadora universitaria en Chile, académica en el Departamento de Química y Medio Ambiente de la USM sede Concepción. Imparte docencia en ecología y bioestadística, con propuestas de enseñanza basadas en el aprendizaje activo, la creatividad y la perspectiva de género.",
      "Ha impulsado espacios de colaboración entre academia y comunidad, además de iniciativas para fomentar la participación de mujeres en áreas STEM. Su perfil combina formación científica, gestión de proyectos y orientación hacia la educación y divulgación.",
    ],
    researchAreas: "Uso de insectos como modelos para estudiar comunicación, comportamiento e interacción con el ambiente, integrando biología, ecología química y química ambiental",
    links: { scholar: "https://scholar.google.com/citations?user=QPCTtBUAAAAJ&hl=es" },
  },
  {
    name: "Claudia Alvarado",
    slug: "claudia-loreto-alvarado-gatica",
    role: "Investigadora en Ciencia e Ingeniería de Materiales",
    photoUrl: `${IMG}/2026/03/Foto-Claudia.jpg`,
    degrees: [
      "Químico Industrial y Licenciada en Química, UTEM",
      "Doctora en Ciencias de la Ingeniería con mención en Ciencia e Ingeniería de Materiales, USACH",
    ],
    bio: [
      "Claudia Alvarado Gatica es Doctora en Ciencias de la Ingeniería con mención en Ciencia e Ingeniería de Materiales de la USACH, Licenciada en Química y Químico Industrial de la UTEM. Su carrera comenzó investigando técnicas de polimerización radicalaria.",
      "Durante el doctorado se dedicó al estudio de fenómenos de superficie, protección de la corrosión, caracterización electroquímica y materiales avanzados, enfocándose especialmente en materiales de uso aeroespacial.",
    ],
    researchAreas: "Corrosión, electroquímica, anodizado, tratamientos superficiales, aleaciones de aluminio y de uso aeroespacial",
    links: { orcid: "https://orcid.org/0000-0003-2373-0359" },
  },
  {
    name: "Cecilia Reyes",
    slug: "cecilia-reyes",
    role: "Subdirectora de Pregrado del Departamento de Informática UTFSM",
    photoUrl: `${IMG}/2026/04/CECILIA-REYES-PARA-WEB-400x400-1.png`,
    degrees: [
      "Ingeniero de Ejecución en Informática, UTFSM",
      "Magíster en Ingeniería Industrial, Universidad de Chile",
    ],
    bio: [
      "Ha ocupado cargos directivos en el Departamento de Informática, incluyendo la subdirección de pregrado, la dirección del departamento, la dirección de relaciones estudiantiles y jefatura de carrera. Como docente, imparte asignaturas de Bases de Datos, Inteligencia de Negocio y Taller de Desarrollo de Software, esta última culmina con el evento www.feriasoftware.cl.",
    ],
    researchAreas: "Bases de Datos, Inteligencia de Negocio, Data Warehouse, OLAP, Data Mining, Desarrollo de Software e Ingeniería para el entretenimiento",
    links: { website: "https://informatica.usm.cl/lista-de-profesores/cecilia-reyes" },
  },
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
