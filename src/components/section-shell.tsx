import * as React from "react"

import { cn } from "../lib/utils"

export interface SectionShellProps {
  title: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
  children?: React.ReactNode
  className?: string
}

/** Settings section: title + description on the start side, actions on the end side, content below. */
export const SectionShell: React.FC<SectionShellProps> = ({ title, description, actions, children, className }) => (
  <section data-slot="section-shell" className={cn("space-y-4 p-5", className)}>
    <header className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-1">
        <h3 className="text-foreground text-sm font-semibold">{title}</h3>
        {description && <p className="text-muted-foreground text-sm">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
    {children && <div>{children}</div>}
  </section>
)

export interface SettingsRowProps {
  label: React.ReactNode
  description?: React.ReactNode
  htmlFor?: string
  children: React.ReactNode
  className?: string
}

/** One setting: label/description on the start side, control on the end side; stacks on small screens. */
export const SettingsRow: React.FC<SettingsRowProps> = ({ label, description, htmlFor, children, className }) => (
  <div
    data-slot="settings-row"
    className={cn("flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between", className)}
  >
    <div className="min-w-0 space-y-0.5">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="text-foreground text-sm font-medium">
          {label}
        </label>
      ) : (
        <div className="text-foreground text-sm font-medium">{label}</div>
      )}
      {description && <p className="text-muted-foreground text-sm">{description}</p>}
    </div>
    <div className="flex shrink-0 items-center gap-2 sm:justify-end">{children}</div>
  </div>
)
