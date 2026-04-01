// Unregister any stale service workers
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((r) => r.unregister());
  });
}

// Solicitar permisos de notificaciones
export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.log('Este navegador no soporta notificaciones');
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

// Enviar notificación
export async function sendNotification(title: string, options?: NotificationOptions) {
  const hasPermission = await requestNotificationPermission();

  if (!hasPermission) {
    console.log('Permisos de notificación denegados');
    return;
  }

  new Notification(title, {
    icon: '/favicon.png',
    ...options,
  });
}
