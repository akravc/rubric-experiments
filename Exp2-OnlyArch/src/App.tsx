import { Layout } from './components/layout/Layout'
import { HeroSection } from './components/sections/HeroSection'
import { ResearchSection } from './components/sections/ResearchSection'
import { PublicationsSection } from './components/sections/PublicationsSection'
import { CVSection } from './components/sections/CVSection'
import { ContactSection } from './components/sections/ContactSection'

function App() {
  return (
    <Layout>
      <HeroSection />
      <ResearchSection />
      <PublicationsSection />
      <CVSection />
      <ContactSection />
    </Layout>
  )
}

export default App
