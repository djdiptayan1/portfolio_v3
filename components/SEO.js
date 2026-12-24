import { NextSeo } from 'next-seo';
import { useRouter } from 'next/router';

export default function SEO({ title, description }) {
    const router = useRouter();
    const siteUrl = 'https://www.djdiptayan.in';
    const canonical = `${siteUrl}${router.asPath === '/' ? '' : router.asPath}`.split(/[?#]/)[0];

    return (
        <NextSeo
            title={title}
            description={description}
            canonical={canonical}
            openGraph={{
                url: canonical,
                title,
                description,
                type: 'website',
                locale: 'en_IN',
                images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: 'Diptayan Jash' }],
                site_name: 'Diptayan Jash',
            }}
            twitter={{ cardType: 'summary_large_image' }}
        />
    );
}
