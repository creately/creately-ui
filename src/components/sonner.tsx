import type * as React from "react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

import { useOptionalThemeMode } from "../theme/theme-provider"

const Toaster = (props: ToasterProps) => {
  const mode = useOptionalThemeMode()
  return (
    <Sonner
      theme={mode}
      position="top-right"
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
export { toast } from "sonner"
