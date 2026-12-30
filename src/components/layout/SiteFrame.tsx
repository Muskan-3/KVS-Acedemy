import { Footer } from "./Footer";
import { Header } from "./Header";

/** The public site's header and footer around a page. */
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" data-theme="sand" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
