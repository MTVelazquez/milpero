import { PublicHeader } from '@/components/layout/PublicHeader';
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

export default function Privacy() {
  const t = getTheme(useAppStore((s) => s.theme));

  return (
    <div className="min-h-screen relative" style={{ background: t.bg }}>
      <PublicHeader currentPage="privacy" variant="solid" />
      <main className="container mx-auto px-4 pt-24 md:pt-32 pb-12 md:pb-20 max-w-4xl relative z-10">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl" style={{ color: t.text }}>Aviso de Privacidad</h1>
            <p className="text-lg font-sans" style={{ color: t.textSecondary }}>Última actualización: Enero 2025</p>
          </div>
          <div className="rounded-2xl p-8 md:p-12 space-y-8" style={{ background: t.card, border: `1px solid ${t.border}` }}>
            {[
              { t: '1. Información que Recopilamos', c: 'En SmartGrow Ecosystem recopilamos información de contacto, imágenes satelitales, datos de sensores IoT, información de cultivos y datos de uso para proporcionarle nuestros servicios de monitoreo agrícola.' },
              { t: '2. Uso de la Información', c: 'Utilizamos su información para proporcionar servicios de monitoreo, generar reportes, enviar alertas, mejorar algoritmos de análisis, brindar soporte técnico y cumplir con obligaciones legales.' },
              { t: '3. Protección de Imágenes', c: 'Las imágenes satelitales están cifradas en tránsito y en reposo. Solo personal autorizado tiene acceso. No compartimos imágenes sin su consentimiento explícito.' },
              { t: '4. Compartir con Terceros', c: 'No vendemos información personal. Compartimos datos solo con proveedores de servicio, integraciones ArcGIS bajo acuerdos de confidencialidad, requisitos legales, o con su consentimiento.' },
              { t: '5. Sus Derechos', c: 'Usted tiene derecho a acceder, rectificar, cancelar, oponerse al procesamiento, obtener portabilidad y revocar consentimiento en cualquier momento.' },
              { t: '6. Seguridad', c: 'Implementamos cifrado SSL/TLS, MFA opcional, almacenamiento seguro con respaldos automatizados, acceso restringido y auditorías periódicas.' },
              { t: '7. Contacto', c: 'Para ejercer sus derechos: privacidad@smartgrow.eco | +52 (33) 1234-5678 | Guadalajara, Jalisco, México. Respondemos en máximo 15 días hábiles.' },
            ].map((s, i) => (
              <section key={i} className="space-y-3">
                <h2 className="text-2xl" style={{ color: t.text }}>{s.t}</h2>
                <p className="font-sans leading-relaxed" style={{ color: t.textSecondary }}>{s.c}</p>
              </section>
            ))}
          </div>
          <div className="text-center text-sm font-sans" style={{ color: t.textMuted }}>
            <p>Este Aviso de Privacidad cumple con la LFPDPPP de México y el GDPR de la Unión Europea.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
