import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <Logo />
        <p className="text-center text-sm text-muted-foreground">
          © 2026 MobileMart. A student project demonstration.
        </p>
      </div>
    </footer>
  );
}
