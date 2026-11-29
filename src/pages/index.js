import React from 'react'
import Layout from '@theme/Layout'
import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import Icon from '../components/Icon'
import { VisitPath } from '../components/Visuals'
import styles from './index.module.css'

const QUESTIONS = [
  ['clock', 'When', 'did it start and stop?'],
  ['pin', 'Where', 'was the delay: in front of the website, or inside it?'],
  ['users', 'Who or what', 'caused the extra traffic?'],
  ['proof', 'What', 'can we tell the customer, with proof?']
]
const STEPS = [
  ['Pick the time', 'Choose the environment and when the problem happened.', '/img/step-when.png', 'Choosing the environment and time window'],
  ['Choose the logs', 'Tick the logs to read, and keep only the lines you need.', '/img/step-conditions.png', 'Choosing logs and conditions'],
  ['Read the answer', 'Findings in plain words, with each visit connected across the logs.', '/img/step-results.png', 'Each visit with its outcome and time']
]
const FEATURES = [
  ['search', 'Findings in plain words', 'The most important points first, with a button to the evidence.', '/use-the-app/results#overview'],
  ['path', 'Follow every visit', 'See each visit from the CDN to AEM and where the time went.', '/use-the-app/results#request-journeys'],
  ['filter', 'Keep only what matters', 'Ready-made choices or your own conditions, explained as you go.', '/use-the-app/conditions'],
  ['chart', 'Charts and key numbers', 'Traffic, response time and errors, minute by minute.', '/use-the-app/results'],
  ['download', 'Whole days and live view', 'Download a finished day, or watch today’s log as it is written.', '/use-the-app/log-files'],
  ['shield', 'Sign-in required', 'Nothing runs by itself, and old saved data is removed automatically.', '/use-the-app/stored-data']
]
const ROLES = [
  ['users', 'Accounts and clients', 'What you can learn, and what to ask for.', '/roles/accounts-clients'],
  ['briefcase', 'Management', 'Value, cost and risks to manage.', '/roles/management'],
  ['compass', 'Architects', 'Design choices, security and limits.', '/roles/architects'],
  ['code', 'Developers', 'Set up, deploy and test.', '/roles/developers']
]

function Frame ({ src, alt, className = '' }) {
  return (
    <div className={`${styles.frame} ${className}`}>
      <div className={styles.frameBar} aria-hidden='true'><span /><span /><span /></div>
      <img src={useBaseUrl(src)} alt={alt} loading='lazy' />
    </div>
  )
}

function Head ({ eyebrow, title, children }) {
  return (
    <header className={styles.head}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  )
}

export default function Home () {
  return (
    <Layout title='User guide' description='Find what went wrong with a website, from its logs, without downloading huge files.'>
      <div className={styles.hero}>
        <div className='container'>
          <p className={styles.badge}>For Adobe Experience Manager as a Cloud Service</p>
          <h1>Find what went wrong,<br /><span>straight from the logs</span></h1>
          <p className={styles.lede}>When a website is slow or failing, the answer is usually in the logs. This app helps you find it without downloading huge files or knowing how to read them.</p>
          <div className={styles.actions}>
            <Link className='button button--primary button--lg' to='/use-the-app/investigate'>Start investigating</Link>
            <Link className={`button button--lg ${styles.ghost}`} to='/overview'>What this app does</Link>
          </div>
          <Frame className={styles.heroShot} src='/img/hero.png' alt='The overview of an investigation: findings in plain words, key numbers and charts' />
        </div>
      </div>
      <main>
        <section className={styles.section}>
          <div className='container'>
            <Head eyebrow='The problem' title='An online store slows down during an evening sale'>Visitors see errors, and everyone asks the same four questions.</Head>
            <ul className={`${styles.grid} ${styles.four}`}>
              {QUESTIONS.map(([icon, word, rest]) => <li key={word} className={styles.card}><span className='iconBadge'><Icon name={icon} /></span><p><strong>{word}</strong> {rest}</p></li>)}
            </ul>
          </div>
        </section>
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className='container'>
            <Head eyebrow='How it works' title='Three steps from question to answer' />
            <ol className={`${styles.grid} ${styles.three}`}>
              {STEPS.map(([title, text, img, alt], i) => (
                <li key={title} className={styles.step}>
                  <span className={styles.number} aria-hidden='true'>{i + 1}</span>
                  <h3>{title}</h3><p>{text}</p>
                  <Frame className={styles.thumb} src={img} alt={alt} />
                </li>
              ))}
            </ol>
            <div className={styles.path}><VisitPath /></div>
          </div>
        </section>
        <section className={styles.section}>
          <div className='container'>
            <Head eyebrow='What you get' title='Built for the moment something breaks' />
            <ul className={`${styles.grid} ${styles.three}`}>
              {FEATURES.map(([icon, title, text, to]) => <li key={title}><Link to={to} className={`${styles.card} ${styles.link}`}><span className='iconBadge'><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></Link></li>)}
            </ul>
          </div>
        </section>
        <section className={`${styles.section} ${styles.tinted}`}>
          <div className='container'>
            <Head eyebrow='For your role' title='Start where it matters to you' />
            <ul className={`${styles.grid} ${styles.four}`}>
              {ROLES.map(([icon, title, text, to]) => <li key={title}><Link to={to} className={`${styles.card} ${styles.link}`}><span className='iconBadge'><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p><span className={styles.more}>Read →</span></Link></li>)}
            </ul>
          </div>
        </section>
        <section className={styles.section}>
          <div className='container'>
            <div className={styles.cta}>
              <div><h2>See it in a real situation</h2><p>Walk through a slow evening, error pages and a broken page.</p></div>
              <Link className='button button--lg' to='/examples'>Browse examples</Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}
