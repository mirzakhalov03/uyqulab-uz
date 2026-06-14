import type { ReactNode } from 'react'
import { Services } from './Services'
import { HowItWorks } from './HowItWorks'
import { WhyUs } from './WhyUs'
import { Pricing } from './Pricing'
import { Doctors } from './Doctors'
import { Faq } from './Faq'

/** Maps a section id (src/config/sections.ts) → its content component. */
export const sectionContent: Record<string, ReactNode> = {
  xizmatlar: <Services />,
  'qanday-ishlaydi': <HowItWorks />,
  afzalliklar: <WhyUs />,
  narxlar: <Pricing />,
  shifokorlar: <Doctors />,
  faq: <Faq />,
}
