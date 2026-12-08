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
    <div className="min-w-0 space-y-1">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="font-display text-foreground text-2xl font-semibold tracking-tight">{title}</h1>
      {description && <p className="text-muted-foreground max-w-2xl text-sm">{description}</p>}
    </div>
    {actions && <div className="flex items-center gap-2">{actions}</div>}
  </header>
)
