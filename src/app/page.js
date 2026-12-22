'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaFileDownload } from 'react-icons/fa';
import styles from '@/styles/Home.module.css';

export default function Home() {
  return (
    <section className={`${styles.page} ${styles.hero}`}>
      <motion.div className={`${styles.heroPanel} ${styles.glass}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
        <motion.img className={styles.avatar} src="/ghibli dp.jpg" alt="Virendra Vikram Singh" initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.15, type: 'spring' }} />
        <p className={styles.eyebrow}>Frontend developer · AI tooling</p>
        <h1>I build for the web and <em>test with AI.</em></h1>
        <p className={styles.heroText}>I’m Virendra Vikram Singh, a developer in Lucknow. I build Next.js school websites and write Python tasks and tests for coding agents. Right now I’m exploring how agents can audit website performance and catch regressions.</p>
        <div className={styles.heroButtons}>
          <Link href="/projects" className={styles.primaryButton}>Explore projects <FaArrowRight /></Link>
          <Link href="/about#experience" className={styles.secondaryButton}>Experience & contributions</Link>
          <a href="/virendra_resume.pdf" download className={styles.secondaryButton}><FaFileDownload /> Download CV</a>
        </div>
      </motion.div>
    </section>
  );
}
