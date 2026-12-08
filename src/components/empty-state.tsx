import * as React from "react"

import { cn } from "../lib/utils"

export interface EmptyStateProps {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  className?: string
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action, className }) => (
  <div
    data-slot="empty-state"
    className={cn("flex flex-col items-center justify-center gap-3 px-6 py-12 text-center", className)}
  >
    {icon && (
      <div className="bg-muted text-muted-foreground flex size-10 items-center justify-center rounded-full [&_svg]:size-5">
        {icon}
      </div>
    )}
    <div className="space-y-1">
      <p className="text-foreground text-sm font-semibold">{title}</p>
      {description && <p className="text-muted-foreground max-w-sm text-sm">{description}</p>}
    </div>
    {action}
  </div>
)
