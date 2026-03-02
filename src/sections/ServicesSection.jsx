import { Bot, Cpu, Code, Package, Factory, ArrowRight } from 'lucide-react'
import { useEffect, useRef } from 'react'

const services = [
    {
        icon: Bot,
        title: 'Robotics Solutions',
        description: 'Advanced robotic systems designed to automate complex tasks and improve operational efficiency across industries.',
        features: ['Industrial Robots', 'Collaborative Robots', 'Mobile Robotics']
    },
    {
        icon: Cpu,
        title: 'AI & IoT Integration',
        description: 'Seamlessly integrate artificial intelligence and IoT technologies to create smart, connected ecosystems.',
        features: ['Machine Learning', 'Predictive Analytics', 'IoT Platforms']
    },
    {
        icon: Code,
        title: 'Custom Software Development',
        description: 'Tailored software solutions built to meet your unique business requirements and drive digital transformation.',
        features: ['Enterprise Applications', 'Cloud Solutions', 'API Development']
    },
    {
        icon: Package,
        title: 'Warehouse Automation',
        description: 'Optimize your warehouse operations with intelligent automation systems for inventory management and logistics.',
        features: ['AGV Systems', 'Inventory Management', 'Order Fulfillment']
    },
    {
        icon: Factory,
        title: 'Smart Factory Solutions',
        description: 'Transform your manufacturing facility into a smart factory with Industry 4.0 technologies and automation.',
        features: ['Production Monitoring', 'Quality Control', 'Predictive Maintenance']
    }
]

const ServicesSection = () => {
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
        <section id="services" ref={sectionRef} className="section-padding bg-background">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll">
                    <h2 className="mb-4">
                        What We <span className="text-gradient">Do</span>
                    </h2>
                    <p className="text-xl text-muted">
                        Comprehensive solutions powered by cutting-edge technology to transform your business operations
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group glass-effect rounded-2xl p-8 hover:shadow-2xl hover:shadow-accent-500/10 transition-all duration-300 hover:-translate-y-2 animate-on-scroll"
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 bg-gradient-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <service.icon className="w-8 h-8 text-white" />
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>

                            {/* Description */}
                            <p className="text-muted mb-6">{service.description}</p>

                            {/* Features */}
                            <ul className="space-y-2 mb-6">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center space-x-2 text-sm text-muted">
                                        <div className="w-1.5 h-1.5 bg-accent-500 rounded-full" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Learn More Link */}
                            <a
                                href="#contact"
                                className="inline-flex items-center space-x-2 text-accent-500 font-semibold group-hover:gap-3 transition-all"
                            >
                                <span>Learn More</span>
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ServicesSection
