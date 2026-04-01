import { useState } from "react";
import { Sprout, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useGenerarReporte } from "@/hooks/useGenerarReporte";

interface Props {
  parcelaId: string;
  parcelaNombre?: string;
  variant?: "default" | "outline";
}

export function GenerarReporteButton({ parcelaId, parcelaNombre, variant = "default" }: Props) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const generar = useGenerarReporte();

  const handleGenerate = async () => {
    setConfirmOpen(false);
    try {
      const { shareToken } = await generar.mutateAsync(parcelaId);
      toast.success("Memoria generada");
      window.open(`/memoria/${shareToken}`, "_blank");
    } catch (err: any) {
      toast.error(err.message ?? "Error al generar memoria");
    }
  };

  return (
    <>
      <Button
        variant={variant}
        size="sm"
        className={
          variant === "default"
            ? "gap-1.5 bg-[#059669] hover:bg-[#047857] text-white"
            : "gap-1.5 text-[#059669] border-[#a7f3d0] hover:bg-[#ecfdf5]"
        }
        onClick={() => setConfirmOpen(true)}
        disabled={generar.isPending}
      >
        {generar.isPending ? (
          <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Generando...</>
        ) : (
          <><Sprout className="h-3.5 w-3.5" /> Generar Memoria</>
        )}
      </Button>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-[#059669]" />
              Generar Memoria
            </DialogTitle>
            <DialogDescription>
              Se generara una memoria compartible con toda la historia satelital
              de <span className="font-semibold text-foreground">{parcelaNombre || "tu parcela"}</span>.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button
              className="bg-[#059669] hover:bg-[#047857] text-white"
              onClick={handleGenerate}
            >
              Continuar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
