import React from 'react';
import Link from 'next/link';
import HeroSection, { primaryButton } from '../components/home/HeroSection';
import ClientWork from '../components/home/ClientWork';
import ServicesSection, { SERVICES } from '../components/home/ServicesSection';
import AboutSection from '../components/home/AboutSection';
import FeaturedWork from '../components/home/FeaturedWork';
import LatestExperience from '../components/home/LatestExperience';
import { fetchFromApi } from '../lib/api';
import { PORTRAIT } from '../lib/images';
import { EMAIL } from '../lib/contact';
import Head from 'next/head';
import SEO from '../components/SEO';

const SITE = 'https://www.djdiptayan.in';
const jsonLd = (socials) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'Diptayan Jash', publisher: { '@id': `${SITE}/#person` } },
    {
      '@type': 'Person', '@id': `${SITE}/#person`, name: 'Diptayan Jash', url: SITE, image: PORTRAIT, email: EMAIL,
      jobTitle: 'Full-stack developer',
      worksFor: { '@type': 'Organization', name: 'Kalvium', url: 'https://kalvium.com' },
      address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
      knowsAbout: ['Full-stack web development', 'LLM integration', 'Retrieval-augmented generation', 'iOS development', 'Next.js', 'SwiftUI'],
      sameAs: socials.filter((s) => s.name !== 'resume').map((s) => s.url),
      makesOffer: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.text } })),
    },
  ],
});

export default function Home({ skills, projects, experiences, socials }) {
  return (
    <div>
      <SEO
        title="Diptayan Jash | Freelance Full-Stack & AI Developer, Bengaluru"
        description="Freelance full-stack developer in Bengaluru. I build websites, web apps, MVPs, iOS apps and LLM features. See my work and tell me about your project."
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(socials)) }} />
      </Head>
      <HeroSection hasClientWork={projects.some((p) => p.clientWork)} />
      <ClientWork projects={projects} />
      <ServicesSection />
      <FeaturedWork projects={projects} />
      <LatestExperience experiences={experiences} />
      <AboutSection />
      <h2 className="mb-3 font-serif text-2xl font-semibold">Tools I use</h2>
      <p className="max-w-3xl leading-relaxed text-stone-600 dark:text-stone-400">{skills.map((s) => s.name).join(', ')}</p>
      <section className="reveal mt-20 flex flex-col items-start gap-6 border-t border-stone-900/10 pt-16 dark:border-white/10">
        <h2 className="font-serif text-4xl font-semibold tracking-tight md:text-6xl">Have a project in mind?</h2>
        <Link href="/contact" className={primaryButton}>Start a project</Link>
      </section>
    </div>
  );
}

export async function getStaticProps() {
  // Fetch data from API - backend returns sorted data with featured items first
  const [skills, projects, experiences, socials] = await Promise.all([
    fetchFromApi('/skills'),
    fetchFromApi('/projects'),
    fetchFromApi('/experiences'),
    fetchFromApi('/socials')
  ]);

  return {
    props: {
      skills: skills || [],
      projects: projects || [],
      experiences: experiences || [],
      socials
    },
    revalidate: 60
  };
}