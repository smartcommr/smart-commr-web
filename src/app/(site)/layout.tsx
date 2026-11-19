import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/ui/motion-provider";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <MotionProvider>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </MotionProvider>
  );
}
