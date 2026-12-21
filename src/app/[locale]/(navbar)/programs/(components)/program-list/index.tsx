"use client";

import { SearchRemoveIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Link } from "@/i18n/navigation";
import { useUpdateSearchParams } from "@/i18n/search-params";
import { formatLocaleDate } from "@/lib/datetime";
import type { ProgramMeta } from "@/lib/programs";

import { useActiveTag } from "./use-active-tag";

type ProgramListProps = {
  programs: ProgramMeta[];
};

const programTags = ["all", "soshum", "saintek", "agro", "medika"] as const;

export function ProgramTagFilter() {
  const t = useTranslations("programs");
  const activeTag = useActiveTag();
  const updateSearchParams = useUpdateSearchParams();

  const selectTag = (tag: string) => {
    updateSearchParams((params) => {
      if (tag === "all") params.delete("tag");
      else params.set("tag", tag);
    });
  };

  return (
    <ToggleGroup
      deselectable={false}
      spacing={4}
      value={[activeTag]}
      onValueChange={([next]) => {
        if (next) selectTag(next);
      }}
      className="z-10 flex-wrap justify-center"
    >
      {programTags.map((tag) => (
        <ToggleGroupItem
          key={tag}
          value={tag}
          className="h-auto min-w-0 rounded-none bg-transparent p-0 text-sm font-medium text-white uppercase underline-offset-4 hover:bg-transparent hover:text-white hover:underline aria-pressed:bg-transparent aria-pressed:underline"
        >
          {t(`tags.${tag}`)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function ProgramList({ programs }: ProgramListProps) {
  const t = useTranslations("programs");
  const locale = useLocale();
  const activeTag = useActiveTag();
  const updateSearchParams = useUpdateSearchParams();

  const filtered =
    activeTag === "all"
      ? programs
      : programs.filter((a) => a.tags.includes(activeTag));

  return (
    <div className="flex flex-col gap-8">
      {filtered.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HugeiconsIcon icon={SearchRemoveIcon} />
            </EmptyMedia>
            <EmptyTitle>{t("tags.empty.title")}</EmptyTitle>
            <EmptyDescription>{t("tags.empty.description")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline-foreground"
              onClick={() =>
                updateSearchParams((params) => params.delete("tag"))
              }
            >
              {t("tags.empty.showAll")}
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((program) => (
            <li key={program.slug}>
              <Link
                href={`/programs/${program.slug}`}
                className="group block border border-border transition-colors hover:bg-border/20"
              >
                <div className="relative aspect-4/3 w-full bg-muted">
                  {program.image && (
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  )}
                  {program.tags[0] && (
                    <Badge
                      variant="glass"
                      className="absolute top-2 left-2 z-10 rounded-none lowercase"
                    >
                      {program.tags[0]}
                    </Badge>
                  )}
                </div>
                <div className="space-y-1 p-3">
                  <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-xs text-muted-foreground uppercase">
                    {program.author && (
                      <>
                        <span className="min-w-0 truncate">
                          {program.author}
                        </span>
                        <span aria-hidden="true">-</span>
                      </>
                    )}
                    <time dateTime={program.date} className="tabular-nums">
                      {formatLocaleDate(program.date, locale, "programDate")}
                    </time>
                  </div>
                  <h2 className="line-clamp-2 font-heading text-2xl wrap-break-word text-foreground">
                    {program.title}
                  </h2>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
