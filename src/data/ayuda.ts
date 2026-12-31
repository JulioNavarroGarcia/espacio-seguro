/**
 * Datos centralizados de Espacio Seguro.
 *
 * EDITAR AQUÍ los correos de contacto antes de publicar el sitio.
 * Mientras no se reemplacen, se muestran tal cual (entre corchetes) en
 * el consentimiento, el asentimiento y el footer.
 */
export const CONTACTO_EQUIPO = "[correo del equipo o docente responsable]";
export const CORREO_DOCENTE = "[correo del docente]";

export const PROYECTO = {
  nombre: "Espacio Seguro",
  universidad: "Universidad Tecnológica del Perú (UTP)",
  aviso: "Proyecto universitario; no reemplaza la atención profesional.",
};

export interface LineaAyuda {
  id: string;
  nombre: string;
  detalle: string;
  institucion: string;
  condicion: string;
  enlaces: { etiqueta: string; href: string; externo?: boolean }[];
}

/**
 * Bloque estándar de líneas de ayuda (verificadas).
 * NO agregar números no verificados (p. ej. 0800-76888).
 */
export const LINEAS_AYUDA: LineaAyuda[] = [
  {
    id: "113",
    nombre: "Línea 113, opción 5",
    detalle: "Salud mental",
    institucion: "MINSA",
    condicion: "Gratis, 24 horas",
    enlaces: [{ etiqueta: "Llamar al 113", href: "tel:113" }],
  },
  {
    id: "100",
    nombre: "Línea 100",
    detalle: "Violencia",
    institucion: "MIMP",
    condicion: "Gratis, 24 horas",
    enlaces: [
      { etiqueta: "Llamar al 100", href: "tel:100" },
      { etiqueta: "Chat 100", href: "https://chat100.warminan.gob.pe", externo: true },
    ],
  },
  {
    id: "siseve",
    nombre: "SíseVe",
    detalle: "Reportar acoso o violencia escolar, también ciberacoso",
    institucion: "MINEDU",
    condicion: "Reporte confidencial",
    enlaces: [
      { etiqueta: "Web de SíseVe", href: "https://siseve.minedu.gob.pe/web/", externo: true },
      { etiqueta: "WhatsApp 991 410 000", href: "https://wa.me/51991410000", externo: true },
    ],
  },
  {
    id: "emergencias",
    nombre: "Emergencias",
    detalle: "Policía 105 · SAMU 106",
    institucion: "PNP · MINSA",
    condicion: "Riesgo inmediato",
    enlaces: [
      { etiqueta: "Llamar al 105", href: "tel:105" },
      { etiqueta: "Llamar al 106", href: "tel:106" },
    ],
  },
  {
    id: "ciberdelitos",
    nombre: "Ciberdelitos",
    detalle: "Amenazas, extorsión, difusión de fotos íntimas",
    institucion: "Cualquier comisaría / Divindat (PNP)",
    condicion: "Denuncia presencial",
    enlaces: [],
  },
];

/** Textos de alerta (independientes del puntaje). */
export const ALERTAS = {
  amenaza:
    "No borres nada, no pagues ni envíes más contenido y no negocies. Guarda las pruebas y cuéntale hoy a un adulto. Puedes denunciar en cualquier comisaría o en la unidad de ciberdelitos de la Policía (Divindat). Si eres menor de edad, también puedes llamar a la Línea 100.",
  riesgo:
    "Llama ahora a la Línea 113, opción 5 (gratis, las 24 horas). Si estás en peligro inmediato, llama al 106 (SAMU) o al 105 (Policía) o ve a emergencias. Cuéntale a alguien que esté cerca de ti.",
  alto:
    "Lo que estás viviendo es importante y no tienes que cargarlo solo/a. Habla hoy con alguien de confianza. Puedes llamar gratis, a cualquier hora, a la Línea 113 (opción 5). Si alguien te está acosando o haciendo daño, llama a la Línea 100 o reporta en SíseVe si ocurre en tu colegio. Si piensas en hacerte daño o estás en peligro ahora, llama al 105 o al 106, o ve a la emergencia más cercana.",
};

export const MENSAJES = {
  menor12:
    "Esta actividad es para personas de 12 años o más. Si algo en internet te hace sentir mal, cuéntaselo a un adulto de confianza.",
  rechazo:
    "Está bien, gracias por tu tiempo. Si en algún momento lo necesitas, aquí tienes dónde pedir ayuda.",
};
