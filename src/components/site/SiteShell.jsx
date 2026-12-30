import SiteFooter from "./SiteFooter";

export default function SiteShell({ bg = "#F8F9FA", fg = "#0F0F12", children }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: bg, color: fg }}>
      <main className="pt-11">{children}</main>
      <SiteFooter />
    </div>
  );
}