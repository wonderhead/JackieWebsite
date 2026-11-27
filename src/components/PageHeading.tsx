interface PageHeadingProps {
  eyebrow?: string
  title: string
}

export function PageHeading({ eyebrow, title }: PageHeadingProps) {
  return (
    <header className="page-heading shell">
      {eyebrow && <p className="eyebrow" data-reveal="up">{eyebrow}</p>}
      <h1 data-reveal="up" data-reveal-delay={eyebrow ? 1 : 0}>{title}</h1>
    </header>
  )
}
