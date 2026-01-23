import { HeroCarousel } from "@/components/home/HeroCarousel";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BrandManifesto } from "@/components/home/BrandManifesto";
import { FeaturedDrop } from "@/components/home/FeaturedDrop";
import { CraftsmanshipShowcase } from "@/components/home/CraftsmanshipShowcase";
import { BrandStatement } from "@/components/home/BrandStatement";
import { LimitedEdition } from "@/components/home/LimitedEdition";
import { VideoBanner } from "@/components/home/VideoBanner";
import { SocialFeed } from "@/components/home/SocialFeed";
import { TrustStrip } from "@/components/home/TrustStrip";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroCarousel />
      <FeaturedProducts />
      <BrandManifesto />
      <FeaturedDrop />
      <CraftsmanshipShowcase />
      <LimitedEdition />
      <VideoBanner />
      <SocialFeed />
      <TrustStrip />
    </main>
  );
}
