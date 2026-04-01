// src/app/page.tsx
'use client'

import Hero from '@/components/home/Hero'
import ServicesOverview from '@/components/home/ServicesOverview'
import AboutPreview from '@/components/home/AboutPreview'
import CaseStudiesPreview from '@/components/home/CaseStudiesPreview'
import BlogPreview from '@/components/home/BlogPreview'
import ContactCTA from '@/components/home/ContactCTA'

export default function Home() {
  return (
      <>
        <Hero />
        <ServicesOverview />
        <AboutPreview />
        <CaseStudiesPreview />
        <BlogPreview />
        <ContactCTA />
      </>
  )
}