import logoUrl from "@/assets/logo.png";

export function Logo({ className = "", withWordmark = true }: { className?: string; withWordmark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative inline-grid h-10 w-10 place-items-center rounded-xl overflow-hidden">
        <img
          src={logoUrl}
          alt="Rutwik Sakpal logo"
          className="h-full w-full object-contain"
        />
      </span>
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display font-semibold tracking-tight text-[15px]">Rutwik Sakpal</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mt-1">
            SDE · Full-Stack
          </span>
        </span>
      )}
    </span>
  );
}
