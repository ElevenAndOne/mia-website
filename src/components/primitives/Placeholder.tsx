/*
  Image slot. Renders a real <img>, defaulting to the shared placeholder asset
  (public/assets/placeholder.svg) until final artwork is dropped in — pass `src`
  to point at a real asset and `alt` to describe it.

  Aspect ratio + width are controlled by the caller via `className`
  (e.g. `aspect-[588/452] w-full`); `object-cover` keeps the image undistorted
  inside whatever box those utilities define.
*/
export function Placeholder({
  src = '/assets/placeholder.svg',
  label,
  alt,
  className = '',
}: {
  src?: string
  /** Short caption for the slot; doubles as the alt text when `alt` is omitted. */
  label?: string
  alt?: string
  className?: string
}) {
  return (
    <img
      src={src}
      alt={alt ?? label ?? ''}
      loading="lazy"
      decoding="async"
      className={`block h-auto object-cover border border-line bg-surface ${className}`.trim()}
    />
  )
}
