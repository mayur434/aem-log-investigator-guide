import React from 'react'
import MDXComponents from '@theme-original/MDXComponents'

// A wide table scrolls inside its own box on small screens, and the box can be reached and scrolled with the keyboard.
const Table = props => <div className='tableWrap' role='region' aria-label='Table' tabIndex={0}><table {...props} /></div>

export default { ...MDXComponents, table: Table }
