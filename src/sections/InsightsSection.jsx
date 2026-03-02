import { useState, useEffect } from 'react'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { fetchBlogPosts } from '../lib/supabase'

// Fallback data if Supabase is not configured
const fallbackInsights = [
    {
        id: 1,
        title: 'AI-Native Networks: Engineering the Future of Intelligent Telecom',
        excerpt: 'Explore how AI is revolutionizing telecommunications infrastructure and enabling smarter, more efficient networks.',
        category: 'Artificial Intelligence',
        published_at: '2026-01-15',
        read_time: '5 min read',
        image_url: null
    },
    {
        id: 2,
        title: 'Physical AI: Bringing Intelligence to the Edge of Action',
        excerpt: 'Discover how physical AI is transforming robotics and automation at the edge, enabling real-time decision-making.',
        category: 'Robotics',
        published_at: '2026-01-10',
        read_time: '7 min read',
        image_url: null
    },
    {
        id: 3,
        title: 'Industry 4.0: The Future of Smart Manufacturing',
        excerpt: 'Learn how Industry 4.0 technologies are reshaping manufacturing with IoT, AI, and advanced automation.',
        category: 'Manufacturing',
        published_at: '2026-01-05',
        read_time: '6 min read',
        image_url: null
    }
]

const InsightsSection = () => {
    const [insights, setInsights] = useState(fallbackInsights)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadInsights = async () => {
            try {
                const data = await fetchBlogPosts(3)
                if (data && data.length > 0) {
                    setInsights(data)
                }
            } catch (error) {
                console.log('Using fallback insights data')
            } finally {
                setLoading(false)
            }
        }

        loadInsights()
    }, [])

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    }

    return (
        <section id="insights" className="section-padding bg-surface">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="mb-4">
                        Featured <span className="text-gradient">Insights</span>
                    </h2>
                    <p className="text-xl text-muted">
                        Stay informed with the latest trends, innovations, and thought leadership in technology
                    </p>
                </div>

                {/* Insights Grid */}
                {loading ? (
                    <div className="text-center text-muted">Loading insights...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {insights.map((insight) => (
                            <article
                                key={insight.id}
                                className="group bg-background border border-border rounded-2xl overflow-hidden hover:border-accent-500 hover:shadow-xl hover:shadow-accent-500/10 transition-all duration-300 hover:-translate-y-1"
                            >
                                {/* Image */}
                                <div className="h-48 bg-gradient-accent overflow-hidden">
                                    {insight.image_url ? (
                                        <img
                                            src={insight.image_url}
                                            alt={insight.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <div className="text-white text-6xl font-bold opacity-20">N</div>
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-6 space-y-4">
                                    {/* Category */}
                                    <div className="inline-block px-3 py-1 bg-accent-500/10 text-accent-500 text-xs font-semibold rounded-full">
                                        {insight.category || 'Technology'}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-bold line-clamp-2 group-hover:text-accent-500 transition-colors">
                                        {insight.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="text-muted text-sm line-clamp-3">
                                        {insight.excerpt}
                                    </p>

                                    {/* Meta Info */}
                                    <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-border">
                                        <div className="flex items-center space-x-1">
                                            <Calendar className="w-3 h-3" />
                                            <span>{formatDate(insight.published_at)}</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <Clock className="w-3 h-3" />
                                            <span>{insight.read_time || '5 min read'}</span>
                                        </div>
                                    </div>

                                    {/* Read More Link */}
                                    <a
                                        href="#"
                                        className="inline-flex items-center space-x-2 text-accent-500 font-semibold text-sm group-hover:gap-3 transition-all"
                                    >
                                        <span>Read More</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* View All Button */}
                <div className="text-center mt-12">
                    <a href="#" className="btn-secondary">
                        View All Insights
                    </a>
                </div>
            </div>
        </section>
    )
}

export default InsightsSection
