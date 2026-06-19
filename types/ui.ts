import type { HTMLAttributes, ReactNode } from "react";

export type BaseCardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};
