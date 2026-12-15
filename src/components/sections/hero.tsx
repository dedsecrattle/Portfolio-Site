import {
  ArrowDownIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
} from "@phosphor-icons/react/ssr";
import { Workstation } from "@/components/workstation";
import { GlitchText } from "@/components/glitch-text";
import { Typewriter } from "@/components/typewriter";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { experience, profile, socials } from "@/lib/data";

export function Hero() {
  const current = experience[0];
  return (
    <section id="top" className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-6xl content-center px-6 py-8 lg:py-12 lg:grid-cols-[52%_48%]">
      {/* stickers */}
      <div className="mb-7 flex flex-wrap gap-3 lg:col-span-2">
        <Badge variant="yellow" shadow="sm" className="-rotate-2">
          <MapPinIcon weight="bold" /> {profile.location}
        </Badge>
        <Badge variant="blue" shadow="sm" className="rotate-1">
          {current.role} @ {current.org}
        </Badge>
        {current.badge && (
          <Badge variant="orange" shadow="sm" className="-rotate-1">
            {current.badge}
          </Badge>
        )}
      </div>

      <div>
        <p className="mb-4 font-mono text-sm sm:text-base">
          <span className="font-bold">prabhat</span>
          <span className="text-muted-foreground">@</span>
          <span className="font-bold">singapore</span>
          <span className="text-muted-foreground">:~$ whoami</span>
        </p>

        <h1 className="text-[min(17vw,6.5rem)] font-bold uppercase leading-[0.95] tracking-tight lg:text-[clamp(5rem,9vw,6.5rem)]">
          {profile.name.split(" ").map((part) => (
            <span key={part} className="block"><GlitchText text={part} />{" "}</span>
          ))}
        </h1>

        <p className="mt-6 max-w-3xl text-base font-bold sm:text-xl lg:text-[1.35rem]">
          <span className="inline-block border-2 border-ink bg-brand px-3 py-1 text-on-accent shadow-nb">
            {profile.tagline}
          </span>
        </p>

        {/* terminal window */}
        <div className="mt-7 w-full max-w-md border-2 border-ink bg-card shadow-nb-lg">
          <div className="flex items-center gap-2 border-b-2 border-ink bg-muted px-3 py-2">
            <span className="size-3 border-2 border-ink bg-nb-pink" aria-hidden />
            <span className="size-3 border-2 border-ink bg-nb-yellow" aria-hidden />
            <span className="size-3 border-2 border-ink bg-brand" aria-hidden />
            <span className="ml-2 font-mono text-xs font-bold uppercase tracking-wide text-muted-foreground">
              ~/prabhat — zsh
            </span>
          </div>
          <p className="px-4 py-3 font-mono text-sm sm:text-base">
            <span className="font-bold text-muted-foreground">$ echo $ROLE</span>
            <br />
            <span className="font-bold">&gt;</span>{" "}
            <Typewriter words={profile.roles} />
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 max-sm:[&>a]:px-3 max-sm:[&>a]:text-sm">
          <a href="#projects" className={buttonVariants({ size: "lg" })}>
            View my work <ArrowDownIcon weight="bold" />
          </a>
          <a href={socials.resume} download className={buttonVariants({ variant: "inverted", size: "lg" })}>
            <DownloadSimpleIcon weight="bold" /> Resume
          </a>
          <div className="flex gap-3">
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "outline", size: "icon-lg" })}
            >
              <GithubLogoIcon weight="bold" /> <span className="sr-only">GitHub</span>
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "outline", size: "icon-lg" })}
            >
              <LinkedinLogoIcon weight="bold" /> <span className="sr-only">LinkedIn</span>
            </a>
            <a href={`mailto:${socials.email}`} className={buttonVariants({ variant: "outline", size: "icon-lg" })}>
              <EnvelopeSimpleIcon weight="bold" /> <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </div>
      <Workstation />
    </section>
  );
}
