import { useState } from 'react'

export function AccordionItem({ title, preview, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`accordion-item ${open ? 'open' : ''}`}>
      <button className="accordion-button" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="accordion-icon" aria-hidden="true">+</span>
        <span className="accordion-title-text">{title}</span>
        {preview && <span className="accordion-preview">{preview}</span>}
      </button>
      <div className="accordion-panel" aria-hidden={!open}>
        <div className="accordion-content">
          {children}
        </div>
      </div>
    </div>
  )
}

export function Accordion({ children }) {
  return <div className="accordion">{children}</div>
}
