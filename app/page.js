import portfolio from '@/data/portfolio.json'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Education from '@/components/Education'
import Blog from '@/components/Blog'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Page() {
  const { personal, hero, socials, about, skills, experience, projects, education, blog } =
    portfolio
 
  return (
    <>
      <Navbar name={personal.name.toUpperCase()} />
      <main>
        <Hero data={hero} personal={personal} socials={socials} />
        <About data={about} />
        <Skills data={skills} />
        <Experience data={experience} />
        <Projects data={projects} />
        <Education data={education} />
        <Blog data={blog} />
        <Contact personal={personal} socials={socials} />
      </main>
      <Footer personal={personal} socials={socials} />
    </>
  )
}
