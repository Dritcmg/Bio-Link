"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Link2, Palette, LogOut, ExternalLink } from "lucide-react"

const navItems = [
    { href: "/dashboard", label: "Links", icon: Link2 },
    { href: "/appearance", label: "Appearance", icon: Palette },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <nav className="flex h-full w-20 flex-col items-center border-r border-zinc-800 bg-zinc-950 py-6 sm:w-64 sm:items-stretch sm:px-4">
            <div className="mb-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 sm:h-auto sm:w-auto sm:justify-start sm:bg-transparent sm:px-2">
                <div className="h-8 w-8 rounded-lg bg-white sm:mr-3"></div>
                <span className="hidden text-lg font-bold text-white sm:inline-block">BioLink Pro</span>
            </div>

            <div className="flex-1 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    const Icon = item.icon
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "group flex items-center justify-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all sm:justify-start",
                                isActive
                                    ? "bg-white text-zinc-950"
                                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                            )}
                        >
                            <Icon className={cn("h-5 w-5 sm:mr-3", isActive && "text-zinc-950")} />
                            <span className="hidden sm:inline-block">{item.label}</span>
                        </Link>
                    )
                })}
            </div>

            <div className="mt-auto space-y-2">
                {/* Live View Button usually */}
                <Link
                    href="/dashboard" // Just placeholder
                    className="group flex items-center justify-center rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 transition-all hover:bg-zinc-900 hover:text-white sm:justify-start"
                // Implementation detail: Using a real logout would be a form submission/server action usually, or client side.
                >
                    <LogOut className="h-5 w-5 sm:mr-3" />
                    <span className="hidden sm:inline-block">Logout</span>
                </Link>
            </div>
        </nav>
    )
}
