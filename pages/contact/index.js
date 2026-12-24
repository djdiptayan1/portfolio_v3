import React, { useState } from 'react';
import { primaryButton, secondaryButton } from '../../components/home/HeroSection';
import { API_BASE, fetchFromApi } from '../../lib/api';
import { EMAIL, whatsappUrl } from '../../lib/contact';
import SEO from '../../components/SEO';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setError('');
        try {
            const res = await fetch(`${API_BASE}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.message || 'Failed to send message');
            }
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (err) {
            setError(err.message || 'Something went wrong. Please try again.');
            setStatus('error');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const field = 'w-full rounded-lg border border-stone-500 bg-transparent px-4 dark:border-stone-400';
    const label = 'mb-2 block text-sm font-medium';

    return (
        <div className="grid gap-12 pb-16 pt-12 md:pt-20 lg:grid-cols-12">
            <SEO title="Hire a Freelance Developer in Bengaluru | Diptayan Jash" description="Need a website, web app, iOS app or AI feature? Tell me what you need and when. Message Diptayan Jash, a freelance developer in Bengaluru." />
            <div className="lg:col-span-5">
                <h1 className="away mb-6 font-serif text-5xl font-semibold tracking-tight md:text-6xl">Tell me about your project</h1>
                <p className="mb-6 text-lg leading-relaxed text-stone-600 dark:text-stone-400">
                    What you need, who it is for and when you need it.
                </p>
                <p className="flex flex-col items-start gap-3">
                    <a href={`mailto:${EMAIL}`} className="font-medium underline underline-offset-4">{EMAIL}</a>
                    {whatsappUrl && (
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">Message me on WhatsApp</a>
                    )}
                </p>
            </div>

            <div className="lg:col-span-7" aria-live="polite">
                {status === 'success' ? (
                    <div className="space-y-4">
                        <h2 className="font-serif text-3xl font-semibold">Message sent</h2>
                        <p className="text-stone-600 dark:text-stone-400">Thanks for reaching out. I’ll reply to the email you gave.</p>
                        <button type="button" onClick={() => setStatus('idle')} className={secondaryButton}>Send another</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label htmlFor="name" className={label}>Name</label>
                                <input type="text" id="name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} className={`${field} h-12`} />
                            </div>
                            <div>
                                <label htmlFor="email" className={label}>Email</label>
                                <input type="email" id="email" name="email" autoComplete="email" spellCheck={false} required value={formData.email} onChange={handleChange} className={`${field} h-12`} />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="message" className={label}>Message</label>
                            <textarea id="message" name="message" required rows={6} value={formData.message} onChange={handleChange} className={`${field} py-3`} />
                        </div>
                        {status === 'error' && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}
                        <button type="submit" disabled={status === 'submitting'} className={`${primaryButton} w-full disabled:opacity-60 md:w-auto`}>
                            {status === 'submitting' ? 'Sending…' : 'Send message'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export async function getStaticProps() {
    return { props: { socials: await fetchFromApi('/socials') }, revalidate: 60 };
}
