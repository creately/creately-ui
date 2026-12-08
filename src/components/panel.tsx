import * as React from "react"

import { cn } from "../lib/utils"

/** Flat bordered surface used by creately-ai dashboard settings (no shadow, 4px radius, white). */
function Panel({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="panel" className={cn("bg-card overflow-hidden rounded-md border", className)} {...props} />
}

/** Stacks children with hairline dividers, e.g. several SectionShells inside one Panel. */
function PanelDivider({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="panel-divider" className={cn("divide-y", className)} {...props} />
}

export { Panel, PanelDivider }
