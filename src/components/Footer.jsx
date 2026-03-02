import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { subscribeNewsletter } from '../lib/supabase'

const Footer = () => {
    const [email, setEmail] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [message, setMessage] = useState('')

    const handleNewsletterSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setMessage('')

        try {
            await subscribeNewsletter(email)
            setMessage('Thank you for subscribing!')
            setEmail('')
        } catch (error) {
            setMessage('Subscription failed. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <footer className="bg-surface border-t border-border">
            <div className="container-custom px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">N</span>
                            </div>
                            <span className="text-2xl font-bold">NAVROBOTEC</span>
                        </div>
                        <p className="text-muted">
                            Leading the future of intelligent automation with cutting-edge AI, IoT, and Robotics solutions.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 rounded-lg bg-surfaceHighlight hover:bg-accent-500 hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-lg bg-surfaceHighlight hover:bg-accent-500 hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-lg bg-surfaceHighlight hover:bg-accent-500 hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-lg bg-surfaceHighlight hover:bg-accent-500 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links - Services */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Services</h3>
                        <ul className="space-y-2">
                            <li><a href="#services" className="text-muted hover:text-accent-500 transition-colors">Robotics Solutions</a></li>
                            <li><a href="#services" className="text-muted hover:text-accent-500 transition-colors">AI & IoT Integration</a></li>
                            <li><a href="#services" className="text-muted hover:text-accent-500 transition-colors">Custom Software</a></li>
                            <li><a href="#services" className="text-muted hover:text-accent-500 transition-colors">Warehouse Automation</a></li>
                            <li><a href="#services" className="text-muted hover:text-accent-500 transition-colors">Smart Factory</a></li>
                        </ul>
                    </div>

                    {/* Quick Links - Industries */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Industries</h3>
                        <ul className="space-y-2">
                            <li><a href="#industries" className="text-muted hover:text-accent-500 transition-colors">Manufacturing</a></li>
                            <li><a href="#industries" className="text-muted hover:text-accent-500 transition-colors">Healthcare</a></li>
                            <li><a href="#industries" className="text-muted hover:text-accent-500 transition-colors">Logistics</a></li>
                            <li><a href="#industries" className="text-muted hover:text-accent-500 transition-colors">Agriculture</a></li>
                            <li><a href="#industries" className="text-muted hover:text-accent-500 transition-colors">Energy & Utilities</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Stay Updated</h3>
                        <p className="text-muted text-sm">Subscribe to our newsletter for the latest insights and updates.</p>
                        <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                            <div className="flex">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email"
                                    required
                                    className="flex-1 px-4 py-2 bg-surfaceHighlight border border-border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-primary"
                                />
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-4 py-2 bg-gradient-accent text-white rounded-r-lg hover:shadow-lg transition-all disabled:opacity-50"
                                >
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                            {message && <p className="text-sm text-accent-500">{message}</p>}
                        </form>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-border">
                    <div className="flex items-center space-x-3">
                        <Mail className="w-5 h-5 text-accent-500" />
                        <div>
                            <div className="text-sm text-muted">Email</div>
                            <a href="mailto:info@navrobotec.com" className="hover:text-accent-500 transition-colors">info@navrobotec.com</a>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-accent-500" />
                        <div>
                            <div className="text-sm text-muted">Phone</div>
                            <a href="tel:+1234567890" className="hover:text-accent-500 transition-colors">+1 (234) 567-890</a>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-accent-500" />
                        <div>
                            <div className="text-sm text-muted">Location</div>
                            <span>Global Operations</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-muted text-sm">
                        © {new Date().getFullYear()} NAVROBOTEC. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-sm">
                        <a href="#" className="text-muted hover:text-accent-500 transition-colors">Privacy Policy</a>
                        <a href="#" className="text-muted hover:text-accent-500 transition-colors">Terms of Service</a>
                        <a href="#" className="text-muted hover:text-accent-500 transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
