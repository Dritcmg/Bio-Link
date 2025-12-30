import { createClient } from "@/utils/supabase/server"
import { ProfileView } from "@/components/profile-view"
import { notFound } from "next/navigation"

export async function generateMetadata({ params }: { params: { username: string } }) {
    return {
        title: `@${params.username} - BioLink Pro`,
    }
}

export default async function PublicProfilePage({
    params,
}: {
    params: { username: string }
}) {
    const supabase = await createClient()

    // Case insensitive? Ideally. But username implies unique.
    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("username", params.username)
        .single()

    if (!profile) {
        notFound()
    }

    const { data: links } = await supabase
        .from("links")
        .select("*")
        .eq("user_id", profile.id)
        .eq("is_active", true)
        .order("position", { ascending: true })

    return (
        <div className="min-h-screen bg-background text-foreground">
            <ProfileView profile={profile} links={links || []} />
        </div>
    )
}
