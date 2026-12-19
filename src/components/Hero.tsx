import Image from "next/image";
import { HiMapPin } from "react-icons/hi2";
import { profile } from "@/lib/data";
import { ButtonLink } from "./ui";
import { SocialLinks } from "./SocialLinks";

export function Hero({ resumeUrl }: { resumeUrl: string | null }) {
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      {/* soft glow behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[1fr_auto]">
        <div>
          <p className="flex items-center gap-1.5 text-sm text-muted">
            <HiMapPin className="size-4 text-accent" aria-hidden />
            {profile.location}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-3 font-mono text-lg text-accent sm:text-xl">{profile.title}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects" variant="primary">
              View Projects
            </ButtonLink>
            {resumeUrl && (
              <ButtonLink href={resumeUrl} download="Aditya-Waykole-Resume.pdf">
                Download Resume
              </ButtonLink>
            )}
            <ButtonLink href="#contact">Contact Me</ButtonLink>
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        <div className="order-first md:order-last">
          <Image
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            width={413}
            height={393}
            priority
            className="size-36 rounded-2xl border border-line object-cover shadow-2xl shadow-black/40 sm:size-56"
          />
        </div>
      </div>
    </section>
  );
}
