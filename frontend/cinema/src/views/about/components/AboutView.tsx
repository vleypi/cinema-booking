import { Faq } from "@/widgets/faq";
import { CinemaNetworkSection } from "@/views/about/components/CinemaNetworkSection";
import { HallGalleryCarousel } from "@/views/about/components/HallGalleryCarousel";
import { ManifestSection } from "@/views/about/components/ManifestSection";

export const AboutView = () => (
  <div className="min-h-svh">
    <HallGalleryCarousel />
    <ManifestSection />
    <CinemaNetworkSection />
    <Faq withTopBorder={false} />
  </div>
);
