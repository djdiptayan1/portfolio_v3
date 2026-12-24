import React from 'react';
import { useTheme } from '../context/ThemeContext';
import HeroSection from '../components/home/HeroSection';
import ClientWork, { CLIENTS } from '../components/home/ClientWork';
import ServicesSection, { SERVICES } from '../components/home/ServicesSection';
import AboutSection from '../components/home/AboutSection';
import FeaturedWork from '../components/home/FeaturedWork';
import LatestExperience from '../components/home/LatestExperience';
import { fetchFromApi } from '../lib/api';
import { EMAIL } from '../lib/contact';
import Head from 'next/head';
import SEO from '../components/SEO';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Diptayan Jash',
  url: 'https://www.djdiptayan.in',
  image: 'https://www.djdiptayan.in/og.jpg',
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
  founder: { '@type': 'Person', name: 'Diptayan Jash', jobTitle: 'Full-stack developer' },
  makesOffer: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.text } })),
};

export default function Home({ skills, projects, experiences, resumeUrl }) {
  const { darkMode } = useTheme();
  const otherProjects = projects.filter((p) => !CLIENTS.some((c) => c.slug === p.slug));

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <SEO
        title="Freelance Full-Stack Developer in Bengaluru"
        description="Diptayan Jash builds business websites, web apps, MVPs and iOS apps. Freelance full-stack developer based in Bengaluru."
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </Head>
      <HeroSection resumeUrl={resumeUrl} />
      <ClientWork projects={projects} />
      <ServicesSection />
      <FeaturedWork projects={otherProjects} />
      <LatestExperience experiences={experiences} />
      <AboutSection />
      <p className={`pb-8 text-sm leading-relaxed ${darkMode ? 'text-stone-400' : 'text-stone-600'}`}>
        <strong>Tools I use:</strong> {skills.map((s) => s.name).join(', ')}
      </p>
      <div className={`w-full h-px ${darkMode ? 'bg-white/10' : 'bg-stone-200'}`}></div>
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

  // Extract resume URL from socials
  const resumeSocial = socials.find(s => s.name?.toLowerCase() === 'resume');
  const resumeUrl = resumeSocial?.url;

  return {
    props: {
      skills: skills || [],
      projects: projects || [],
      experiences: experiences || [],
      resumeUrl
    },
    revalidate: 60
  };
}