import { useState } from "react";
import { Play } from "lucide-react";
import { useVimeoMeta } from "@/hooks/useVimeoMeta";
import { formatDuration, videoByline, youtubeThumbnail } from "@/lib/video";

const VideoCard = ({ video, onOpen }) => {
  const { thumbnail, duration } = useVimeoMeta(video.vimeoId);
  const [ytSize, setYtSize] = useState("maxresdefault");
  const src = video.youtubeId ? youtubeThumbnail(video.youtubeId, ytSize) : thumbnail;
  const byline = videoByline(video);
  const detail = video.services?.length ? video.services.join(" · ") : video.summary;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full text-left rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
    >
      <span
        data-cursor="play"
        className={`relative block overflow-hidden rounded-xl bg-zinc-800 ${
          video.youtubeId ? "aspect-video" : "aspect-[9/16]"
        }`}
      >
        {src && (
          <img
            src={src}
            alt=""
            loading="lazy"
            // YouTube answers a missing HD thumbnail with a tiny grey placeholder.
            onLoad={(e) => {
              if (video.youtubeId && e.currentTarget.naturalWidth <= 120) setYtSize("hqdefault");
            }}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <span className="absolute bottom-2 right-2 flex items-center gap-1 px-1.5 py-1 rounded-md bg-black/70 text-white text-[11px] leading-none tabular-nums">
          <Play className="w-2.5 h-2.5 fill-white" aria-hidden="true" />
          {duration ? formatDuration(duration) : null}
        </span>
      </span>

      <span className="block mt-3 text-sm sm:text-base font-semibold text-white leading-snug">{video.title}</span>
      {byline && <span className="block mt-0.5 text-xs sm:text-sm text-zinc-300">{byline}</span>}
      {detail && <span className="mt-1 text-xs sm:text-sm text-zinc-400 line-clamp-2">{detail}</span>}
    </button>
  );
};

export default VideoCard;
