import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import primaryHeadshot from '../assets/site-images/headshot-resume/primary-headshot.jpg'
import alternateHeadshot from '../assets/site-images/headshot-resume/alternate-headshot.jpg'
import resumePreview from '../assets/site-images/headshot-resume/resume-preview.png'
import { PageHeading } from '../components/PageHeading'
import { siteContent } from '../content/siteContent'
import { publicAsset } from '../lib/paths'

interface ResourceCardProps {
  title: string
  href: string
  preview: string
  downloadName: string
  revealDelay: number
  isDocument?: boolean
}

function ResourceCard({ title, href, preview, downloadName, revealDelay, isDocument }: ResourceCardProps) {
  const previewClass = isDocument
    ? 'resource-card__preview resource-card__preview--document'
    : 'resource-card__preview'

  return (
    <article className="resource-card" data-reveal="up" data-reveal-delay={revealDelay}>
      <a
        className={previewClass}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} in a new tab`}
      >
        <img src={preview} alt={`${title} preview`} loading="lazy" decoding="async" />
        <span className="resource-card__open" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </a>
      <div className="resource-card__details">
        <div>
          <h2>{title}</h2>
          {isDocument && <p>PDF document</p>}
        </div>
        <a className="resource-card__download" href={href} download={downloadName}>
          <ArrowDownToLine aria-hidden="true" /> Download
        </a>
      </div>
    </article>
  )
}

export function ResourcesPage() {
  const { resources } = siteContent
  // Vite hashes the preview filename so a new preview also refreshes the cached PDF.
  const previewFilename = resumePreview.slice(resumePreview.lastIndexOf('/') + 1)
  const resumeUrl = `${publicAsset(resources.resumePath)}?v=${encodeURIComponent(previewFilename)}`

  return (
    <div className="resources-page">
      <PageHeading title={resources.heading} />

      <section className="resource-grid shell" aria-label="Headshot and resume downloads">
        <ResourceCard
          title={resources.resumeLabel}
          href={resumeUrl}
          preview={resumePreview}
          downloadName="jacqueline-trinh-juarez-resume.pdf"
          revealDelay={0}
          isDocument
        />
        <ResourceCard
          title={resources.primaryHeadshotLabel}
          href={primaryHeadshot}
          preview={primaryHeadshot}
          downloadName="jacqueline-trinh-juarez-primary-headshot.jpg"
          revealDelay={1}
        />
        <ResourceCard
          title={resources.alternateHeadshotLabel}
          href={alternateHeadshot}
          preview={alternateHeadshot}
          downloadName="jacqueline-trinh-juarez-alternate-headshot.jpg"
          revealDelay={2}
        />
      </section>
    </div>
  )
}
