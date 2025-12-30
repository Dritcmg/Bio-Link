import { redirect } from "next/navigation"
import { createClient } from "@/utils/supabase/server"
import { DashboardProvider } from "./context"
import { Sidebar } from "./_components/sidebar"
import { MobilePreview } from "./_components/mobile-preview"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect("/login")
    }

    // Fetch Profile
    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single()

    // Fetch Links
    const { data: links } = await supabase
        .from("links")
        .select("*")
        .eq("user_id", user.id)
        .order("position", { ascending: true })

    return (
        <DashboardProvider initialProfile={profile} initialLinks={links || []}>
            <div className="flex h-screen w-full bg-black text-foreground overflow-hidden">

                {/* Sidebar */}
                <Sidebar />

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto p-8 relative">
                    <div className="mx-auto max-w-4xl pb-20">
                        {children}
                    </div>
                </main>

                {/* Right Sidebar / Preview */}
                <aside className="hidden w-[400px] border-l border-zinc-900 bg-[#09090b] p-6 lg:flex lg:flex-col lg:items-center lg:justify-center relative z-10 shadow-2xl">
                    <div className="sticky top-6">
                        <MobilePreview />
                    </div>
                </aside>

            </div>
        </DashboardProvider>
    )
}
