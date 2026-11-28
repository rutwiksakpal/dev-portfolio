import logoUrl from "@/assets/logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`brand ${className}`}>
      <span className="brand-mark">
        <img src={logoUrl} alt="" />
      </span>
      <span className="brand-copy">
        <strong>Rutwik Sakpal</strong>
        <small>Web developer</small>
      </span>
    </span>
  );
}
