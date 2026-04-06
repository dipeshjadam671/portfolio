import React from 'react'

import HeroSection from '../sections/HeroSection'
import AboutSection from '../sections/AboutSection'
import ProjectSection from '../sections/ProjectSection'
import SkillSection from '@/sections/SkillSection'
import ContactForm from '@/components/ContactForm'
function page() {
  return (
    <div>
      <HeroSection/>
      <AboutSection/>
      <ProjectSection/>
      <SkillSection/>
      <ContactForm/>
    </div>
  )
}

export default page