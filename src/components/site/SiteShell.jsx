import SiteFooter from "./SiteFooter";
import TopSwitcher from "./TopSwitcher";

export default function SiteShell({ active, bg = "#F8F9FA", fg = "#0F0F12", children }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: bg, color: fg }}>
      <TopSwitcher active={active} />
      <main className="pt-11">{children}</main>
      <SiteFooter />
    </div>
  );
}