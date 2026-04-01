// Configuración de notificaciones push

export interface NotificationPreferences {
  pushEnabled: boolean;
  emailEnabled: boolean;
  weatherAlerts: boolean;
  cropAlerts: boolean;
  sensorAlerts: boolean;
  weeklyReports: boolean;
}

const PREFS_KEY = 'smartgrow-notification-prefs';

// Obtener preferencias guardadas
export function getNotificationPreferences(): NotificationPreferences {
  const stored = localStorage.getItem(PREFS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Valores por defecto
  return {
    pushEnabled: false,
    emailEnabled: true,
    weatherAlerts: true,
    cropAlerts: true,
    sensorAlerts: true,
    weeklyReports: false,
  };
}

// Guardar preferencias
export function saveNotificationPreferences(prefs: NotificationPreferences) {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

// Solicitar permiso para notificaciones
export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.warn('Este navegador no soporta notificaciones');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
}

// Enviar notificación push
export async function sendNotification(
  title: string,
  options?: NotificationOptions
) {
  const prefs = getNotificationPreferences();
  
  if (!prefs.pushEnabled) {
    console.log('Notificaciones deshabilitadas por el usuario');
    return;
  }

  if (Notification.permission !== 'granted') {
    console.log('Permiso de notificaciones no concedido');
    return;
  }

  try {
    // Si hay un service worker registrado, usar showNotification
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification(title, {
        icon: '/favicon.png',
        badge: '/favicon.png',
        ...options,
      });
    } else {
      // Fallback a Notification API
      new Notification(title, {
        icon: '/favicon.png',
        ...options,
      });
    }
  } catch (error) {
    console.error('Error al enviar notificación:', error);
  }
}

// Notificación de alerta climática
export async function notifyWeatherAlert(message: string, severity: 'low' | 'medium' | 'high' | 'critical') {
  const prefs = getNotificationPreferences();
  
  if (!prefs.weatherAlerts) return;

  const severityConfig = {
    low: { tag: 'weather-low', requireInteraction: false },
    medium: { tag: 'weather-medium', requireInteraction: false },
    high: { tag: 'weather-high', requireInteraction: true },
    critical: { tag: 'weather-critical', requireInteraction: true },
  };

  await sendNotification('⚠️ Alerta Climática', {
    body: message,
    tag: severityConfig[severity].tag,
    requireInteraction: severityConfig[severity].requireInteraction,
  });
}

// Notificación de alerta de cultivo
export async function notifyCropAlert(message: string) {
  const prefs = getNotificationPreferences();
  
  if (!prefs.cropAlerts) return;

  await sendNotification('🌱 Alerta de Cultivo', {
    body: message,
    tag: 'crop-alert',
    requireInteraction: true,
  });
}

// Notificación de sensor
export async function notifySensorAlert(sensorName: string, issue: string) {
  const prefs = getNotificationPreferences();
  
  if (!prefs.sensorAlerts) return;

  await sendNotification('📡 Alerta de Sensor', {
    body: `${sensorName}: ${issue}`,
    tag: 'sensor-alert',
    requireInteraction: true,
  });
}

// Verificar estado de notificaciones
export function getNotificationStatus() {
  if (!('Notification' in window)) {
    return 'not-supported';
  }
  return Notification.permission;
}
