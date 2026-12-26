import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

type NextLink = {
  href: "/map" | "/atlas" | "/history" | "/tourism" | "/gallery";
  label: string;
  primary?: boolean;
};

export function ArticleNextSection({
  heading,
  links,
}: {
  heading: string;
  links: NextLink[];
}) {
  return (
    <section className="border-t border-border bg-background text-foreground">
      <Container className="items-center gap-6 py-16 text-center md:py-20">
        <p className="font-serif text-2xl text-foreground md:text-3xl">
          {heading}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {links.map((link) => (
            <Button
              key={link.href}
              variant={link.primary ? "default" : "outline-foreground"}
              size="lg"
              render={<Link href={link.href} />}
              className="px-6"
            >
              {link.label}
            </Button>
          ))}
        </div>
      </Container>
    </section>
  );
}
