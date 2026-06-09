import Seo from '../components/Seo'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import TrustStrip from '../components/TrustStrip'
import Problem from '../components/Problem'
import Demo from '../components/Demo'
import MeetMia from '../components/MeetMia'
import Campaigns from '../components/Campaigns'
import HowItWorks from '../components/HowItWorks'
import Features from '../components/Features'
import Differentiation from '../components/Differentiation'
import Maturity from '../components/Maturity'
import Giants from '../components/Giants'
import FinalCta from '../components/FinalCta'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Seo />
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Problem />
        <Demo />
        <MeetMia />
        <Campaigns />
        <HowItWorks />
        <Features />
        <Differentiation />
        <Maturity />
        <Giants />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
