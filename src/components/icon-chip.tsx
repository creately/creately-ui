import React from 'react'
import { cn } from '../lib/utils'

/**
 * Brand icon chip — the small rounded tile that anchors a category
 * icon. Two variants:
 *
 * - `solid` — saturated tone bg + white glyph. Used to *anchor*
 *   product identity (sidebar category headers, workspace switcher,
 *   review-queue tone pills). Reads as a stamp.
 * - `soft`  — pale tinted bg + tone-colored glyph. Used to *invite*
 *   (starter cards, "Create new" row, dialog type pickers). Reads
 *   as a friendly chip.
 *
 * The two variants share the same tone vocabulary so a `tone="coral"`
 * card next to a `tone="coral"` sidebar entry visually identifies
 * the same product family.
 */

export type ChipTone =
  | 'coral'
  | 'coral-soft'
  | 'navy'
  | 'navy-deep'
  | 'ink'

export type ChipVariant = 'solid' | 'soft'

export type ChipSize = 'xs' | 'sm' | 'md'

export interface IconChipProps {
  /** Lucide-style icon component (renders inside the chip). */
  icon: React.ComponentType<{ className?: string }>
  /** Brand tone — drives both the bg + the glyph color. */
  tone: ChipTone
  /** Solid = anchor, soft = invite. Defaults to `solid`. */
  variant?: ChipVariant
  /** xs = 16, sm = 20, md = 28 (px). Defaults to `sm`. */
  size?: ChipSize
  className?: string
  /** Test id passed through to the wrapper span. */
  'data-testid'?: string
}

const SIZE_CLASS: Record<ChipSize, string> = {
  xs: 'size-4 rounded-[4px]',
  sm: 'size-5 rounded-[5px]',
  md: 'size-7 rounded-[6px]',
}

const GLYPH_SIZE_CLASS: Record<ChipSize, string> = {
  xs: 'size-2.5',
  sm: 'h-3 w-3',
  md: 'size-3.5',
}

// Saturated-bg / white-glyph — "stamp" treatment.
const SOLID_BG: Record<ChipTone, string> = {
  coral: 'bg-[color:var(--color-coral-600)]',
  'coral-soft': 'bg-[color:var(--color-coral-500)]',
  navy: 'bg-[color:var(--color-navy-700)]',
  'navy-deep': 'bg-[color:var(--color-navy-900)]',
  ink: 'bg-[color:var(--color-ink-700)]',
}

// Pale-bg / tone-glyph — "invite" treatment.
const SOFT_BG: Record<ChipTone, string> = {
  coral: 'bg-[color:var(--color-coral-100)]',
  'coral-soft': 'bg-[color:var(--color-coral-100)]',
  navy: 'bg-[color:var(--color-navy-100)]',
  'navy-deep': 'bg-[color:var(--color-navy-200)]',
  ink: 'bg-[color:var(--color-ink-100)]',
}

const SOFT_FG: Record<ChipTone, string> = {
  coral: 'text-[color:var(--color-coral-600)]',
  'coral-soft': 'text-[color:var(--color-coral-500)]',
  navy: 'text-[color:var(--color-navy-700)]',
  'navy-deep': 'text-[color:var(--color-navy-900)]',
  ink: 'text-[color:var(--color-ink-700)]',
}

export const IconChip: React.FC<IconChipProps> = ({
  icon: Icon,
  tone,
  variant = 'solid',
  size = 'sm',
  className,
  'data-testid': testId,
}) => {
  const isSolid = variant === 'solid'
  return (
    <span
      data-testid={testId}
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        SIZE_CLASS[size],
        isSolid ? SOLID_BG[tone] : SOFT_BG[tone],
        className,
      )}
      aria-hidden
    >
      <Icon
        className={cn(GLYPH_SIZE_CLASS[size], isSolid ? 'text-white' : SOFT_FG[tone])}
      />
    </span>
  )
}
