import { Building2, Heart, Truck, Sprout, Zap, ShoppingCart } from 'lucide-react'
import { useEffect, useRef } from 'react'

const industries = [
    {
        icon: Building2,
        title: 'Manufacturing',
        description: 'Streamline production processes with intelligent automation and robotics solutions.'
    },
    {
        icon: Heart,
        title: 'Healthcare',
        description: 'Enhance patient care and operational efficiency with AI-powered healthcare solutions.'
    },
    {
        icon: Truck,
        title: 'Logistics & Supply Chain',
        description: 'Optimize logistics operations with smart warehouse automation and tracking systems.'
    },
    {
        icon: Sprout,
        title: 'Agriculture',
        description: 'Revolutionize farming with precision agriculture and automated harvesting systems.'
    },
    {
        icon: Zap,
        title: 'Energy & Utilities',
        description: 'Modernize energy infrastructure with IoT monitoring and predictive maintenance.'
    },
    {
        icon: ShoppingCart,
        title: 'Retail & E-Commerce',
        description: 'Transform retail experiences with automated inventory and customer analytics.'
    }
]

const IndustriesSection = () => {
    const sectionRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll('.animate-on-scroll').forEach((el, index) => {
                            setTimeout(() => {
                                el.classList.add('visible')
                            }, index * 100)
                        })
                    }
                })
            },
            { threshold: 0.1 }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <section id="industries" ref={sectionRef} className="section-padding bg-surface">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll">
                    <h2 className="mb-4">
                        Industries We <span className="text-gradient">Serve</span>
                    </h2>
                    <p className="text-xl text-muted">
                        Delivering specialized solutions across diverse sectors to drive innovation and growth
                    </p>
                </div>

                {/* Industries Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industries.map((industry, index) => (
                        <div
                            key={index}
                            className="group bg-background border border-border rounded-2xl p-8 hover:border-accent-500 hover:shadow-xl hover:shadow-accent-500/10 transition-all duration-300 hover:-translate-y-1 animate-on-scroll cursor-pointer"
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 bg-surfaceHighlight rounded-xl flex items-center justify-center mb-6 group-hover:bg-gradient-accent transition-all">
                                <industry.icon className="w-7 h-7 text-accent-500 group-hover:text-white transition-colors" />
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold mb-3 group-hover:text-accent-500 transition-colors">
                                {industry.title}
                            </h3>

                            {/* Description */}
                            <p className="text-muted">{industry.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default IndustriesSection
