/**
 * Banco de preguntas de la autoevaluación orientativa (12 ítems).
 * Puntaje: suma de los ítems 1 a 11 (0 a 33). El ítem 12 NO suma:
 * solo activa la alerta de riesgo.
 */

export interface Opcion {
  texto: string;
  valor: number;
}

export type Alerta = "amenaza" | "intimo" | "riesgo";

export interface Pregunta {
  n: number;
  categoria: string;
  enunciado: string;
  ayuda: string;
  opciones: Opcion[];
  alerta?: Alerta;
  suma: boolean;
}

export const ESCALA_FREC: Opcion[] = [
  { texto: "No me ha pasado", valor: 0 },
  { texto: "Una o dos veces", valor: 1 },
  { texto: "Una o dos veces al mes", valor: 2 },
  { texto: "Cada semana o más", valor: 3 },
];

export const ESCALA_DIAS: Opcion[] = [
  { texto: "Nada", valor: 0 },
  { texto: "Algunos días", valor: 1 },
  { texto: "Más de la mitad de los días", valor: 2 },
  { texto: "Casi todos los días", valor: 3 },
];

export const PREGUNTAS: Pregunta[] = [
  {
    n: 1,
    categoria: "Insultos y burlas",
    enunciado:
      "En los últimos 2 meses, ¿alguien te ha insultado, se ha burlado de ti o te ha humillado por mensajes, comentarios o audios?",
    ayuda: "Por ejemplo en WhatsApp, Instagram, TikTok, Facebook, Discord o juegos en línea.",
    opciones: ESCALA_FREC,
    suma: true,
  },
  {
    n: 2,
    categoria: "Rumores y memes",
    enunciado:
      "En los últimos 2 meses, ¿han difundido rumores, memes, stickers o fotos editadas tuyas para ridiculizarte?",
    ayuda: "Cuenta aunque no sepas quién empezó.",
    opciones: ESCALA_FREC,
    suma: true,
  },
  {
    n: 3,
    categoria: "Exclusión",
    enunciado:
      "En los últimos 2 meses, ¿te han sacado o dejado fuera a propósito de grupos, chats del salón o partidas en línea?",
    ayuda: "Incluye grupos de WhatsApp del aula o equipos en juegos.",
    opciones: ESCALA_FREC,
    suma: true,
  },
  {
    n: 4,
    categoria: "Fotos o videos sin permiso",
    enunciado:
      "En los últimos 2 meses, ¿han compartido fotos o videos tuyos sin tu permiso para molestarte?",
    ayuda: "Por ejemplo capturas, grabaciones en clase o en el recreo.",
    opciones: ESCALA_FREC,
    suma: true,
  },
  {
    n: 5,
    categoria: "Suplantación de cuenta",
    enunciado:
      "En los últimos 2 meses, ¿alguien entró a tu cuenta o creó un perfil falso haciéndose pasar por ti?",
    ayuda: "Incluye cuentas de TikTok, Instagram, Free Fire, Roblox u otras.",
    opciones: ESCALA_FREC,
    suma: true,
  },
  {
    n: 6,
    categoria: "Amenazas",
    enunciado:
      "En los últimos 2 meses, ¿te han amenazado por internet con hacerte daño a ti, a tu familia o con publicar algo tuyo?",
    ayuda: "No necesitas dar detalles; solo indica la frecuencia.",
    opciones: ESCALA_FREC,
    alerta: "amenaza",
    suma: true,
  },
  {
    n: 7,
    categoria: "Presión con contenido íntimo",
    enunciado:
      "En los últimos 2 meses, ¿alguien te ha pedido o presionado para enviar fotos o videos íntimos, o ha compartido o amenazado con compartir imágenes así tuyas?",
    ayuda: "Puede ser alguien que conoces o que conociste en línea. Nunca es tu culpa.",
    opciones: ESCALA_FREC,
    alerta: "intimo",
    suma: true,
  },
  {
    n: 8,
    categoria: "Impacto emocional",
    enunciado:
      "En las últimas 2 semanas, ¿te has sentido nervioso/a, triste o con miedo por lo que pasa en redes o chats?",
    ayuda: "Piensa en cómo te sientes al ver notificaciones.",
    opciones: ESCALA_DIAS,
    suma: true,
  },
  {
    n: 9,
    categoria: "Sueño",
    enunciado:
      "En las últimas 2 semanas, ¿te ha costado dormir o has dormido mal por pensar en lo que pasa en línea?",
    ayuda: "Por ejemplo quedarte revisando el celular de noche.",
    opciones: ESCALA_DIAS,
    suma: true,
  },
  {
    n: 10,
    categoria: "Colegio o estudios",
    enunciado:
      "En las últimas 2 semanas, ¿esto te ha hecho evitar ir a clases, faltar o no poder concentrarte?",
    ayuda: "Vale para colegio, academia, instituto o universidad.",
    opciones: ESCALA_DIAS,
    suma: true,
  },
  {
    n: 11,
    categoria: "Red de apoyo",
    enunciado: "Si algo así te pasa, ¿tienes a alguien de confianza a quien contarle?",
    ayuda:
      "Mamá, papá, apoderado, tutor/a, psicólogo/a del colegio, un familiar o un amigo/a.",
    opciones: [
      { texto: "Sí, y ya le conté", valor: 0 },
      { texto: "Sí, pero aún no le cuento", valor: 1 },
      { texto: "No estoy seguro/a", valor: 2 },
      { texto: "No tengo a quién contarle", valor: 3 },
    ],
    suma: true,
  },
  {
    n: 12,
    categoria: "Cómo estás tú",
    enunciado:
      "En las últimas 2 semanas, ¿has tenido pensamientos de hacerte daño o de que no vale la pena vivir?",
    ayuda:
      "Tu respuesta no se guarda. Preguntamos para poder mostrarte dónde recibir ayuda ahora.",
    opciones: [
      { texto: "No", valor: 0 },
      { texto: "Alguna vez", valor: 1 },
      { texto: "Varios días", valor: 2 },
      { texto: "Casi todos los días", valor: 3 },
    ],
    alerta: "riesgo",
    suma: false,
  },
];

export type Nivel = "bajo" | "moderado" | "alto";

export const NIVELES: Record<Nivel, { etiqueta: string; rango: string; titulo: string; descripcion: string; pauta: string }> = {
  bajo: {
    etiqueta: "Bajo",
    rango: "0 a 6",
    titulo: "Por ahora no aparecen señales fuertes de ciberacoso.",
    descripcion:
      "Puede que hayas tenido momentos incómodos en línea, pero no se repiten ni te están afectando mucho.",
    pauta:
      "Revisa la privacidad de tus cuentas, activa la verificación en dos pasos y no compartas tus contraseñas. Si ves que acosan a alguien, no reenvíes y avísale a un adulto de confianza.",
  },
  moderado: {
    etiqueta: "Moderado",
    rango: "7 a 15",
    titulo: "Hay señales de ciberacoso que te están afectando.",
    descripcion:
      "Lo que vives se repite o ya está afectando tu ánimo, tu sueño o tus estudios. No es exageración y no es tu culpa.",
    pauta:
      "Guarda capturas con fecha, hora y nombre del perfil antes de bloquear. Luego bloquea y reporta en la app. Cuéntale a un adulto de confianza. Si participan compañeros del colegio, tú, tu familia o un testigo pueden reportarlo de forma confidencial en SíseVe. Puedes pedir una sesión de orientación (simulación).",
  },
  alto: {
    etiqueta: "Alto",
    rango: "16 o más",
    titulo: "Estás pasando por una situación seria y mereces apoyo ya.",
    descripcion:
      "Tus respuestas muestran ciberacoso frecuente y un impacto importante en tu bienestar.",
    pauta:
      "No lo enfrentes solo/a: habla hoy con tu familia o tutor/a. Reporta en SíseVe si es del colegio. Para orientación psicológica gratuita, llama a la Línea 113, opción 5. Si hay violencia o abuso, llama a la Línea 100 o usa el Chat 100.",
  },
};

export interface Resultado {
  puntaje: number;
  nivel: Nivel;
  alertas: { amenaza: boolean; intimo: boolean; riesgo: boolean };
}

/** respuestas[i] = valor elegido para la pregunta i (0..3). */
export function calcularResultado(respuestas: number[]): Resultado {
  let puntaje = 0;
  let algunItemAcosoAlto = false;
  PREGUNTAS.forEach((p, i) => {
    const v = respuestas[i] ?? 0;
    if (p.suma) puntaje += v;
    if (p.n >= 1 && p.n <= 7 && v >= 2) algunItemAcosoAlto = true;
  });

  let nivel: Nivel = puntaje >= 16 ? "alto" : puntaje >= 7 ? "moderado" : "bajo";
  // Regla: si cualquier ítem 1-7 vale >= 2, el nivel mínimo es Moderado.
  if (nivel === "bajo" && algunItemAcosoAlto) nivel = "moderado";

  const valor = (n: number) => respuestas[n - 1] ?? 0;
  return {
    puntaje,
    nivel,
    alertas: {
      amenaza: valor(6) >= 1,
      intimo: valor(7) >= 1,
      riesgo: valor(12) >= 1,
    },
  };
}
