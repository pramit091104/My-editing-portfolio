export const formatDuration = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;

export const embedUrl = (video) =>
  video.youtubeId
    ? `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`
    : `https://player.vimeo.com/video/${video.vimeoId}?title=0&byline=0&portrait=0&autoplay=1`;

export const youtubeThumbnail = (id, size) => `https://img.youtube.com/vi/${id}/${size}.jpg`;

// "Client" line under a title; falls back to the category when no client is given.
export const videoByline = (video) =>
  video.client || (video.category !== video.title ? video.category : "");
