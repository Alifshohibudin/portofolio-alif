import NavBar from "./components/NavBar"
import Experience from "./sections/Experience"
import Hero from "./sections/hero"
import ShowcaseSection from "./sections/ShowcaseSection"
import Skills from "./sections/Skills"
import Testimonials from "./sections/Testimonials"

const App = () => {
  return (
    <>
        <NavBar/>
        <Hero />
        <ShowcaseSection/>
        <Experience/>
        <Skills/>
        <Testimonials/>
        
    </>
  )
}

export default App