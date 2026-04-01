import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTareas } from '@/hooks/useTareas';
import { useParcelas } from '@/hooks/useParcelas';
import { toast } from '@/hooks/use-toast';

interface CreateTaskModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateTaskModal({ open, onOpenChange }: CreateTaskModalProps) {
  const { createTarea } = useTareas();
  const { parcelas } = useParcelas();
  const [form, setForm] = useState({
    titulo: '',
    descripcion: '',
    parcela_id: '',
    prioridad: 'media',
    asignado_a: '',
    costo_estimado: '',
  });

  const handleSubmit = () => {
    if (!form.titulo.trim()) {
      toast({ title: 'Error', description: 'El título es obligatorio', variant: 'destructive' });
      return;
    }
    if (!form.parcela_id) {
      toast({ title: 'Error', description: 'Selecciona una parcela', variant: 'destructive' });
      return;
    }
    createTarea.mutate(
      {
        titulo: form.titulo.trim(),
        descripcion: form.descripcion.trim() || null,
        parcela_id: form.parcela_id || null,
        prioridad: form.prioridad,
        estado: 'pendiente',
        asignado_a: form.asignado_a.trim() || null,
        costo_estimado: form.costo_estimado ? parseFloat(form.costo_estimado) : null,
        duracion_estimada: null,
        materiales: null,
      },
      {
        onSuccess: () => {
          toast({ title: 'Tarea creada', description: 'La tarea se guardó correctamente.' });
          onOpenChange(false);
          setForm({ titulo: '', descripcion: '', parcela_id: '', prioridad: 'media', asignado_a: '', costo_estimado: '' });
        },
        onError: () => {
          toast({ title: 'Error', description: 'No se pudo crear la tarea', variant: 'destructive' });
        },
      }
    );
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full max-w-[480px] overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-xl font-semibold">Nueva tarea</SheetTitle>
          <SheetDescription className="text-gray-500">
            Crea una tarea y asignala a un miembro del equipo.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Título *</Label>
            <Input
              value={form.titulo}
              onChange={e => setForm(prev => ({ ...prev, titulo: e.target.value }))}
              placeholder="Ej: Aplicar fertilizante en zona norte"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Descripción</Label>
            <Textarea
              value={form.descripcion}
              onChange={e => setForm(prev => ({ ...prev, descripcion: e.target.value }))}
              placeholder="Detalles adicionales..."
              rows={3}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Parcela *</Label>
              <Select value={form.parcela_id} onValueChange={v => setForm(prev => ({ ...prev, parcela_id: v }))}>
                <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
                <SelectContent>
                  {parcelas.map(p => (
                    <SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Prioridad</Label>
              <Select value={form.prioridad} onValueChange={v => setForm(prev => ({ ...prev, prioridad: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="alta">Alta</SelectItem>
                  <SelectItem value="media">Media</SelectItem>
                  <SelectItem value="baja">Baja</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Asignar a</Label>
              <Input
                value={form.asignado_a}
                onChange={e => setForm(prev => ({ ...prev, asignado_a: e.target.value }))}
                placeholder="Nombre"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Costo estimado</Label>
              <Input
                type="number"
                step="0.01"
                value={form.costo_estimado}
                onChange={e => setForm(prev => ({ ...prev, costo_estimado: e.target.value }))}
                placeholder="$0.00"
              />
            </div>
          </div>
        </div>

        <p className="text-[11px] text-muted-foreground mt-4 flex items-center gap-1.5">
          <span className="bg-[#e8f5e9] text-[#2e7d32] text-[10px] font-semibold px-2 py-0.5 rounded-full">+20 XP</span>
          al completar esta tarea. Contribuye a tus misiones diarias.
        </p>
        <div className="flex gap-3 mt-4 pt-6 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={createTarea.isPending}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            {createTarea.isPending ? 'Creando...' : 'Crear tarea'}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
