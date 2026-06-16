import type { ReactNode } from 'react'

/* Props shared by most primitives: optional children + extra classes. */
export type Base = { children?: ReactNode; className?: string }
