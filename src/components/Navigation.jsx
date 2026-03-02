import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown, Moon, Sun } from 'lucide-react'

const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isDarkMode, setIsDarkMode] = useState(true)
    const [activeDropdown, setActiveDropdown] = useState(null)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode)
        document.documentElement.classList.toggle('dark')
    }

    const services = [
        'Robotics Solutions',
        'AI & IoT Integration',
        'Custom Software Development',
        'Warehouse Automation',
        'Smart Factory Solutions'
    ]

    const industries = [
        'Manufacturing',
        'Healthcare',
        'Logistics & Supply Chain',
        'Agriculture',
        'Energy & Utilities',
        'Retail & E-Commerce'
    ]

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-surface/95 backdrop-blur-lg shadow-lg border-b border-border'
                    : 'bg-transparent'
                }`}
        >
            <div className="container-custom">
                <div className="flex items-center justify-between h-20 px-6">
                    {/* Logo */}
                    <a href="#home" className="flex items-center space-x-2 group">
                        <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                            <span className="text-white font-bold text-xl">N</span>
                        </div>
                        <span className="text-2xl font-bold">NAVROBOTEC</span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        <a href="#home" className="text-primary hover:text-accent-500 font-medium transition-colors">
                            Home
                        </a>

                        {/* Services Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setActiveDropdown('services')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className="flex items-center space-x-1 text-primary hover:text-accent-500 font-medium transition-colors">
                                <span>Services</span>
                                <ChevronDown className="w-4 h-4" />
                            </button>
                            {activeDropdown === 'services' && (
                                <div className="absolute top-full left-0 mt-2 w-64 glass-effect rounded-lg shadow-xl py-2 animate-fade-in">
                                    {services.map((service, index) => (
                                        <a
                                            key={index}
                                            href={`#services`}
                                            className="block px-4 py-2 text-primary hover:bg-surfaceHighlight hover:text-accent-500 transition-colors"
                                        >
                                            {service}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Industries Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setActiveDropdown('industries')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className="flex items-center space-x-1 text-primary hover:text-accent-500 font-medium transition-colors">
                                <span>Industries</span>
                                <ChevronDown className="w-4 h-4" />
                            </button>
                            {activeDropdown === 'industries' && (
                                <div className="absolute top-full left-0 mt-2 w-64 glass-effect rounded-lg shadow-xl py-2 animate-fade-in">
                                    {industries.map((industry, index) => (
                                        <a
                                            key={index}
                                            href={`#industries`}
                                            className="block px-4 py-2 text-primary hover:bg-surfaceHighlight hover:text-accent-500 transition-colors"
                                        >
                                            {industry}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        <a href="#case-studies" className="text-primary hover:text-accent-500 font-medium transition-colors">
                            Case Studies
                        </a>
                        <a href="#insights" className="text-primary hover:text-accent-500 font-medium transition-colors">
                            Insights
                        </a>
                        <a href="#contact" className="text-primary hover:text-accent-500 font-medium transition-colors">
                            Contact
                        </a>

                        {/* Dark Mode Toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-lg hover:bg-surfaceHighlight transition-colors"
                            aria-label="Toggle dark mode"
                        >
                            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {/* CTA Button */}
                        <a href="#contact" className="btn-primary">
                            Talk to an Expert
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden p-2 rounded-lg hover:bg-surfaceHighlight transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden glass-effect border-t border-border animate-fade-in">
                        <div className="px-6 py-4 space-y-4">
                            <a
                                href="#home"
                                className="block text-primary hover:text-accent-500 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Home
                            </a>
                            <a
                                href="#services"
                                className="block text-primary hover:text-accent-500 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Services
                            </a>
                            <a
                                href="#industries"
                                className="block text-primary hover:text-accent-500 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Industries
                            </a>
                            <a
                                href="#case-studies"
                                className="block text-primary hover:text-accent-500 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Case Studies
                            </a>
                            <a
                                href="#insights"
                                className="block text-primary hover:text-accent-500 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Insights
                            </a>
                            <a
                                href="#contact"
                                className="block text-primary hover:text-accent-500 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Contact
                            </a>
                            <button
                                onClick={toggleDarkMode}
                                className="flex items-center space-x-2 text-primary hover:text-accent-500 font-medium transition-colors"
                            >
                                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                                <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                            </button>
                            <a href="#contact" className="block btn-primary text-center" onClick={() => setIsMobileMenuOpen(false)}>
                                Talk to an Expert
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}

export default Navigation