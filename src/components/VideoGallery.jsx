import { useState } from "react";
import VideoCard from "./VideoCard";
import VideoDialog from "./VideoDialog";

// Grid of videos; clicking one opens its details, with previous/next through the same list.
const VideoGallery = ({ videos, className }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const step = (by) => setOpenIndex((i) => (i + by + videos.length) % videos.length);

  return (
    <>
      <div className={`grid items-start ${className}`}>
        {videos.map((video, index) => (
          <VideoCard key={video.id} video={video} onOpen={() => setOpenIndex(index)} />
        ))}
      </div>
      <VideoDialog
        video={videos[openIndex]}
        onClose={() => setOpenIndex(null)}
        onStep={videos.length > 1 ? step : undefined}
      />
    </>
  );
};

export default VideoGallery;
