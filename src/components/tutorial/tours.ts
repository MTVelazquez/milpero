// ──────────────────────────────────────────────────────────────
// Tour definitions — text sourced from docs/TUTORIAL_COPY.md
// Selectors sourced from docs/TUTORIAL_TOOLTIPS.md Section 4
// ──────────────────────────────────────────────────────────────
import type { TourStep } from './GuidedTour';

// ── MiCampoHoy (Home) — 5 steps ─────────────────────────────

export const homeTour: { tourId: string; steps: TourStep[] } = {
  tourId: 'home',
  steps: [
    {
      target: '[data-tour="weather-card"]',
      title: 'El clima de hoy',
      body: 'Aqui ves la temperatura, humedad y probabilidad de lluvia de tu zona. Revisalo cada manana para planear tu dia en el campo.',
      placement: 'bottom',
      buttonText: 'Siguiente',
      showAvatar: true,
      pulseTarget: true,
    },
    {
      target: '[data-tour="alert-summary"]',
      title: 'Alertas de tus parcelas',
      body: 'Las alertas rojas necesitan atencion inmediata, las amarillas pueden esperar un poco y las azules son informativas. Mientras mas rapido las atiendas, mejor para tu cosecha.',
      placement: 'bottom',
      pulseTarget: true,
    },
    {
      target: '[data-tour="planta-guardiana"]',
      title: 'Tu companera de campo',
      body: 'Esta plantita refleja como va tu campo. Cuando la cuidas, ella crece contigo. Si la descuidas, se pone triste. Es tu companera en esta aventura.',
      placement: 'top',
      pulseTarget: true,
    },
    {
      target: '[data-tour="daily-missions"]',
      title: 'Misiones del dia',
      body: 'Cada dia tienes tres misiones que te ayudan a cuidar tu campo. Al completarlas ganas XP y monedas. Si terminas las tres, recibes un cofre extra.',
      placement: 'top',
    },
    {
      target: '[data-tour="xp-bar"]',
      title: 'Tu progreso',
      body: 'La barra de XP muestra que tan cerca estas del siguiente nivel. Cada nivel desbloquea nuevas herramientas, juegos y recompensas para tu campo.',
      placement: 'bottom',
      buttonText: 'Entendido',
    },
  ],
};

// ── MisionesHub (Missions) — 4 steps ────────────────────────

export const missionsTour: { tourId: string; steps: TourStep[] } = {
  tourId: 'missions',
  steps: [
    {
      target: '[data-tour="mission-card"]',
      title: 'Cada mision protege tu campo',
      body: 'Hay misiones rapidas como revisar el clima, otras medianas como atender alertas, y algunas retadoras como completar un mini-juego. Todas suman a tu progreso.',
      placement: 'bottom',
      buttonText: 'Siguiente',
      showAvatar: true,
      pulseTarget: true,
    },
    {
      target: '[data-tour="accept-button"]',
      title: 'Acepta para empezar',
      body: 'Toca "Aceptar" para activar la mision. Una vez aceptada, sigue las instrucciones para completarla y ganar tu recompensa.',
      placement: 'top',
      pulseTarget: true,
    },
    {
      target: '[data-tour="mission-timer"]',
      title: 'Completa antes de que termine el dia',
      body: 'Las misiones diarias se reinician a medianoche. Intenta completarlas todas hoy para mantener tu racha y ganar el cofre extra.',
      placement: 'bottom',
    },
    {
      target: '[data-tour="mission-rewards"]',
      title: 'Gana XP y monedas',
      body: 'Cada mision te da XP para subir de nivel y monedas para la tienda. Las misiones dificiles dan mejores recompensas. Vale la pena el esfuerzo.',
      placement: 'top',
      buttonText: 'Vamos',
    },
  ],
};

// ── Alertas (Alerts) — 3 steps ──────────────────────────────

export const alertsTour: { tourId: string; steps: TourStep[] } = {
  tourId: 'alerts',
  steps: [
    {
      target: '[data-tour="alert-type"]',
      title: 'Tipo de alerta',
      body: 'Cada icono indica que esta pasando: plagas, humedad, temperatura o salud del cultivo. Aprende a reconocerlos para actuar rapido y proteger tu campo.',
      placement: 'bottom',
      buttonText: 'Siguiente',
      showAvatar: true,
      pulseTarget: true,
    },
    {
      target: '[data-tour="minigame-launch"]',
      title: 'Resuelve el problema jugando',
      body: 'Cuando aparece una alerta, puedes resolverla con un mini-juego. Aprendes sobre el problema mientras ganas XP. Asi defender tu campo es divertido.',
      placement: 'top',
      pulseTarget: true,
    },
    {
      target: '[data-tour="alert-resolution"]',
      title: 'Accion tomada',
      body: 'Cuando resuelves una alerta, queda registrada aqui. Puedes ver que hiciste y como mejoro la situacion de tu parcela. Tu campo te lo agradece.',
      placement: 'bottom',
      buttonText: 'Entendido',
    },
  ],
};

// ── Perfil (Profile) — 3 steps ──────────────────────────────

export const profileTour: { tourId: string; steps: TourStep[] } = {
  tourId: 'profile',
  steps: [
    {
      target: '[data-tour="level-badge"]',
      title: 'Tu Nivel de Guardian',
      body: 'Este es tu rango actual. Sube de nivel ganando XP en misiones, alertas y minijuegos.',
      placement: 'bottom',
      buttonText: 'Siguiente',
      showAvatar: true,
      pulseTarget: true,
    },
    {
      target: '[data-tour="profile-stats"]',
      title: 'Tus Estadisticas',
      body: 'Aqui ves tu racha, XP total, alertas resueltas y logros desbloqueados. Tu historia como guardian.',
      placement: 'top',
    },
    {
      target: '[data-tour="profile-settings"]',
      title: 'Configuracion',
      body: 'Ajusta notificaciones, tema visual y horario de patrulla. Tambien puedes ver los tutoriales de nuevo aqui.',
      placement: 'bottom',
      buttonText: 'Entendido',
    },
  ],
};
