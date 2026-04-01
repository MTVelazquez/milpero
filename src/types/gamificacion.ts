// ═══ Gamificación Types ═══

export interface ProgresionUsuario {
  id: string;
  usuario_id: string;
  xp_total: number;
  nivel: number;
  nivel_nombre: string;
  racha_dias: number;
  racha_max: number;
  ultima_actividad: string;
  ultimo_login: string;
  created_at: string;
}

export interface LogroDefinicion {
  id: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  icono: string;
  xp_recompensa: number;
  condicion: Record<string, any>;
  plan_requerido: string | null;
  orden: number;
}

export interface LogroUsuario {
  id: string;
  usuario_id: string;
  logro_id: string;
  desbloqueado_at: string;
}

export interface LogroCompleto extends LogroDefinicion {
  desbloqueado: boolean;
  desbloqueado_at: string | null;
}

export interface MisionDefinicion {
  id: string;
  tipo: 'diaria' | 'semanal' | 'estacional';
  nombre: string;
  descripcion: string;
  icono: string;
  xp_recompensa: number;
  condicion: Record<string, any>;
  orden: number;
}

export interface MisionUsuario {
  id: string;
  usuario_id: string;
  mision_id: string;
  estado: 'activa' | 'completada' | 'expirada';
  progreso: number;
  meta: number;
  fecha_asignada: string;
  fecha_expiracion: string | null;
  created_at: string;
}

export interface MisionActiva extends MisionUsuario {
  definicion: MisionDefinicion;
}

export interface EventoNarrativo {
  id: string;
  usuario_id: string;
  parcela_id: string | null;
  tipo: string;
  titulo: string;
  narrativa: string;
  severidad: 'info' | 'success' | 'warning' | 'critical';
  leido: boolean;
  created_at: string;
}

export interface EntradaClasificacion {
  id: string;
  usuario_id: string;
  nombre_display: string;
  xp_total: number;
  nivel: number;
  periodo: 'semanal' | 'mensual' | 'all_time';
  updated_at: string;
}

export type NivelInfo = {
  nivel: number;
  nombre: string;
  xpMinimo: number;
  xpMaximo: number;
};

export type XPSource =
  | 'login_diario'
  | 'visitar_parcela'
  | 'completar_tarea'
  | 'resolver_alerta'
  | 'crear_parcela'
  | 'generar_memoria'
  | 'compartir_vista'
  | 'completar_mision'
  | 'minijuego_riego'
  | 'minijuego_plaga'
  | 'minijuego_diagnostico'
  | 'minijuego_fertilizacion'
  | 'minijuego_trivia'
  | 'ruleta';

// ═══ Economia / Game v2 Types ═══

export interface EconomiaUsuario {
  id: string;
  usuario_id: string;
  corazones: number;
  corazones_max: number;
  monedas: number;
  escudo_activo: boolean;
  escudo_expira: string | null;
  ultima_ruleta: string | null;
  planta_skin: string;
  planta_accesorios: string[];
  tema_activo: string;
  updated_at: string;
}

export type PlantaEmocion = 'feliz' | 'neutral' | 'triste' | 'emocionada' | 'dormida' | 'preocupada' | 'celebrando';

export type MiniGameType = 'riego' | 'plaga' | 'diagnostico' | 'fertilizacion' | 'trivia' | 'clima';

export interface MiniGameResult {
  puntuacion: number;
  tiempoMs: number;
  xpGanado: number;
  monedasGanadas: number;
}

export interface TiendaItem {
  id: string;
  categoria: 'skin' | 'accesorio' | 'powerup' | 'tema';
  nombre: string;
  descripcion: string;
  icono: string;
  precio_monedas: number;
  efecto: Record<string, any>;
  orden: number;
}

export interface RuletaPremio {
  tipo: 'xp' | 'monedas' | 'escudo' | 'corazon' | 'cosmetico';
  valor: number;
  label: string;
  color: string;
  icono: string;
}
