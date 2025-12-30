"use client"

import { useDashboard } from "../context"
import { addLink, deleteLink } from "../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GripVertical, Trash2, Plus } from "lucide-react"
import { useRef } from "react"
import { toast } from "sonner"

export default function LinksPage() {
    const { links, setLinks } = useDashboard()
    const formRef = useRef<HTMLFormElement>(null)

    const handleAddLink = async (formData: FormData) => {
        const title = formData.get("title") as string
        const url = formData.get("url") as string

        // Optimistic Update
        const tempId = Math.random().toString()
        const newLink: any = {
            id: tempId,
            title,
            url,
            is_active: true,
            position: links.length,
            user_id: "", // temp
            created_at: new Date().toISOString()
        }

        setLinks([...links, newLink])
        formRef.current?.reset()
        toast.success("Link added!")

        await addLink(formData)
        // Context will update automatically via layout revalidation -> useEffect in Provider
    }

    const handleDelete = async (id: string) => {
        // Optimistic
        setLinks(links.filter(l => l.id !== id))
        toast.success("Link deleted")
        await deleteLink(id)
    }

    return (
        <div className="space-y-8 animate-in fade-in py-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Links</h2>
            </div>

            <Card className="border-zinc-800 bg-zinc-900/50">
                <CardHeader>
                    <CardTitle>Add New Link</CardTitle>
                </CardHeader>
                <CardContent>
                    <form
                        ref={formRef}
                        action={handleAddLink}
                        className="flex flex-col gap-4 sm:flex-row transition-all"
                    >
                        <Input
                            name="title"
                            placeholder="Title (e.g. My Portfolio)"
                            className="flex-1 bg-zinc-950/50 border-zinc-700 focus-visible:ring-zinc-600"
                            required
                        />
                        <Input
                            name="url"
                            placeholder="URL (e.g. https://website.com)"
                            className="flex-1 bg-zinc-950/50 border-zinc-700/80 focus-visible:ring-zinc-600"
                            required
                        />
                        <Button type="submit" className="bg-white text-black hover:bg-zinc-200">
                            <Plus className="mr-2 h-4 w-4" /> Add
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <div className="space-y-4">
                {links.map((link) => (
                    <div
                        key={link.id}
                        className="group flex items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition-all hover:border-zinc-700 hover:bg-zinc-800/80"
                    >
                        <div className="flex items-center gap-4">
                            <div cursor-grab="true" className="cursor-grab text-zinc-500 hover:text-zinc-300">
                                <GripVertical className="h-5 w-5" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="font-semibold text-white">{link.title}</span>
                                <span className="text-xs text-zinc-400">{link.url}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                            <Button
                                size="icon"
                                variant="ghost"
                                className="text-zinc-400 hover:text-red-400 hover:bg-red-400/10"
                                onClick={() => handleDelete(link.id)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}

                {links.length === 0 && (
                    <div className="text-center py-12 text-zinc-500">
                        No links yet. Add one above!
                    </div>
                )}
            </div>
        </div>
    )
}
