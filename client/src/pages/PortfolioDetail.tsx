import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useRoute } from "wouter";
import { linkedinUrl, portfolioProjects } from "../data/portfolioProjects";
import type { PortfolioContentImage, PortfolioContentItem, PortfolioContentSection, PortfolioContentSubsection } from "../data/portfolioProjects";

function ContentItems({ items }: { items: Array<string | PortfolioContentItem> }) {
  return (
    <ul className="case-content-items">
      {items.map((item, index) => (
        <li key={index}>{typeof item === "string" ? <InlineText text={item} /> : <><strong><InlineText text={item.label} />{item.separator ?? ":"}</strong> <InlineText text={item.text} /></>}</li>
      ))}
    </ul>
  );
}

function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*.+?\*\*)/g);
  return <>{parts.map((part, index) => part.startsWith("**") && part.endsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part)}</>;
}

function ContentImages({ title, images }: { title: string; images: PortfolioContentImage[] }) {
  return (
    <div className="case-inline-gallery" aria-label={`Images for ${title}`}>
      {images.map((image) => (
        <figure className={`case-inline-image${image.size === "large" ? " case-inline-image-large" : ""}`} key={image.src}>
          <img src={image.src} alt={image.alt} loading="lazy" />
        </figure>
      ))}
    </div>
  );
}

function ContentSubsection({ section, depth = 0 }: { section: PortfolioContentSubsection; depth?: number }) {
  const Heading = depth === 0 ? "h3" : "h4";
  return (
    <section className={`case-content-subsection case-content-subsection-depth-${depth}${section.dividerBefore ? " case-content-subsection-divider" : ""}`}>
      {section.image && section.imagePosition === "before-title" && (
        <figure className="case-subsection-image">
          <img src={section.image.src} alt={section.image.alt} loading="lazy" />
        </figure>
      )}
      <Heading>{section.title}</Heading>
      {section.image && section.imagePosition !== "before-title" && (
        <figure className="case-subsection-image">
          <img src={section.image.src} alt={section.image.alt} loading="lazy" />
        </figure>
      )}
      {section.paragraphs?.map((paragraph, index) => <p key={index}><InlineText text={paragraph} /></p>)}
      {section.items && <ContentItems items={section.items} />}
      {section.subsections?.map((subsection, index) => <ContentSubsection key={`${subsection.title}-${index}`} section={subsection} depth={depth + 1} />)}
    </section>
  );
}

function CaseContent({ text, sections, prototypeUrl }: { text: string; sections?: PortfolioContentSection[]; prototypeUrl?: string }) {
  if (sections?.length) {
    return (
      <div className="case-content-copy case-content-structured">
        {sections.map((section) => (
          <section className="case-content-section" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph, index) => <p key={index}><InlineText text={paragraph} /></p>)}
            {section.imagesPosition === "after-paragraphs" && section.images && <ContentImages title={section.title} images={section.images} />}
            {section.fields && (
              <ul className="case-content-fields">
                {section.fields.map((field) => (
                  <li key={field.label}><strong>{field.label}:</strong><span>{field.value}</span></li>
                ))}
              </ul>
            )}
            {section.items && <ContentItems items={section.items} />}
            {section.subsections?.map((subsection, index) => <ContentSubsection key={`${subsection.title}-${index}`} section={subsection} />)}
            {section.actionLabel && prototypeUrl && (
              <a className="button button-secondary case-prototype-button" href={prototypeUrl} target="_blank" rel="noreferrer">
                {section.actionLabel}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            {section.steps && (
              <ol className="case-process-list">
                {section.steps.map((step, index) => (
                  <li className="case-process-step" key={step.title}>
                    <span className="case-process-number">{String(index + 1).padStart(2, "0")}</span>
                    <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  </li>
                ))}
              </ol>
            )}
            {section.images && !section.imagesPosition && <ContentImages title={section.title} images={section.images} />}
            {section.closingParagraphs?.map((paragraph, index) => <p className="case-content-closing" key={`closing-${index}`}><InlineText text={paragraph} /></p>)}
            {section.imagesPosition === "after-closing-paragraphs" && section.images && <ContentImages title={section.title} images={section.images} />}
          </section>
        ))}
      </div>
    );
  }

  const blocks = text.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  return (
    <div className="case-content-copy">
      {blocks.map((block, index) => {
        const heading = block.match(/^#{1,4}\s+(.+)$/);
        if (heading) return <h2 key={index}>{heading[1]}</h2>;
        if (/^(?:[-*•]\s|\d+[.)]\s)/m.test(block)) return <p className="case-content-list" key={index}><InlineText text={block} /></p>;
        return <p key={index}><InlineText text={block} /></p>;
      })}
    </div>
  );
}

export default function PortfolioDetail() {
  const [matched, params] = useRoute("/portfolio/:slug");
  const project = matched ? portfolioProjects.find((item) => item.slug === params?.slug) : undefined;

  useEffect(() => {
    document.title = project ? `${project.title} — Rodrigo Cafiero` : "Portfolio — Rodrigo Cafiero";
    return () => { document.title = "Rodrigo Cafiero — UX/UI Designer"; };
  }, [project]);

  if (!project) {
    return (
      <main className="detail-not-found page-shell">
        <a className="text-link" href="/#portfolio"><ArrowLeft size={16} aria-hidden="true" /> Back to portfolio</a>
        <h1>Project not found</h1>
        <p>This project page is not available.</p>
      </main>
    );
  }

  const isVocalmeet = project.slug === "vocalmeet";
  const isValeChecklist = project.slug === "vale-app-checklist";
  const isValePelotization = project.slug === "vale-pelotization";
  const isEbacGames = project.slug === "ebac-games";
  const isTimSmartBriefing = project.slug === "tim-smart-briefing";
  const images = isVocalmeet
    ? Array.from(new Set([project.thumbnailUrl].filter(Boolean)))
    : Array.from(new Set([project.thumbnailUrl, ...project.imageUrls].filter(Boolean)));
  return (
    <main className={`portfolio-detail-page${isVocalmeet ? " portfolio-detail-page-vocalmeet" : ""}${isTimSmartBriefing ? " portfolio-detail-page-tim-smart-briefing" : ""}${isValePelotization ? " portfolio-detail-page-vale-pelotization" : ""}`}>
      <header className="site-header detail-site-header">
        <a className="brand" href="/#home" aria-label="Rodrigo Cafiero — home">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-copy"><strong>Rodrigo Cafiero</strong></span>
        </a>
        <a className="header-cta" href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
      </header>

      <section className="project-detail-hero page-shell">
        <a className="detail-back-link" href="/#portfolio"><ArrowLeft size={15} aria-hidden="true" /> Back to portfolio</a>
        <div className="detail-heading-grid">
          <div>
            <p className="eyebrow"><span className="status-dot" /> PROJECT {project.number} <span className="eyebrow-separator">/</span> {project.category.toUpperCase()}</p>
            <h1>{project.title}</h1>
            {project.summary && <p className="detail-summary">{project.summary}</p>}
            {!project.contentText && project.sourceNote && <p className="detail-source-note">{project.sourceNote}</p>}
          </div>
          <div className="detail-project-meta">
            <div><span>PROJECT</span><strong>{project.title}</strong></div>
            <div><span>SPECIALTY</span><strong>{project.category}</strong></div>
            {project.role && !project.contentSections && <div><span>ROLE</span><strong>{project.role}</strong></div>}
            {project.capabilities.length > 0 && !project.contentSections && <div><span>FOCUS</span><strong>{project.capabilities.join(" · ")}</strong></div>}
          </div>
        </div>
      </section>

      {!isEbacGames && images.length > 0 && (
        <section className="detail-gallery page-shell" aria-label={`Images for ${project.title}`}>
          {images.slice(0, 12).map((image, index) => (
            <figure className={`${index === 0 ? "detail-image detail-image-lead" : "detail-image"}${isEbacGames && index === 0 ? " detail-image-preserve-full" : ""}`} key={`${image}-${index}`}>
              <img src={image} alt={`${project.title} — image ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} />
            </figure>
          ))}
        </section>
      )}

      <section className="project-detail-body page-shell">
        {!isVocalmeet && !isValeChecklist && !isValePelotization && (
          <div className="detail-body-aside">
            <p className="section-kicker"><span>{isEbacGames ? "01" : project.number}</span><span>CASE STUDY</span><span className="kicker-rule" /></p>
            {!isEbacGames && !isValeChecklist && !isTimSmartBriefing && (
              <a className="underlined-link" href={project.sourceUrl} target="_blank" rel="noreferrer">View original case on Notion <ArrowUpRight size={15} aria-hidden="true" /></a>
            )}
          </div>
        )}
        <div className="detail-body-main">
          {Boolean(project.contentSections?.length || project.contentText.trim()) ? (
            <CaseContent text={project.contentText} sections={project.contentSections} prototypeUrl={project.prototypeUrl} />
          ) : (
            <div className="case-content-copy">
              <p>The public case details were not available during this review. Visit the original Notion page to see whether more information is available.</p>
              <a className="button button-secondary" href={project.sourceUrl} target="_blank" rel="noreferrer">Open original case <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          )}
          {isEbacGames && project.prototypeUrl && (
            <a className="button button-secondary case-prototype-button ebac-prototype-button" href={project.prototypeUrl} target="_blank" rel="noreferrer">
              View Prototype <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      {project.presentation && (
        <section className="detail-body-main case-content-copy case-presentation" aria-labelledby="case-presentation-title">
          <h2 id="case-presentation-title">Presentation</h2>
          <div className="case-presentation-frame">
            <iframe
              src={project.presentation.embedUrl}
              title={project.presentation.title}
              loading="eager"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <a className="button button-secondary case-presentation-link" href={project.presentation.url} target="_blank" rel="noreferrer">
            Open presentation <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </section>
      )}
      </section>

      {isEbacGames && images.length > 0 && (
        <section className="detail-gallery page-shell" aria-label={`Images for ${project.title}`}>
          {images.slice(0, 12).map((image, index) => (
            <figure className={`${index === 0 ? "detail-image detail-image-lead" : "detail-image"}${index === 0 ? " detail-image-preserve-full" : ""}`} key={`${image}-${index}`}>
              <img src={image} alt={`${project.title} — image ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} />
            </figure>
          ))}
        </section>
      )}

      <footer className="detail-footer page-shell">
        <a className="detail-back-link" href="/#portfolio"><ArrowLeft size={15} aria-hidden="true" /> Back to all projects</a>
        <a className="detail-linkedin" href={linkedinUrl} target="_blank" rel="noreferrer">Contact on LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
      </footer>
    </main>
  );
}
