"use client"

import { useDashboard } from "../context"
import { updateProfile, togglePro } from "../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea" // Need to create this or use standard textarea
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Lock, Zap } from "lucide-react"
import { toast } from "sonner"
import { useTransition } from "react"

const themes = [
    { id: 'classic', name: 'Classic', color: 'bg-white', pro: false },
    { id: 'modern', name: 'Modern', color: 'bg-zinc-950', pro: false },
    { id: 'cyber', name: 'Cyber', color: 'bg-black border border-green-500', pro: true },
    { id: 'nature', name: 'Nature', color: 'bg-stone-100', pro: true },
    { id: 'ocean', name: 'Ocean', color: 'bg-blue-900', pro: true },
    { id: 'sunset', name: 'Sunset', color: 'bg-orange-100', pro: true },
]

export default function AppearancePage() {
    const { profile, updateProfile: updateContextProfile } = useDashboard()
    const [isPending, startTransition] = useTransition()

    if (!profile) return null

    const handleProfileUpdate = (formData: FormData) => {
        // Optimistic
        const updates: any = {}
        if (formData.get('full_name')) updates.full_name = formData.get('full_name') as string
        if (formData.get('bio')) updates.bio = formData.get('bio') as string

        updateContextProfile(updates)
        toast.success("Profile updated")

        startTransition(async () => {
            await updateProfile(formData)
        })
    }

    const handleThemeChange = (themeId: string, isProTheme: boolean) => {
        if (isProTheme && !profile.is_pro) {
            toast.error("Upgrade to Pro to use this theme!")
            return
        }

        updateContextProfile({ theme: themeId })
        const formData = new FormData()
        formData.append('theme', themeId)

        startTransition(async () => {
            await updateProfile(formData)
        })
    }

    const handleUpgrade = async () => {
        await togglePro()
        toast.success(profile.is_pro ? "Dimoted to Free" : "Upgraded to Pro!")
    }

    return (
        <div className="space-y-8 animate-in fade-in py-6">

            {/* Monetization Banner */}
            {!profile.is_pro && (
                <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="space-y-1">
                        <h3 className="font-bold text-yellow-500 flex items-center gap-2">
                            <Zap className="h-4 w-4 fill-yellow-500" /> Upgrade to Pro
                        </h3>
                        <p className="text-sm text-yellow-200/60">Unlock premium themes, custom colors, and remove branding.</p>
                    </div>
                    <Button onClick={() => startTransition(handleUpgrade)} className="bg-yellow-500 text-black hover:bg-yellow-400 font-bold">
                        Upgrade Now
                    </Button>
                </div>
            )}

            {profile.is_pro && (
                <div className="flex justify-end">
                    <Button variant="outline" size="sm" onClick={() => startTransition(handleUpgrade)}>
                        Mock: Downgrade
                    </Button>
                </div>
            )}

            <div className="grid gap-8 lg:grid-cols-1">

                {/* Profile Details */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold">Profile Details</h2>
                    <Card className="border-zinc-800 bg-zinc-900/50">
                        <CardContent className="pt-6">
                            <form action={handleProfileUpdate} className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Display Name</Label>
                                    <Input
                                        name="full_name"
                                        defaultValue={profile.full_name || ''}
                                        className="bg-zinc-950 border-zinc-700"
                                        onChange={(e) => updateContextProfile({ full_name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Bio</Label>
                                    <textarea
                                        name="bio"
                                        className="flex min-h-[80px] w-full rounded-md border border-input bg-zinc-950 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-zinc-700"
                                        defaultValue={profile.bio || ''}
                                        onChange={(e) => updateContextProfile({ bio: e.target.value })}
                                    />
                                </div>
                                <div className="flex justify-end">
                                    <Button type="submit" disabled={isPending}>Save Changes</Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </section>

                {/* Themes */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold">Themes</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {themes.map((theme) => {
                            const isActive = profile.theme === theme.id
                            const isLocked = theme.pro && !profile.is_pro

                            return (
                                <button
                                    key={theme.id}
                                    onClick={() => handleThemeChange(theme.id, theme.pro)}
                                    className={cn(
                                        "group relative aspect-[3/4] w-full rounded-xl border-2 transition-all overflow-hidden",
                                        isActive ? "border-white ring-2 ring-white/20" : "border-zinc-800 hover:border-zinc-700",
                                        isLocked && "opacity-60 cursor-not-allowed"
                                    )}
                                >
                                    <div className={cn("absolute inset-0", theme.color)}></div>

                                    {/* Preview Mockup inside card */}
                                    <div className="absolute inset-x-4 top-8 bottom-4 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10 flex flex-col items-center p-3 gap-2">
                                        <div className="h-8 w-8 rounded-full bg-white/20"></div>
                                        <div className="h-2 w-16 bg-white/20 rounded-full"></div>
                                        <div className="h-2 w-10 bg-white/10 rounded-full"></div>
                                        <div className="mt-2 w-full h-6 rounded bg-white/10"></div>
                                    </div>

                                    <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between">
                                        <span className="text-xs font-medium text-white">{theme.name}</span>
                                        {isLocked && <Lock className="h-3 w-3 text-zinc-400" />}
                                    </div>
                                </button>
                            )
                        })}
                    </div>
                </section>

            </div>
        </div>
    )
}
