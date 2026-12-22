'use client';

import { motion } from 'framer-motion';
import { FaReact, FaPython, FaJs, FaGithub } from 'react-icons/fa';
import { SiNextdotjs, SiHuggingface, SiLangchain, SiPostgresql } from 'react-icons/si';
import styles from '@/styles/Home.module.css';

const skills = [[FaJs, 'JavaScript (ES6+)'], [FaReact, 'React'], [SiNextdotjs, 'Next.js'], [FaPython, 'Python'], [SiHuggingface, 'Hugging Face'], [SiLangchain, 'LangChain'], [SiPostgresql, 'PostgreSQL'], [FaGithub, 'Git & GitHub']];

export default function About() {
  return <section className={styles.section}>
    <motion.div className={styles.sectionHeading} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><p className={styles.eyebrow}>About me</p><h1>Frontend development, AI evaluation, and what I’m building next.</h1></motion.div>
    <motion.div className={`${styles.aboutPanel} ${styles.glass}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
      <div className={styles.aboutText}>
        <p>I’m Virendra Vikram Singh, a frontend developer based in Lucknow and a 2026 B.Tech graduate in Computer Science (AI & ML). I work with React, Next.js, and Tailwind CSS.</p>
        <p>I’m exploring agent-assisted performance audits and regression testing, with MCP as a way to connect coding agents to tools.</p>
        <h3>Education</h3>
        <ul className={styles.educationList}><li>🎓 B.Tech in Computer Science — Shri Ramswaroop Memorial College of Engineering and Management (2022–2026)</li><li>🏫 Higher Secondary — Rani Laxmi Bai Memorial School (2020–2021)</li></ul>
        <h3>Skills</h3>
        <ul className={styles.skillsList}>{skills.map(([Icon, label]) => <li key={label}><Icon className={styles.icon} />{label}</li>)}</ul>
        <h3 id="experience" style={{ scrollMarginTop: '6rem' }}>Experience</h3>
        <div className={styles.experience}>
          <h4>Frontend development · School websites</h4>
          <p>Built responsive Next.js pages, admission and general enquiry forms, and page metadata. Tested layouts and interactions across browsers.</p>
          <h4>Freelance AI evaluation · Infobay AI</h4>
          <p>Designed Python terminal tasks and wrote Docker and pytest test harnesses for the Terminus benchmark to evaluate coding agents.</p>
          <h4>IBM Generative AI · Virtual internship</h4>
          <p>Completed project-based training in generative AI.</p>
        </div>
        <h3>Achievements &amp; contributions</h3>
        <ul className={styles.educationList}>
          <li>400+ LeetCode problems solved.</li>
          <li>GitHub Pull Shark tier 3. <a className={styles.linkButton} href="https://github.com/virendra0817#contribution-activity">View GitHub activity</a></li>
          <li>Built a pixel-style contribution map and animated SVGs for my GitHub profile.</li>
        </ul>
      </div>
    </motion.div>
  </section>;
}
