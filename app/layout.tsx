import "@fontsource-variable/geist";
import "@fontsource-variable/manrope";
import "./tailwind.css";
export const metadata = {
  title: "TechHaven — Electronics & showroom",
  description:
    "Explore headphones, phones and computers. Compare specifications and order for showroom collection.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.theme||'light'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
