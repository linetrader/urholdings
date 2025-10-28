"use client";

type Props = {
  refEl: React.MutableRefObject<HTMLVideoElement | null>;
  src: string;
};

export function HeroVideo({ refEl, src }: Props) {
  return (
    <div className="relative left-1/2 right-1/2 w-screen -ml-[50vw] -mr-[50vw] overflow-hidden">
      <video
        ref={refEl}
        className="w-screen h-[60vh] sm:h-[70vh] lg:h-[80vh] object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        src={src}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/25" />
    </div>
  );
}
