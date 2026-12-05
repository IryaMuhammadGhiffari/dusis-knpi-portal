import { PublicFooter } from "@/components/public-footer";
import { PublicHeader } from "@/components/public-header";
import { ScrollReveal } from "@/components/scroll-reveal";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
      <ScrollReveal />
    </div>
  );
}
