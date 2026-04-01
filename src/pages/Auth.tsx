import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Mail, Lock, Eye, EyeOff, ArrowRight, User, Leaf } from "lucide-react";
import { z } from "zod";
import { PLAN_LABELS, type PlanType } from "@/hooks/usePlan";
import {
  loginLimiter,
  signupLimiter,
  passwordResetLimiter,
  logSecurityEvent,
  validateTextField,
  validateEmail,
  sanitizeTextInput,
} from "@/lib/security";
import { useAppStore } from "@/lib/store";
import { getTheme, type ThemeColors } from "@/lib/theme";

const VALID_PLANS: PlanType[] = ['basico', 'pro'];

/* ─── Validation ─── */
const loginSchema = z.object({
  email: z.string().trim().email({ message: "Correo electrónico inválido" }),
  password: z.string().min(8, { message: "La contraseña debe tener al menos 8 caracteres" }),
});

const signupSchema = z.object({
  nombre: z.string().min(2, { message: "El nombre es requerido" }),
  apellido: z.string().min(2, { message: "El apellido es requerido" }),
  email: z.string().trim().email({ message: "Correo electrónico inválido" }),
  password: z.string().min(8, { message: "La contraseña debe tener al menos 8 caracteres" }),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

/* ─── Password Strength ─── */
type StrengthLevel = 'débil' | 'intermedia' | 'fuerte';

function getPasswordStrength(password: string): { level: StrengthLevel; score: number; color: string; tips: string[] } {
  if (!password) return { level: 'débil', score: 0, color: '#d73027', tips: [] };
  let score = 0;
  const tips: string[] = [];
  if (password.length >= 8) score++; else tips.push('Mínimo 8 caracteres');
  if (/[A-Z]/.test(password)) score++; else tips.push('Una letra mayúscula');
  if (/[0-9]/.test(password)) score++; else tips.push('Un número');
  if (/[^A-Za-z0-9]/.test(password)) score++; else tips.push('Un carácter especial (!@#$...)');

  if (score <= 1) return { level: 'débil', score: 1, color: '#d73027', tips };
  if (score <= 3) return { level: 'intermedia', score: 2, color: '#FF9600', tips };
  return { level: 'fuerte', score: 3, color: '#58CC02', tips };
}

function PasswordStrengthBar({ password, theme: t }: { password: string; theme: ThemeColors }) {
  const { level, score, color, tips } = getPasswordStrength(password);
  return (
    <div className="mt-2 space-y-1.5" style={{ minHeight: 28, visibility: password ? 'visible' : 'hidden' }}>
      <div className="flex gap-1">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-[3px] flex-1 rounded-full transition-colors duration-300"
            style={{ background: i <= score ? color : t.border }} />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-sans font-medium" style={{ color }}>
          Contraseña {level}
        </span>
        {tips.length > 0 && (
          <span className="text-[11px] font-sans" style={{ color: t.textMuted }}>
            Falta: {tips[0]}
          </span>
        )}
      </div>
    </div>
  );
}

/* ─── Password Input ─── */
function PasswordInput({ id, value, onChange, placeholder = "••••••••", theme: t }: {
  id: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string; theme: ThemeColors;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: t.textMuted }} />
      <input
        id={id}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="w-full h-[48px] pl-11 pr-11 rounded-[10px] border text-sm font-sans transition-colors outline-none"
        style={{ background: t.card, borderColor: t.border, color: t.text }}
        onFocus={(e) => { e.currentTarget.style.borderColor = '#58CC02'; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = t.border; }}
      />
      <button type="button" onClick={() => setShow(!show)}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
        style={{ color: t.textMuted }} tabIndex={-1}>
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

/* ─── Text Input ─── */
function AuthInput({ id, type = "text", value, onChange, placeholder, icon: Icon, theme: t }: {
  id: string; type?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string; icon: React.ElementType; theme: ThemeColors;
}) {
  return (
    <div className="relative">
      <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: t.textMuted }} />
      <input
        id={id} type={type} placeholder={placeholder} value={value} onChange={onChange} required
        className="w-full h-[48px] pl-11 pr-4 rounded-[10px] border text-sm font-sans transition-colors outline-none"
        style={{ background: t.card, borderColor: t.border, color: t.text }}
        onFocus={(e) => { e.currentTarget.style.borderColor = '#58CC02'; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = t.border; }}
      />
    </div>
  );
}

/* ─── Google Icon ─── */
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

const PLAN_PRICE_LABELS: Record<string, string> = {
  basico: '$1,800/año',
  pro: '$3,600/año',
};

/* ═══ Main Auth Page ═══ */
export default function Auth() {
  const t = getTheme(useAppStore((s) => s.theme));
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, signIn, signUp, refreshProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<"login" | "signup">(
    searchParams.get("tab") === "register" ? "signup" : "login"
  );
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Bot detection: honeypot field (hidden from real users, filled by bots)
  const honeypotRef = useRef<HTMLInputElement>(null);
  const formLoadTime = useRef(Date.now());

  // Plan from query param
  const planParam = searchParams.get("plan") as PlanType | null;
  const selectedPlan = planParam && VALID_PLANS.includes(planParam) ? planParam : null;

  // Form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupNombre, setSignupNombre] = useState("");
  const [signupApellido, setSignupApellido] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");

  // Reset form load timer on tab switch
  useEffect(() => { formLoadTime.current = Date.now(); }, [activeTab]);

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate("/dashboard", { replace: true });
  }, [user, navigate]);

  /** Returns true if bot behavior is detected (honeypot filled or instant submit). */
  const isBotSubmission = (): boolean => {
    if (honeypotRef.current?.value) {
      logSecurityEvent('security.suspicious_traffic', { reason: 'honeypot_filled' });
      return true;
    }
    // Human users take at least 2 seconds to fill a form
    if (Date.now() - formLoadTime.current < 2000) {
      logSecurityEvent('security.suspicious_traffic', { reason: 'instant_submit' });
      return true;
    }
    return false;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBotSubmission()) return;

    const v = loginSchema.safeParse({ email: loginEmail, password: loginPassword });
    if (!v.success) { toast.error(v.error.errors[0].message); return; }

    // Validate email format strictly
    if (!validateEmail(loginEmail)) {
      toast.error("Correo electrónico inválido");
      return;
    }

    const rateCheck = loginLimiter.check();
    if (!rateCheck.allowed) {
      const mins = Math.ceil(rateCheck.retryAfterSec / 60);
      logSecurityEvent('auth.login.rate_limited', { retryAfterSec: rateCheck.retryAfterSec });
      toast.error(`Demasiados intentos. Intenta de nuevo en ${mins} minuto(s).`);
      return;
    }

    setIsLoading(true);
    loginLimiter.record();
    const { error } = await signIn(loginEmail, loginPassword);
    setIsLoading(false);
    if (error) {
      toast.error(error.message.includes("Invalid login credentials") ? "Correo o contraseña incorrectos" : error.message);
    } else {
      toast.success("¡Bienvenido de vuelta!");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBotSubmission()) return;

    // Sanitize text inputs
    const cleanNombre = sanitizeTextInput(signupNombre);
    const cleanApellido = sanitizeTextInput(signupApellido);

    // Validate text fields for injection
    const nombreErr = validateTextField(cleanNombre, 'Nombre', { minLength: 2, maxLength: 100, required: true });
    if (nombreErr) { toast.error(nombreErr); return; }
    const apellidoErr = validateTextField(cleanApellido, 'Apellido', { minLength: 2, maxLength: 100, required: true });
    if (apellidoErr) { toast.error(apellidoErr); return; }

    if (!validateEmail(signupEmail)) {
      toast.error("Correo electrónico inválido");
      return;
    }

    const v = signupSchema.safeParse({ nombre: cleanNombre, apellido: cleanApellido, email: signupEmail, password: signupPassword, confirmPassword: signupConfirm });
    if (!v.success) { toast.error(v.error.errors[0].message); return; }

    // Rate limit signup
    const rateCheck = signupLimiter.check();
    if (!rateCheck.allowed) {
      const mins = Math.ceil(rateCheck.retryAfterSec / 60);
      logSecurityEvent('auth.signup.rate_limited', { retryAfterSec: rateCheck.retryAfterSec });
      toast.error(`Demasiados registros. Intenta de nuevo en ${mins} minuto(s).`);
      return;
    }

    setIsLoading(true);
    signupLimiter.record();
    const { error } = await signUp(signupEmail, signupPassword);
    setIsLoading(false);
    if (error) {
      toast.error(error.message.includes("already registered") ? "Este correo ya está registrado" : error.message);
    } else {
      // Listen for auth state change to save nombre/apellido and optional plan
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          subscription.unsubscribe();
          const updates: Record<string, any> = {
            nombre: cleanNombre,
            apellido: cleanApellido,
          };
          if (selectedPlan) {
            updates.plan = selectedPlan;
            updates.plan_updated_at = new Date().toISOString();
          }
          await supabase.from('profiles').update(updates).eq('id', session.user.id);
          await refreshProfile();
          if (selectedPlan) {
            toast.success(`¡Cuenta creada! Ya tienes plan ${PLAN_LABELS[selectedPlan]} activado.`);
          }
        }
      });
      toast.success(selectedPlan
        ? "¡Cuenta creada! Revisa tu correo para confirmar y activar tu plan."
        : "¡Cuenta creada! Revisa tu correo para confirmar."
      );
    }
  };

  const handleGoogleAuth = async () => {
    setGoogleLoading(true);
    logSecurityEvent('auth.oauth', { provider: 'google' });
    const redirectUrl = selectedPlan
      ? `${window.location.origin}/dashboard?plan=${selectedPlan}`
      : `${window.location.origin}/dashboard`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: redirectUrl },
    });
    if (error) { toast.error(error.message); setGoogleLoading(false); }
  };

  const handleForgotPassword = async () => {
    if (!loginEmail) { toast.error("Ingresa tu correo electrónico primero"); return; }
    if (!validateEmail(loginEmail)) { toast.error("Correo electrónico inválido"); return; }

    const rateCheck = passwordResetLimiter.check();
    if (!rateCheck.allowed) {
      toast.error("Demasiadas solicitudes de restablecimiento. Intenta más tarde.");
      return;
    }

    passwordResetLimiter.record();
    logSecurityEvent('auth.password_reset', { email: loginEmail });
    const { error } = await supabase.auth.resetPasswordForEmail(loginEmail, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) { toast.error(error.message); } else { toast.success("Revisa tu correo para restablecer tu contraseña"); }
  };

  const tabClass = (tab: "login" | "signup") =>
    `flex-1 py-2.5 text-sm font-semibold font-sans rounded-lg transition-all duration-200 ${
      activeTab === tab
        ? 'text-white shadow-sm'
        : ''
    }`;

  return (
    <div className="flex min-h-screen">
      {/* ─── Left Column: Branding (always dark) ─── */}
      <div className="hidden md:flex md:w-[45%] relative overflow-hidden flex-col justify-between p-[60px]"
        style={{ background: '#2d3a2d' }}>
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)' }} />

        <Link to="/" className="flex items-center gap-2.5 relative z-10">
          <Leaf className="h-7 w-7" style={{ color: '#58CC02' }} />
          <span className="text-xl font-serif" style={{ color: 'white' }}>SmartGrow</span>
        </Link>

        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-[420px]">
          <h2 className="font-serif text-[36px] leading-[1.15] mb-5" style={{ color: 'white' }}>
            Monitorea tu campo desde cualquier lugar.
          </h2>
          <p className="text-[16px] font-sans leading-[1.7] mb-8" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Imágenes satelitales, sensores IoT y análisis inteligente para tomar las mejores decisiones en tu operación agrícola.
          </p>
          <div className="h-px mb-8" style={{ background: 'rgba(255,255,255,0.1)' }} />
          <blockquote className="italic text-[14px] font-sans leading-[1.7]" style={{ color: 'rgba(255,255,255,0.5)' }}>
            "SmartGrow me ayudó a reducir el uso de agua en un 30% y detectar estrés en mis parcelas antes de que fuera visible."
            <footer className="mt-3 not-italic text-[13px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
              — Productor de caña, Quintana Roo
            </footer>
          </blockquote>
        </div>

        <p className="relative z-10 text-[12px] font-sans" style={{ color: 'rgba(255,255,255,0.3)' }}>
          © 2026 SmartGrow Ecosystem
        </p>
      </div>

      {/* ─── Right Column: Form ─── */}
      <div className="flex-1 flex items-center justify-center overflow-y-auto"
        style={{ background: t.bg }}>
        <div className="w-full max-w-[420px] px-6 py-12 md:py-8">
          {/* Mobile logo */}
          <div className="flex justify-center mb-8 md:hidden">
            <Link to="/" className="flex items-center gap-2.5">
              <Leaf className="h-7 w-7" style={{ color: '#58CC02' }} />
              <span className="text-xl font-serif" style={{ color: t.text }}>SmartGrow</span>
            </Link>
          </div>

          {/* Plan banner */}
          {selectedPlan && activeTab === 'signup' && (
            <div className="rounded-lg px-4 py-3 mb-6 text-sm font-sans flex items-center gap-2"
              style={{ background: 'rgba(88,204,2,0.12)', color: '#58CC02', border: '2px solid #58CC02' }}>
              <Leaf className="h-4 w-4 shrink-0" />
              <span>Registrándote para el plan <strong>{PLAN_LABELS[selectedPlan]}</strong> ({PLAN_PRICE_LABELS[selectedPlan]})</span>
            </div>
          )}

          <h1 className="font-serif text-[28px] mb-1" style={{ color: t.text }}>
            {activeTab === "login" ? "Bienvenido de vuelta" : "Crea tu cuenta"}
          </h1>
          <p className="text-[14px] font-sans mb-7" style={{ color: t.textSecondary }}>
            {activeTab === "login" ? "Inicia sesión para continuar" : "Regístrate para comenzar"}
          </p>

          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-lg mb-7" style={{ background: t.pill }}>
            <button type="button" onClick={() => setActiveTab("login")}
              className={tabClass("login")}
              style={activeTab === "login" ? { background: '#2e7d32' } : { color: t.textMuted }}>
              Iniciar Sesión
            </button>
            <button type="button" onClick={() => setActiveTab("signup")}
              className={tabClass("signup")}
              style={activeTab === "signup" ? { background: '#2e7d32' } : { color: t.textMuted }}>
              Registrarse
            </button>
          </div>

          {/* Login Form */}
          {activeTab === "login" ? (
            <form onSubmit={handleLogin} className="space-y-4 animate-fade-in">
              {/* Honeypot — invisible to real users, catches bots */}
              <input
                ref={honeypotRef}
                type="text"
                name="website_url"
                autoComplete="off"
                tabIndex={-1}
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
              />
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider font-sans" style={{ color: t.textMuted }}>
                  Correo Electrónico
                </label>
                <AuthInput id="login-email" type="email" placeholder="tu@email.com"
                  value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} icon={Mail} theme={t} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider font-sans" style={{ color: t.textMuted }}>
                  Contraseña
                </label>
                <PasswordInput id="login-password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} theme={t} />
              </div>
              <div className="flex justify-end">
                <button type="button" onClick={handleForgotPassword}
                  className="text-[13px] font-sans font-medium hover:underline" style={{ color: '#58CC02' }}>
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <button type="submit" disabled={isLoading}
                className="w-full h-[48px] rounded-[10px] text-sm font-semibold font-sans text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-50"
                style={{ background: '#58CC02', boxShadow: '0 4px 0 #45A700' }}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4 animate-fade-in">
              <div className="flex gap-3">
                <div className="flex-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider font-sans" style={{ color: t.textMuted }}>
                    Nombre
                  </label>
                  <AuthInput id="signup-nombre" placeholder="Nombre"
                    value={signupNombre} onChange={(e) => setSignupNombre(e.target.value)} icon={User} theme={t} />
                </div>
                <div className="flex-1 space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider font-sans" style={{ color: t.textMuted }}>
                    Apellido
                  </label>
                  <AuthInput id="signup-apellido" placeholder="Apellido"
                    value={signupApellido} onChange={(e) => setSignupApellido(e.target.value)} icon={User} theme={t} />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider font-sans" style={{ color: t.textMuted }}>
                  Correo Electrónico
                </label>
                <AuthInput id="signup-email" type="email" placeholder="tu@email.com"
                  value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} icon={Mail} theme={t} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider font-sans" style={{ color: t.textMuted }}>
                  Contraseña
                </label>
                <PasswordInput id="signup-password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} theme={t} />
                <PasswordStrengthBar password={signupPassword} theme={t} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider font-sans" style={{ color: t.textMuted }}>
                  Confirmar Contraseña
                </label>
                <PasswordInput id="signup-confirm" value={signupConfirm} onChange={(e) => setSignupConfirm(e.target.value)} theme={t} />
              </div>
              <button type="submit" disabled={isLoading}
                className="w-full h-[48px] rounded-[10px] text-sm font-semibold font-sans text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-50 mt-2"
                style={{ background: '#58CC02', boxShadow: '0 4px 0 #45A700' }}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                {isLoading ? "Creando cuenta..." : "Crear cuenta"}
              </button>
            </form>
          )}

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: t.border }} />
            <span className="text-xs font-sans" style={{ color: t.textMuted }}>o continúa con</span>
            <div className="flex-1 h-px" style={{ background: t.border }} />
          </div>

          {/* Google Button */}
          <button type="button" onClick={handleGoogleAuth} disabled={googleLoading}
            className="w-full h-[48px] rounded-[10px] border text-sm font-medium font-sans flex items-center justify-center gap-3 transition-colors disabled:opacity-50"
            style={{ background: t.card, borderColor: t.border, color: t.text }}>
            {googleLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
            {activeTab === "login" ? "Continuar con Google" : "Registrarse con Google"}
          </button>

          {/* Terms */}
          <p className="text-[12px] font-sans text-center mt-6" style={{ color: t.textMuted }}>
            Al continuar, aceptas nuestros{" "}
            <Link to="/privacy" className="font-medium hover:underline" style={{ color: '#58CC02' }}>
              términos y condiciones
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
