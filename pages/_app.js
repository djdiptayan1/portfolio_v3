import "@/styles/globals.css";
import Head from 'next/head';
import { Crimson_Text, Inter } from 'next/font/google';
import { ThemeProvider } from "../context/ThemeContext";
import Layout from "../components/Layout";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const crimson = Crimson_Text({ subsets: ['latin'], weight: ['400', '600', '700'], style: ['normal', 'italic'], variable: '--font-crimson' });

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Diptayan Jash" />
        <meta name="theme-color" content="#1f1e1d" />
      </Head>
      <div className={`${inter.variable} ${crimson.variable}`}>
        <Layout socials={pageProps.socials}>
          <Component {...pageProps} />
        </Layout>
      </div>
    </ThemeProvider>
  );
}
