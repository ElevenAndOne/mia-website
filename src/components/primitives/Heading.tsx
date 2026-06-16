import type { ElementType } from 'react'
import type { Base } from './types'

type HeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5'

const HEADING_CLASS: Record<HeadingSize, string> = {
  display: 'text-display',
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  h4: 'text-h4',
  h5: 'text-h5',
}

export function Heading({
  as: Tag = 'h2',
  size = 'h2',
  className = '',
  children,
}: Base & { as?: ElementType; size?: HeadingSize }) {
  return (
    <Tag
      className={`${HEADING_CLASS[size]} font-heading font-medium tracking-[-0.02em] text-ink text-balance ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}
