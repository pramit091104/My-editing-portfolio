import Navigation from "@/components/Navigation";
import ReelsGallery from "@/components/ReelsGallery";
import VideoGallery from "@/components/VideoGallery";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { useInView } from "@/hooks/useInView";
import { PORTFOLIO, OWNER, YOUTUBE_VIDEOS } from "@/constants/uiTexts";

const Portfolio = () => {
  const [footerRef, footerInView] = useInView({ threshold: 0.05 });

  return (
    <PageTransition>
      <Navigation />
      <main className="min-h-screen w-full bg-zinc-950 text-zinc-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32">
          <header className="mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-5xl font-bold text-white">
              {PORTFOLIO.heading} <span className="text-violet-400">{PORTFOLIO.headingAccent}</span>
            </h1>
            <p className="mt-2 sm:mt-3 text-sm sm:text-lg text-zinc-300">{PORTFOLIO.subtitle}</p>
          </header>

          <ReelsGallery />

          <section className="mt-16 sm:mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{PORTFOLIO.longForm.heading}</h2>
            <p className="mt-1.5 mb-6 sm:mb-8 text-sm sm:text-base text-zinc-300">{PORTFOLIO.longForm.subtitle}</p>
            <VideoGallery videos={YOUTUBE_VIDEOS} className="sm:grid-cols-2 gap-x-6 gap-y-8 sm:gap-y-10" />
          </section>

          <section className="my-16 sm:my-24 pt-10 sm:pt-12 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{PORTFOLIO.cta.heading}</h2>
            <a
              href={`mailto:${OWNER.email}`}
              className="self-start px-6 py-3 bg-violet-600 text-white text-sm sm:text-base font-semibold rounded-lg hover:bg-violet-700 transition-colors"
            >
              {PORTFOLIO.cta.button}
            </a>
          </section>
        </div>

        <Footer
          footerRef={footerRef}
          className={`transition-all duration-700 ${
            footerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        />
      </main>
    </PageTransition>
  );
};

export default Portfolio;
