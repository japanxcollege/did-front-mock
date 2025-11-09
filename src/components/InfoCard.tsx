import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type InfoCardProps = {
  title: string
  description: string
  to: string
  actions?: ReactNode
}

export function InfoCard({ title, description, to, actions }: InfoCardProps) {
  return (
    <article className="info-card">
      <div className="info-card__content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="info-card__actions">
        <Link className="ghost-button" to={to}>
          詳細を見る
        </Link>
        {actions}
      </div>
    </article>
  )
}

