import { Navigation } from "@/components/layout/navigation";
import { MenuGrid } from "@/components/menu/menu-grid";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export default function Menu() {
  return (
    <div className="min-h-screen" data-testid="page-menu">
      <Navigation />
      
      <main className="pt-20">
        <MenuGrid />
      </main>
      
      <Footer />
      <ScrollToTop />
    </div>
  );
}
