import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsLink } from "@/data/plans";

export function FloatingWhatsApp() {
  const [visivel, setVisivel] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 320);
    const aoMudarBanner = (event: Event) => {
      const custom = event as CustomEvent<{ open?: boolean }>;
      setBannerOpen(Boolean(custom.detail?.open));
    };
    setBannerOpen(document.documentElement.dataset["privacyBanner"] === "open");
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("novaes:privacy-banner", aoMudarBanner);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("novaes:privacy-banner", aoMudarBanner);
    };
  }, []);

  const mostrar = visivel && !bannerOpen;

  return (
    <a
      href={whatsLink("Olá, NovaesWeb! Vim pelo site e quero tirar uma dúvida.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      aria-hidden={!mostrar}
      tabIndex={mostrar ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-neon px-4 py-3.5 font-semibold text-primary-foreground shadow-neon transition-all duration-300 hover:gap-3.5 sm:bottom-8 sm:right-8 ${
        mostrar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <MessageCircle className="relative h-5 w-5" />
      <span className="relative hidden text-sm sm:inline">Fale conosco</span>
    </a>
  );
}
