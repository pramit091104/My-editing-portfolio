import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { PORTFOLIO, whatsappVideoLink } from "@/constants/uiTexts";
import { useVimeoMeta } from "@/hooks/useVimeoMeta";
import { embedUrl, formatDuration, videoByline } from "@/lib/video";

const TEXT = PORTFOLIO.details;
const NAV_BUTTON =
  "w-10 h-10 rounded-lg border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-500 transition-colors";

const CloseButton = () => (
  <Dialog.Close
    aria-label="Close"
    className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
  >
    <X className="w-5 h-5" />
  </Dialog.Close>
);

const VideoDialog = ({ video, onClose, onStep }) => {
  const { duration } = useVimeoMeta(video?.vimeoId);
  if (!video) return null;

  const wide = Boolean(video.youtubeId);
  const meta = [videoByline(video), duration && formatDuration(duration)].filter(Boolean).join(" · ");
  const sections = [
    [TEXT.about, video.summary],
    [TEXT.goal, video.goal],
    [TEXT.role, video.role || video.services?.join(" · ")],
    [TEXT.result, video.result],
  ].filter(([, text]) => text);

  const onKeyDown = (e) => {
    if (!onStep) return;
    if (e.key === "ArrowLeft") onStep(-1);
    if (e.key === "ArrowRight") onStep(1);
  };

  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/80" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={onKeyDown}
          // Keep focus on the popup, not the player, so arrow keys and Escape work straight away.
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            e.currentTarget.focus();
          }}
          className={`fixed z-[101] inset-0 flex flex-col overflow-y-auto bg-zinc-950 text-zinc-100 focus:outline-none sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-h-[90vh] sm:rounded-2xl sm:border sm:border-zinc-800 ${
            wide ? "sm:w-[min(92vw,900px)]" : "sm:flex-row sm:w-auto sm:max-w-[92vw] sm:overflow-hidden"
          }`}
        >
          {/* Close sits in its own bar on phones and in the details on larger screens, clear of player controls. */}
          <div
            className={`flex justify-end p-1 sm:absolute sm:z-10 sm:right-4 sm:p-0 ${wide ? "sm:hidden" : "sm:top-4"}`}
          >
            <CloseButton />
          </div>

          <div
            className={`shrink-0 bg-black ${
              wide ? "w-full aspect-video" : "w-full h-[60dvh] sm:w-auto sm:h-[min(80vh,700px)] sm:aspect-[9/16]"
            }`}
          >
            <iframe
              key={video.id}
              src={embedUrl(video)}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>

          <div
            className={`relative flex flex-col flex-1 p-5 sm:p-7 ${wide ? "" : "sm:w-[380px] sm:flex-none sm:overflow-y-auto"}`}
          >
            {wide && (
              <div className="hidden sm:block absolute top-4 right-4">
                <CloseButton />
              </div>
            )}
            <Dialog.Title className="text-xl sm:text-2xl font-bold text-white leading-tight sm:pr-10">
              {video.title}
            </Dialog.Title>
            {meta && <p className="mt-1.5 text-sm text-zinc-400">{meta}</p>}

            {sections.length > 0 && (
              <dl className="mt-6 space-y-5">
                {sections.map(([label, text]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold text-zinc-400">{label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-zinc-200">{text}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-auto pt-6 flex items-center justify-between gap-4">
              <a
                href={whatsappVideoLink(video.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
              >
                {TEXT.cta}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              {onStep && (
                <div className="flex gap-2 shrink-0">
                  <button type="button" aria-label="Previous video" onClick={() => onStep(-1)} className={NAV_BUTTON}>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button type="button" aria-label="Next video" onClick={() => onStep(1)} className={NAV_BUTTON}>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default VideoDialog;
