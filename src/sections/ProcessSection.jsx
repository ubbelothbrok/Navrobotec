import { Search, Palette, Code2, Rocket } from 'lucide-react'
import { useEffect, useRef } from 'react'

const steps = [
    {
        number: '01',
        icon: Search,
        title: 'Discovery & Analysis',
        description: 'We begin by understanding your business challenges, goals, and requirements through comprehensive analysis and stakeholder engagement.'
    },
    {
        number: '02',
        icon: Palette,
        title: 'Design & Architecture',
        description: 'Our experts design tailored solutions with detailed architecture planning, ensuring scalability and alignment with your objectives.'
    },
    {
        number: '03',
        icon: Code2,
        title: 'Development & Testing',
        description: 'Agile development with rigorous testing at every stage to ensure quality, reliability, and performance of the solution.'
    },
    {
        number: '04',
        icon: Rocket,
        title: 'Deployment & Support',
        description: 'Seamless deployment with comprehensive training and ongoing support to ensure successful adoption and continuous improvement.'
    }
]

const ProcessSection = () => {
    const sectionRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll('.animate-on-scroll').forEach((el, index) => {
                            setTimeout(() => {
                                el.classList.add('visible')
                            }, index * 150)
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
        <section id="process" ref={sectionRef} className="section-padding bg-surface">
            <div className="container-custom">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll">
                    <h2 className="mb-4">
                        How We <span className="text-gradient">Work</span>
                    </h2>
                    <p className="text-xl text-muted">
                        A proven methodology that ensures successful delivery and maximum value
                    </p>
                </div>

                {/* Process Steps */}
                <div className="relative">
                    {/* Connection Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-accent transform -translate-y-1/2 -z-10" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="relative animate-on-scroll"
                            >
                                {/* Step Card */}
                                <div className="bg-background border border-border rounded-2xl p-6 hover:border-accent-500 hover:shadow-xl hover:shadow-accent-500/10 transition-all duration-300 group">
                                    {/* Number Badge */}
                                    <div className="absolute -top-4 left-6 w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center shadow-lg">
                                        <span className="text-white font-bold text-lg">{step.number}</span>
                                    </div>

                                    {/* Icon */}
                                    <div className="w-14 h-14 bg-surfaceHighlight rounded-xl flex items-center justify-center mb-4 mt-6 group-hover:bg-gradient-accent transition-all">
                                        <step.icon className="w-7 h-7 text-accent-500 group-hover:text-white transition-colors" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>

                                    {/* Description */}
                                    <p className="text-muted text-sm">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProcessSection
