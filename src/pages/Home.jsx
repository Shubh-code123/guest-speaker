import React from 'react'
import HeroSection from '../components/HeroSection'
import WhatSheDoes from '../components/WhatSheDoes'
import WhyInvite from '../components/WhyInvite'
import MiniCourses from '../components/MiniCourses'
import MiniEvents from '../components/MiniEvents'
import Testimonials from '../components/Testimonials'
import ImpactSection from '../components/ImpactSection'
import InviteCTA from '../components/InviteCTA'

function Home() {
  return (
    <div>
      <HeroSection/>
      <WhatSheDoes/>
      <WhyInvite/>
      <MiniCourses/>
      <MiniEvents/>
      <Testimonials/>
      <ImpactSection/>
      <InviteCTA/>
    </div>
  )
}

export default Home
