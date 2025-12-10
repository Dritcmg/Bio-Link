'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addLink(formData: FormData) {
    const supabase = await createClient()

    const title = formData.get('title') as string
    const url = formData.get('url') as string

    if (!title || !url) return

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Get profile id (which is same as user id)
    // Ensure profile exists? The trigger on signup should handle it or we assume it exists if user is logged in
    // Wait, the SQL provided by user didn't have a trigger to auto-create profile on signup.
    // We should create profile if it doesn't exist, or the user manual SQL implies manual insertion?
    // "2. Tabela de Perfis... id references auth.users".
    // "Users can insert their own profile".

    // We should check if profile exists, if not create it using email username part as username for now.
    const { data: profile } = await supabase.from('profiles').select('id').eq('id', user.id).single()

    if (!profile) {
        // Create profile
        const username = user.email?.split('@')[0] || 'user' + Math.floor(Math.random() * 1000)
        await supabase.from('profiles').insert({
            id: user.id,
            username: username,
            full_name: '',
            avatar_url: ''
        })
    }

    await supabase.from('links').insert({
        title,
        url,
        user_id: user.id,
    })

    revalidatePath('/dashboard')
}

export async function deleteLink(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id') as string

    await supabase.from('links').delete().eq('id', id)
    revalidatePath('/dashboard')
}

export async function signOut() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
}
