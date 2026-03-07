import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import LaboratoriosAliados from './components/LaboratoriosAliados'
import Advantages from './components/Advantages'
import Routes from './components/Routes'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <LaboratoriosAliados />
        <Advantages />
        <Routes />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
