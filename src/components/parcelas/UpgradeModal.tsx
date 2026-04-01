import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { X, Hexagon, Clock, Activity, Flag, FileText, MessageCircle, Star, Lock } from 'lucide-react';
import { type PlanType, PLAN_LABELS } from '@/hooks/usePlan';

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
  currentPlanLabel: string;
  currentParcelas: number;
  maxParcelas: number;
  currentPlan?: PlanType;
}

const FEATURES = [
  { icon: Hexagon, title: 'Hasta 200 hectáreas', sub: 'Monitorea toda tu operación completa' },
  { icon: Clock, title: 'Imágenes cada 5 días', sub: 'El doble de frecuencia que Básico' },
  { icon: Activity, title: 'NDWI, EVI, SAVI + térmico', sub: 'Análisis completo: agua, vigor, temperatura' },
  { icon: Flag, title: 'Historial de mi Parcela', sub: 'StoryMap interactivo para compartir' },
  { icon: FileText, title: 'Exportar PDF, Excel y GeoJSON', sub: 'Reportes para tu banco o agrónomo' },
  { icon: MessageCircle, title: 'Soporte prioritario', sub: 'WhatsApp directo · Respuesta 24-48h' },
];

export function UpgradeModal({ open, onClose, currentPlanLabel, maxParcelas }: UpgradeModalProps) {
  const navigate = useNavigate();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  const handleUpgrade = () => { onClose(); navigate('/pricing'); };
  const handleCompare = () => { onClose(); navigate('/pricing'); };
  const handleOverlayClick = (e: React.MouseEvent) => { if (e.target === overlayRef.current) onClose(); };

  const sf: React.CSSProperties = { fontFamily: "-apple-system, 'Segoe UI', sans-serif" };
  const pf: React.CSSProperties = { fontFamily: "'Playfair Display', Georgia, serif" };

  return createPortal(
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{ position: 'fixed', inset: 0, zIndex: 99999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', background: 'rgba(5,10,4,0.65)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', overflowY: 'auto', padding: '24px 0' }}
    >
      {/* Glow border */}
      <div className="upgrade-glow-border" style={{ position: 'relative', borderRadius: 22, padding: 1, maxWidth: 780, width: '94%', margin: 'auto' }}>
        {/* Card */}
        <div style={{ borderRadius: 20, background: '#0f1a0b', boxShadow: '0 32px 80px rgba(0,0,0,0.5)', overflow: 'hidden', display: 'flex', flexDirection: 'row', position: 'relative' }} className="upgrade-card-inner">

          {/* Close */}
          <button
            onClick={onClose}
            className="upgrade-close-btn"
            style={{ position: 'absolute', top: 14, right: 14, zIndex: 2, width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            <X size={13} color="rgba(255,255,255,0.3)" />
          </button>

          {/* LEFT PANEL */}
          <div className="upgrade-left" style={{ width: 320, flexShrink: 0, padding: '40px 36px', background: 'linear-gradient(170deg, #1a2e14, #0f1a0b)', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
            {/* Ambient glow */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: 180, height: 180, background: 'radial-gradient(ellipse at top right, rgba(139,179,110,0.06), transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ ...pf, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#8BB36E', marginBottom: 8 }}>SmartGrow Pro</div>
            <div style={{ ...pf, fontSize: 42, fontWeight: 700, color: '#F5F0E8', lineHeight: 1.05, letterSpacing: -0.5, marginBottom: 4 }} className="upgrade-title">Plan Pro</div>
            <div style={{ ...pf, fontSize: 36, fontWeight: 400, fontStyle: 'italic', lineHeight: 1.1, marginBottom: 24, background: 'linear-gradient(135deg, #8BB36E, #B5D9A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties}>siguiente nivel</div>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 2, marginBottom: 6 }}>
              <span style={{ ...sf, fontSize: 14, fontWeight: 600, color: 'rgba(245,240,232,0.4)', alignSelf: 'flex-start', marginTop: 10 }}>MXN</span>
              <span style={{ ...pf, fontSize: 48, fontWeight: 700, color: '#F5F0E8', letterSpacing: -1 }}>$599</span>
              <span style={{ ...sf, fontSize: 14, color: 'rgba(245,240,232,0.25)', alignSelf: 'flex-end', marginBottom: 8 }}>/mes</span>
            </div>

            <div style={{ marginBottom: 4 }}>
              <span style={{ ...sf, fontSize: 11, fontWeight: 600, color: '#8BB36E', background: 'rgba(139,179,110,0.1)', border: '1px solid rgba(139,179,110,0.12)', padding: '2px 10px', borderRadius: 20 }}>Solo +$10/día vs Básico</span>
            </div>
            <p style={{ ...sf, fontSize: 11, color: 'rgba(245,240,232,0.2)', margin: '6px 0 28px' }}>Anual: $5,990/año · 2 meses gratis</p>

            {/* CTA */}
            <button
              onClick={handleUpgrade}
              className="upgrade-cta-btn"
              style={{ ...sf, width: '100%', padding: 15, borderRadius: 12, border: 'none', fontSize: 14, fontWeight: 600, color: '#0f1a0b', cursor: 'pointer', background: 'linear-gradient(135deg, #6B9E50, #8BB36E, #A8D590, #8BB36E)', backgroundSize: '300% 100%', backgroundPosition: '0% 0%', transition: 'background-position 0.5s ease, box-shadow 0.3s ease' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundPosition = '100% 0'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(107,158,80,0.25)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundPosition = '0% 0'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              Mejorar a Pro →
            </button>

            {/* Trust */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: 12 }}>
              <Lock size={11} color="rgba(245,240,232,0.18)" />
              <span style={{ ...sf, fontSize: 9, color: 'rgba(245,240,232,0.18)' }}>Pago seguro con Stripe · Cancela cuando quieras</span>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="upgrade-right" style={{ flex: 1, padding: '32px 32px 28px', background: '#121e0e', borderLeft: '1px solid rgba(139,179,110,0.06)', display: 'flex', flexDirection: 'column' }}>
            <p style={{ ...sf, fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(139,179,110,0.4)', margin: '0 0 16px' }}>INCLUYE TODO DE BÁSICO, MÁS</p>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0 }}>
              {FEATURES.map(({ icon: Icon, title, sub }) => (
                <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(139,179,110,0.05)', border: '1px solid rgba(139,179,110,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={14} strokeWidth={1.8} color="rgba(139,179,110,0.6)" />
                  </div>
                  <div>
                    <div style={{ ...sf, fontSize: 12.5, fontWeight: 500, color: 'rgba(245,240,232,0.8)' }}>{title}</div>
                    <div style={{ ...sf, fontSize: 10.5, color: 'rgba(245,240,232,0.22)', marginTop: 1 }}>{sub}</div>
                  </div>
                </div>
              ))}
              {/* Teaser */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(139,179,110,0.05)', border: '1px solid rgba(139,179,110,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Star size={14} strokeWidth={1.8} color="rgba(139,179,110,0.6)" />
                </div>
                <div>
                  <div style={{ ...sf, fontSize: 12.5, fontWeight: 500, color: '#8BB36E', fontStyle: 'italic' }}>Y mucho más...</div>
                  <div style={{ ...sf, fontSize: 10.5, color: 'rgba(245,240,232,0.22)', marginTop: 1 }}>Sensores IoT, alertas avanzadas, API access</div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(139,179,110,0.06)' }}>
              <button onClick={onClose} style={{ ...sf, background: 'none', border: 'none', fontSize: 11, color: 'rgba(245,240,232,0.2)', cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'rgba(245,240,232,0.5)'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.2)'}>Ahora no</button>
              <button onClick={handleCompare} style={{ ...sf, background: 'none', border: 'none', fontSize: 11, color: 'rgba(245,240,232,0.2)', cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'rgba(245,240,232,0.5)'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.2)'}>Comparar todos los planes →</button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        .upgrade-glow-border { background: linear-gradient(145deg, rgba(139,179,110,0.3), transparent 35%, transparent 65%, rgba(139,179,110,0.2)); }
        @media (max-width: 639px) {
          .upgrade-card-inner { flex-direction: column !important; }
          .upgrade-left { width: 100% !important; padding: 28px 24px !important; }
          .upgrade-right { border-left: none !important; border-top: 1px solid rgba(139,179,110,0.06) !important; }
          .upgrade-title { font-size: 32px !important; }
        }
      `}</style>
    </div>,
    document.body
  );
}
