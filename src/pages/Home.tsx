import Seo from '../components/Seo'
import SiteNav from '../components/sections/SiteNav'
import Hero from '../components/sections/hero'
import ConnectsStrip from '../components/sections/ConnectsStrip'
import Problem from '../components/sections/Problem'
import DashboardShowcase from '../components/sections/DashboardShowcase'
import MeetMia from '../components/sections/MeetMia'
import TurnsComplexity from '../components/sections/TurnsComplexity'
import HowItWorks from '../components/sections/HowItWorks'
import Capabilities from '../components/sections/Capabilities'
import WhyMia from '../components/sections/WhyMia'
import DataMaturity from '../components/sections/DataMaturity'
import Giants from '../components/sections/Giants'
import FinalCta from '../components/sections/FinalCta'
import SiteFooter from '../components/sections/footer'

// Faithful wireframe reconstruction of the Figma "Page" frame (Playground),
// built on the Three Acts token system + Mia brand fonts. Sections appear in
// the same top-to-bottom order as the frame.
export default function Home() {
  return (
    <>
      <Seo />
      <SiteNav />
      <main>
        <Hero />
        <ConnectsStrip />
        <Problem />
        <DashboardShowcase />
        <MeetMia />
        <TurnsComplexity />
        <HowItWorks />
        <Capabilities />
        <WhyMia />
        <DataMaturity />
        <Giants />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
