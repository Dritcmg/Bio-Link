"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { Database } from "@/types/database"

type Profile = Database["public"]["Tables"]["profiles"]["Row"]
type Link = Database["public"]["Tables"]["links"]["Row"]

interface DashboardContextType {
    profile: Profile | null
    links: Link[]
    isLoading: boolean
    updateProfile: (updates: Partial<Profile>) => void
    refreshProfile: () => void
    setLinks: (links: Link[]) => void
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({
    children,
    initialProfile,
    initialLinks,
}: {
    children: React.ReactNode
    initialProfile: Profile | null
    initialLinks: Link[]
}) {
    const [profile, setProfile] = useState<Profile | null>(initialProfile)
    const [links, setLinks] = useState<Link[]>(initialLinks)
    const [isLoading, setIsLoading] = useState(false)

    // Use effect to sync if props change (revalidation)
    useEffect(() => {
        if (initialProfile) setProfile(initialProfile);
    }, [initialProfile]);

    useEffect(() => {
        if (initialLinks) setLinks(initialLinks);
    }, [initialLinks])

    const updateProfile = (updates: Partial<Profile>) => {
        setProfile((prev) => (prev ? { ...prev, ...updates } : null))
    }

    const refreshProfile = () => {
        // Allow manual trigger if needed, but we rely on revalidatePath usually for server data
    }

    return (
        <DashboardContext.Provider
            value={{
                profile,
                links,
                isLoading,
                updateProfile,
                refreshProfile,
                setLinks,
            }}
        >
            {children}
        </DashboardContext.Provider>
    )
}

export function useDashboard() {
    const context = useContext(DashboardContext)
    if (context === undefined) {
        throw new Error("useDashboard must be used within a DashboardProvider")
    }
    return context
}
