import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { MonedasDisplay } from "@/components/gamificacion/MonedasDisplay";
import { useEconomia } from "@/hooks/useEconomia";
import { useTienda } from "@/hooks/useTienda";
import { toast } from "@/hooks/use-toast";
import { useAppStore } from "@/lib/store";
import { getTheme } from "@/lib/theme";
import { BRAND, BRAND_SHADOWS, SPACING, DIMENSIONS, TYPOGRAPHY, SHADOWS, ANIMATION } from '@/lib/tokens';
import { icon3dShop } from "@/assets/icons";

type TabKey = "skin" | "accesorio" | "powerup" | "tema";

const TABS: { key: TabKey; label: string; emoji: string }[] = [
  { key: "skin", label: "Macetas", emoji: "🪴" },
  { key: "accesorio", label: "Accesorios", emoji: "🎩" },
  { key: "powerup", label: "Poderes", emoji: "⚡" },
  { key: "tema", label: "Temas", emoji: "🎨" },
];

const FALLBACK_ITEMS = [
  { id: "skin_dorada", categoria: "skin" as const, nombre: "Maceta Dorada", descripcion: "Una maceta elegante con detalles dorados", icono: "🏆", precio_monedas: 100, efecto: {}, orden: 0 },
  { id: "skin_cosmica", categoria: "skin" as const, nombre: "Maceta Cosmica", descripcion: "Brilla con estrellas por la noche", icono: "🌌", precio_monedas: 200, efecto: {}, orden: 1 },
  { id: "skin_campesina", categoria: "skin" as const, nombre: "Maceta Campesina", descripcion: "Estilo rustico mexicano", icono: "🏺", precio_monedas: 75, efecto: {}, orden: 2 },
  { id: "acc_sombrero", categoria: "accesorio" as const, nombre: "Sombrero Vaquero", descripcion: "Pa' que tu planta ande bien charra", icono: "🤠", precio_monedas: 80, efecto: {}, orden: 0 },
  { id: "acc_lentes", categoria: "accesorio" as const, nombre: "Lentes de Sol", descripcion: "Proteccion UV para dias soleados", icono: "😎", precio_monedas: 60, efecto: {}, orden: 1 },
  { id: "acc_corona", categoria: "accesorio" as const, nombre: "Corona de Flores", descripcion: "La realeza del campo", icono: "👑", precio_monedas: 150, efecto: {}, orden: 2 },
  { id: "acc_bufanda", categoria: "accesorio" as const, nombre: "Bufanda Roja", descripcion: "Para los dias frios", icono: "🧣", precio_monedas: 50, efecto: {}, orden: 3 },
  { id: "pow_escudo", categoria: "powerup" as const, nombre: "Escudo 24h", descripcion: "Protege tus corazones por un dia", icono: "🛡️", precio_monedas: 40, efecto: { type: "escudo", hours: 24 }, orden: 0 },
  { id: "pow_xp2", categoria: "powerup" as const, nombre: "XP Doble (1h)", descripcion: "Gana el doble de XP por una hora", icono: "⚡", precio_monedas: 60, efecto: { type: "xp_boost", multiplier: 2, hours: 1 }, orden: 1 },
  { id: "pow_corazon", categoria: "powerup" as const, nombre: "Corazon Extra", descripcion: "Recupera un corazon perdido", icono: "❤️‍🩹", precio_monedas: 30, efecto: { type: "corazon", amount: 1 }, orden: 2 },
  { id: "tema_atardecer", categoria: "tema" as const, nombre: "Atardecer", descripcion: "Tonos calidos de naranja y rosa", icono: "🌅", precio_monedas: 120, efecto: {}, orden: 0 },
  { id: "tema_nocturno", categoria: "tema" as const, nombre: "Modo Nocturno", descripcion: "Cuida tus ojos en la noche", icono: "🌙", precio_monedas: 100, efecto: {}, orden: 1 },
  { id: "tema_cosecha", categoria: "tema" as const, nombre: "Cosecha Dorada", descripcion: "El color de una buena cosecha", icono: "🌾", precio_monedas: 90, efecto: {}, orden: 2 },
];

export default function Tienda() {
  const t = getTheme(useAppStore((s) => s.theme));
  const [tab, setTab] = useState<TabKey>("skin");
  const { economia, spendMonedas, gainCorazones, activateEscudo } = useEconomia();
  const { items: dbItems, compradosIds, comprar } = useTienda();

  const allItems = dbItems.length > 0 ? dbItems : FALLBACK_ITEMS;
  const filteredItems = allItems.filter((i) => i.categoria === tab);
  const monedas = economia?.monedas ?? 0;

  const handleComprar = async (item: typeof allItems[0]) => {
    if (monedas < item.precio_monedas) {
      toast({ title: "Monedas insuficientes", description: `Necesitas ${item.precio_monedas} monedas.`, variant: "destructive" });
      return;
    }
    await spendMonedas.mutateAsync(item.precio_monedas);
    await comprar.mutateAsync(item.id);
    if (item.efecto?.type === "corazon") await gainCorazones.mutateAsync(item.efecto.amount ?? 1);
    if (item.efecto?.type === "escudo") await activateEscudo.mutateAsync(item.efecto.hours ?? 24);
    toast({ title: `${item.icono} Comprado!`, description: `Obtuviste: ${item.nombre}` });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Hero */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={icon3dShop} alt="" className="w-8 h-8" />
          <div>
            <h1 style={{ fontSize: TYPOGRAPHY.display, fontWeight: 800, color: BRAND.gold }}>Tienda del Campo</h1>
            <p style={{ fontSize: TYPOGRAPHY.caption, fontWeight: 600, color: t.textSecondary }}>Gasta tus monedas</p>
          </div>
        </div>
        <MonedasDisplay monedas={monedas} />
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {TABS.map((tb) => (
          <button key={tb.key} onClick={() => setTab(tb.key)}
            className="transition-all"
            style={{
              padding: `${SPACING.sm}px ${DIMENSIONS.cardPadding}px`,
              borderRadius: DIMENSIONS.borderRadiusPill,
              fontSize: TYPOGRAPHY.caption,
              fontWeight: 700,
              background: tab === tb.key ? BRAND.green : t.card,
              color: tab === tb.key ? 'white' : t.textSecondary,
              border: `1px solid ${tab === tb.key ? BRAND.green : t.border}`,
              boxShadow: tab === tb.key ? `${SHADOWS.badge} ${BRAND_SHADOWS.green}` : 'none',
            }}>
            {tb.emoji} {tb.label}
          </button>
        ))}
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {filteredItems.map((item) => {
          const owned = compradosIds.has(item.id);
          const canAfford = monedas >= item.precio_monedas;

          return (
            <div key={item.id} className="text-center relative overflow-hidden"
              style={{
                borderRadius: DIMENSIONS.borderRadius,
                padding: DIMENSIONS.cardPadding,
                background: owned ? `${BRAND.green}1A` : t.card,
                border: `1px solid ${owned ? BRAND.green : t.border}`,
              }}>
              <span className="text-4xl block mb-2">{item.icono}</span>
              <p className="text-sm font-bold" style={{ color: t.text }}>{item.nombre}</p>
              <p className="text-[10px] mb-3 line-clamp-2" style={{ color: t.textMuted }}>{item.descripcion}</p>

              {owned ? (
                <div className="flex items-center justify-center gap-1 text-xs font-bold" style={{ color: BRAND.green }}>
                  <Check className="h-3.5 w-3.5" />
                  Obtenido
                </div>
              ) : (
                <motion.button
                  onClick={() => handleComprar(item)}
                  disabled={!canAfford}
                  className="w-full transition-all"
                  style={{
                    padding: `${SPACING.sm}px 0`,
                    borderRadius: DIMENSIONS.borderRadiusPill,
                    fontSize: TYPOGRAPHY.label,
                    fontWeight: 800,
                    background: canAfford ? BRAND.gold : t.border,
                    color: canAfford ? '#7A4B00' : t.textMuted,
                    boxShadow: canAfford ? `${SHADOWS.badge} ${BRAND_SHADOWS.gold}` : 'none',
                    cursor: canAfford ? 'pointer' : 'not-allowed',
                  }}
                  whileTap={canAfford ? { y: 3, boxShadow: '0 0px 0 transparent' } : undefined}
                >
                  {canAfford ? `🪙 ${item.precio_monedas}` : (
                    <span className="flex items-center justify-center gap-1">
                      <Lock className="h-3 w-3" /> {item.precio_monedas}
                    </span>
                  )}
                </motion.button>
              )}
            </div>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16">
          <p className="text-lg">🏗️</p>
          <p className="text-sm" style={{ color: t.textMuted }}>Proximamente mas items</p>
        </div>
      )}
    </div>
  );
}
