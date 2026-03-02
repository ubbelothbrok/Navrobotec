import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = (supabaseUrl && supabaseAnonKey)
    ? createClient(supabaseUrl, supabaseAnonKey)
    : {
        from: () => ({
            select: () => ({
                order: () => ({
                    limit: () => Promise.resolve({ data: [], error: null })
                }),
                insert: () => Promise.resolve({ data: [], error: null })
            }),
            insert: () => Promise.resolve({ data: [], error: null })
        })
    }

// Helper function to fetch case studies
export const fetchCaseStudies = async (limit = 4) => {
    const { data, error } = await supabase
        .from('case_studies')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit)

    if (error) {
        console.error('Error fetching case studies:', error)
        return []
    }

    return data
}

// Helper function to fetch blog posts
export const fetchBlogPosts = async (limit = 3) => {
    const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('published_at', { ascending: false })
        .limit(limit)

    if (error) {
        console.error('Error fetching blog posts:', error)
        return []
    }

    return data
}

// Helper function to submit contact form
export const submitContactForm = async (formData) => {
    const { data, error } = await supabase
        .from('contact_submissions')
        .insert([formData])

    if (error) {
        console.error('Error submitting contact form:', error)
        throw error
    }

    return data
}

// Helper function to subscribe to newsletter
export const subscribeNewsletter = async (email) => {
    const { data, error } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email, subscribed_at: new Date().toISOString() }])

    if (error) {
        console.error('Error subscribing to newsletter:', error)
        throw error
    }

    return data
}
