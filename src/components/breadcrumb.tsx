import * as React from "react"
import { ChevronRight, MoreHorizontal } from "lucide-react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "../lib/utils"

const Breadcrumb = ({ className, ...props }: React.ComponentProps<"nav">) => (
  <nav aria-label="breadcrumb" className={cn("w-full", className)} {...props} />
)

const BreadcrumbList = ({ className, ...props }: React.ComponentProps<"ol">) => (
  <ol className={cn("flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground", className)} {...props} />
)

const BreadcrumbItem = ({ className, ...props }: React.ComponentProps<"li">) => (
  <li className={cn("inline-flex items-center gap-1.5", className)} {...props} />
)

const BreadcrumbLink = ({ asChild, className, ...props }: React.ComponentProps<"a"> & { asChild?: boolean }) => {
  const Comp = asChild ? Slot : "a"
  return (
    <Comp className={cn("hover:text-foreground transition-colors", className)} {...props} />
  )
}

const BreadcrumbPage = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span aria-current="page" className={cn("font-medium text-foreground", className)} {...props} />
)

const BreadcrumbSeparator = ({ className, children, ...props }: React.ComponentProps<"span">) => (
  <span role="presentation" aria-hidden className={cn("text-muted-foreground mx-1", className)} {...props}>
    {children ?? <ChevronRight className="h-3.5 w-3.5" />}
  </span>
)

const BreadcrumbEllipsis = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span className={cn("text-muted-foreground", className)} {...props}>
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More</span>
  </span>
)

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}






