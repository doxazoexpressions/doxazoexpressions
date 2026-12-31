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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          subject: string | null
          type: Database["public"]["Enums"]["contact_message_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          subject?: string | null
          type?: Database["public"]["Enums"]["contact_message_type"]
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          subject?: string | null
          type?: Database["public"]["Enums"]["contact_message_type"]
        }
        Relationships: []
      }
      device_tokens: {
        Row: {
          created_at: string
          device_info: Json | null
          id: string
          last_seen_at: string
          platform: string
          token: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_info?: Json | null
          id?: string
          last_seen_at?: string
          platform: string
          token: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          device_info?: Json | null
          id?: string
          last_seen_at?: string
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      devotionals: {
        Row: {
          audio_default_voice: string | null
          audio_duration_seconds_female: number | null
          audio_duration_seconds_male: number | null
          audio_female_status: string | null
          audio_female_url: string | null
          audio_male_status: string | null
          audio_male_url: string | null
          audio_url: string | null
          author_id: string | null
          body: string
          category: Database["public"]["Enums"]["devotional_category"] | null
          created_at: string
          day: number | null
          declaration: string | null
          decree_and_declare: string | null
          excerpt: string | null
          id: string
          inspiration_caption: string | null
          prayer_section: string | null
          publish_at: string | null
          publish_date: string
          published: boolean
          scheduled_for: string | null
          scripture_reference: string | null
          scripture_text: string | null
          seo_description: string | null
          seo_title: string | null
          series: string | null
          slug: string | null
          status: Database["public"]["Enums"]["devotional_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audio_default_voice?: string | null
          audio_duration_seconds_female?: number | null
          audio_duration_seconds_male?: number | null
          audio_female_status?: string | null
          audio_female_url?: string | null
          audio_male_status?: string | null
          audio_male_url?: string | null
          audio_url?: string | null
          author_id?: string | null
          body: string
          category?: Database["public"]["Enums"]["devotional_category"] | null
          created_at?: string
          day?: number | null
          declaration?: string | null
          decree_and_declare?: string | null
          excerpt?: string | null
          id?: string
          inspiration_caption?: string | null
          prayer_section?: string | null
          publish_at?: string | null
          publish_date?: string
          published?: boolean
          scheduled_for?: string | null
          scripture_reference?: string | null
          scripture_text?: string | null
          seo_description?: string | null
          seo_title?: string | null
          series?: string | null
          slug?: string | null
          status?: Database["public"]["Enums"]["devotional_status"]
          title: string
          updated_at?: string
        }
        Update: {
          audio_default_voice?: string | null
          audio_duration_seconds_female?: number | null
          audio_duration_seconds_male?: number | null
          audio_female_status?: string | null
          audio_female_url?: string | null
          audio_male_status?: string | null
          audio_male_url?: string | null
          audio_url?: string | null
          author_id?: string | null
          body?: string
          category?: Database["public"]["Enums"]["devotional_category"] | null
          created_at?: string
          day?: number | null
          declaration?: string | null
          decree_and_declare?: string | null
          excerpt?: string | null
          id?: string
          inspiration_caption?: string | null
          prayer_section?: string | null
          publish_at?: string | null
          publish_date?: string
          published?: boolean
          scheduled_for?: string | null
          scripture_reference?: string | null
          scripture_text?: string | null
          seo_description?: string | null
          seo_title?: string | null
          series?: string | null
          slug?: string | null
          status?: Database["public"]["Enums"]["devotional_status"]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          devotional_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          devotional_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          devotional_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
      group_members: {
        Row: {
          group_id: string
          id: string
          joined_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          group_id: string
          id?: string
          joined_at?: string
          user_id: string
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          invite_code: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          invite_code: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          invite_code?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      journal_audio_entries: {
        Row: {
          created_at: string
          duration_seconds: number
          id: string
          journal_entry_id: string
          mime_type: string
          size_bytes: number
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_seconds: number
          id?: string
          journal_entry_id: string
          mime_type: string
          size_bytes: number
          storage_path: string
          user_id: string
        }
        Update: {
          created_at?: string
          duration_seconds?: number
          id?: string
          journal_entry_id?: string
          mime_type?: string
          size_bytes?: number
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journal_audio_entries_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_entries: {
        Row: {
          content: string
          created_at: string
          devotional_id: string | null
          devotional_title: string | null
          id: string
          mood: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          devotional_id?: string | null
          devotional_title?: string | null
          id?: string
          mood?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          devotional_id?: string | null
          devotional_title?: string | null
          id?: string
          mood?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journal_entries_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_progress: {
        Row: {
          completed_at: string
          devotional_id: string
          id: string
          plan_slug: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          devotional_id: string
          id?: string
          plan_slug: string
          user_id: string
        }
        Update: {
          completed_at?: string
          devotional_id?: string
          id?: string
          plan_slug?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_progress_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
      prayer_requests: {
        Row: {
          answered_at: string | null
          answered_note: string | null
          archived: boolean
          body: string | null
          category: string | null
          created_at: string
          devotional_id: string | null
          id: string
          is_answered: boolean
          remind_at: string | null
          remind_frequency: string | null
          scripture_reference: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string | null
          answered_note?: string | null
          archived?: boolean
          body?: string | null
          category?: string | null
          created_at?: string
          devotional_id?: string | null
          id?: string
          is_answered?: boolean
          remind_at?: string | null
          remind_frequency?: string | null
          scripture_reference?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answered_at?: string | null
          answered_note?: string | null
          archived?: boolean
          body?: string | null
          category?: string | null
          created_at?: string
          devotional_id?: string | null
          id?: string
          is_answered?: boolean
          remind_at?: string | null
          remind_frequency?: string | null
          scripture_reference?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prayer_requests_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
      prayers: {
        Row: {
          author_id: string | null
          body: string
          category: string | null
          created_at: string
          id: string
          publish_date: string
          published: boolean
          scripture_reference: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          category?: string | null
          created_at?: string
          id?: string
          publish_date?: string
          published?: boolean
          scripture_reference?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          body?: string
          category?: string | null
          created_at?: string
          id?: string
          publish_date?: string
          published?: boolean
          scripture_reference?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth_key: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth_key: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          auth_key?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      series_normalization_backup: {
        Row: {
          created_at: string
          devotional_id: string
          id: string
          new_series: string | null
          old_series: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          devotional_id: string
          id?: string
          new_series?: string | null
          old_series?: string | null
        }
        Update: {
          created_at?: string
          devotional_id?: string
          id?: string
          new_series?: string | null
          old_series?: string | null
        }
        Relationships: []
      }
      social_packs: {
        Row: {
          canva_cta: string | null
          canva_excerpt: string | null
          canva_headline: string | null
          canva_scripture: string | null
          created_at: string
          date_posted: string | null
          devotional_id: string
          facebook_caption: string | null
          hashtags_facebook: string | null
          hashtags_instagram: string | null
          hashtags_tiktok: string | null
          hashtags_x: string | null
          id: string
          instagram_caption: string | null
          notification_cta: string | null
          posted_facebook: boolean
          posted_instagram: boolean
          posted_tiktok: boolean
          posted_x: boolean
          quote_graphic: string | null
          reel_hook: string | null
          scheduled: boolean
          story_cta: string | null
          tiktok_script: string | null
          updated_at: string
          x_post: string | null
        }
        ComputedFields: never
        Insert: {
          canva_cta?: string | null
          canva_excerpt?: string | null
          canva_headline?: string | null
          canva_scripture?: string | null
          created_at?: string
          date_posted?: string | null
          devotional_id: string
          facebook_caption?: string | null
          hashtags_facebook?: string | null
          hashtags_instagram?: string | null
          hashtags_tiktok?: string | null
          hashtags_x?: string | null
          id?: string
          instagram_caption?: string | null
          notification_cta?: string | null
          posted_facebook?: boolean
          posted_instagram?: boolean
          posted_tiktok?: boolean
          posted_x?: boolean
          quote_graphic?: string | null
          reel_hook?: string | null
          scheduled?: boolean
          story_cta?: string | null
          tiktok_script?: string | null
          updated_at?: string
          x_post?: string | null
        }
        Update: {
          canva_cta?: string | null
          canva_excerpt?: string | null
          canva_headline?: string | null
          canva_scripture?: string | null
          created_at?: string
          date_posted?: string | null
          devotional_id?: string
          facebook_caption?: string | null
          hashtags_facebook?: string | null
          hashtags_instagram?: string | null
          hashtags_tiktok?: string | null
          hashtags_x?: string | null
          id?: string
          instagram_caption?: string | null
          notification_cta?: string | null
          posted_facebook?: boolean
          posted_instagram?: boolean
          posted_tiktok?: boolean
          posted_x?: boolean
          quote_graphic?: string | null
          reel_hook?: string | null
          scheduled?: boolean
          story_cta?: string | null
          tiktok_script?: string | null
          updated_at?: string
          x_post?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "social_packs_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: true
            referencedRelation: "devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
      speaking_requests: {
        Row: {
          created_at: string
          email: string
          event_date: string | null
          event_type: string | null
          id: string
          message: string | null
          name: string
          organization: string | null
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          event_date?: string | null
          event_type?: string | null
          id?: string
          message?: string | null
          name: string
          organization?: string | null
          topic?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          event_date?: string | null
          event_type?: string | null
          id?: string
          message?: string | null
          name?: string
          organization?: string | null
          topic?: string | null
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      teachings: {
        Row: {
          author_id: string | null
          body: string
          category: string | null
          created_at: string
          excerpt: string | null
          id: string
          image_url: string | null
          publish_date: string
          published: boolean
          scripture_reference: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          category?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          publish_date?: string
          published?: boolean
          scripture_reference?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          body?: string
          category?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          publish_date?: string
          published?: boolean
          scripture_reference?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      testimonies: {
        Row: {
          approved: boolean
          created_at: string
          id: string
          location: string | null
          message: string
          name: string
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          created_at?: string
          id?: string
          location?: string | null
          message: string
          name: string
        }
        Update: {
          approved?: boolean
          created_at?: string
          id?: string
          location?: string | null
          message?: string
          name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      verse_highlights: {
        Row: {
          color: string
          created_at: string
          devotional_id: string | null
          devotional_title: string | null
          id: string
          note: string | null
          reference: string | null
          user_id: string
          verse_text: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          devotional_id?: string | null
          devotional_title?: string | null
          id?: string
          note?: string | null
          reference?: string | null
          user_id: string
          verse_text: string
        }
        Update: {
          color?: string
          created_at?: string
          devotional_id?: string | null
          devotional_title?: string | null
          id?: string
          note?: string | null
          reference?: string | null
          user_id?: string
          verse_text?: string
        }
        Relationships: [
          {
            foreignKeyName: "verse_highlights_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      archive_stale_devotionals: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_group_member: {
        Args: { _group_id: string; _user_id: string }
        Returns: boolean
      }
      join_group_by_code: { Args: { _code: string }; Returns: string }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      promote_scheduled_devotionals: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
      contact_message_type:
        | "general"
        | "partnership"
        | "testimony"
        | "prayer_request"
      devotional_category:
        | "series"
        | "divine_relationship"
        | "destiny_purpose"
        | "blessings"
        | "prayers"
        | "life_relationships"
      devotional_status: "draft" | "scheduled" | "published"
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
    Enums: {
      app_role: ["admin", "user"],
      contact_message_type: [
        "general",
        "partnership",
        "testimony",
        "prayer_request",
      ],
      devotional_category: [
        "series",
        "divine_relationship",
        "destiny_purpose",
        "blessings",
        "prayers",
        "life_relationships",
      ],
      devotional_status: ["draft", "scheduled", "published"],
    },
  },
} as const
