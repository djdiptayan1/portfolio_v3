import React from 'react';
import Link from 'next/link';
import HeroSection, { primaryButton } from '../components/home/HeroSection';
import ClientWork, { CLIENTS } from '../components/home/ClientWork';
import ServicesSection, { SERVICES } from '../components/home/ServicesSection';
import AboutSection from '../components/home/AboutSection';
import FeaturedWork from '../components/home/FeaturedWork';
import LatestExperience from '../components/home/LatestExperience';
import { fetchFromApi } from '../lib/api';
import { PORTRAIT } from '../lib/images';
import { EMAIL } from '../lib/contact';
import Head from 'next/head';
import SEO from '../components/SEO';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Diptayan Jash',
  url: 'https://www.djdiptayan.in',
  image: PORTRAIT,
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
  founder: { '@type': 'Person', name: 'Diptayan Jash', jobTitle: 'Full-stack developer' },
  makesOffer: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.text } })),
};

export default function Home({ skills, projects, experiences }) {
  return (
    <div>
      <SEO
        title="Freelance Full-Stack Developer in Bengaluru"
        description="Diptayan Jash builds business websites, web apps, MVPs and iOS apps. Freelance full-stack developer based in Bengaluru."
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </Head>
      <HeroSection />
      <div aria-hidden="true" className="relative left-1/2 w-screen -translate-x-1/2 overflow-clip border-y border-stone-900/10 py-6 dark:border-white/10">
        <p className="band w-max whitespace-nowrap font-serif text-5xl font-semibold italic md:text-7xl">
          {Array(3).fill(SERVICES.map((s) => s.title)).flat().map((title, i) => (
            <span key={i}>{title}<span className="mx-6 not-italic text-accent dark:text-accent-light">✳</span></span>
          ))}
        </p>
      </div>
      <ClientWork projects={projects} />
      <ServicesSection />
      <FeaturedWork projects={projects} />
      <LatestExperience experiences={experiences} />
      <AboutSection />
      <p className="max-w-3xl leading-relaxed text-stone-600 dark:text-stone-400">
        <strong className="text-stone-900 dark:text-stone-100">Tools I use:</strong> {skills.map((s) => s.name).join(', ')}
      </p>
      <section className="reveal mt-20 flex flex-col items-start gap-6 border-t border-stone-900/10 pt-16 dark:border-white/10">
        <h2 className="font-serif text-4xl font-semibold tracking-tight md:text-6xl">Have a project in mind?</h2>
        <Link href="/contact" className={primaryButton}>Start a project</Link>
      </section>
    </div>
  );
}

export async function getStaticProps() {
  // Fetch data from API - backend returns sorted data with featured items first
  const [skills, projects, experiences] = await Promise.all([
    fetchFromApi('/skills'),
    fetchFromApi('/projects'),
    fetchFromApi('/experiences')
  ]);

  return {
    props: {
      skills: skills || [],
      projects: projects || [],
      experiences: experiences || []
    },
    revalidate: 60
  };
}