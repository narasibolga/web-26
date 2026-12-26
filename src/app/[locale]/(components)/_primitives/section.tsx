import type { RenderProp } from "@ui-sdk/react/primitive";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";

type SectionProps = {
  id?: string;
  className?: string;
  containerClassName?: string;
  containerRender?: RenderProp;
  children: ReactNode;
};

export const Section = ({
  id,
  className,
  containerClassName,
  containerRender,
  children,
}: SectionProps) => (
  <section id={id} className={className}>
    <Container className={containerClassName} render={containerRender}>
      {children}
    </Container>
  </section>
);
