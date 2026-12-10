import ScrollReveal from './ScrollReveal'

interface ProjectIntroProps {
    title: string
    period: string
    focus: string
    summary: string
    imageUrl?: string
    href: string
}

/* Case-study opener. Shares the Work page's measure (.case-wrap) so the
   title lands in the same place you clicked from. */
export default function ProjectIntro({ title, period, focus, summary, imageUrl }: ProjectIntroProps) {
    return (
        <ScrollReveal>
            <div className="case-wrap pt-16 pb-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16 items-center">
                <div>
                    <h1
                        className="mb-4"
                        style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.85, color: "var(--ink)" }}
                    >
                        {title}
                    </h1>
                    <p className="mono-label mb-6" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                        {focus} · {period}
                    </p>
                    <p className="max-w-[60ch]" style={{ fontSize: "1.2rem", lineHeight: 1.5, color: "var(--ink)" }}>
                        {summary}
                    </p>
                </div>

                {imageUrl && (
                    <div className="hidden md:flex items-center justify-center">
                        <img
                            className="max-h-[360px] w-auto max-w-full object-contain"
                            src={imageUrl}
                            alt={`${title} preview`}
                        />
                    </div>
                )}
            </div>
        </ScrollReveal>
    )
}
