import { ViewTransition, type ReactNode } from "react";

type PageTransitionProps = {
  children: ReactNode;
};

export default function PageTransition({ children }: PageTransitionProps) {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "page-forward",
        "nav-back": "page-back",
        default: "page-crossfade",
      }}
      exit={{
        "nav-forward": "page-forward",
        "nav-back": "page-back",
        default: "page-crossfade",
      }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
