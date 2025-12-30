import React from "react"
import { Database } from "@/types/database"
import { cn } from "@/lib/utils"
import { Check, CheckCircle2 } from "lucide-react"

type Profile = Database["public"]["Tables"]["profiles"]["Row"]
type Link = Database["public"]["Tables"]["links"]["Row"]

interface ProfileViewProps {
    profile: Profile | null
    links: Link[]
    preview?: boolean
}

type ThemeConfig = {
    bg: string
    text: string
    button: string
    buttonText: string
    border?: string
}

const themes: Record<string, ThemeConfig> = {
    classic: { bg: "bg-white", text: "text-zinc-900", button: "bg-zinc-100", buttonText: "text-zinc-900", border: "border-zinc-200" },
    modern: { bg: "bg-zinc-950", text: "text-white", button: "bg-zinc-900", buttonText: "text-white", border: "border-zinc-800" },
    cyber: { bg: "bg-black", text: "text-green-400", button: "bg-zinc-900", buttonText: "text-green-400 border border-green-500", border: "border-green-900" },
    nature: { bg: "bg-stone-50", text: "text-stone-800", button: "bg-stone-200/50", buttonText: "text-stone-900", border: "border-stone-200" },
    ocean: { bg: "bg-blue-950", text: "text-blue-100", button: "bg-blue-900/50", buttonText: "text-blue-50", border: "border-blue-800" },
    sunset: { bg: "bg-orange-50", text: "text-orange-900", button: "bg-white/80", buttonText: "text-orange-900", border: "border-orange-200" },
}

export function ProfileView({ profile, links, preview = false }: ProfileViewProps) {
    if (!profile) return <div className="p-4 text-center">Profile not found</div>

    const themeKey = profile.theme || 'classic'
    // Fallback to classic if theme not found
    const theme = themes[themeKey] || themes['classic']

    return (
        <div className={cn("min-h-full w-full flex flex-col items-center py-12 px-4 transition-colors duration-300 overflow-y-auto custom-scrollbar", theme.bg)}>
            {/* Avatar */}
            <div className="relative mb-6">
                <div className="h-24 w-24 rounded-full overflow-hidden border-2 border-white/10 shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={profile.avatar_url || `https://api.dicebear.com/9.x/initials/svg?seed=${profile.username}`}
                        alt={profile.username}
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            {/* Info */}
            <h1 className={cn("text-xl font-bold mb-1 text-center", theme.text)}>
                {profile.full_name || `@${profile.username}`}
                {profile.is_pro && (
                    <span className="ml-2 inline-flex items-center justify-center rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                        PRO
                    </span>
                )}
            </h1>
            <p className={cn("text-sm text-center max-w-[280px] mb-8 opacity-80 whitespace-pre-wrap", theme.text)}>
                {profile.bio}
            </p>

            {/* Links */}
            <div className="w-full max-w-md space-y-4 flex-1">
                {links.filter(l => l.is_active).sort((a, b) => (a.position || 0) - (b.position || 0)).map((link) => (
                    <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            "block w-full py-4 px-6 rounded-xl text-center font-medium transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-sm backdrop-blur-sm border",
                            theme.button,
                            theme.buttonText,
                            theme.border || "border-transparent"
                        )}
                        onClick={(e) => {
                            if (preview) e.preventDefault();
                        }}
                    >
                        {link.title}
                    </a>
                ))}
                {links.length === 0 && (
                    <div className={cn("text-center py-8 opacity-50 border-2 border-dashed rounded-xl", theme.text, theme.border)}>
                        No links added yet
                    </div>
                )}
            </div>

            {/* Branding */}
            {!profile.is_pro && (
                <div className={cn("mt-12 text-xs opacity-60 font-medium", theme.text)}>
                    Powered by BioLink
                </div>
            )}
        </div>
    )
}
