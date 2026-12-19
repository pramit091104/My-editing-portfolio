import { useInView } from "../hooks/useInView";
import { ExternalLink } from "lucide-react";
import BrandCarousel from "./BrandCarousel";
import { BRANDS, BRANDS_SECTION, OWNER } from "@/constants/uiTexts";

const BrandsSection = () => {
  const [headerRef, headerInView] = useInView({ threshold: 0.05 });

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-8 sm:mb-16 transition-all duration-700 ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-2 sm:mb-4">
            {BRANDS_SECTION.heading}{" "}
            <span className="text-violet-400">
              {BRANDS_SECTION.headingAccent}
            </span>
          </h2>
          <p className="text-xs sm:text-base md:text-lg text-zinc-300 max-w-2xl mx-auto">{BRANDS_SECTION.subtitle}</p>
        </div>

        <BrandCarousel brands={BRANDS} />

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-xl font-bold text-white mb-3">
            {BRANDS_SECTION.ctaTitle}{" "}
            <span className="text-violet-400">{BRANDS_SECTION.ctaTitleAccent}</span>
          </h3>
          <p className="text-zinc-300 mb-4">{BRANDS_SECTION.ctaSubtitle}</p>
          <a
            href={`mailto:${OWNER.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-violet-500 text-white font-semibold rounded-lg hover:bg-violet-600 transition-colors duration-300"
          >
            <span>{BRANDS_SECTION.ctaButton}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
