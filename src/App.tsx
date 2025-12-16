import { Layout } from "./components/layout"
import { Hero } from "./components/sections/hero"
import { Brands } from "./components/sections/brands"
import {Services} from "./components/sections/Services"
import { AboutUs } from "./components/sections/AboutUs"
import { Pricing } from "./components/sections/Pricing"
import { CTA } from "./components/sections/CallToAction"
function App() {
 return (<Layout title="myapp">
    <Hero />
    <Brands />
    <Services/>
    <AboutUs />
    <Pricing/>
    <CTA />

 </Layout>
 )
}

export default App
