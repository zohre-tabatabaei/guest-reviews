import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Vazirmatn } from "next/font/google";
import { SiteHeader } from "@/ui/header/site-header";
import { ToastProvider } from "@/ui/common/toast";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
});

export const metadata: Metadata = {
  // Each branch names its version, so a shared link shows which one it opens.
  title: { default: "دیدگاه مهمانان · نسخه پیشنهادی", template: "%s · نسخه پیشنهادی" },
  description: "نسخه پیشنهادی: طرح همراه با تغییرهای تجربه کاربری",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111113" },
  ],
};

// Runs before the first paint so a saved dark theme never flashes white.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

// Notes whether the reader last used the keyboard or a pointer (mouse, finger), so focus rings show
// only for keyboard users. Browsers also ring a tapped <select> or the first button of an opened
// dialog, which looks like an error frame to someone using touch.
const inputScript = `(function(){var d=document.documentElement;d.setAttribute("data-input","keyboard");addEventListener("keydown",function(e){if(!e.metaKey&&!e.ctrlKey&&!e.altKey)d.setAttribute("data-input","keyboard")},true);addEventListener("pointerdown",function(){d.setAttribute("data-input","pointer")},true)})()`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The CSP only lets scripts with this request's nonce run (see src/proxy.ts).
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="fa" dir="rtl" data-theme="light" className={vazirmatn.variable} suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: inputScript }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <ToastProvider>
          <SiteHeader />
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
