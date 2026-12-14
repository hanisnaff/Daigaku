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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      attendance_entries: {
        Row: {
          class_date: string
          created_at: string
          id: string
          status: string
          subject_id: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          class_date: string
          created_at?: string
          id?: string
          status: string
          subject_id: string
          user_id: string
          workspace_id: string
        }
        Update: {
          class_date?: string
          created_at?: string
          id?: string
          status?: string
          subject_id?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_entries_subject_id_workspace_id_user_id_fkey"
            columns: ["subject_id", "workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id", "workspace_id", "user_id"]
          },
          {
            foreignKeyName: "attendance_entries_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      custom_trackers: {
        Row: {
          created_at: string
          description: string
          id: string
          name: string
          schema: NonNullable<Json>
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          name: string
          schema?: NonNullable<Json>
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          name?: string
          schema?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "custom_trackers_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      flashcard_decks: {
        Row: {
          created_at: string
          id: string
          subject_id: string | null
          title: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          subject_id?: string | null
          title: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          subject_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "flashcard_decks_subject_id_workspace_id_user_id_fkey"
            columns: ["subject_id", "workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id", "workspace_id", "user_id"]
          },
          {
            foreignKeyName: "flashcard_decks_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      flashcards: {
        Row: {
          back: string
          created_at: string
          deck_id: string
          due_at: string | null
          ease_factor: number
          front: string
          id: string
          interval_days: number
          repetitions: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          back: string
          created_at?: string
          deck_id: string
          due_at?: string | null
          ease_factor?: number
          front: string
          id?: string
          interval_days?: number
          repetitions?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          back?: string
          created_at?: string
          deck_id?: string
          due_at?: string | null
          ease_factor?: number
          front?: string
          id?: string
          interval_days?: number
          repetitions?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "flashcards_deck_id_user_id_fkey"
            columns: ["deck_id", "user_id"]
            isOneToOne: false
            referencedRelation: "flashcard_decks"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      habit_logs: {
        Row: {
          completed: boolean
          created_at: string
          habit_id: string
          id: string
          logged_on: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          created_at?: string
          habit_id: string
          id?: string
          logged_on?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          habit_id?: string
          id?: string
          logged_on?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "habit_logs_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "habit_logs_habit_id_workspace_id_user_id_fkey"
            columns: ["habit_id", "workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id", "workspace_id", "user_id"]
          },
          {
            foreignKeyName: "habit_logs_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      habits: {
        Row: {
          created_at: string
          frequency: string
          id: string
          metadata: NonNullable<Json>
          name: string
          target_per_week: number
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          frequency?: string
          id?: string
          metadata?: NonNullable<Json>
          name: string
          target_per_week?: number
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          frequency?: string
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          target_per_week?: number
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "habits_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      planner_events: {
        Row: {
          deleted_at: string | null
          created_at: string
          description: string
          ends_at: string | null
          event_type: string
          id: string
          location: string | null
          starts_at: string
          title: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          deleted_at?: string | null
          created_at?: string
          description?: string
          ends_at?: string | null
          event_type?: string
          id?: string
          location?: string | null
          starts_at: string
          title: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          deleted_at?: string | null
          created_at?: string
          description?: string
          ends_at?: string | null
          event_type?: string
          id?: string
          location?: string | null
          starts_at?: string
          title?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "planner_events_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      planner_tasks: {
        Row: {
          deleted_at: string | null
          completed_at: string | null
          created_at: string
          description: string
          due_at: string | null
          id: string
          priority: string
          status: string
          subject_id: string | null
          task_type: string
          title: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          deleted_at?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string
          due_at?: string | null
          id?: string
          priority?: string
          status?: string
          subject_id?: string | null
          task_type?: string
          title: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          deleted_at?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string
          due_at?: string | null
          id?: string
          priority?: string
          status?: string
          subject_id?: string | null
          task_type?: string
          title?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "planner_tasks_subject_id_workspace_id_user_id_fkey"
            columns: ["subject_id", "workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id", "workspace_id", "user_id"]
          },
          {
            foreignKeyName: "planner_tasks_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      semesters: {
        Row: {
          created_at: string
          credits: number
          end_date: string | null
          id: string
          is_active: boolean
          is_archived: boolean
          name: string
          start_date: string | null
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits?: number
          end_date?: string | null
          id?: string
          is_active?: boolean
          is_archived?: boolean
          name: string
          start_date?: string | null
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          credits?: number
          end_date?: string | null
          id?: string
          is_active?: boolean
          is_archived?: boolean
          name?: string
          start_date?: string | null
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "semesters_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      study_resources: {
        Row: {
          deleted_at: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          notes: string
          resource_type: string
          storage_path: string | null
          subject_id: string | null
          title: string
          updated_at: string
          url: string | null
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          deleted_at?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string
          resource_type?: string
          storage_path?: string | null
          subject_id?: string | null
          title: string
          updated_at?: string
          url?: string | null
          user_id: string
          workspace_id: string
        }
        Update: {
          deleted_at?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          notes?: string
          resource_type?: string
          storage_path?: string | null
          subject_id?: string | null
          title?: string
          updated_at?: string
          url?: string | null
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "study_resources_subject_id_workspace_id_user_id_fkey"
            columns: ["subject_id", "workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id", "workspace_id", "user_id"]
          },
          {
            foreignKeyName: "study_resources_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      study_sessions: {
        Row: {
          created_at: string
          duration_minutes: number
          id: string
          notes: string
          started_at: string
          subject_id: string | null
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_minutes: number
          id?: string
          notes?: string
          started_at?: string
          subject_id?: string | null
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string
          started_at?: string
          subject_id?: string | null
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "study_sessions_subject_id_workspace_id_user_id_fkey"
            columns: ["subject_id", "workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id", "workspace_id", "user_id"]
          },
          {
            foreignKeyName: "study_sessions_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      subjects: {
        Row: {
          attendance_attended: number
          attendance_baseline_attended: number
          attendance_baseline_total: number
          attendance_total: number
          code: string | null
          color: string | null
          created_at: string
          credits: number
          grade: string | null
          id: string
          marks_obtained: number | null
          marks_total: number | null
          name: string
          semester_id: string
          teacher: string | null
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          attendance_attended?: number
          attendance_baseline_attended?: number
          attendance_baseline_total?: number
          attendance_total?: number
          code?: string | null
          color?: string | null
          created_at?: string
          credits?: number
          grade?: string | null
          id?: string
          marks_obtained?: number | null
          marks_total?: number | null
          name: string
          semester_id: string
          teacher?: string | null
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          attendance_attended?: number
          attendance_baseline_attended?: number
          attendance_baseline_total?: number
          attendance_total?: number
          code?: string | null
          color?: string | null
          created_at?: string
          credits?: number
          grade?: string | null
          id?: string
          marks_obtained?: number | null
          marks_total?: number | null
          name?: string
          semester_id?: string
          teacher?: string | null
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subjects_semester_id_user_id_fkey"
            columns: ["semester_id", "user_id"]
            isOneToOne: false
            referencedRelation: "semesters"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "subjects_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      tracker_entries: {
        Row: {
          created_at: string
          entry_date: string
          id: string
          tracker_id: string
          updated_at: string
          user_id: string
          values: NonNullable<Json>
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entry_date?: string
          id?: string
          tracker_id: string
          updated_at?: string
          user_id: string
          values?: NonNullable<Json>
          workspace_id: string
        }
        Update: {
          created_at?: string
          entry_date?: string
          id?: string
          tracker_id?: string
          updated_at?: string
          user_id?: string
          values?: NonNullable<Json>
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracker_entries_tracker_id_fkey"
            columns: ["tracker_id"]
            isOneToOne: false
            referencedRelation: "custom_trackers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tracker_entries_tracker_id_workspace_id_user_id_fkey"
            columns: ["tracker_id", "workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "custom_trackers"
            referencedColumns: ["id", "workspace_id", "user_id"]
          },
          {
            foreignKeyName: "tracker_entries_workspace_id_user_id_fkey"
            columns: ["workspace_id", "user_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      workspaces: {
        Row: {
          created_at: string
          id: string
          name: string
          settings: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string
          settings?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          settings?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
