import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Companions } from "./components/sections/Companions";
import { Features } from "./components/sections/Features";
import { Privacy } from "./components/sections/Privacy";
import { Showcase } from "./components/sections/Showcase";
import { Developer } from "./components/sections/Developer";
import { Download } from "./components/sections/Download";

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Companions />
        <Features />
        <Privacy />
        <Showcase />
        <Developer />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
