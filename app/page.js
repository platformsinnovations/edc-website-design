'use client'

import Header from '../components/Header'
import Card from '../components/Card'
import Button from '../components/Button'
import FAQ from '@/landingComponents/FAQ'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import OurServices from '@/components/OurServices'
import EdcDirectorSection from '@/landingComponents/EdcDirectorSection'
import LandingSlider from '@/landingComponents/LandingSlider'
import Footer from '@/landingComponents/Footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* HERO SECTION */}
      <section className="py-12 lg:py-36 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT CONTENT */}
            <div className="ml-16 space-y-6">
              {/* LATEST BADGE */}
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-[#F2F7F5] text-black">

                Latest
                <span className="w-2 h-2 bg-green-500 rounded-full mx-2"></span>
                WAEC 2025 Registrations ongoing, to close...
                <ChevronRight className="ml-2 h-4 w-4" />
              </div>

              <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Register for Exams & Check Results Online
              </h1>

              <p className="text-2xl font-light text-black leading-relaxed">
                Secure, fast and accessible for all students and schools in Abia State
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-1">
                <Button
                  text="Chech Result"
                  bgColor="bg-[#7AC52D]"
                  hoverBgColor="hover:bg-white"
                  hoverTextColor="hover:text-black"
                  iconPosition="right"
                  textColor="text-black"
                  link="/check-result"
                  border="border-[#7AC52D]"
                  rounded="rounded-full "
                  // icon={CiSearch}
                  size="lg"
                  className="md:w-1/4 mt-5"
                />

                <Button
                  text="Register for Exam"
                  bgColor="bg-white"
                  hoverBgColor="hover:bg-[#7AC52D]"
                  hoverTextColor="hover:text-white"
                  iconPosition="right"
                  textColor="text-black"
                  link="/auth/sign-in"
                  border="border-[#7AC52D]"
                  rounded="rounded-full "
                  // icon={CiSearch}
                  size="lg"
                  className="md:w-2/4 mt-5"
                />
              </div>

              {/* Official Badge */}
              <div className="flex items-center text-sm text-gray-600 pt-0">
                <div className="w-4 h-4 bg-green-500 rounded-full mr-2 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                Official Portal of EDCABI | Ministry of Education, Abia State
              </div>
            </div>

            {/* RIGHT CONTENT - svg Images */}
            <div className="md:ml-8 relative w-full h-full min-h-[300px]">
              <Image src="/heroImage2Asset.svg" alt="Hero 2 Asset" width={159.34} height={174.57} className="absolute -top-3 left-40 object-contain" style={{ transform: 'rotate(1.36deg)' }} />
              <Image src="/heroImage1.svg" alt="Hero 1" width={209.55} height={277.9} className="absolute top-12 left-8 object-contain" />
              <Image src="/heroImage1Asset.svg" alt="Hero 1 Asset" width={157.67} height={58.83} className="absolute bottom-10 left-14 object-contain" />
              <Image src="/heroImage2.svg" alt="Hero 2" width={167.85} height={153.15} className="absolute -top-6 right-44 object-contain" />
              <Image src="/heroImage3Asset.svg" alt="Hero 3 Asset" width={186.76} height={187.02} className="absolute -bottom-28 right-24 object-contain -translate-y-1/2" />
              <Image src="/heroImage3.svg" alt="Hero 3" width={180.05} height={206.91} className="absolute bottom-4 right-[88px] object-contain -translate-x-1/2" />
            </div>
          </div>
        </div>
      </section>

      <OurServices />
      <EdcDirectorSection /> 
      <LandingSlider />
      <FAQ />
      <Footer />
    </div>
  )
}