import "@fontsource-variable/geist";
import "@fontsource-variable/manrope";
import "./tailwind.css";
export const metadata = {
  title: "TechHaven — Electronics & showroom",
  description:
    "Explore headphones, phones and computers. Discover product specifications, offers and showroom information.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.emeraldTheme||'dark'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
