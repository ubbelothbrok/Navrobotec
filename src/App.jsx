import Navigation from './components/Navigation'
import Hero from './components/Hero'
import ServicesSection from './sections/ServicesSection'
import IndustriesSection from './sections/IndustriesSection'
import ValueProposition from './sections/ValueProposition'
import ProcessSection from './sections/ProcessSection'
import InsightsSection from './sections/InsightsSection'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            <Navigation />
            <main>
                <Hero />
                <ServicesSection />
                <IndustriesSection />
                <ValueProposition />
                <ProcessSection />
                <InsightsSection />
                <ContactForm />
            </main>
            <Footer />
        </div>
    )
}

export default App
