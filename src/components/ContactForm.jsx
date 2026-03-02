import { useState } from 'react'
import { Mail, User, Building, MessageSquare, Send } from 'lucide-react'
import { submitContactForm } from '../lib/supabase'

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState(null)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus(null)

        try {
            await submitContactForm({
                ...formData,
                submitted_at: new Date().toISOString()
            })
            setSubmitStatus('success')
            setFormData({ name: '', email: '', company: '', message: '' })
        } catch (error) {
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section id="contact" className="section-padding bg-background">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="mb-4">
                            Let's Start <span className="text-gradient">Engineering Impact</span> Together
                        </h2>
                        <p className="text-xl text-muted">
                            Ready to transform your business? Get in touch with our experts today.
                        </p>
                    </div>

                    {/* Contact Form */}
                    <form onSubmit={handleSubmit} className="glass-effect rounded-2xl p-8 md:p-12 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Name */}
                            <div className="space-y-2">
                                <label htmlFor="name" className="flex items-center space-x-2 text-sm font-medium">
                                    <User className="w-4 h-4 text-accent-500" />
                                    <span>Full Name *</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-surfaceHighlight border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-primary transition-all"
                                    placeholder="John Doe"
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label htmlFor="email" className="flex items-center space-x-2 text-sm font-medium">
                                    <Mail className="w-4 h-4 text-accent-500" />
                                    <span>Email Address *</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-surfaceHighlight border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-primary transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        {/* Company */}
                        <div className="space-y-2">
                            <label htmlFor="company" className="flex items-center space-x-2 text-sm font-medium">
                                <Building className="w-4 h-4 text-accent-500" />
                                <span>Company Name</span>
                            </label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-surfaceHighlight border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-primary transition-all"
                                placeholder="Your Company"
                            />
                        </div>

                        {/* Message */}
                        <div className="space-y-2">
                            <label htmlFor="message" className="flex items-center space-x-2 text-sm font-medium">
                                <MessageSquare className="w-4 h-4 text-accent-500" />
                                <span>Message *</span>
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="6"
                                className="w-full px-4 py-3 bg-surfaceHighlight border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-primary transition-all resize-none"
                                placeholder="Tell us about your project..."
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <span>Sending...</span>
                            ) : (
                                <>
                                    <span>Send Message</span>
                                    <Send className="w-5 h-5" />
                                </>
                            )}
                        </button>

                        {/* Status Messages */}
                        {submitStatus === 'success' && (
                            <div className="p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-500 text-center">
                                Thank you! We'll get back to you soon.
                            </div>
                        )}
                        {submitStatus === 'error' && (
                            <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-center">
                                Something went wrong. Please try again.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default ContactForm
