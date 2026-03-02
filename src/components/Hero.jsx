import { ArrowRight, ChevronDown } from 'lucide-react'
import { useEffect, useRef } from 'react'

const Hero = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

        const particles = []
        const particleCount = 50

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width
                this.y = Math.random() * canvas.height
                this.vx = (Math.random() - 0.5) * 0.5
                this.vy = (Math.random() - 0.5) * 0.5
                this.radius = Math.random() * 2
            }

            update() {
                this.x += this.vx
                this.y += this.vy

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1
            }

            draw() {
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
                ctx.fillStyle = 'rgba(59, 130, 246, 0.5)'
                ctx.fill()
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle())
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            particles.forEach((particle, i) => {
                particle.update()
                particle.draw()

                // Draw connections
                particles.slice(i + 1).forEach(otherParticle => {
                    const dx = particle.x - otherParticle.x
                    const dy = particle.y - otherParticle.y
                    const distance = Math.sqrt(dx * dx + dy * dy)

                    if (distance < 150) {
                        ctx.beginPath()
                        ctx.strokeStyle = `rgba(59, 130, 246, ${0.2 * (1 - distance / 150)})`
                        ctx.lineWidth = 1
                        ctx.moveTo(particle.x, particle.y)
                        ctx.lineTo(otherParticle.x, otherParticle.y)
                        ctx.stroke()
                    }
                })
            })

            requestAnimationFrame(animate)
        }

        animate()

        const handleResize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
            {/* Animated Background */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0" />

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 grid-pattern opacity-20 z-0" />

            {/* Content */}
            <div className="relative z-10 container-custom px-6 text-center">
                <div className="max-w-5xl mx-auto space-y-8">
                    {/* Badge */}
                    <div className="inline-flex items-center space-x-2 glass-effect px-4 py-2 rounded-full animate-fade-in">
                        <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium text-muted">Leading Innovation in AI, IoT & Robotics</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Transforming Industries Through{' '}
                        <span className="text-gradient">AI, IoT & Robotics</span> Innovation
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl text-muted max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        Pioneering intelligent automation and autonomous systems for a smarter future.
                        We deliver cutting-edge solutions that transform how industries operate.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <a href="#services" className="btn-primary flex items-center space-x-2 group">
                            <span>Explore Solutions</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#contact" className="btn-secondary">
                            Schedule a Demo
                        </a>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <div className="space-y-2">
                            <div className="text-4xl font-bold text-gradient">500+</div>
                            <div className="text-sm text-muted">Projects Delivered</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl font-bold text-gradient">50+</div>
                            <div className="text-sm text-muted">Industry Partners</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl font-bold text-gradient">15+</div>
                            <div className="text-sm text-muted">Years Experience</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl font-bold text-gradient">98%</div>
                            <div className="text-sm text-muted">Client Satisfaction</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <a href="#services" className="flex flex-col items-center space-y-2 text-muted hover:text-accent-500 transition-colors">
                    <span className="text-sm">Scroll to explore</span>
                    <ChevronDown className="w-6 h-6" />
                </a>
            </div>
        </section>
    )
}

export default Hero
