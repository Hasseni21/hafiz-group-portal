import SiteFooter from "./SiteFooter";
import DivisionFooter from "./DivisionFooter";

export default function SiteShell({ bg = "#F8F9FA", fg = "#0F0F12", division = null, children }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: bg, color: fg }}>
      <main className="pt-11">{children}</main>
      {division ? <DivisionFooter brand={division} /> : <SiteFooter />}
    </div>
  );
}