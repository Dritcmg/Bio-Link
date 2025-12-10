import { login, signup } from './actions'

export default function LoginPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white selection:bg-purple-500 selection:text-white">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            <div className="w-full max-w-md relative z-10">
                <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl shadow-purple-500/20">
                    <div className="mb-8 text-center">
                        <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mb-2 tracking-tight">
                            Bio Link
                        </h1>
                        <p className="text-gray-300 font-medium">Your digital identity, simplified.</p>
                    </div>

                    <form className="space-y-4">
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-bold text-gray-300 mb-1 ml-1"
                            >
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all hover:bg-black/40"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-bold text-gray-300 mb-1 ml-1"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all hover:bg-black/40"
                                placeholder="••••••••"
                            />
                        </div>

                        <div className="pt-4 flex flex-col gap-3">
                            <button
                                formAction={login}
                                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3.5 rounded-xl transition-all transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/30 active:scale-95"
                            >
                                Sign In
                            </button>
                            <button
                                formAction={signup}
                                className="w-full bg-white/5 hover:bg-white/10 text-white font-semibold py-3.5 rounded-xl border border-white/10 transition-all transform hover:scale-[1.02] active:scale-95"
                            >
                                Sign Up
                            </button>
                        </div>

                        <div className="mt-6 pt-6 border-t border-white/10 text-center">
                            <p className="text-xs text-gray-500">
                                Protected by Nano Banana Security
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
