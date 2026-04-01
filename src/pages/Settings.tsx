import { useState, useEffect } from 'react';
import { countries } from '@/data/countries';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  getNotificationPreferences, saveNotificationPreferences, requestNotificationPermission,
  getNotificationStatus, sendNotification, type NotificationPreferences,
} from '@/lib/notifications';

export default function Settings() {
  const t = getTheme(useAppStore((s) => s.theme));
  const { demoMode, setDemoMode } = useAppStore();
  const { user } = useAuth();
  const { profile, isLoading: profileLoading, updateProfile } = useProfile();
  const [notifPrefs, setNotifPrefs] = useState<NotificationPreferences>(getNotificationPreferences());
  const [notifStatus, setNotifStatus] = useState(getNotificationStatus());
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Profile form state
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [countryCode, setCountryCode] = useState('+52');
  const [telefono, setTelefono] = useState('');

  useEffect(() => {
    if (profile) {
      setNombre(profile.nombre ?? '');
      setApellido(profile.apellido ?? '');
      setEmpresa(profile.empresa ?? '');
      // Parse stored phone into country code + number
      const storedPhone = profile.telefono ?? '';
      const match = storedPhone.match(/^(\+\d{1,3})\s*(.*)$/);
      if (match) {
        setCountryCode(match[1]);
        setTelefono(match[2]);
      } else {
        setTelefono(storedPhone);
      }
    }
  }, [profile]);

  useEffect(() => { setNotifStatus(getNotificationStatus()); }, []);

  const handleSaveProfile = () => {
    updateProfile.mutate(
      { nombre: nombre.trim() || null, apellido: apellido.trim() || null, empresa: empresa.trim() || null, telefono: telefono.trim() ? `${countryCode} ${telefono.trim()}` : null },
      {
        onSuccess: () => toast({ title: 'Perfil actualizado', description: 'Tus datos se guardaron correctamente' }),
        onError: () => toast({ title: 'Error', description: 'No se pudo guardar el perfil', variant: 'destructive' }),
      }
    );
  };

  const handleReset = () => {
    localStorage.clear();
    toast({ title: 'Datos reiniciados', description: 'Todos los datos de demo han sido limpiados' });
    setTimeout(() => window.location.reload(), 1000);
  };

  const handleEnablePush = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      const newPrefs = { ...notifPrefs, pushEnabled: true };
      setNotifPrefs(newPrefs);
      saveNotificationPreferences(newPrefs);
      setNotifStatus('granted');
      toast({ title: 'Notificaciones habilitadas', description: 'Recibirás alertas en tiempo real' });
      await sendNotification('¡Notificaciones activadas!', { body: 'Ya estás recibiendo alertas de SmartGrow' });
    } else {
      toast({ title: 'Permiso denegado', description: 'No se pueden enviar notificaciones sin permiso', variant: 'destructive' });
    }
  };

  const updateNotifPref = (key: keyof NotificationPreferences, value: boolean) => {
    const newPrefs = { ...notifPrefs, [key]: value };
    setNotifPrefs(newPrefs);
    saveNotificationPreferences(newPrefs);
  };

  const NotifToggle = ({ label, desc, prefKey, disabled }: { label: string; desc: string; prefKey: keyof NotificationPreferences; disabled?: boolean }) => (
    <div className="flex items-center justify-between py-3 last:border-0" style={{ borderBottom: `1px solid ${t.border}` }}>
      <div>
        <p className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>{label}</p>
        <p className="text-[0.8rem] font-sans" style={{ color: t.textMuted }}>{desc}</p>
      </div>
      <Switch checked={notifPrefs[prefKey] as boolean} onCheckedChange={(checked) => updateNotifPref(prefKey, checked)} disabled={disabled} />
    </div>
  );

  return (
    <div className="space-y-0">
      <div className="pb-8">
        <h1 className="text-[1.8rem] font-serif font-bold" style={{ color: t.text }}>Ajustes</h1>
        <p className="text-[0.8rem] font-sans" style={{ color: t.textMuted }}>Configuración de tu cuenta y preferencias</p>
      </div>

      {/* Perfil */}
      <section className="py-8" style={{ borderBottom: `1px solid ${t.border}` }}>
        <h2 className="text-[1.2rem] font-serif font-semibold mb-5" style={{ color: t.text }}>Perfil</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="nombre" className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Nombre</Label>
              <Input id="nombre" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Tu nombre" className="rounded-lg" style={{ background: t.pill, borderColor: t.border, color: t.text }} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="apellido" className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Apellido</Label>
              <Input id="apellido" value={apellido} onChange={e => setApellido(e.target.value)} placeholder="Tu apellido" className="rounded-lg" style={{ background: t.pill, borderColor: t.border, color: t.text }} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="empresa" className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Empresa / Finca</Label>
              <Input id="empresa" value={empresa} onChange={e => setEmpresa(e.target.value)} placeholder="Nombre de tu empresa" className="rounded-lg" style={{ background: t.pill, borderColor: t.border, color: t.text }} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="telefono" className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Teléfono</Label>
              <div className="flex gap-2">
                <Select value={countryCode} onValueChange={setCountryCode}>
                  <SelectTrigger className="w-[120px] rounded-lg" style={{ background: t.pill, borderColor: t.border, color: t.text }}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map(c => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.flag} {c.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input id="telefono" value={telefono} onChange={e => setTelefono(e.target.value)} placeholder="000 000 0000" className="flex-1 rounded-lg" style={{ background: t.pill, borderColor: t.border, color: t.text }} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Email</Label>
              <Input id="email" type="email" value={user?.email || ''} disabled className="rounded-lg" style={{ background: t.pill, borderColor: t.border, color: t.textSecondary }} />
              <p className="text-[0.75rem] font-sans" style={{ color: t.textMuted }}>Tu email se obtiene de tu sesión activa</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="timezone" className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Zona horaria</Label>
              <Select defaultValue="America/Mexico_City">
                <SelectTrigger className="rounded-lg" style={{ background: t.pill, borderColor: t.border, color: t.text }}>
                  <SelectValue placeholder="Selecciona zona horaria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/Mexico_City">América/Ciudad de México (UTC-6)</SelectItem>
                  <SelectItem value="America/Cancun">América/Cancún (UTC-5)</SelectItem>
                  <SelectItem value="America/Monterrey">América/Monterrey (UTC-6)</SelectItem>
                  <SelectItem value="America/Hermosillo">América/Hermosillo (UTC-7)</SelectItem>
                  <SelectItem value="America/Tijuana">América/Tijuana (UTC-8)</SelectItem>
                  <SelectItem value="America/Bogota">América/Bogotá (UTC-5)</SelectItem>
                  <SelectItem value="America/Lima">América/Lima (UTC-5)</SelectItem>
                  <SelectItem value="America/Santiago">América/Santiago (UTC-4)</SelectItem>
                  <SelectItem value="America/Buenos_Aires">América/Buenos Aires (UTC-3)</SelectItem>
                  <SelectItem value="Europe/Madrid">Europa/Madrid (UTC+1)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button
            onClick={handleSaveProfile}
            disabled={updateProfile.isPending || profileLoading}
            variant="outline"
            className="rounded-lg px-5 py-2"
            style={{ borderColor: 'rgba(88,204,2,0.3)', color: '#58CC02' }}
          >
            {updateProfile.isPending ? 'Guardando...' : 'Guardar cambios'}
          </Button>
        </div>
      </section>

      {/* Notificaciones */}
      <section className="py-8" style={{ borderBottom: `1px solid ${t.border}` }}>
        <div className="flex items-center gap-3 mb-5">
          <h2 className="text-[1.2rem] font-serif font-semibold" style={{ color: t.text }}>Notificaciones</h2>
          {notifStatus === 'granted' ? (
            <span className="text-[0.78rem] font-medium" style={{ color: '#58CC02' }}>● Activas</span>
          ) : notifStatus === 'denied' ? (
            <span className="text-[0.78rem] font-medium" style={{ color: t.textMuted }}><span style={{ color: '#ef4444' }}>●</span> Bloqueadas</span>
          ) : (
            <span className="text-[0.78rem] font-medium" style={{ color: t.textMuted }}>● Inactivas</span>
          )}
        </div>

        {notifStatus === 'denied' ? (
          <div className="p-4 rounded-r-lg mb-5" style={{ background: 'rgba(220,64,64,0.04)', borderLeft: '3px solid #f87171' }}>
            <p className="text-[0.85rem] font-sans" style={{ color: t.text }}>
              Las notificaciones están bloqueadas por tu navegador. Habilítalas en la configuración de tu navegador para recibir alertas.
            </p>
          </div>
        ) : notifStatus !== 'granted' ? (
          <div className="mb-5">
            <p className="text-[0.8rem] mb-3 font-sans" style={{ color: t.textMuted }}>Recibe alertas climáticas críticas y eventos importantes en tiempo real</p>
            <Button onClick={handleEnablePush} variant="outline" size="sm" className="rounded-lg" style={{ borderColor: 'rgba(88,204,2,0.3)', color: '#58CC02' }}>
              Activar notificaciones
            </Button>
          </div>
        ) : null}

        <div>
          <NotifToggle label="Notificaciones push" desc="Alertas en tiempo real" prefKey="pushEnabled" disabled={notifStatus !== 'granted'} />
          <NotifToggle label="Alertas climáticas" desc="Clima adverso y riesgos" prefKey="weatherAlerts" />
          <NotifToggle label="Alertas de cultivo" desc="Estado de vegetación" prefKey="cropAlerts" />
          <NotifToggle label="Alertas de sensores" desc="Problemas con IoT" prefKey="sensorAlerts" />
          <NotifToggle label="Alertas por email" desc="Recibir alertas críticas" prefKey="emailEnabled" />
          <NotifToggle label="Reportes semanales" desc="Resumen de actividad" prefKey="weeklyReports" />
        </div>
      </section>

      {/* Bottom two-column grid */}
      <div className="grid md:grid-cols-2 gap-8 py-8">
        <section>
          <h2 className="text-[1.2rem] font-serif font-semibold mb-5" style={{ color: t.text }}>Datos y Privacidad</h2>
          <div className="flex items-center justify-between py-3" style={{ borderBottom: `1px solid ${t.border}` }}>
            <div>
              <p className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Modo demo</p>
              <p className="text-[0.8rem] font-sans" style={{ color: t.textMuted }}>Usar datos de ejemplo</p>
            </div>
            <Switch checked={demoMode} onCheckedChange={setDemoMode} />
          </div>
          <div className="py-3">
            <p className="text-[0.8rem] font-sans mb-2" style={{ color: t.textMuted }}>Resetear todos los datos de demo y volver a la configuración inicial</p>
            <button onClick={() => setShowResetConfirm(true)} className="text-[0.85rem] underline font-sans cursor-pointer" style={{ color: '#ef4444' }}>
              Resetear datos de demostración →
            </button>
          </div>
        </section>

        <section>
          <h2 className="text-[1.2rem] font-serif font-semibold mb-5" style={{ color: t.text }}>Unidades de medida</h2>
          <div className="flex items-center justify-between py-3" style={{ borderBottom: `1px solid ${t.border}` }}>
            <div>
              <p className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Sistema métrico</p>
              <p className="text-[0.8rem] font-sans" style={{ color: t.textMuted }}>Hectáreas, Celsius, mm</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-[0.85rem] font-medium font-sans" style={{ color: t.text }}>Formato 24h</p>
              <p className="text-[0.8rem] font-sans" style={{ color: t.textMuted }}>Hora en formato 24 horas</p>
            </div>
            <Switch defaultChecked />
          </div>
        </section>
      </div>

      <AlertDialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <AlertDialogContent style={{ background: t.card, borderColor: t.border }}>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif" style={{ color: t.text }}>¿Resetear datos de demostración?</AlertDialogTitle>
            <AlertDialogDescription style={{ color: t.textSecondary }}>
              Esta acción eliminará todos los datos de demo y volverá a la configuración inicial. No se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel style={{ color: t.text, borderColor: t.border }}>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleReset} className="bg-red-500 hover:bg-red-600">Resetear</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
