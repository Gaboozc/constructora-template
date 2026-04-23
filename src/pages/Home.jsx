// Home page de la constructora
import { motion } from "framer-motion"
import { pageTransition } from "../styles/animations"
import { Hero, FeaturedProjects, ServicesPreview, QuoteCTA } from "../components/sections/Sections"

export const Home = () => (
  <motion.main initial="initial" animate="animate" exit="exit" variants={pageTransition}>
    <Hero />
    <FeaturedProjects />
    <ServicesPreview />
    <QuoteCTA />
  </motion.main>
)
export default Home
