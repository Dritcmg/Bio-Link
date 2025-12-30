"use client"

import React from "react"
import { useDashboard } from "../context"
import { ProfileView } from "@/components/profile-view"

export function MobilePreview() {
    const { profile, links } = useDashboard()

    return (
        <div className="flex h-full flex-col justify-center">
            {/* Phone Frame */}
            <div className="relative mx-auto aspect-[9/19] h-[600px] max-h-[calc(100vh-4rem)] rounded-[3rem] border-[8px] border-zinc-900 bg-zinc-950 shadow-2xl overflow-hidden ring-1 ring-zinc-800">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-zinc-900 rounded-b-2xl z-20"></div>

                {/* Scrollable Content */}
                <div className="h-full w-full overflow-y-auto overflow-x-hidden bg-white scrollbar-hide">
                    <ProfileView profile={profile} links={links} preview={true} />
                </div>
            </div>
        </div>
    )
}
