import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useParcelas } from '@/hooks/useParcelas';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface DeleteParcelaDialogProps {
  open: boolean;
  onClose: () => void;
  parcelaId: string;
  parcelaNombre: string;
}

export function DeleteParcelaDialog({ open, onClose, parcelaId, parcelaNombre }: DeleteParcelaDialogProps) {
  const { deleteParcela } = useParcelas();
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteParcela.mutateAsync(parcelaId);
      toast({
        title: 'Terreno eliminado',
        description: `"${parcelaNombre}" se eliminó correctamente.`,
      });
      onClose();
      navigate('/mi-campo');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.message || 'No se pudo eliminar el terreno. Intenta de nuevo.',
        variant: 'destructive',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={(o) => !o && onClose()}>
      <AlertDialogContent className="rounded-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-serif">¿Eliminar terreno?</AlertDialogTitle>
          <AlertDialogDescription className="font-sans">
            ¿Estás seguro de eliminar <strong>"{parcelaNombre}"</strong>? Esta acción no se puede deshacer y se eliminarán todos los datos asociados.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting} className="rounded-full">
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Eliminar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
