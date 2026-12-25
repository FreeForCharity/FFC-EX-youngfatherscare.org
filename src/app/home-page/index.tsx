import React from 'react'
import TheFreeForCharityTeam from '@/components/home-page/TheFreeForCharityTeam'
import { charityName, mailtoHref, siteConfig } from '@/lib/site.config'

// Every statement on this page comes from one of three places:
//  - the mission in the charity's own application for this website,
//  - its California Secretary of State filing, or
//  - its IRS 501(c)(3) listing.
// Programs, people, results and photos are left out until the charity sends them.

const groups = [
  {
    title: 'Young fathers',
    text: 'Support and guidance for young men who are already raising a child.',
  },
  {
    title: 'Fathers-to-be',
    text: 'Support and guidance for young men who are preparing to become a father.',
  },
  {
    title: 'Men without a father figure',
    text: 'A particular focus on young men who lack a positive father figure of their own.',
  },
]

const facts = [
  { label: 'Legal name', value: charityName },
  { label: 'Type', value: 'California nonprofit public benefit corporation, formed July 2024' },
  { label: 'Tax status', value: '501(c)(3) public charity, recognized by the IRS in July 2024' },
  { label: 'EIN', value: siteConfig.ein },
  { label: 'Based in', value: 'San Francisco, California' },
]

const HomePage = () => (
  <div className="lato-font pt-[80px] text-[#1d2b38]">
    <section id="hero" className="bg-[#16324a] text-white">
      <div className="mx-auto grid max-w-[1080px] items-center gap-10 px-6 py-16 md:grid-cols-[3fr_2fr] md:py-24">
        <div>
          <p className="mb-4 text-[16px] font-bold tracking-wide text-[#f5c045]">
            {siteConfig.name}
          </p>
          <h1 className="text-[36px] font-bold leading-[1.15] md:text-[50px]">
            Support and guidance for young fathers in the Bay Area
          </h1>
          <p className="mt-6 max-w-[560px] text-[19px] leading-[1.6] text-[#dce6ee]">
            We are a San Francisco nonprofit for current and prospective young fathers, particularly
            those who lack positive father figures.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#get-involved"
              className="rounded-full bg-[#f5c045] px-7 py-3 text-[17px] font-bold text-[#16324a] hover:bg-white"
            >
              Get in touch
            </a>
            <a
              href="#mission"
              className="rounded-full border-2 border-white px-7 py-3 text-[17px] font-bold text-white hover:bg-white hover:text-[#16324a]"
            >
              Our mission
            </a>
          </div>
        </div>
        <svg viewBox="0 0 320 280" aria-hidden="true" className="mx-auto w-full max-w-[320px]">
          <circle cx="160" cy="140" r="132" fill="#1f4664" />
          <circle cx="128" cy="92" r="32" fill="#f5c045" />
          <path d="M72 236v-46a56 56 0 0 1 112 0v46z" fill="#f5c045" />
          <circle cx="214" cy="150" r="22" fill="#ffffff" />
          <path d="M178 236v-24a36 36 0 0 1 72 0v24z" fill="#ffffff" />
        </svg>
      </div>
    </section>

    <section id="mission" className="scroll-mt-[80px] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-[820px]">
        <h2 className="mb-6 text-[32px] font-bold md:text-[38px]">Our mission</h2>
        <p className="border-l-4 border-[#f5c045] pl-6 text-[20px] leading-[1.7] md:text-[22px]">
          {siteConfig.mission}
        </p>
      </div>
    </section>

    <section id="who-we-support" className="scroll-mt-[80px] bg-[#f3f6f8] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-[1080px]">
        <h2 className="mb-10 text-[32px] font-bold md:text-[38px]">Who we support</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {groups.map((group) => (
            <li
              key={group.title}
              className="rounded-[16px] border-t-4 border-[#2a6682] bg-white p-7 shadow-sm"
            >
              <h3 className="mb-3 text-[22px] font-bold">{group.title}</h3>
              <p className="text-[17px] leading-[1.6]">{group.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <TheFreeForCharityTeam />

    <section id="about" className="scroll-mt-[80px] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-[820px]">
        <h2 className="mb-8 text-[32px] font-bold md:text-[38px]">About the organization</h2>
        <dl className="divide-y divide-[#d5dde3] border-y border-[#d5dde3]">
          {facts.map((fact) => (
            <div key={fact.label} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr]">
              <dt className="text-[17px] font-bold">{fact.label}</dt>
              <dd className="text-[17px] leading-[1.6]">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[17px]">
          <a
            href={siteConfig.guidestar.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#1c5673] underline"
          >
            See our profile on Candid
          </a>
        </p>
      </div>
    </section>

    <section
      id="get-involved"
      className="scroll-mt-[80px] bg-[#16324a] px-6 py-16 text-white md:py-20"
    >
      <div className="mx-auto max-w-[820px] text-center">
        <h2 className="mb-5 text-[32px] font-bold md:text-[38px]">Get in touch</h2>
        <p className="text-[19px] leading-[1.6] text-[#dce6ee]">
          Are you a young father, or about to become one? Would you like to volunteer or give?
          Please write to us.
        </p>
        <a
          href={mailtoHref('Young Fathers Care')}
          className="mt-8 inline-block rounded-full bg-[#f5c045] px-8 py-3 text-[18px] font-bold text-[#16324a] hover:bg-white"
        >
          Email us
        </a>
        <p className="mt-6 text-[15px] text-[#dce6ee]">
          Messages go to {siteConfig.supportedBy.name}, which provides this website for{' '}
          {siteConfig.name}.
        </p>
      </div>
    </section>
  </div>
)

export default HomePage
