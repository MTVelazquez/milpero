// ═══ Narrative Templates — Spanish ═══
// Pure text templates for the narrative engine

export const HEALTH_NARRATIVES = {
  excellent: [
    "Tu parcela {name} esta radiante. La vegetacion muestra un vigor excepcional.",
    "{name} brilla con salud. Tus cultivos estan en su mejor momento.",
    "Excelente estado en {name}. La vegetacion esta mas verde que nunca.",
  ],
  good: [
    "Tu parcela {name} amanecio saludable. La vegetacion se mantiene vigorosa.",
    "{name} muestra buena salud. Todo marcha bien en tu campo.",
    "Buen estado en {name}. La vegetacion se ve estable y fuerte.",
  ],
  moderate: [
    "Tu parcela {name} esta estable, pero podria estar mejor. Mantén el monitoreo.",
    "{name} muestra signos moderados. Vale la pena una revision.",
    "Estado aceptable en {name}, aunque hay margen de mejora.",
  ],
  poor: [
    "Algo cambio en {name}. La salud vegetal bajo. Tu campo necesita atencion.",
    "{name} muestra signos de estres. Es momento de actuar.",
    "Atencion en {name}: la vegetacion no esta en su mejor momento.",
  ],
  critical: [
    "Alerta en {name}: estres vegetal severo detectado. Las plantas estan pidiendo ayuda.",
    "{name} necesita intervencion urgente. Los indicadores estan en niveles criticos.",
    "Situacion critica en {name}. Revisa tu campo lo antes posible.",
  ],
};

export const STREAK_NARRATIVES = {
  start: "Primer dia de tu nueva racha. Cada dia cuenta.",
  building: "{days} dias consecutivos cuidando tu campo. Vas por buen camino.",
  strong: "{days} dias consecutivos! Tu constancia es tu mejor herramienta.",
  epic: "{days} dias seguidos! Eres un ejemplo de dedicacion agricola.",
  broken: "Tu racha se rompio, pero cada dia es una nueva oportunidad. Vuelve a empezar.",
};

export const ALERT_NARRATIVES = {
  new_high: "Alerta critica en {parcela}: {titulo}. Requiere atencion inmediata.",
  new_medium: "Nueva alerta en {parcela}: {titulo}. Revisa cuando puedas.",
  new_low: "Aviso menor en {parcela}: {titulo}. Nada urgente por ahora.",
  resolved: "Alerta resuelta en {parcela}: {titulo}. Bien hecho!",
};

export const TASK_NARRATIVES = {
  completed: "Mision cumplida: '{titulo}'. +{xp} XP. Tu campo te lo agradece!",
  created: "Nueva tarea registrada: '{titulo}'. Un paso mas hacia un campo mejor.",
};

export const MISSION_NARRATIVES = {
  assigned: "Nuevas misiones disponibles. Completalas para ganar XP y avanzar.",
  completed: "Mision '{nombre}' completada! +{xp} XP. Sigue asi.",
  expired: "La mision '{nombre}' expiro. Manana habra nuevas oportunidades.",
};

export const LEVEL_UP_NARRATIVES = {
  generic: "Subiste al nivel {nivel}: {nombre}! Tu dedicacion esta dando frutos.",
  2: "Nivel 2: Aprendiz! Ya no eres novato. Tu campo nota la diferencia.",
  3: "Nivel 3: Agricultor! Dominas las bases. Tu campo esta en buenas manos.",
  4: "Nivel 4: Experto! Pocos llegan aqui. Tu campo es un ejemplo a seguir.",
  5: "Nivel 5: Maestro! Has alcanzado la cima. Eres una leyenda del campo.",
};

export const NDVI_CHANGE_NARRATIVES = {
  improved: "Buenas noticias: el NDVI de {name} subio de {old} a {new}. Tu campo mejora.",
  declined: "El NDVI de {name} bajo de {old} a {new}. Algo puede estar afectando la vegetacion.",
  stable: "El NDVI de {name} se mantiene estable en {value}. Sin cambios significativos.",
};

export const GREETING_NARRATIVES = {
  morning: [
    "Buenos dias. Tu campo te espera.",
    "Amanece un nuevo dia en tu campo.",
    "Buenos dias. Veamos como esta tu tierra hoy.",
  ],
  afternoon: [
    "Buenas tardes. Momento perfecto para revisar tu campo.",
    "Buenas tardes. Tu campo sigue trabajando.",
    "Buenas tardes. Echemos un vistazo a tus parcelas.",
  ],
  evening: [
    "Buenas noches. Tu campo descansa, pero los datos no paran.",
    "Buenas noches. Un buen momento para planificar el manana.",
    "Buenas noches. Revisa el resumen del dia.",
  ],
};

export const COMPANION_MESSAGES = {
  welcome: "Hola! Soy Campo AI, tu companero de campo. Estoy aqui para ayudarte.",
  idle: [
    "¿Sabias que revisar tu campo diariamente mejora tus resultados?",
    "Tip: completa tus misiones diarias para ganar XP extra.",
    "Tu campo tiene historias que contar. Genera una Memoria para recordarlas.",
    "Cada alerta resuelta es un paso mas hacia un campo saludable.",
    "Los mejores agricultores son los mas constantes. Mantén tu racha!",
  ],
  no_streak: [
    "Tu racha esta en cero. Entra manana para empezar a construirla.",
    "Sin racha activa. Cada dia que entras cuenta. Empieza hoy.",
    "La constancia es clave. Visita tu campo cada dia para mantener tu racha.",
  ],
  long_streak: [
    "Tu dedicacion es impresionante. {days} dias seguidos monitoreando tu campo!",
    "Racha de {days} dias! Pocos agricultores llegan tan lejos.",
    "{days} dias consecutivos. Tu campo nota la diferencia.",
  ],
  new_alerts: [
    "Tienes {count} alertas sin resolver. Tu campo necesita atencion.",
    "Hay {count} alertas activas. Resuelvelas para ganar +15 XP cada una.",
    "Atencion: {count} alertas pendientes. Cada una resuelta te acerca a tu proxima mision.",
  ],
  missions_almost_done: [
    "Te falta solo {remaining} mision para completar el dia. Ya casi!",
    "Casi completas todas tus misiones. Un esfuerzo mas!",
    "Una mision mas y seras imparable hoy. Vamos!",
  ],
  missions_all_done: [
    "Todas las misiones del dia completadas! Eres un ejemplo.",
    "Misiones del dia: listas. Descansa tranquilo, tu campo esta bien.",
    "Dia perfecto: todas las misiones cumplidas. +XP merecido.",
  ],
  low_health: [
    "Una de tus parcelas muestra estres vegetal. Revisala pronto.",
    "Salud baja detectada. Revisa tus parcelas en el mapa satelital.",
    "Tu campo podria estar mejor. ¿Ya revisaste las alertas?",
  ],
  level_up_recent: [
    "Felicidades por tu nuevo nivel! Sigue asi para desbloquear mas logros.",
    "Subiste de nivel recientemente. Tu progreso es notable.",
    "Nuevo nivel desbloqueado. Cada accion te acerca al siguiente.",
  ],
  first_visit_today: [
    "Bienvenido de vuelta. Veamos como esta tu campo hoy.",
    "Nuevo dia, nuevas oportunidades. Tu campo te espera.",
    "Buenos dias, agricultor. Tu racha se ha actualizado.",
  ],
  achievement: "Acabas de desbloquear '{nombre}'! {descripcion}",
  levelUp: "Felicidades! Subiste al nivel {nivel}: {nombre}. Sigue asi!",
};
