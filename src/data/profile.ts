export interface SocialLink {
  id: "github" | "x" | "instagram";
  label: string;
  handle: string;
  url: string;
}

export interface ProfileModule {
  code: string;
  title: string;
  description: string;
  tags: string[];
  /** Cantidad de bloques encendidos de 10 (estética barra 8-bit) */
  level: number;
}

export const PROFILE = {
  name: "José Terán",
  alias: "Joster",
  domain: "joster.site",
  status: "TRANSMISIÓN ACTIVA // JOSTER.SITE",
  eyebrow: "ACCEDIENDO A HOLONET // PERFIL DETECTADO",
  role: "Estudiante de Informática · TI y Desarrollo Web en theoideas",
  tagline:
    "Explorando la tecnología, el desarrollo web y los negocios con el deseo de construir algún día algo grande que ayude a otros.",
  avatarPhoto: "/jose-avatar.jpg",
  dossierMeta: [
    { label: "IDENTIDAD", value: "José Terán (Joster)" },
    { label: "FORMACIÓN", value: "Informática" },
    { label: "EQUIPO", value: "TI & Dev en theoideas" },
    { label: "PROPÓSITO", value: "Crear para servir" },
  ],
  bioParagraphs: [
    "Soy un joven cristiano entusiasta de la tecnología, el desarrollo web y los negocios. Actualmente estudio Informática y trabajo apoyando en TI, asesoría tecnológica y desarrollo para theoideas.",
    "Más allá de cualquier título, me motiva aprender cada día, resolver problemas reales con herramientas digitales y entender cómo la tecnología y los negocios pueden unirse para construir algún día algo grande que realmente ayude a otras personas.",
  ],
  scripture: {
    reference: "Josué 1:9",
    version: "RVR1960",
    text: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.",
  },
  modules: [
    {
      code: "MOD-01",
      title: "Desarrollo Web",
      description:
        "Creación de sitios y aplicaciones web modernas, cuidando funcionalidad, diseño y aprendizaje constante.",
      tags: ["Next.js", "TypeScript", "Web"],
      level: 8,
    },
    {
      code: "MOD-02",
      title: "TI & Asesoría Tecnológica",
      description:
        "Resolución práctica de problemas técnicos, soporte y orientación digital en theoideas.",
      tags: ["TI", "Soporte", "theoideas"],
      level: 9,
    },
    {
      code: "MOD-03",
      title: "Informática & Sistemas",
      description:
        "Formación en ciencias de la computación, lógica, estructura de sistemas y fundamentos técnicos.",
      tags: ["Informática", "Lógica", "Sistemas"],
      level: 8,
    },
    {
      code: "MOD-04",
      title: "Negocios & Visión",
      description:
        "Interés en emprendimiento digital y en cómo las ideas tecnológicas generan valor real y sostenible.",
      tags: ["Negocios", "Producto", "Impacto"],
      level: 8,
    },
    {
      code: "MOD-05",
      title: "Fe & Servicio",
      description:
        "Principios cristianos como brújula: esfuerzo, valentía y el anhelo de construir algo útil para otros.",
      tags: ["Josué 1:9", "Propósito", "Integridad"],
      level: 10,
    },
    {
      code: "MOD-06",
      title: "Estética Retro & Sci-Fi",
      description:
        "Pasión por las terminales retro, el pixel art, el código en cascada y las galaxias muy, muy lejanas.",
      tags: ["Matrix", "Star Wars", "Pixel Art"],
      level: 9,
    },
  ] satisfies ProfileModule[],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@Josteral",
      url: "https://github.com/Josteral",
    },
    {
      id: "x",
      label: "X",
      handle: "@Jose_Teran09",
      url: "https://x.com/Jose_Teran09",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@joseteran.al",
      url: "https://www.instagram.com/joseteran.al",
    },
  ] satisfies SocialLink[],
};
