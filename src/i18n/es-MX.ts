/**
 * SmartGrow — Spanish (Mexico) translations
 *
 * Voice: a young agronomist neighbor who helps you with tech — casual,
 * direct, motivating, practical, lightly Mexican-flavored.
 *
 * Terminology follows CONTENT_COPY.md:
 *   parcela (not finca), cosecha (not recolección), rancho (not granja),
 *   agroquímicos (not pesticidas), fumigar (not rociar), XP stays as XP.
 */

export const esMX = {

  // ── Common actions & labels ─────────────────────────────────────────
  common: {
    loading: 'Cargando...',
    saving: 'Guardando...',
    error: 'Algo salió mal',
    errorRetry: 'Algo salió mal. Inténtalo de nuevo.',
    retry: 'Reintentar',
    save: 'Guardar',
    saveChanges: 'Guardar cambios',
    cancel: 'Cancelar',
    back: 'Regresar',
    next: 'Siguiente',
    done: 'Listo',
    delete: 'Eliminar',
    confirm: 'Confirmar',
    close: 'Cerrar',
    search: 'Buscar',
    filter: 'Filtrar',
    all: 'Todos',
    none: 'Ninguno',
    yes: 'Sí',
    no: 'No',
    ok: 'OK',
    add: 'Agregar',
    edit: 'Editar',
    create: 'Crear',
    active: 'Activo',
    inactive: 'Inactivo',
    pending: 'Pendiente',
    completed: 'Completado',
    finalizando: 'Finalizando...',
    noResults: 'No encontramos nada',
    noResultsHint: 'Intenta con otro nombre o quita los filtros.',
  },

  // ── Navigation (sidebar, bottom nav, profile hub) ───────────────────
  nav: {
    campo: 'Campo',
    campoFull: 'Mi Campo',
    explorar: 'Explorar',
    misiones: 'Misiones',
    logros: 'Logros',
    tienda: 'Tienda',
    perfil: 'Perfil',
    clasificacion: 'Clasificación',
    ajustes: 'Ajustes',
    alertas: 'Alertas',
    terrenos: 'Mis Terrenos',
    tareas: 'Mis Tareas',
    finanzas: 'Finanzas',
    reportes: 'Reportes',
    integraciones: 'Integraciones',
    automatizaciones: 'Automatizaciones',
    contacto: 'Contactar',
    cerrarSesion: 'Cerrar sesión',
  },

  // ── Gamification core ───────────────────────────────────────────────
  gamification: {
    xp: 'XP',
    level: 'Nivel',
    streak: 'Racha',
    hearts: 'Vidas',
    coins: 'Monedas',
    shield: 'Escudo',
    shieldStreak: 'Escudo de Racha',
    mission: 'Misión',
    achievement: 'Logro',
    reward: 'Recompensa',
    power: 'Poder',
    league: 'Liga',
    rank: 'Puesto',
    levelUp: '¡Subiste de nivel!',
    levelUpBody: 'Ahora eres {nombre}. Tu PlantaGuardiana está orgullosa.',
    streakDays: '{days} días de racha',
    streakLost: 'Tu racha se rompió',
    streakAtRisk: 'Tu racha está en riesgo',
    noHeartsLeft: 'Te quedaste sin vidas. Se regeneran en {tiempo} o compra una en la tienda.',
    notEnoughCoins: 'Te faltan monedas. Completa misiones pa\' ganar más.',
    claimReward: 'Me lo llevo',
    missionExpired: 'Esta misión ya expiró. Mañana hay nuevas.',
    dailyQuests: 'Misiones diarias',
    weeklyQuests: 'Misiones semanales',

    // Level names (current)
    levelNovato: 'Novato',
    levelAprendiz: 'Aprendiz',
    levelAgricultor: 'Agricultor',
    levelExperto: 'Experto',
    levelMaestro: 'Maestro',

    // League names
    leagueSemilla: 'Semilla',
    leagueBrote: 'Brote',
    leagueTallo: 'Tallo',
    leagueHoja: 'Hoja',
    leagueFlor: 'Flor',
    leagueFruto: 'Fruto',
    leagueCosecha: 'Cosecha',
    leagueExperto: 'Experto',
    leagueMaestro: 'Maestro',
    leagueLeyenda: 'Leyenda',
  },

  // ── Missions ────────────────────────────────────────────────────────
  missions: {
    title: 'Misiones',
    startDaily: 'Empezar misión del día',
    startDailyMotivator: '¡A cumplir la misión!',
    reviewCampo: 'Revisar mi campo',
    spinWheel: '¡Gira la Cosecha del Día!',
    completed: 'Misión cumplida',
    completedBody: 'Completaste todo por hoy. Tu campo y tu PlantaGuardiana están orgullosos.',
    completedSubtext: 'Mañana hay más. Descansa tranquilo.',
    noPending: 'Sin misiones pendientes',
    noWeekly: 'Misiones semanales en camino',
    noWeeklyBody: 'Se asignan nuevas misiones cada lunes. Mientras, completa las diarias.',
    taskCompleted: 'Misión cumplida. +20 XP. ¡Tu campo te lo agradece!',
  },

  // ── Alerts ──────────────────────────────────────────────────────────
  alerts: {
    title: 'Alertas',
    subtitle: 'Alertas basadas en análisis satelital',
    resolved: 'Alerta resuelta',
    resolvedBody: 'La alerta ha sido marcada como resuelta.',
    allClear: '¡Todo en orden!',
    allClearBody: 'Tu campo está saludable. No hay alertas activas.',
    noAlerts: 'Sin alertas',
    noCritical: 'No hay alertas de tipo crítico.',
    noWarning: 'No hay alertas de tipo atención.',
    resolveWithGame: 'Resolver con minijuego (+50-100 XP)',
    stressSevere: 'ALERTA: Estrés severo en {parcela}',
    stressSevereBody: 'El NDVI bajó a niveles críticos. Revisa de volada.',
    suddenChange: 'Cambio brusco detectado',
    suddenChangeBody: '{parcela} mostró un cambio inusual. Puede ser plaga, sequía o daño mecánico.',
    monitoring: 'Seguimos monitoreando. Si algo cambia, te avisamos al toque.',
  },

  // ── PlantaGuardiana / companion ─────────────────────────────────────
  planta: {
    name: 'PlantaGuardiana',
    welcome: 'Hola, soy tu PlantaGuardiana. Crecemos juntos con tu campo.',
    companionIntro: 'Soy tu compita de campo. Aquí andamos pa\' lo que necesites.',
    missesYou: 'Tu PlantaGuardiana te extraña',
    missesYouBody: 'No te ha visto en todo el día. Dale una vueltecita, anda medio triste.',
    sleepsSad: 'Tu PlantaGuardiana se duerme triste',
    sleepsSadBody: 'No la visitaste hoy. Mañana es otro día — pero tu racha se fue. Vuelve pronto.',
    proud: 'Tu PlantaGuardiana está orgullosa.',
    worried: 'Compa, tu campo te necesita.',

    // Idle tips
    tipDaily: 'Tip: completa tus misiones diarias pa\' ganar XP extra.',
    tipReview: '¿Sabías que revisar tu campo diario mejora tus resultados?',
    tipAlerts: 'Cada alerta resuelta es un paso más hacia un campo sano.',
    tipConstancy: 'La constancia es tu mejor herramienta. ¡No pierdas la racha!',
    tipStories: 'Tu campo tiene historias. Cada dato cuenta una.',
  },

  // ── Onboarding ──────────────────────────────────────────────────────
  onboarding: {
    welcome: 'Bienvenido a SmartGrow',
    setupSteps: 'Te preparamos todo en 3 pasitos',
    step1Title: 'Tu información',
    step2Title: 'Tu primer terreno',
    step3Title: 'Resumen',
    nameRequired: 'El nombre es obligatorio',
    termsRequired: 'Debes aceptar los términos y condiciones',
    plotNameRequired: 'Nombre del terreno es obligatorio',
    cropRequired: 'El cultivo es obligatorio',
    drawPolygon: 'Dibuja o sube el polígono de tu terreno',
    plotAdded: 'Terreno agregado',
    plotError: 'Error creando terreno',
    profileError: 'Error guardando perfil',
    goToDashboard: 'Ir a Mi Campo',
    plotSummary: 'Resumen de tus terrenos:',
    noCrop: 'Sin cultivo',
    yourName: 'Tu nombre',
    yourLastName: 'Tu apellido',
    companyName: 'Nombre de tu empresa o rancho',
  },

  // ── Auth ────────────────────────────────────────────────────────────
  auth: {
    login: 'Iniciar sesión',
    register: 'Crear cuenta',
    logout: 'Cerrar sesión',
    email: 'Correo electrónico',
    password: 'Contraseña',
    confirmPassword: 'Confirmar contraseña',
    name: 'Nombre',
    lastName: 'Apellido',
    emailInvalid: 'Correo electrónico inválido',
    passwordMin: 'Tu contraseña necesita al menos 8 caracteres',
    passwordsNoMatch: 'Las contraseñas no coinciden. Revísalas.',
    welcomeBack: '¡Bienvenido de vuelta!',
    checkEmail: 'Revisa tu correo para confirmar.',
    monitorAnywhere: 'Monitorea tu campo desde cualquier lugar',
    strengthWeak: 'débil',
    strengthMedium: 'intermedia',
    strengthStrong: 'fuerte',
    strengthTipLength: 'Mínimo 8 caracteres',
    strengthTipUpper: 'Una letra mayúscula',
    strengthTipNumber: 'Un número',
    strengthTipSpecial: 'Un carácter especial (!@#$...)',
    tooManyAttempts: 'Muchos intentos. Espérale {X} minutitos e inténtalo de nuevo.',
    emailAlreadyRegistered: 'Este correo ya tiene cuenta. Intenta iniciar sesión.',
    loginIncorrect: 'Correo o contraseña incorrectos. Revísalos e inténtalo de nuevo.',
    loginRequired: 'Debes iniciar sesión',
  },

  // ── Plots / Terrenos ────────────────────────────────────────────────
  plots: {
    title: 'Mis Terrenos',
    subtitle: 'Tus zonas de cultivo y su estado actual',
    addNew: 'Agregar terreno',
    addFirst: '+ Agregar mi primer terreno',
    search: 'Buscar terrenos...',
    noCrop: 'Aún sin cultivo',
    hectares: 'ha',
    active: 'Activos',
    inactive: 'Inactivos',
    emptyTitle: 'Tu campo te está esperando',
    emptyBody: 'Agrega tu primer terreno pa\' empezar a monitorearlo desde el satélite.',
    noSearchResults: 'No se encontraron terrenos. Intenta con otra búsqueda.',
  },

  // ── Settings ────────────────────────────────────────────────────────
  settings: {
    title: 'Ajustes',
    profile: 'Perfil',
    personalInfo: 'Información personal',
    name: 'Nombre',
    lastName: 'Apellido',
    phone: 'Teléfono',
    company: 'Empresa / Rancho',
    timezone: 'Zona horaria',
    selectTimezone: 'Selecciona zona horaria',
    profileUpdated: 'Perfil actualizado',
    profileSaved: 'Tus datos se guardaron correctamente',
    profileError: 'No se pudo guardar. Checa tu conexión e inténtalo otra vez.',

    // Notifications
    notifications: 'Notificaciones',
    pushNotifications: 'Notificaciones push',
    pushDesc: 'Alertas en tiempo real',
    weatherAlerts: 'Alertas climáticas',
    weatherAlertsDesc: 'Clima adverso y riesgos',
    cropAlerts: 'Alertas de cultivo',
    cropAlertsDesc: 'Estado de vegetación',
    sensorAlerts: 'Alertas de sensores',
    sensorAlertsDesc: 'Problemas con IoT',
    emailAlerts: 'Alertas por email',
    emailAlertsDesc: 'Recibir alertas críticas',
    weeklyReports: 'Reportes semanales',
    weeklyReportsDesc: 'Resumen de actividad',
    notificationsEnabled: 'Notificaciones habilitadas',
    notificationsEnabledBody: 'Recibirás alertas en tiempo real',
    notificationsDenied: 'Permiso denegado',
    notificationsDeniedBody: 'No se pueden enviar notificaciones sin permiso',
    notificationsActivated: '¡Notificaciones activadas!',
    notificationsActivatedBody: 'Ya estás recibiendo alertas de SmartGrow',

    // Data
    resetData: 'Datos reiniciados',
    resetDataBody: 'Todos los datos de demo han sido limpiados',

    // Security
    changePassword: 'Cambiar contraseña',
    passwordMinChars: 'La contraseña debe tener al menos 6 caracteres',
    passwordUpdated: 'Contraseña actualizada',

    // Plan limits
    noAutoAlerts: 'Sin alertas automáticas',
    noExport: 'Sin exportación PDF/Excel',
  },

  // ── Finances ────────────────────────────────────────────────────────
  finances: {
    title: 'Finanzas',
    subtitle: 'Control de costos y rentabilidad de tus cultivos',
    expense: 'Gasto',
    income: 'Ingreso',
    addExpense: 'Registrar gasto',
    addIncome: 'Registrar venta',
    expenseRegistered: 'Gasto registrado exitosamente',
    incomeRegistered: 'Ingreso registrado exitosamente',
    expenseDeleted: 'Gasto eliminado',
    incomeDeleted: 'Ingreso eliminado',
    expenseError: 'Error al registrar gasto',
    incomeError: 'Error al registrar ingreso',
    deleteExpenseError: 'Error al eliminar gasto',
    deleteIncomeError: 'Error al eliminar ingreso',
    loadError: 'No pudimos cargar tus datos. Jala hacia abajo pa\' reintentar.',
    selectPlot: 'Selecciona una parcela',
    selectCategory: 'Selecciona una categoría',
    amountPositive: 'El monto debe ser mayor a 0',
    descriptionRequired: 'La descripción es requerida',
    emptyTitle: 'Empieza a llevar tus cuentas',
    emptyBody: 'Anota tus gastos y ventas pa\' saber cuánto te deja cada hectárea.',

    // Categories (Mexican terminology)
    catFertilizante: 'Fertilizante',
    catRiego: 'Riego',
    catManoDeObra: 'Mano de Obra',
    catSemillas: 'Semillas',
    catAgroquimicos: 'Agroquímicos',
    catOtros: 'Otros',
  },

  // ── Tasks ───────────────────────────────────────────────────────────
  tasks: {
    title: 'Mis Tareas',
    pending: 'tarea pendiente',
    pendingPlural: 'tareas pendientes',
    updated: 'Tarea actualizada',
    updatedBody: 'Los cambios se guardaron correctamente.',
    allDone: '¡Todo listo!',
    allDoneBody: 'No tienes tareas pendientes',
    priorityHigh: 'Alta',
    priorityMedium: 'Media',
    priorityLow: 'Baja',
  },

  // ── Leaderboard ─────────────────────────────────────────────────────
  leaderboard: {
    title: 'Tabla de Clasificación',
    subtitle: 'Compite con otros agricultores',
    weekly: 'Semanal',
    allTime: 'Histórico',
    yourRank: 'Puesto #{rank} con {xp} XP',
    keepGoing: 'Gana más XP y te vemos aquí arriba',
    emptyTitle: 'Tu liga empieza pronto',
    emptyBody: 'Gana XP completando misiones y minijuegos. En cuanto haya suficientes guardianes, arranca la competencia.',
    noData: 'Sin datos de clasificación aún',
    player: 'Jugador',
    topFarmers: 'Top Agricultores',
    goldLeague: 'Gold League',
    viewAll: 'Ver todo',
  },

  // ── Logros / Achievements ───────────────────────────────────────────
  achievements: {
    title: 'Logros',
    subtitle: 'Tu progreso como agricultor de precisión',
    unlocked: '¡Logro desbloqueado!',
    unlockedBody: 'Ganaste "{nombre}". ¡Eso es, compa!',
    emptyTitle: 'Tu vitrina está vacía... por ahora',
    emptyBody: 'Cada misión completada, alerta resuelta y día de racha te acerca a tu primer logro.',
    viewMissions: 'Ver misiones disponibles',
    days: 'días',
  },

  // ── Tienda / Shop ──────────────────────────────────────────────────
  shop: {
    title: 'Tienda',
    subtitle: 'Canjea tus monedas',
    purchased: '¡Comprado!',
    comingSoon: 'Pronto habrá más',
    comingSoonBody: 'Estamos preparando algo bueno. Junta monedas pa\' cuando lleguen.',
    categories: {
      macetas: 'Macetas',
      accesorios: 'Accesorios',
      temas: 'Temas',
      poderes: 'Poderes',
    },

    // Item descriptions (corrected Mexican Spanish + accents)
    macetaCosmica: 'Maceta Cósmica',
    macetaCosmicaDesc: 'Brilla como cielo estrellado',
    estiloRancho: 'Al estilo del campo',
    coronaDesc: 'Pa\' sentirte rey del rancho',
    lentesNoche: 'Pa\' las desveladas',
    colorCosecha: 'El color de una buena cosecha',

    // Powers
    extraHeart: 'Corazón Extra',
    extraHeartDesc: 'Recupera un corazón perdido',
    streakShield: 'Escudo 24h',
    streakShieldDesc: 'Escudo de Racha — protege tu racha por un día',

    // Daily spin
    dailySpin: 'Cosecha del Día',
    dailySpinDesc: 'Gira la ruleta para tu premio diario',
    spinButton: 'Girar Ruleta',
    claimSpin: '¡Me lo llevo!',
  },

  // ── Mini-games ──────────────────────────────────────────────────────
  minigames: {
    diagnosticoVegetal: 'Diagnóstico Vegetal',
    prediccionClimatica: 'Predicción Climática',
    score: 'Puntuación: {x}/100',
    excellent: '¡Excelente!',
    wellDone: '¡Bien hecho!',
    goodTry: '¡Buen intento!',
    claimReward: 'Me lo llevo',
    nitrogenDeficiency: 'Falta de nitrógeno',
    symptomDetected: 'Síntoma detectado:',
    whatDiagnosis: '¿Cuál es el diagnóstico correcto?',

    // Riego game
    riegoInstructions: 'Toca cada zona para regarla. Llena cada planta hasta su nivel objetivo.',

    // Plaga game
    plagaInstructions: '¡Toca las plagas antes de que escapen de tu campo!',
  },

  // ── Notifications ───────────────────────────────────────────────────
  notifications: {
    // Level 1 — friendly reminder
    reminder1Title: 'Buenos días, Guardián',
    reminder1Body: 'Tu campo tiene novedades. Date una vueltecita.',
    reminder2Title: 'Tu campo te espera',
    reminder2Body: 'Tienes misiones nuevas. Échales un ojo.',

    // Level 2 — social motivation
    social1Title: 'Tus vecinos ya patrullaron',
    social1Body: '3 agricultores de tu zona ya revisaron su campo hoy. No te quedes atrás.',
    streakRiskTitle: 'Tu racha de {days} días está en riesgo',
    streakRiskBody: 'Entra antes de medianoche pa\' no perderla. Solo toma 30 segundos.',

    // Level 3 — emotional urgency
    missYouTitle: 'Tu PlantaGuardiana te extraña',
    missYouBody: 'No te ha visto en todo el día. Dale una vueltecita, anda medio triste.',
    unresolvedTitle: 'Alerta sin resolver en tu campo',
    unresolvedBody: 'Llevas {hours}h con una alerta activa. Resuélvela y gana 15 XP.',

    // Level 4 — imminent loss
    streakGoingTitle: 'Se te va la racha...',
    streakGoingBody: 'Te quedan {hours} horas pa\' mantener tu racha de {days} días. No la desperdicies.',
    needsYouTitle: 'Tu campo te necesita',
    needsYouBody: '{alerts} alertas sin resolver. Tu PlantaGuardiana se está marchitando.',

    // Level 5 — last chance
    lastChanceTitle: 'Última oportunidad',
    lastChanceBody: 'Faltan {minutes} min pa\' medianoche. Un toque rápido y salvas tu racha de {days} días.',

    // Celebration
    achievementTitle: '¡Logro desbloqueado!',
    achievementBody: 'Ganaste "{nombre}". ¡Eso es, compa!',
    levelUpTitle: '¡Subiste al nivel {nivel}!',
    levelUpBody: 'Ahora eres {nombre}. Tu PlantaGuardiana está orgullosa.',
    streakTitle: '¡Racha de {days} días!',
    streakBody: '{days} días sin fallar. Eres de los constantes.',
    leagueRecordTitle: '¡Nuevo récord en tu liga!',
    leagueRecordBody: 'Subiste al puesto #{posicion}. Sigue así pa\' llegar al top 3.',
  },

  // ── Greetings (by time of day) ─────────────────────────────────────
  greetings: {
    morning: [
      'Buenos días. Tu campo amaneció listo.',
      'Buenos días, Guardián. Hora de la ronda.',
      'Amaneció bonito. A ver qué dice tu campo.',
    ],
    afternoon: [
      'Buenas tardes. Tu campo sigue trabajando bajo el sol.',
      'Buenas tardes, Guardián. Buen momento pa\' checar las cosas.',
      'Buenas tardes. Vamos a echarle un ojo a las parcelas.',
    ],
    evening: [
      'Buenas noches. Tu campo descansa pero los datos siguen.',
      'Buenas noches. Buen momento pa\' planear el mañana.',
      'Buenas noches, Guardián. Aquí está el resumen del día.',
    ],
  },

  // ── Narrative templates ─────────────────────────────────────────────
  narrative: {
    parcelaRadiant: 'Tu parcela {name} está radiante',
    vegetationVigor: 'La vegetación muestra un vigor excepcional',
    firstDayStreak: 'Primer día de tu nueva racha',
    consecutiveDays: '{days} días consecutivos',
    streakBroken: 'Tu racha se rompió',
    fieldAwait: 'Tu campo te espera',
    checkField: 'Veamos cómo está tu tierra hoy',
    fieldRests: 'Tu campo descansa, pero los datos no paran',
    planTomorrow: 'Un buen momento para planificar el mañana',
    pendingAlerts: 'Atención: {count} alertas pendientes',
    unresolvedAlerts: 'Tienes {count} alertas sin resolver',
    saveMemory: 'Guardemos lo que pasó pa\' no olvidarlo',
    streakZero: 'Tu racha está en cero. Entra mañana pa\' empezar una nueva.',
  },

  // ── Satellite indices (friendly names) ──────────────────────────────
  indices: {
    ndvi: 'Verdor de tu parcela',
    ndviTechnical: 'Índice de Vegetación (NDVI)',
    ndmi: 'Humedad de tu terreno',
    ndmiTechnical: 'Índice de Humedad (NDMI)',
    ndwi: 'Agua en tu parcela',
    ndwiTechnical: 'Índice de Agua (NDWI)',
  },

  // ── Crops ───────────────────────────────────────────────────────────
  crops: {
    maiz: 'Maíz',
    frijol: 'Frijol',
    aguacate: 'Aguacate',
    jitomate: 'Jitomate',
    chile: 'Chile',
    cana: 'Caña de azúcar',
    naranja: 'Naranja',
    limon: 'Limón',
    berries: 'Berries (fresa/arándano/zarzamora)',
    nopal: 'Nopal',
    trigo: 'Trigo',
    sorgo: 'Sorgo',
    alfalfa: 'Alfalfa',
    agave: 'Agave',
    cafe: 'Café',
    fresa: 'Fresa',
    arandano: 'Arándano',
    otro: 'Otro',
  },

  // ── Errors ──────────────────────────────────────────────────────────
  errors: {
    generic: 'Algo salió mal. Inténtalo de nuevo.',
    noConnection: 'Sin conexión a internet. Tus datos están guardados, se sincronizan cuando vuelvas.',
    timeout: 'Está tardando más de lo normal. Revisa tu conexión.',
    saveProfile: 'No se pudo guardar. Checa tu conexión e inténtalo otra vez.',
    loadData: 'No pudimos cargar tus datos. Jala hacia abajo pa\' reintentar.',
    gameSaveError: 'No pudimos guardar tu resultado, pero tu XP sí contó.',
    fieldRequired: 'El nombre es obligatorio',
    emailInvalid: 'Revisa tu correo, algo no cuadra',
    passwordShort: 'Tu contraseña necesita al menos 8 caracteres',
    passwordsNoMatch: 'Las contraseñas no coinciden. Revísalas.',
  },

  // ── Empty states ────────────────────────────────────────────────────
  emptyStates: {
    plotsTitle: 'Tu campo te está esperando',
    plotsBody: 'Agrega tu primer terreno pa\' empezar a monitorearlo desde el satélite.',
    plotsAction: '+ Agregar mi primer terreno',

    alertsTitle: 'Todo tranquilo en tu campo',
    alertsBody: 'No hay alertas activas. Tu PlantaGuardiana está feliz y tus cultivos se ven bien.',
    alertsSubtext: 'Seguimos monitoreando. Si algo cambia, te avisamos al toque.',

    missionsTitle: '¡Misión cumplida!',
    missionsBody: 'Completaste todo por hoy. Tu campo y tu PlantaGuardiana están orgullosos.',
    missionsSubtext: 'Mañana hay más. Descansa tranquilo.',

    weeklyMissionsTitle: 'Misiones semanales en camino',
    weeklyMissionsBody: 'Se asignan nuevas misiones cada lunes. Mientras, completa las diarias.',

    achievementsTitle: 'Tu vitrina está vacía... por ahora',
    achievementsBody: 'Cada misión completada, alerta resuelta y día de racha te acerca a tu primer logro.',
    achievementsAction: 'Ver misiones disponibles',

    leaderboardTitle: 'Tu liga empieza pronto',
    leaderboardBody: 'Gana XP completando misiones y minijuegos. En cuanto haya suficientes guardianes, arranca la competencia.',

    shopTitle: 'Estamos preparando algo bueno',
    shopBody: 'Pronto habrá más cosas para tu PlantaGuardiana. Junta monedas pa\' cuando lleguen.',

    financesTitle: 'Empieza a llevar tus cuentas',
    financesBody: 'Anota tus gastos y ventas pa\' saber cuánto te deja cada hectárea.',

    decisionsTitle: 'Aquí se guarda tu historia',
    decisionsBody: 'Cada decisión que tomes en tu campo queda registrada. Es tu bitácora personal.',

    tasksTitle: '¡Todo listo!',
    tasksBody: 'No tienes tareas pendientes.',
  },

  // ── 404 / Not Found ─────────────────────────────────────────────────
  notFound: {
    title: '404',
    message: 'Ups, esta página no existe',
    action: 'Regresar al inicio',
  },

  // ── Landing / marketing ─────────────────────────────────────────────
  landing: {
    scroll: 'DESLIZA',
    tagline: 'Agricultura de precisión para el campo moderno',
  },

  // ── Explorar page shortcuts ─────────────────────────────────────────
  explore: {
    title: 'Explorar',
    automations: 'Reglas',
    integrations: 'Conexiones',
    history: 'Historial',
  },

  // ── Decision History ────────────────────────────────────────────────
  decisionHistory: {
    title: 'Historial de Decisiones',
  },

  // ── Reports ─────────────────────────────────────────────────────────
  reports: {
    title: 'Reportes',
  },

  // ── Right sidebar labels ────────────────────────────────────────────
  sidebar: {
    goldLeague: 'Gold League',
    viewAll: 'Ver todo',
    dailyQuests: 'Daily Quests',
  },
} as const;

/** Recursive type that builds dot-notation keys from the translation object */
export type TranslationKeys = typeof esMX;
