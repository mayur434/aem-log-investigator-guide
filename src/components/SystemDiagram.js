import React from 'react'
import Icon from './Icon'

// The numbers on the boxes match the steps in the functional flow below the diagram.
function Box ({ icon, title, text, steps }) {
  return (
    <li className='sys__box'>
      <span className='iconBadge'><Icon name={icon} /></span>
      <span className='sys__text'><strong>{title}</strong><small>{text}</small></span>
      {steps && <span className='sys__steps'>{steps.map(n => <span key={n} className='sys__num' title={`Step ${n}`}><span className='sr-only'>Step </span>{n}</span>)}</span>}
    </li>
  )
}
function Zone ({ title, tone, children }) {
  return (
    <div className={`sys__zone sys__zone--${tone}`}>
      <p className='sys__title'>{title}</p>
      <ul>{children}</ul>
    </div>
  )
}

export function SystemDiagram () {
  return (
    <figure className='sys'>
      <div className='sys__grid'>
        <Zone title='In your browser' tone='browser'>
          <Box icon='users' title='You' text='Sign in to Adobe Experience Cloud' steps={[1]} />
          <Box icon='globe' title='App screens' text='React Spectrum, inside the Experience Cloud shell' steps={[2, 8]} />
        </Zone>
        <div className='sys__link' aria-hidden='true'>⇄</div>
        <Zone title='Adobe Developer App Builder' tone='app'>
          <Box icon='shield' title='8 web actions' text='Check the sign-in, then answer the screens' steps={[3, 8]} />
          <Box icon='filter' title='Read worker' text='One per log: reads the time window, keeps matching lines' steps={[4, 5]} />
          <Box icon='path' title='Linking worker' text='Connects visits across logs and builds the findings' steps={[7]} />
          <Box icon='clock' title='Cleanup job' text='A daily alarm removes old data when due' />
          <Box icon='server' title='I/O State' text='Settings, investigations and progress' steps={[3, 6]} />
          <Box icon='download' title='I/O Files' text='Compressed lines, downloads and results' steps={[6, 7]} />
        </Zone>
        <div className='sys__link' aria-hidden='true'>⇄</div>
        <Zone title='Adobe services' tone='adobe'>
          <Box icon='shield' title='Adobe IMS' text='User sign-in and the server credential' steps={[1, 4]} />
          <Box icon='compass' title='Cloud Manager API' text='Programs, environments and log links' steps={[4]} />
          <Box icon='layers' title='Log storage' text='CDN, dispatcher, AEM and Author logs' steps={[5]} />
        </Zone>
      </div>
      <figcaption>The numbers show which parts take part in each step of the flow below.</figcaption>
    </figure>
  )
}

const FLOW = [
  ['Sign in', 'You', 'Open the app from Adobe Experience Cloud. Adobe IMS signs you in.'],
  ['Describe the problem', 'App screens', 'Choose the environment, time window, logs and conditions. The screen checks every value.'],
  ['Start', 'Web action', 'Checks your sign-in and the same rules again, saves the investigation and starts one worker per log.'],
  ['Find the logs', 'Read worker', 'Gets a server token from Adobe IMS and asks the Cloud Manager API where each log is.'],
  ['Read only what is needed', 'Read worker', 'Today: checks the newest published line, then jumps to your time window in the live file. Earlier days: streams the compressed file and stops after the window.'],
  ['Save', 'Read worker', 'Stores matching lines compressed in I/O Files and records progress in I/O State.'],
  ['Connect', 'Linking worker', 'When all logs are read, links CDN, dispatcher, AEM request and error lines, and builds the findings.'],
  ['Show', 'App screens', 'Shows progress, then results page by page. Downloads use short-lived links.']
]
export function FunctionalFlow () {
  return (
    <ol className='steps'>
      {FLOW.map(([title, who, text], i) => (
        <li key={title}>
          <span className='sys__num' aria-hidden='true'>{i + 1}</span>
          <div><strong>{title}</strong> <span className='steps__who'>{who}</span><p>{text}</p></div>
        </li>
      ))}
    </ol>
  )
}
