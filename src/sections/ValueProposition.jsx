import { Lightbulb, Settings, Globe, Headphones } from 'lucide-react'
import { useEffect, useRef } from 'react'

const values = [
    {
        icon: Lightbulb,
        title: 'Innovation Led',
        description: 'We stay at the forefront of technology, constantly innovating to deliver cutting-edge solutions that give you a competitive advantage.'
    },
    {
        icon: Settings,
        title: 'Customized Solutions',
        description: 'Every business is unique. We tailor our solutions to meet your specific needs and challenges, ensuring maximum impact.'
    },
    {
        icon: Globe,
        title: 'Global Standards',
        description: 'Our solutions adhere to international quality standards and best practices, ensuring reliability and scalability.'
    },
    {
        icon: Headphones,
        title: '24/7 Support',
        description: 'Round-the-clock technical support and maintenance to keep your operations running smoothly without interruption.'
    }
]

const ValueProposition = () => {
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
        <section id="why-choose-us" ref={sectionRef} className="section-padding bg-background">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll">
                    <h2 className="mb-4">
                        Why Choose <span className="text-gradient">NAVROBOTEC</span>
                    </h2>
                    <p className="text-xl text-muted">
                        Partner with us for unparalleled expertise, innovation, and commitment to your success
                    </p>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, index) => (
                        <div
                            key={index}
                            className="text-center space-y-4 animate-on-scroll group"
                        >
                            {/* Icon */}
                            <div className="w-20 h-20 bg-gradient-accent rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-lg shadow-accent-500/20">
                                <value.icon className="w-10 h-10 text-white" />
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold">{value.title}</h3>

                            {/* Description */}
                            <p className="text-muted">{value.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ValueProposition
