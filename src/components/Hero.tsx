import { FaReact, FaNodeJs, FaPython, FaGitAlt } from "react-icons/fa6";
import Image from "next/image";
import { HiMapPin, HiArrowDown, HiEnvelope } from "react-icons/hi2";
import { profile } from "@/lib/data";
import { ButtonLink } from "./ui";
import { SocialLinks } from "./SocialLinks";

export function Hero({ resumeUrl }: { resumeUrl: string | null }) {
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.35fr_1fr] md:py-24">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <HiMapPin className="size-4 text-accent" aria-hidden />
            {profile.location}
          </p>
          <h1 className="mt-5 text-[clamp(2.6rem,6.5vw,5.6rem)] leading-[.99] font-bold tracking-[-.065em]">
            Aditya <span className="text-accent">Waykole.</span>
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
                Download Resume
              </ButtonLink>
            )}
            <ButtonLink href="#contact"><HiEnvelope aria-hidden /> Contact me</ButtonLink>
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        <div className="orbit">
          <Image src={profile.photo} alt={profile.name} width={413} height={393} priority />
          {[FaReact, FaNodeJs, FaPython, FaGitAlt].map((Icon, index) => (
            <span key={index} title={["React", "Node.js", "Python", "Git"][index]}>
              <Icon aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
