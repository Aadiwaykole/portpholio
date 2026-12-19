import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { links } from "@/lib/data";

export const socials = [
  { name: "GitHub", href: links.github, Icon: FaGithub },
  { name: "LinkedIn", href: links.linkedin, Icon: FaLinkedin },
  { name: "LeetCode", href: links.leetcode, Icon: SiLeetcode },
];

/** Row of icon links (GitHub, LinkedIn, LeetCode). */
export function SocialLinks() {
  return (
    <ul className="flex gap-2">
      {socials.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} (opens in a new tab)`}
            className="flex size-11 items-center justify-center rounded-lg border border-line text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
          >
            <Icon className="size-5" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
