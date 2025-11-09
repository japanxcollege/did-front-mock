import type { ReactNode } from 'react'

type PageSectionProps = {
  title: string
  description?: string
  aside?: ReactNode
  children: ReactNode
}

export function PageSection({ title, description, aside, children }: PageSectionProps) {
  return (
    <section className="page-section">
      <header className="section-header">
        <div>
          <h2>{title}</h2>
          {description && <p className="section-description">{description}</p>}
        </div>
        {aside && <div className="section-aside">{aside}</div>}
      </header>
      <div className="section-body">{children}</div>
    </section>
  )
}

