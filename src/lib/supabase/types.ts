export type AppRole = "student" | "counselor" | "admin";

export type Profile = {
  id: string;
  display_name: string;
  role: AppRole;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: {
          id: string;
          display_name?: string;
          role?: AppRole;
          created_at?: string;
        };
        Update: {
          display_name?: string;
          role?: AppRole;
          created_at?: string;
        };
        Relationships: [];
      };
      counselor_student_assignments: {
        Row: {
          student_id: string;
          counselor_id: string;
          created_at: string;
        };
        Insert: {
          student_id: string;
          counselor_id: string;
          created_at?: string;
        };
        Update: {
          student_id?: string;
          counselor_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      assign_counselor: {
        Args: {
          target_student_id: string;
          target_counselor_id: string;
        };
        Returns: undefined;
      };
      set_user_role: {
        Args: {
          target_user_id: string;
          new_role: AppRole;
        };
        Returns: undefined;
      };
    };
    Enums: {
      app_role: AppRole;
    };
  };
};
