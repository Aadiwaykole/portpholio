import { HiOutlineDocumentText } from "react-icons/hi2";
import { ButtonLink, Section } from "./ui";
import { Reveal } from "./Reveal";

/** Shows View / Download buttons only when public/resume.pdf exists. */
export function Resume({ resumeUrl }: { resumeUrl: string | null }) {
  return (
    <Section id="resume" eyebrow="07 / Resume" title="Resume">
      <Reveal className="flex max-w-3xl flex-col gap-6 rounded-xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <HiOutlineDocumentText className="size-6" aria-hidden />
        </span>
        {resumeUrl ? (
          <>
            <p className="flex-1 text-muted">My up-to-date resume, with projects, skills and education on one page.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={resumeUrl} external>
                View Resume
              </ButtonLink>
              <ButtonLink href={resumeUrl} download="Aditya-Waykole-Resume.pdf" variant="primary">
                Download Resume
              </ButtonLink>
            </div>
          </>
        ) : (
          <p className="flex-1 text-muted">
            My resume will be available here soon. Until then, feel free to{" "}
            <a href="#contact" className="text-accent underline-offset-4 hover:underline">
              contact me
            </a>{" "}
            for a copy.
          </p>
        )}
      </Reveal>
    </Section>
  );
}
