export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      automatizaciones: {
        Row: {
          id: string
          usuario_id: string
          parcela_id: string | null
          nombre: string
          descripcion: string | null
          tipo: string
          condicion: Json
          accion: Json
          activa: boolean
          ultima_ejecucion: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          usuario_id: string
          parcela_id?: string | null
          nombre: string
          descripcion?: string | null
          tipo?: string
          condicion: Json
          accion: Json
          activa?: boolean
          ultima_ejecucion?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          usuario_id?: string
          parcela_id?: string | null
          nombre?: string
          descripcion?: string | null
          tipo?: string
          condicion?: Json
          accion?: Json
          activa?: boolean
          ultima_ejecucion?: string | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automatizaciones_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automatizaciones_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      alertas: {
        Row: {
          created_at: string | null
          descripcion: string | null
          id: string
          metadata: Json | null
          parcela_id: string | null
          reconocida: boolean | null
          resuelta: boolean | null
          sensor_id: string | null
          severidad: string
          tipo: string
          titulo: string
          veces_detectado: number | null
          zona_lat: number | null
          zona_lng: number | null
          zona_radio: number | null
        }
        Insert: {
          created_at?: string | null
          descripcion?: string | null
          id?: string
          metadata?: Json | null
          parcela_id?: string | null
          reconocida?: boolean | null
          resuelta?: boolean | null
          sensor_id?: string | null
          severidad?: string
          tipo: string
          titulo: string
          veces_detectado?: number | null
          zona_lat?: number | null
          zona_lng?: number | null
          zona_radio?: number | null
        }
        Update: {
          created_at?: string | null
          descripcion?: string | null
          id?: string
          metadata?: Json | null
          parcela_id?: string | null
          reconocida?: boolean | null
          resuelta?: boolean | null
          sensor_id?: string | null
          severidad?: string
          tipo?: string
          titulo?: string
          veces_detectado?: number | null
          zona_lat?: number | null
          zona_lng?: number | null
          zona_radio?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "alertas_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_sensor_id_fkey"
            columns: ["sensor_id"]
            isOneToOne: false
            referencedRelation: "sensores"
            referencedColumns: ["id"]
          },
        ]
      }
      analisis_satelital: {
        Row: {
          area_estres_pct: number | null
          area_saludable_pct: number | null
          created_at: string | null
          evi_promedio: number | null
          fecha_captura: string
          fuente: string | null
          id: string
          imagen_evi_url: string | null
          imagen_ndmi_url: string | null
          imagen_ndvi_url: string | null
          imagen_rgb_url: string | null
          metadata: Json | null
          ndmi_promedio: number | null
          ndvi_promedio: number | null
          parcela_id: string
          procesado_at: string | null
          savi_promedio: number | null
        }
        Insert: {
          area_estres_pct?: number | null
          area_saludable_pct?: number | null
          created_at?: string | null
          evi_promedio?: number | null
          fecha_captura: string
          fuente?: string | null
          id?: string
          imagen_evi_url?: string | null
          imagen_ndmi_url?: string | null
          imagen_ndvi_url?: string | null
          imagen_rgb_url?: string | null
          metadata?: Json | null
          ndmi_promedio?: number | null
          ndvi_promedio?: number | null
          parcela_id: string
          procesado_at?: string | null
          savi_promedio?: number | null
        }
        Update: {
          area_estres_pct?: number | null
          area_saludable_pct?: number | null
          created_at?: string | null
          evi_promedio?: number | null
          fecha_captura?: string
          fuente?: string | null
          id?: string
          imagen_evi_url?: string | null
          imagen_ndmi_url?: string | null
          imagen_ndvi_url?: string | null
          imagen_rgb_url?: string | null
          metadata?: Json | null
          ndmi_promedio?: number | null
          ndvi_promedio?: number | null
          parcela_id?: string
          procesado_at?: string | null
          savi_promedio?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "analisis_satelital_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      bloques_dashboard: {
        Row: {
          id: string
          usuario_id: string
          parcela_id: string | null
          tipo_bloque: string
          configuracion: Json | null
          orden: number
          visible: boolean
          vista: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          usuario_id: string
          parcela_id?: string | null
          tipo_bloque: string
          configuracion?: Json | null
          orden?: number
          visible?: boolean
          vista?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          usuario_id?: string
          parcela_id?: string | null
          tipo_bloque?: string
          configuracion?: Json | null
          orden?: number
          visible?: boolean
          vista?: string | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bloques_dashboard_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloques_dashboard_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      datos_integracion: {
        Row: {
          id: string
          integracion_usuario_id: string
          parcela_id: string | null
          tipo_dato: string
          valor: Json
          timestamp: string
          created_at: string | null
        }
        Insert: {
          id?: string
          integracion_usuario_id: string
          parcela_id?: string | null
          tipo_dato: string
          valor?: Json
          timestamp?: string
          created_at?: string | null
        }
        Update: {
          id?: string
          integracion_usuario_id?: string
          parcela_id?: string | null
          tipo_dato?: string
          valor?: Json
          timestamp?: string
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "datos_integracion_integracion_usuario_id_fkey"
            columns: ["integracion_usuario_id"]
            isOneToOne: false
            referencedRelation: "integraciones_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "datos_integracion_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string | null
          date: string
          description: string | null
          id: string
          plot_id: string
          user_id: string
        }
        Insert: {
          amount?: number
          category: string
          created_at?: string | null
          date?: string
          description?: string | null
          id?: string
          plot_id: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string | null
          date?: string
          description?: string | null
          id?: string
          plot_id?: string
          user_id?: string
        }
        Relationships: []
      }
      finanzas: {
        Row: {
          categoria: string | null
          created_at: string | null
          descripcion: string | null
          fecha: string | null
          id: string
          monto: number
          parcela_id: string | null
          tipo: string
          usuario_id: string
        }
        Insert: {
          categoria?: string | null
          created_at?: string | null
          descripcion?: string | null
          fecha?: string | null
          id?: string
          monto: number
          parcela_id?: string | null
          tipo: string
          usuario_id: string
        }
        Update: {
          categoria?: string | null
          created_at?: string | null
          descripcion?: string | null
          fecha?: string | null
          id?: string
          monto?: number
          parcela_id?: string | null
          tipo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "finanzas_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finanzas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      historial: {
        Row: {
          created_at: string | null
          descripcion: string | null
          id: string
          metadata: Json | null
          parcela_id: string | null
          tipo: string
          titulo: string
          usuario_id: string
        }
        Insert: {
          created_at?: string | null
          descripcion?: string | null
          id?: string
          metadata?: Json | null
          parcela_id?: string | null
          tipo: string
          titulo: string
          usuario_id: string
        }
        Update: {
          created_at?: string | null
          descripcion?: string | null
          id?: string
          metadata?: Json | null
          parcela_id?: string | null
          tipo?: string
          titulo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "historial_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      integraciones: {
        Row: {
          id: string
          nombre: string
          tipo: string
          icono: string | null
          descripcion: string | null
          estado: string
          config_schema: Json | null
          created_at: string | null
        }
        Insert: {
          id?: string
          nombre: string
          tipo: string
          icono?: string | null
          descripcion?: string | null
          estado?: string
          config_schema?: Json | null
          created_at?: string | null
        }
        Update: {
          id?: string
          nombre?: string
          tipo?: string
          icono?: string | null
          descripcion?: string | null
          estado?: string
          config_schema?: Json | null
          created_at?: string | null
        }
        Relationships: []
      }
      integraciones_usuario: {
        Row: {
          id: string
          usuario_id: string
          integracion_id: string
          parcela_id: string | null
          configuracion: Json | null
          estado: string
          ultima_sincronizacion: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          usuario_id: string
          integracion_id: string
          parcela_id?: string | null
          configuracion?: Json | null
          estado?: string
          ultima_sincronizacion?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          usuario_id?: string
          integracion_id?: string
          parcela_id?: string | null
          configuracion?: Json | null
          estado?: string
          ultima_sincronizacion?: string | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "integraciones_usuario_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integraciones_usuario_integracion_id_fkey"
            columns: ["integracion_id"]
            isOneToOne: false
            referencedRelation: "integraciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "integraciones_usuario_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      income: {
        Row: {
          amount: number
          created_at: string | null
          description: string
          harvest_date: string
          id: string
          plot_id: string
          user_id: string
        }
        Insert: {
          amount?: number
          created_at?: string | null
          description: string
          harvest_date?: string
          id?: string
          plot_id: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string
          harvest_date?: string
          id?: string
          plot_id?: string
          user_id?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          company: string | null
          created_at: string | null
          cultivo: string | null
          email: string
          full_name: string
          hectares: number | null
          id: string
          message: string | null
          phone: string | null
        }
        Insert: {
          company?: string | null
          created_at?: string | null
          cultivo?: string | null
          email: string
          full_name: string
          hectares?: number | null
          id?: string
          message?: string | null
          phone?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string | null
          cultivo?: string | null
          email?: string
          full_name?: string
          hectares?: number | null
          id?: string
          message?: string | null
          phone?: string | null
        }
        Relationships: []
      }
      notificaciones_enviadas: {
        Row: {
          id: string
          alerta_id: string | null
          usuario_id: string | null
          canal: string
          destinatario: string
          mensaje: string
          twilio_sid: string | null
          estado: string
          error: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          alerta_id?: string | null
          usuario_id?: string | null
          canal?: string
          destinatario: string
          mensaje: string
          twilio_sid?: string | null
          estado?: string
          error?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          alerta_id?: string | null
          usuario_id?: string | null
          canal?: string
          destinatario?: string
          mensaje?: string
          twilio_sid?: string | null
          estado?: string
          error?: string | null
          created_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notificaciones_enviadas_alerta_id_fkey"
            columns: ["alerta_id"]
            isOneToOne: false
            referencedRelation: "alertas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notificaciones_enviadas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lecturas: {
        Row: {
          ec: number | null
          humedad: number | null
          id: string
          luz: number | null
          ph: number | null
          sensor_id: string
          temperatura: number | null
          timestamp: string | null
        }
        Insert: {
          ec?: number | null
          humedad?: number | null
          id?: string
          luz?: number | null
          ph?: number | null
          sensor_id: string
          temperatura?: number | null
          timestamp?: string | null
        }
        Update: {
          ec?: number | null
          humedad?: number | null
          id?: string
          luz?: number | null
          ph?: number | null
          sensor_id?: string
          temperatura?: number | null
          timestamp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lecturas_sensor_id_fkey"
            columns: ["sensor_id"]
            isOneToOne: false
            referencedRelation: "sensores"
            referencedColumns: ["id"]
          },
        ]
      }
      parcelas: {
        Row: {
          area_hectareas: number | null
          centro_lat: number | null
          centro_lng: number | null
          created_at: string | null
          cultivo: string | null
          estado: string | null
          geojson: Json
          id: string
          nombre: string
          ubicacion: string | null
          updated_at: string | null
          usuario_id: string
        }
        Insert: {
          area_hectareas?: number | null
          centro_lat?: number | null
          centro_lng?: number | null
          created_at?: string | null
          cultivo?: string | null
          estado?: string | null
          geojson: Json
          id?: string
          nombre: string
          ubicacion?: string | null
          updated_at?: string | null
          usuario_id: string
        }
        Update: {
          area_hectareas?: number | null
          centro_lat?: number | null
          centro_lng?: number | null
          created_at?: string | null
          cultivo?: string | null
          estado?: string | null
          geojson?: Json
          id?: string
          nombre?: string
          ubicacion?: string | null
          updated_at?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parcelas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_triggers: {
        Row: {
          created_at: string | null
          id: string
          parcela_id: string | null
          parcela_nombre: string | null
          status: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          parcela_id?: string | null
          parcela_nombre?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          parcela_id?: string | null
          parcela_nombre?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_triggers_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          apellido: string | null
          created_at: string | null
          empresa: string | null
          id: string
          modo_demo: boolean | null
          nombre: string | null
          onboarding_completado: boolean | null
          plan: string
          plan_updated_at: string | null
          rol: string | null
          telefono: string | null
          updated_at: string | null
        }
        Insert: {
          apellido?: string | null
          created_at?: string | null
          empresa?: string | null
          id: string
          modo_demo?: boolean | null
          nombre?: string | null
          onboarding_completado?: boolean | null
          plan?: string
          plan_updated_at?: string | null
          rol?: string | null
          telefono?: string | null
          updated_at?: string | null
        }
        Update: {
          apellido?: string | null
          created_at?: string | null
          empresa?: string | null
          id?: string
          modo_demo?: boolean | null
          nombre?: string | null
          onboarding_completado?: boolean | null
          plan?: string
          plan_updated_at?: string | null
          rol?: string | null
          telefono?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      sensores: {
        Row: {
          bateria: number | null
          created_at: string | null
          estado: string | null
          id: string
          nombre: string
          parcela_id: string
          tipo: string | null
          ultimo_dato: Json | null
          zona: string | null
        }
        Insert: {
          bateria?: number | null
          created_at?: string | null
          estado?: string | null
          id?: string
          nombre: string
          parcela_id: string
          tipo?: string | null
          ultimo_dato?: Json | null
          zona?: string | null
        }
        Update: {
          bateria?: number | null
          created_at?: string | null
          estado?: string | null
          id?: string
          nombre?: string
          parcela_id?: string
          tipo?: string | null
          ultimo_dato?: Json | null
          zona?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sensores_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      tareas: {
        Row: {
          asignado_a: string | null
          completado_at: string | null
          costo_estimado: number | null
          created_at: string | null
          descripcion: string | null
          duracion_estimada: string | null
          estado: string | null
          id: string
          materiales: string[] | null
          parcela_id: string | null
          prioridad: string | null
          titulo: string
        }
        Insert: {
          asignado_a?: string | null
          completado_at?: string | null
          costo_estimado?: number | null
          created_at?: string | null
          descripcion?: string | null
          duracion_estimada?: string | null
          estado?: string | null
          id?: string
          materiales?: string[] | null
          parcela_id?: string | null
          prioridad?: string | null
          titulo: string
        }
        Update: {
          asignado_a?: string | null
          completado_at?: string | null
          costo_estimado?: number | null
          created_at?: string | null
          descripcion?: string | null
          duracion_estimada?: string | null
          estado?: string | null
          id?: string
          materiales?: string[] | null
          parcela_id?: string | null
          prioridad?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "tareas_parcela_id_fkey"
            columns: ["parcela_id"]
            isOneToOne: false
            referencedRelation: "parcelas"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_lead_exists: {
        Args: { p_email: string; p_phone: string }
        Returns: boolean
      }
      cleanup_expired_cache: { Args: never; Returns: undefined }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "operador" | "consultor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "operador", "consultor"],
    },
  },
} as const
