import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>I am Bryan Oliver M. Galang, a 20 year old residing in Lubao, Pampanga. I'm currently a 3rd year student at the University of the Assumption, taking up the Bachelor of Science in Information Technology program.<br></br></p>
        <p>Whenever I have free time, I find myself playing video games such as Call of Duty Mobile, Mobile Legends, and Valorant. I also enjoy going on long drives while listening to music. My favorite artist is Juan Karlos Labajo; his songs include "Shot Puno", "Ere", and "Buwan".<br></br></p>
        <p>I love to eat and always want to try different specialties from various places, but sisig holds a special place in my stomach.<br></br></p>
        <p>I am already in my 3rd year of college and have only two years left before I graduate. In five years, I want to see myself absorbing all the experiences and applying them to my work. I also hope to have a stable job, preferably as a junior software developer or higher.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}