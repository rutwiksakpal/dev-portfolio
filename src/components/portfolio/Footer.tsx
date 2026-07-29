import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border py-10 pb-24 md:pb-10">
      <div className="container-editorial flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <Logo />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Rutwik Sakpal. Open to roles & freelance projects.
        </p>
      </div>
    </footer>
  );
}
