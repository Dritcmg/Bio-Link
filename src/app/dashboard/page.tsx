import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { addLink, deleteLink, signOut } from './actions'
import { Trash2, Plus, ExternalLink } from 'lucide-react'

export default async function Dashboard() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const { data: links } = await supabase
        .from('links')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

    const { data: profile } = await supabase.from('profiles').select('username').eq('id', user.id).single()

    // If no profile, we will create it on first link add, or we could handle it here.
    // For display purposes:
    const username = profile?.username ?? 'Running Setup...'

    return (
        <div className="min-h-screen bg-black text-white p-6">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-12 backdrop-blur-md bg-white/5 p-4 rounded-2xl border border-white/10">
                    <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-500">
                        Bio Link Dashboard
                    </h1>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-400 text-sm hidden sm:inline">@{username}</span>
                        <form action={signOut}>
                            <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                Sign Out
                            </button>
                        </form>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Add Link Form */}
                    <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-white/10 p-8 rounded-3xl h-fit sticky top-6">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Plus className="w-5 h-5 text-purple-400" />
                            Add New Link
                        </h2>
                        <form action={addLink} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">Link Title</label>
                                <input
                                    name="title"
                                    type="text"
                                    placeholder="My Portfolio"
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">URL</label>
                                <input
                                    name="url"
                                    type="url"
                                    placeholder="https://mysite.com"
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-white/10"
                            >
                                Create Link
                            </button>
                        </form>

                        {profile?.username && (
                            <div className="mt-8 pt-6 border-t border-white/10">
                                <p className="text-sm text-gray-400 mb-2">Your public link:</p>
                                <a
                                    href={`/${profile.username}`}
                                    target="_blank"
                                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-mono text-sm break-all"
                                >
                                    {typeof window !== 'undefined' ? window.location.origin : ''}/{profile.username}
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                        )}
                    </div>

                    {/* Links List */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold mb-6">Your Links</h2>
                        {links && links.length > 0 ? (
                            links.map((link) => (
                                <div key={link.id} className="group bg-white/5 border border-white/10 p-4 rounded-xl flex justify-between items-center hover:bg-white/10 transition-all">
                                    <div className="overflow-hidden">
                                        <h3 className="font-bold text-lg truncate">{link.title}</h3>
                                        <p className="text-gray-500 text-sm truncate">{link.url}</p>
                                    </div>
                                    <form action={deleteLink}>
                                        <input type="hidden" name="id" value={link.id} />
                                        <button className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </form>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 bg-white/5 rounded-3xl border border-white/5 border-dashed">
                                <p className="text-gray-500">No links created yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
