import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAppStore } from '@/lib/store';
import { useAnalisisSatelital } from './useAnalisisSatelital';
import { useAlertas } from './useAlertas';

export interface CampoAIMessage {
  role: 'user' | 'assistant';
  content: string;
}

export function useCampoAI() {
  const { selectedPlotId } = useAppStore();
  const { analisis } = useAnalisisSatelital(selectedPlotId || '');
  const { alertas } = useAlertas();
  const [messages, setMessages] = useState<CampoAIMessage[]>([
    {
      role: 'assistant',
      content: '¡Hola! Soy Campo AI, tu asistente agricola inteligente. ¿En que puedo ayudarte con tu campo hoy?',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const buildContext = useCallback(() => {
    const latest = analisis?.[0];
    const activeAlerts = alertas.filter((a) => !a.reconocida);
    return {
      plotId: selectedPlotId,
      ndvi: latest?.ndvi_promedio ?? null,
      fecha_analisis: latest?.fecha_analisis ?? null,
      alertas_activas: activeAlerts.length,
      alertas_resumen: activeAlerts.slice(0, 5).map((a) => ({
        titulo: a.titulo,
        severidad: a.severidad,
      })),
    };
  }, [selectedPlotId, analisis, alertas]);

  const send = useCallback(
    async (text: string) => {
      const userMsg: CampoAIMessage = { role: 'user', content: text };
      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);

      try {
        const context = buildContext();
        const { data, error } = await supabase.functions.invoke('campo-ai-chat', {
          body: { message: text, context, history: messages.slice(-10) },
        });

        if (error) throw error;

        const assistantMsg: CampoAIMessage = {
          role: 'assistant',
          content: data?.response || 'Lo siento, no pude procesar tu mensaje. Intenta de nuevo.',
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: 'Hubo un error al conectar con el asistente. Verifica tu conexion e intenta de nuevo.',
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [buildContext, messages],
  );

  const sendImage = useCallback(
    async (file: File) => {
      setIsLoading(true);
      try {
        // Upload to Supabase Storage
        const fileName = `diagnostico-${Date.now()}.${file.name.split('.').pop()}`;
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('diagnosticos')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from('diagnosticos')
          .getPublicUrl(uploadData.path);

        const context = buildContext();
        const { data, error } = await supabase.functions.invoke('campo-ai-chat', {
          body: {
            message: 'Analiza esta imagen de mi planta para detectar plagas o enfermedades.',
            imageUrl: urlData.publicUrl,
            context,
            mode: 'diagnosis',
          },
        });

        if (error) throw error;

        const assistantMsg: CampoAIMessage = {
          role: 'assistant',
          content: data?.response || 'Imagen analizada.',
        };
        setMessages((prev) => [...prev, assistantMsg]);

        return data;
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: 'Error al analizar la imagen. Verifica que el bucket "diagnosticos" exista en Supabase Storage.',
          },
        ]);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [buildContext],
  );

  return { messages, send, sendImage, isLoading };
}
