export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    username: string
                    full_name: string | null
                    bio: string | null
                    avatar_url: string | null
                    is_pro: boolean
                    theme: string
                    custom_colors: Json | null
                    created_at: string
                }
                Insert: {
                    id: string
                    username: string
                    full_name?: string | null
                    bio?: string | null
                    avatar_url?: string | null
                    is_pro?: boolean
                    theme?: string
                    custom_colors?: Json | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    username?: string
                    full_name?: string | null
                    bio?: string | null
                    avatar_url?: string | null
                    is_pro?: boolean
                    theme?: string
                    custom_colors?: Json | null
                    created_at?: string
                }
            }
            links: {
                Row: {
                    id: string
                    user_id: string
                    title: string
                    url: string
                    is_active: boolean
                    position: number
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    title: string
                    url: string
                    is_active?: boolean
                    position?: number
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    title?: string
                    url?: string
                    is_active?: boolean
                    position?: number
                    created_at?: string
                }
            }
        }
    }
}
