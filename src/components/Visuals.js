import React from 'react'
import Icon from './Icon'

/** The path of one visit, shown as connected steps. */
export function VisitPath () {
  const steps = [['users', 'Visitor', 'asks for a page'], ['globe', 'CDN', 'answers from a stored copy'], ['layers', 'Dispatcher', 'second stored copy'], ['server', 'AEM', 'builds the page']]
  return (
    <ol className='flow' aria-label='A visit passes through these steps'>
      {steps.map(([icon, name, what]) => (
        <li key={name} className='flow__step'><span className='iconBadge'><Icon name={icon} /></span><strong>{name}</strong><span>{what}</span></li>
      ))}
    </ol>
  )
}

/** How the app fits together. */
export function Architecture () {
  const rows = [
    [['globe', 'Browser', 'React Spectrum screens inside the Experience Cloud shell']],
    [['shield', 'App Builder web actions', 'Signed-in requests only']],
    [['layers', 'Background workers', 'One per log, reading from the Cloud Manager API']],
    [['server', 'I/O State', 'Settings and progress'], ['download', 'I/O Files', 'Compressed lines and results']]
  ]
  const links = ['signed-in requests', 'start', 'save']
  return (
    <div className='arch' role='group' aria-label='Architecture: browser, web actions, background workers, storage'>
      {rows.map((row, i) => (
        <React.Fragment key={i}>
          <div className='arch__row'>
            {row.map(([icon, name, what]) => <div key={name} className='arch__box'><span className='iconBadge'><Icon name={icon} /></span><span><strong>{name}</strong><small>{what}</small></span></div>)}
          </div>
          {links[i] && <div className='arch__link'><span>{links[i]}</span></div>}
        </React.Fragment>
      ))}
    </div>
  )
}
