import { Home, Briefcase, LayoutGrid, MessageCircle } from "lucide-react";

const items = [
  { href: "#top", label: "Home", Icon: Home },
  { href: "#services", label: "Services", Icon: LayoutGrid },
  { href: "#work", label: "Work", Icon: Briefcase },
  { href: "#contact", label: "Contact", Icon: MessageCircle },
];

export function MobileNav() {
  return (
    <nav
      aria-label="Primary"
      className="md:hidden fixed bottom-3 left-3 right-3 z-50 rounded-2xl border border-border bg-background/85 backdrop-blur-xl shadow-2xl"
    >
      <ul className="grid grid-cols-4">
        {items.map(({ href, label, Icon }) => (
          <li key={href}>
            <a
              href={href}
              className="flex flex-col items-center gap-1 py-2.5 text-[11px] text-muted-foreground hover:text-foreground active:text-accent transition"
            >
              <Icon className="h-5 w-5" strokeWidth={1.6} />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
