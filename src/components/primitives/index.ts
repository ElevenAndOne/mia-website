/*
  Shared wireframe primitives for the Mia website.

  Built on the Figma "Section + Container" pattern: a full-bleed <Section> owns
  the vertical rhythm, a <Container> owns the centred max-width column (default
  1352px, or `wide` → 1496px). Each primitive lives in its own file; this barrel
  re-exports them so call sites can `import { ... } from '../primitives'`.
*/
export type { Base } from './types'

export { Section } from './Section'
export { Container } from './Container'
export { TwoCol } from './TwoCol'
export { Eyebrow } from './Eyebrow'
export { Heading } from './Heading'
export { Serif } from './Serif'
export { Lead } from './Lead'
export { Body } from './Body'
export { Badge } from './Badge'
export { ButtonPrimary } from './ButtonPrimary'
export { ButtonOutline } from './ButtonOutline'
export { Placeholder } from './Placeholder'
export { Card } from './Card'
