import { useState, useRef } from 'react';
import { Camera, Upload, Loader2, AlertTriangle, CheckCircle2, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useCampoAI } from '@/hooks/useCampoAI';

interface DiagnosisResult {
  diagnostico: string;
  confianza: number;
  accion_recomendada: string;
}

export function PhotoDiagnosis() {
  const { sendImage, isLoading } = useCampoAI();
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [history, setHistory] = useState<Array<{ image: string; result: DiagnosisResult }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    const response = await sendImage(file);
    if (response) {
      const diagResult: DiagnosisResult = {
        diagnostico: response.diagnostico || response.content || 'Analisis completado',
        confianza: response.confianza || 0.85,
        accion_recomendada: response.accion_recomendada || 'Consulta con un agronomo local para confirmar.',
      };
      setResult(diagResult);
      setHistory((prev) => [{ image: preview || '', result: diagResult }, ...prev]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleReset = () => {
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="flex flex-col h-full p-5 gap-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
          <Camera className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground font-sans">Diagnostico por Foto</h2>
          <p className="text-xs text-muted-foreground">Sube una foto de tu planta para detectar plagas o enfermedades</p>
        </div>
      </div>

      {/* Upload area */}
      {!preview && !isLoading && (
        <GlassCard variant="elevated" className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
          <div
            className="w-full max-w-md border-2 border-dashed border-primary/20 rounded-2xl p-8 flex flex-col items-center gap-4 hover:border-primary/40 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">Arrastra una foto aqui</p>
              <p className="text-xs text-muted-foreground mt-1">o haz clic para seleccionar</p>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Camera className="h-4 w-4" />
              Tomar foto
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileSelect(file);
            }}
          />
        </GlassCard>
      )}

      {/* Loading state */}
      {isLoading && preview && (
        <GlassCard variant="elevated" className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
          <img src={preview} alt="Planta" className="w-48 h-48 object-cover rounded-xl" />
          <div className="flex items-center gap-2 text-primary">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm font-medium">Analizando imagen con IA...</span>
          </div>
        </GlassCard>
      )}

      {/* Result */}
      {result && preview && !isLoading && (
        <div className="flex-1 flex flex-col gap-4 overflow-auto">
          <div className="flex gap-4 flex-col sm:flex-row">
            <img src={preview} alt="Planta analizada" className="w-full sm:w-48 h-48 object-cover rounded-xl" />
            <GlassCard variant="accent" className="flex-1 p-5">
              <div className="flex items-start gap-2 mb-3">
                <Brain className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Diagnostico</p>
                  <p className="text-sm text-muted-foreground mt-1">{result.diagnostico}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${result.confianza * 100}%` }}
                  />
                </div>
                <span className="text-xs font-data text-muted-foreground">
                  {Math.round(result.confianza * 100)}%
                </span>
              </div>
              <div className="flex items-start gap-2 p-3 bg-primary/5 rounded-lg">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-foreground">{result.accion_recomendada}</p>
              </div>
            </GlassCard>
          </div>
          <Button variant="outline" onClick={handleReset} className="self-start">
            Analizar otra foto
          </Button>
        </div>
      )}

      {/* History */}
      {history.length > 0 && !isLoading && !result && (
        <div className="space-y-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Diagnosticos anteriores</p>
          {history.map((item, i) => (
            <GlassCard key={i} className="p-3 flex gap-3">
              <img src={item.image} alt="" className="w-12 h-12 object-cover rounded-lg" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{item.result.diagnostico}</p>
                <p className="text-xs text-muted-foreground">{Math.round(item.result.confianza * 100)}% confianza</p>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
