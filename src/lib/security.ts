/* ═══════════════════════════════════════════════════════════════════
   Security utilities — HTTPS enforcement, rate limiting, input
   sanitization, file upload validation, and structured security logging.
   ═══════════════════════════════════════════════════════════════════ */

/* ─── HTTPS enforcement ─── */

export function enforceHttps() {
  if (
    typeof window !== 'undefined' &&
    window.location.protocol === 'http:' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1' &&
    !window.location.hostname.startsWith('192.168.')
  ) {
    window.location.replace(
      `https://${window.location.host}${window.location.pathname}${window.location.search}`
    );
  }
}

/* ─── Structured Security Logger ─── */

type SecurityEventType =
  | 'auth.login.success'
  | 'auth.login.failure'
  | 'auth.login.rate_limited'
  | 'auth.signup.success'
  | 'auth.signup.failure'
  | 'auth.signup.rate_limited'
  | 'auth.logout'
  | 'auth.password_reset'
  | 'auth.oauth'
  | 'api.error'
  | 'api.rate_limited'
  | 'security.xss_attempt'
  | 'security.injection_attempt'
  | 'security.invalid_file'
  | 'security.suspicious_traffic';

interface SecurityEvent {
  type: SecurityEventType;
  timestamp: string;
  details?: Record<string, unknown>;
}

const LOG_BUFFER: SecurityEvent[] = [];
const MAX_BUFFER_SIZE = 200;

export function logSecurityEvent(
  type: SecurityEventType,
  details?: Record<string, unknown>
) {
  const event: SecurityEvent = {
    type,
    timestamp: new Date().toISOString(),
    details,
  };

  // Console output for dev/monitoring tools to ingest
  if (type.includes('failure') || type.includes('rate_limited') || type.startsWith('security.')) {
    console.warn(`[SECURITY] ${type}`, event.details ?? '');
  } else {
    console.log(`[SECURITY] ${type}`, event.details ?? '');
  }

  // Keep an in-memory ring buffer for anomaly detection
  LOG_BUFFER.push(event);
  if (LOG_BUFFER.length > MAX_BUFFER_SIZE) LOG_BUFFER.shift();
}

/** Detect unusual bursts of the same event type within a window. */
export function detectAnomalousActivity(
  eventType: SecurityEventType,
  windowMs = 60_000,
  threshold = 15
): boolean {
  const now = Date.now();
  const cutoff = new Date(now - windowMs).toISOString();
  const count = LOG_BUFFER.filter(
    (e) => e.type === eventType && e.timestamp >= cutoff
  ).length;
  if (count >= threshold) {
    logSecurityEvent('security.suspicious_traffic', {
      detectedType: eventType,
      count,
      windowMs,
    });
    return true;
  }
  return false;
}

/* ─── Generic Rate Limiter ─── */

interface RateLimitConfig {
  maxAttempts: number;
  windowMs: number;
}

export class RateLimiter {
  private timestamps: number[] = [];
  private config: RateLimitConfig;

  constructor(config: RateLimitConfig) {
    this.config = config;
  }

  check(): { allowed: boolean; retryAfterSec: number } {
    const now = Date.now();
    this.timestamps = this.timestamps.filter(
      (t) => now - t < this.config.windowMs
    );
    if (this.timestamps.length >= this.config.maxAttempts) {
      const oldest = this.timestamps[0];
      const retryAfterSec = Math.ceil(
        (oldest + this.config.windowMs - now) / 1000
      );
      return { allowed: false, retryAfterSec };
    }
    return { allowed: true, retryAfterSec: 0 };
  }

  record() {
    this.timestamps.push(Date.now());
  }

  reset() {
    this.timestamps = [];
  }
}

// Pre-configured limiters
export const loginLimiter = new RateLimiter({ maxAttempts: 5, windowMs: 15 * 60 * 1000 });
export const signupLimiter = new RateLimiter({ maxAttempts: 3, windowMs: 30 * 60 * 1000 });
export const apiLimiter = new RateLimiter({ maxAttempts: 60, windowMs: 60 * 1000 });
export const passwordResetLimiter = new RateLimiter({ maxAttempts: 3, windowMs: 15 * 60 * 1000 });

/* ─── Input Sanitization ─── */

// Patterns that indicate XSS, SQL injection, or command injection
const DANGEROUS_PATTERNS = [
  /<script[\s>]/i,
  /javascript\s*:/i,
  /on\w+\s*=/i,                       // onload=, onerror=, etc.
  /data\s*:\s*text\/html/i,
  /<iframe/i,
  /<object/i,
  /<embed/i,
  /<svg[\s>].*?on\w+/i,
  /\bUNION\s+(ALL\s+)?SELECT\b/i,     // SQL UNION injection
  /;\s*(DROP|DELETE|UPDATE|INSERT|ALTER|CREATE|EXEC)\b/i,
  /--\s*$/m,                           // SQL comment terminator
  /'\s*OR\s+'?\d*'?\s*=\s*'?\d*'?/i,  // OR '1'='1' pattern
  /\$\{.*\}/,                          // template injection
  /`.*`/,                              // backtick command execution
  /\|\s*(bash|sh|cmd|powershell)/i,    // pipe to shell
  /;\s*(rm|del|cat|wget|curl)\b/i,    // command chaining
];

export function containsDangerousInput(input: string): { dangerous: boolean; pattern?: string } {
  for (const pattern of DANGEROUS_PATTERNS) {
    if (pattern.test(input)) {
      return { dangerous: true, pattern: pattern.source };
    }
  }
  return { dangerous: false };
}

/** Sanitize user text input — strips HTML tags and normalizes whitespace. */
export function sanitizeTextInput(input: string): string {
  return input
    .replace(/<[^>]*>/g, '')   // Strip HTML tags
    .replace(/&lt;/g, '<')     // Decode then re-strip
    .replace(/<[^>]*>/g, '')
    .trim();
}

/**
 * Validate a user-supplied string field. Returns null if valid,
 * or an error message if the input is invalid or dangerous.
 */
export function validateTextField(
  value: string,
  fieldName: string,
  opts: { maxLength?: number; minLength?: number; required?: boolean } = {}
): string | null {
  const { maxLength = 500, minLength = 0, required = false } = opts;

  if (required && !value.trim()) {
    return `${fieldName} es requerido`;
  }
  if (value.length > maxLength) {
    return `${fieldName} excede el largo máximo de ${maxLength} caracteres`;
  }
  if (value.trim().length < minLength) {
    return `${fieldName} debe tener al menos ${minLength} caracteres`;
  }

  const check = containsDangerousInput(value);
  if (check.dangerous) {
    logSecurityEvent('security.injection_attempt', {
      field: fieldName,
      pattern: check.pattern,
    });
    return `${fieldName} contiene caracteres no permitidos`;
  }

  return null;
}

/** Validate email format strictly. */
export function validateEmail(email: string): boolean {
  // RFC 5322-ish validation without catastrophic backtracking
  const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return re.test(email) && email.length <= 254;
}

/** Validate UUID format (Supabase IDs). */
export function isValidUUID(str: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str);
}

/* ─── GeoJSON File Validation ─── */

const MAX_GEOJSON_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_FEATURES = 100;
const MAX_COORDINATES_PER_RING = 50_000;

export interface GeoJSONValidationResult {
  valid: boolean;
  error?: string;
  data?: any;
}

export function validateGeoJSONFile(file: File): string | null {
  // Check file extension
  const ext = file.name.split('.').pop()?.toLowerCase();
  if (ext !== 'geojson' && ext !== 'json') {
    return 'Solo se permiten archivos .geojson o .json';
  }

  // Check MIME type (browsers may vary, so be lenient)
  const validMimes = ['application/json', 'application/geo+json', 'application/vnd.geo+json', ''];
  if (file.type && !validMimes.includes(file.type)) {
    return 'Tipo de archivo no válido';
  }

  // Check file size
  if (file.size > MAX_GEOJSON_SIZE_BYTES) {
    return `El archivo excede el tamaño máximo de ${MAX_GEOJSON_SIZE_BYTES / (1024 * 1024)} MB`;
  }

  return null;
}

export function validateGeoJSONContent(raw: string): GeoJSONValidationResult {
  // Check for dangerous content before parsing
  const dangerCheck = containsDangerousInput(raw);
  if (dangerCheck.dangerous) {
    logSecurityEvent('security.injection_attempt', {
      context: 'geojson_upload',
      pattern: dangerCheck.pattern,
    });
    return { valid: false, error: 'El archivo contiene contenido no permitido' };
  }

  let json: any;
  try {
    json = JSON.parse(raw);
  } catch {
    return { valid: false, error: 'El archivo no es JSON válido' };
  }

  // Must be a GeoJSON object
  if (!json || typeof json !== 'object') {
    return { valid: false, error: 'El archivo no es un GeoJSON válido' };
  }

  const validTypes = ['Feature', 'FeatureCollection', 'Polygon', 'MultiPolygon', 'LineString'];
  if (!validTypes.includes(json.type)) {
    return { valid: false, error: `Tipo GeoJSON no soportado: ${json.type}` };
  }

  // FeatureCollection size limits
  if (json.type === 'FeatureCollection') {
    if (!Array.isArray(json.features)) {
      return { valid: false, error: 'FeatureCollection sin features' };
    }
    if (json.features.length > MAX_FEATURES) {
      return { valid: false, error: `Máximo ${MAX_FEATURES} features permitidos` };
    }
    for (const feature of json.features) {
      const coordCheck = checkCoordinateDepth(feature?.geometry);
      if (coordCheck) return { valid: false, error: coordCheck };
    }
  } else if (json.type === 'Feature') {
    const coordCheck = checkCoordinateDepth(json.geometry);
    if (coordCheck) return { valid: false, error: coordCheck };
  } else {
    const coordCheck = checkCoordinateDepth(json);
    if (coordCheck) return { valid: false, error: coordCheck };
  }

  return { valid: true, data: json };
}

function checkCoordinateDepth(geometry: any): string | null {
  if (!geometry || !geometry.coordinates) return null;
  const coords = geometry.coordinates;

  // Flatten to count total coordinate pairs
  const flat = JSON.stringify(coords);
  const pairCount = (flat.match(/\d+\.?\d*/g) || []).length / 2;
  if (pairCount > MAX_COORDINATES_PER_RING) {
    return `Demasiadas coordenadas (${Math.round(pairCount)}). Máximo: ${MAX_COORDINATES_PER_RING}`;
  }

  // Check for non-numeric values in coordinates
  if (flat.includes('"') || flat.includes("'")) {
    return 'Las coordenadas contienen valores no numéricos';
  }

  return null;
}

/* ─── Numeric Input Validation ─── */

export function validateNumericParam(
  value: unknown,
  fieldName: string,
  opts: { min?: number; max?: number } = {}
): { valid: boolean; parsed: number; error?: string } {
  const num = typeof value === 'string' ? parseFloat(value) : Number(value);
  if (isNaN(num) || !isFinite(num)) {
    return { valid: false, parsed: 0, error: `${fieldName} debe ser un número válido` };
  }
  if (opts.min !== undefined && num < opts.min) {
    return { valid: false, parsed: num, error: `${fieldName} debe ser al menos ${opts.min}` };
  }
  if (opts.max !== undefined && num > opts.max) {
    return { valid: false, parsed: num, error: `${fieldName} no puede exceder ${opts.max}` };
  }
  return { valid: true, parsed: num };
}

/** Validate latitude/longitude values. */
export function validateCoordinates(
  lat: unknown,
  lng: unknown
): { valid: boolean; lat: number; lng: number; error?: string } {
  const latResult = validateNumericParam(lat, 'Latitud', { min: -90, max: 90 });
  if (!latResult.valid) return { valid: false, lat: 0, lng: 0, error: latResult.error };

  const lngResult = validateNumericParam(lng, 'Longitud', { min: -180, max: 180 });
  if (!lngResult.valid) return { valid: false, lat: 0, lng: 0, error: lngResult.error };

  return { valid: true, lat: latResult.parsed, lng: lngResult.parsed };
}
