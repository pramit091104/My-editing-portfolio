import { useQuery } from "@tanstack/react-query";

// Thumbnail and duration for a Vimeo video, fetched once per visit.
export function useVimeoMeta(vimeoId) {
  const { data } = useQuery({
    queryKey: ["vimeo", vimeoId],
    enabled: Boolean(vimeoId),
    staleTime: Infinity,
    queryFn: async () => {
      const res = await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${vimeoId}&width=640`);
      if (!res.ok) throw new Error(`Vimeo request failed: ${res.status}`);
      const { thumbnail_url, duration } = await res.json();
      return { thumbnail: thumbnail_url, duration };
    },
  });
  return data ?? {};
}
