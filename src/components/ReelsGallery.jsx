import { useState } from "react";
import ReelCategoryTabs from "./ReelCategoryTabs";
import VideoGallery from "./VideoGallery";
import { FEATURED_KEY, useReels } from "@/hooks/useReels";

const ReelsGallery = () => {
  const { reels, categories, loading } = useReels();
  const [selected, setSelected] = useState(null);
  // Fall back to the first tab until the user picks one (or if their pick vanished from the sheet).
  const active = categories.some((c) => c.key === selected) ? selected : categories[0]?.key;
  const filtered = reels.filter((r) => (active === FEATURED_KEY ? r.featured : r.category === active));

  if (loading) {
    return (
      <div className="w-full flex justify-center py-16">
        <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-violet-500 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <ReelCategoryTabs value={active} onChange={setSelected} categories={categories} />
      <VideoGallery
        key={active}
        videos={filtered}
        className="grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10"
      />
    </>
  );
};

export default ReelsGallery;
