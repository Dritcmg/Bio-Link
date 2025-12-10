import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'

export default async function PublicProfile({ params }: { params: Promise<{ username: string }> }) {
    const { username } = await params

    const supabase = await createClient()

    // Find user by username
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username)
        .single()

    if (!profile) {
        notFound()
    }

    const { data: links } = await supabase
        .from('links')
        .select('*')
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false })

    return (
        <div className="min-h-screen flex flex-col items-center py-20 px-4 bg-black text-white selection:bg-purple-500 selection:text-white">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-black pointer-events-none fixed"></div>

            <main className="w-full max-w-md relative z-10 text-center">
                {/* Avatar / Profile Info */}
                <div className="mb-10">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-pink-500 to-violet-500 rounded-full mb-4 flex items-center justify-center text-3xl font-bold shadow-2xl shadow-purple-500/30">
                        {profile.avatar_url ? (
                            <img src={profile.avatar_url} alt={username} className="w-full h-full rounded-full object-cover" />
                        ) : (
                            <span>{username.charAt(0).toUpperCase()}</span>
                        )}
                    </div>
                    <h1 className="text-2xl font-bold mb-1">@{username}</h1>
                    {profile.full_name && <p className="text-gray-400">{profile.full_name}</p>}
                </div>

                {/* Links */}
                <div className="space-y-4">
                    {links?.map((link) => (
                        <a
                            key={link.id}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 px-6 py-4 rounded-xl transition-all transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/10 focus:outline-none focus:ring-2 focus:ring-purple-500 active:scale-95 group"
                        >
                            <span className="font-semibold group-hover:text-purple-300 transition-colors">{link.title}</span>
                        </a>
                    ))}

                    {(!links || links.length === 0) && (
                        <div className="text-gray-500 text-sm">
                            This user has no links yet.
                        </div>
                    )}
                </div>
            </main>

            <footer className="mt-20 text-gray-600 text-xs relative z-10">
                <p>Powered by Bio Link</p>
            </footer>
        </div>
    )
}
