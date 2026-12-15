"use client";

import { useState } from "react";
import { ArrowUpRightIcon, GithubLogoIcon, StarIcon } from "@phosphor-icons/react/ssr";
import { SectionHeading } from "@/components/sections/heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { projects, skills } from "@/lib/data";

const stripes = ["bg-brand", "bg-nb-pink", "bg-nb-blue", "bg-nb-yellow", "bg-nb-purple", "bg-nb-orange"];

const languages = skills.find(({ group }) => group === "Languages");
const filters = ["All", ...(languages?.items ?? []).filter((language) =>
  projects.some(({ tech }) => tech.includes(language)),
)];

export function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(({ tech }) => filter === "All" || tech.includes(filter));
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading n="03" title="Projects" color="bg-nb-yellow" />
      <div role="group" aria-label="Filter projects by language" className="mb-7 flex flex-wrap items-center gap-3 font-mono text-sm font-bold">
        <span aria-hidden className="mr-1">$ ls ./projects</span>
        {filters.map((language) => (
          <button
            key={language}
            type="button"
            aria-pressed={filter === language}
            onClick={() => setFilter(language)}
            className="nb-press cursor-pointer border-2 border-ink bg-card px-3 py-2 shadow-nb-sm aria-pressed:bg-nb-yellow aria-pressed:text-on-accent"
          >
            {language}
          </button>
        ))}
        <span className="sr-only" role="status">{visible.length} projects shown</span>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {visible.map((p, idx) => {
          const href = p.live ?? p.repo;
          return (
            <Card key={p.name} className="nb-hover group relative">
              <div className={`h-3 border-b-2 border-ink ${stripes[idx % stripes.length]}`} aria-hidden />
              <CardHeader>
                <CardTitle className="flex items-start justify-between gap-3 font-mono text-lg">
                  <span className="flex flex-wrap items-center gap-2">
                    {p.name}
                    {p.stars ? (
                      <Badge variant="yellow" className="normal-case">
                        <StarIcon weight="fill" /> {p.stars}
                      </Badge>
                    ) : null}
                  </span>
                  {href && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${p.name}`}
                      className="flex size-8 shrink-0 items-center justify-center border-2 border-ink bg-card transition-colors group-hover:bg-brand group-hover:text-on-accent after:absolute after:inset-0"
                    >
                      {p.live ? (
                        <ArrowUpRightIcon weight="bold" className="size-4" />
                      ) : (
                        <GithubLogoIcon weight="bold" className="size-4" />
                      )}
                    </a>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{p.blurb}</p>
              </CardContent>
              <CardFooter className="flex-wrap gap-2">
                {p.tech.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
