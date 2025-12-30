'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addLink(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const title = formData.get('title') as string
    const url = formData.get('url') as string

    // Get max position
    const { data: links } = await supabase.from('links').select('position').eq('user_id', user.id).order('position', { ascending: false }).limit(1)
    const position = links && links.length > 0 ? (links[0].position || 0) + 1 : 0

    await supabase.from('links').insert({
        user_id: user.id,
        title,
        url,
        position
    })

    revalidatePath('/dashboard', 'layout')
}

export async function deleteLink(id: string) {
    const supabase = await createClient()
    await supabase.from('links').delete().eq('id', id)
    revalidatePath('/dashboard', 'layout')
}

export async function updateProfile(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const updates: any = {}
    if (formData.has('full_name')) updates.full_name = formData.get('full_name')
    if (formData.has('bio')) updates.bio = formData.get('bio')
    if (formData.has('theme')) updates.theme = formData.get('theme')

    // Avatar URL would be separate upload usually, but for MVP prompt asked for URL input or upload.
    // Assuming simple updates for now.

    const { error } = await supabase.from('profiles').update(updates).eq('id', user.id)

    if (error) console.error(error)
    revalidatePath('/dashboard', 'layout')
}

export async function togglePro() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // Toggle for demo
    // First get current
    const { data } = await supabase.from('profiles').select('is_pro').eq('id', user.id).single()
    if (data) {
        await supabase.from('profiles').update({ is_pro: !data.is_pro }).eq('id', user.id)
    }
    revalidatePath('/dashboard', 'layout')
}
