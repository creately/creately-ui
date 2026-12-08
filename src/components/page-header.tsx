import * as React from "react"

import { cn } from "../lib/utils"

export interface PageHeaderProps {
  title: React.ReactNode
  description?: React.ReactNode
  eyebrow?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, eyebrow, actions, className }) => (
  <header data-slot="page-header" className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
    <div className="min-w-0 space-y-2">
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h1 className="font-display text-navy-900 m-0 text-[28px] leading-[1.15] font-bold tracking-tight">{title}</h1>
      {description && <p className="text-ink-500 m-0 max-w-2xl text-[14px] leading-[1.55]">{description}</p>}
    </div>
    {actions && <div className="flex items-center gap-2">{actions}</div>}
  </header>
)
