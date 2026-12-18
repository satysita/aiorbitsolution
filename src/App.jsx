
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import ValueHighlights from './components/ValueHighlights'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import Portfolio from './components/Portfolio'
import './App.css'
import Process from './components/Process'
import Pricing from  './components/Pricing'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <Hero />
      <ValueHighlights />
     
      <Services />
       <About />
      <WhyChooseUs />
      <Portfolio />   
      <Process />
      <Pricing />
     <FAQ />
<Contact />
<Footer />
    </>   
  )
}

export default App