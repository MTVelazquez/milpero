import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Zap } from "lucide-react";
import { toast } from "sonner";
import { useParcelas } from "@/hooks/useParcelas";
import {
  useActivarIntegracion,
  type Integracion,
} from "@/hooks/useIntegraciones";
import { seedDemoData } from "@/lib/demoDataSeeder";

interface Props {
  integracion: Integracion | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function IntegrationConfigModal({
  integracion,
  open,
  onOpenChange,
}: Props) {
  const { parcelas } = useParcelas();
  const activar = useActivarIntegracion();
  const [demoMode, setDemoMode] = useState(true);
  const [selectedParcela, setSelectedParcela] = useState<string>("");
  const [configValues, setConfigValues] = useState<Record<string, string>>({});
  const [seeding, setSeeding] = useState(false);

  if (!integracion) return null;

  const isSatelite = integracion.tipo === "satelite";
  const schema = integracion.config_schema;
  const properties = (schema as any)?.properties ?? {};
  const fieldEntries = Object.entries(properties).filter(
    ([key]) => key !== "parcela_id"
  );

  const handleActivate = async () => {
    try {
      const effectiveParcela = selectedParcela && selectedParcela !== "global" ? selectedParcela : null;

      const result = await activar.mutateAsync({
        integracion_id: integracion.id,
        parcela_id: effectiveParcela,
        configuracion: {
          ...configValues,
          demo: demoMode,
        },
      });

      if (demoMode && !isSatelite) {
        setSeeding(true);
        const count = await seedDemoData(
          result.id,
          integracion.tipo,
          effectiveParcela
        );
        toast.success(
          `Integracion activada con ${count} registros de demo`
        );
        setSeeding(false);
      } else {
        toast.success("Integracion activada correctamente");
      }

      onOpenChange(false);
      setConfigValues({});
      setSelectedParcela("");
      setDemoMode(true);
    } catch (err: any) {
      toast.error(err.message ?? "Error al activar integracion");
      setSeeding(false);
    }
  };

  const loading = activar.isPending || seeding;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full max-w-[480px] overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-xl font-semibold">
            Configurar {integracion.nombre}
          </SheetTitle>
          <SheetDescription className="text-gray-500">
            {integracion.descripcion}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-5">
          {/* Satelite — pre-configured */}
          {isSatelite && (
            <div
              className="rounded-lg p-4 text-sm"
              style={{
                background: "#e8f5e9",
                border: "1px solid #c5e1a5",
                color: "#1b5e20",
              }}
            >
              Esta integracion ya esta preconfigurada. Los datos satelitales se
              procesan automaticamente cada semana via el pipeline de Sentinel-2.
            </div>
          )}

          {/* Parcela selector */}
          {parcelas.length > 0 && (
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Parcela (opcional)
              </Label>
              <Select
                value={selectedParcela}
                onValueChange={setSelectedParcela}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Global (todas las parcelas)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">
                    Global (todas)
                  </SelectItem>
                  {parcelas.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Dynamic config fields (only if not demo mode and not satellite) */}
          {!isSatelite && !demoMode && fieldEntries.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-700">
                Configuracion de la API
              </p>
              {fieldEntries.map(([key, def]: [string, any]) => (
                <div key={key} className="space-y-1">
                  <Label className="text-sm font-medium text-gray-700 capitalize">
                    {key.replace(/_/g, " ")}
                  </Label>
                  <Input
                    placeholder={def.type === "array" ? "valor1, valor2" : `Ingresa ${key}`}
                    value={configValues[key] ?? ""}
                    onChange={(e) =>
                      setConfigValues((prev) => ({
                        ...prev,
                        [key]: e.target.value,
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {/* Demo mode toggle */}
          {!isSatelite && (
            <div
              className="flex items-center justify-between rounded-lg p-4"
              style={{
                border: "1px solid #e8f5e9",
                background: demoMode ? "#f8faf5" : "#fff",
              }}
            >
              <div className="flex items-center gap-3">
                <Zap
                  className="h-4 w-4"
                  style={{ color: demoMode ? "#2e7d32" : "#9e9e9e" }}
                />
                <div>
                  <p className="text-sm font-semibold text-[#1a1a1a]">
                    Modo Demo
                  </p>
                  <p className="text-[11px]" style={{ color: "#4a4a4a" }}>
                    Genera 14 dias de datos simulados realistas
                  </p>
                </div>
              </div>
              <Switch checked={demoMode} onCheckedChange={setDemoMode} />
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-8 pt-6 border-t">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={loading}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleActivate}
            disabled={loading}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {seeding
              ? "Generando datos..."
              : isSatelite
              ? "Activar"
              : demoMode
              ? "Activar con demo"
              : "Conectar"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
