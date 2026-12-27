import Image from "next/image";
import { HiMapPin, HiArrowDown, HiArrowDownTray } from "react-icons/hi2";
import { profile } from "@/lib/data";
import { ButtonLink } from "./ui";
import { SocialLinks } from "./SocialLinks";

export function Hero({ resumeUrl }: { resumeUrl: string | null }) {
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <HiMapPin className="size-4 text-accent" aria-hidden />
            {profile.location}
          </p>
          <h1 className="mt-5 text-[clamp(2.6rem,6.5vw,5.6rem)] leading-[.99] font-bold tracking-[-.065em]">
            Aditya<br /> <span className="text-accent">Waykole.</span>
          </h1>
          <p className="mt-5 text-xl font-medium tracking-tight sm:text-3xl">{profile.title}</p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            I build web apps that turn meeting recordings into searchable notes and GitHub activity into insights for developers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects" variant="primary">
              View projects <HiArrowDown aria-hidden />
            </ButtonLink>
            {resumeUrl && (
              <ButtonLink href={resumeUrl} download="Aditya-Waykole-Resume.pdf">
                Résumé <HiArrowDownTray aria-hidden />
              </ButtonLink>
            )}

          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        <details className="portrait">
          <summary aria-label="Toggle portrait and personal introduction">
            <Image src={profile.photo} alt={profile.name} width={413} height={393} priority />
            <span className="caption">Aditya Waykole <span>Flip card ↻</span></span>
          <svg aria-hidden="true" viewBox="0 0 100 100">
            {Array.from({length: 12}, (_, i) => (
              <path key={i} transform={`rotate(${i * 30} 50 50)`} d="M50 50V2" stroke="currentColor" strokeWidth="11" />
            ))}
          </svg>
          </summary>
          <div className="reverse">
            <strong>Behind the code</strong>
            <p>I study AI and machine learning at PES Modern College of Engineering in Pune. I built MeetMind to connect each answer to the exact moment in a video.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
