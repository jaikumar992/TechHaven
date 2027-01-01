import "@fontsource-variable/geist";
import "@fontsource-variable/manrope";
import "./global.css";
import "./store.css";
import { Shell } from "../components/Shell";
import { Footer } from "../components/Store";
import { site } from "../lib/site";
export const metadata = {
  metadataBase: new URL(site),
  title: {
    default: "TechHaven | Electronics showroom",
    template: "%s | TechHaven",
  },
  description:
    "Explore phones, laptops, audio, cameras and gaming equipment at TechHaven.",
  openGraph: { images: ["/model0.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>
          <main>{children}</main>
          <Footer />
        </Shell>
      </body>
    </html>
  );
}
