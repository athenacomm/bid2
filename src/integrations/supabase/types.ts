export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      biddable: {
        Row: {
          Batch: string | null
          Category: string | null
          Description: string | null
          DPS: string | null
          "End Date": string | null
          Extension: string | null
          "Framework Name": string | null
          "Framework Owner": string | null
          ID: number | null
          "Image Link": string | null
          Link: string | null
          Lots: string | null
          "Old - SEO:Description": string | null
          "Old - SEO:Slug": string | null
          "Old - SEO:Title": string | null
          "Old framework Name": string | null
          "Old Owner": string | null
          "Owner Category": string | null
          "Owner Concat": string | null
          "Primary Key": number
          "SEO:Description": string | null
          "SEO:Index": string | null
          "SEO:Slug": string | null
          "SEO:Title": string | null
          visible_to: string | null
        }
        Insert: {
          Batch?: string | null
          Category?: string | null
          Description?: string | null
          DPS?: string | null
          "End Date"?: string | null
          Extension?: string | null
          "Framework Name"?: string | null
          "Framework Owner"?: string | null
          ID?: number | null
          "Image Link"?: string | null
          Link?: string | null
          Lots?: string | null
          "Old - SEO:Description"?: string | null
          "Old - SEO:Slug"?: string | null
          "Old - SEO:Title"?: string | null
          "Old framework Name"?: string | null
          "Old Owner"?: string | null
          "Owner Category"?: string | null
          "Owner Concat"?: string | null
          "Primary Key": number
          "SEO:Description"?: string | null
          "SEO:Index"?: string | null
          "SEO:Slug"?: string | null
          "SEO:Title"?: string | null
          visible_to?: string | null
        }
        Update: {
          Batch?: string | null
          Category?: string | null
          Description?: string | null
          DPS?: string | null
          "End Date"?: string | null
          Extension?: string | null
          "Framework Name"?: string | null
          "Framework Owner"?: string | null
          ID?: number | null
          "Image Link"?: string | null
          Link?: string | null
          Lots?: string | null
          "Old - SEO:Description"?: string | null
          "Old - SEO:Slug"?: string | null
          "Old - SEO:Title"?: string | null
          "Old framework Name"?: string | null
          "Old Owner"?: string | null
          "Owner Category"?: string | null
          "Owner Concat"?: string | null
          "Primary Key"?: number
          "SEO:Description"?: string | null
          "SEO:Index"?: string | null
          "SEO:Slug"?: string | null
          "SEO:Title"?: string | null
          visible_to?: string | null
        }
        Relationships: []
      }
      box: {
        Row: {
          address: string | null
          Address_Part1: string | null
          Address_Part2: string | null
          Address_Part3: string | null
          Address_Part4: string | null
          Address_Part5: string | null
          Address_Part6: string | null
          Address_Part7: string | null
          Address_Part8: string | null
          Address_Part9: string | null
          full_address: string | null
          imd: string | null
          lat: number | null
          lng: number | null
          local_authority_name: string | null
          name: string | null
          opening_hours: string | null
          oslaua: string | null
          pcds_clean: string | null
          phone_number: string | null
          place_id: string | null
          postcode: string | null
          postcode_clean: string | null
          "primary key": number
          rating: string | null
          rgn: string | null
          Town: string | null
          types: string | null
          user_ratings_total: string | null
          website: string | null
        }
        Insert: {
          address?: string | null
          Address_Part1?: string | null
          Address_Part2?: string | null
          Address_Part3?: string | null
          Address_Part4?: string | null
          Address_Part5?: string | null
          Address_Part6?: string | null
          Address_Part7?: string | null
          Address_Part8?: string | null
          Address_Part9?: string | null
          full_address?: string | null
          imd?: string | null
          lat?: number | null
          lng?: number | null
          local_authority_name?: string | null
          name?: string | null
          opening_hours?: string | null
          oslaua?: string | null
          pcds_clean?: string | null
          phone_number?: string | null
          place_id?: string | null
          postcode?: string | null
          postcode_clean?: string | null
          "primary key": number
          rating?: string | null
          rgn?: string | null
          Town?: string | null
          types?: string | null
          user_ratings_total?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          Address_Part1?: string | null
          Address_Part2?: string | null
          Address_Part3?: string | null
          Address_Part4?: string | null
          Address_Part5?: string | null
          Address_Part6?: string | null
          Address_Part7?: string | null
          Address_Part8?: string | null
          Address_Part9?: string | null
          full_address?: string | null
          imd?: string | null
          lat?: number | null
          lng?: number | null
          local_authority_name?: string | null
          name?: string | null
          opening_hours?: string | null
          oslaua?: string | null
          pcds_clean?: string | null
          phone_number?: string | null
          place_id?: string | null
          postcode?: string | null
          postcode_clean?: string | null
          "primary key"?: number
          rating?: string | null
          rgn?: string | null
          Town?: string | null
          types?: string | null
          user_ratings_total?: string | null
          website?: string | null
        }
        Relationships: []
      }
      notes: {
        Row: {
          id: number
          title: string | null
        }
        Insert: {
          id?: number
          title?: string | null
        }
        Update: {
          id?: number
          title?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          id: string
          name: string
          user_group: string | null
        }
        Insert: {
          id?: string
          name: string
          user_group?: string | null
        }
        Update: {
          id?: string
          name?: string
          user_group?: string | null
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
    Enums: {},
  },
} as const
