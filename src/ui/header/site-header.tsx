import { AccountLinks, HeaderUtilities } from "./header-actions";
import { Logo } from "./logo";
import { MainNav } from "./main-nav";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    // Stays at the top while scrolling, so the menu and account links are always one tap away.
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto flex h-18 max-w-328 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <MobileMenu />
        <Logo />
        <MainNav />
        <div className="ms-auto flex items-center gap-5">
          <AccountLinks className="hidden sm:flex" />
          <HeaderUtilities />
        </div>
      </div>
    </header>
  );
}
