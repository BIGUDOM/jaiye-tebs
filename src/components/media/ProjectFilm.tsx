import { useState } from 'react';

export default function ProjectFilm({ src, poster }: { src: string; poster: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl group">
      {playing ? (
        <video src={src} poster={poster} controls autoPlay className="w-full h-full object-cover" />
      ) : (
        <>
          <img src={poster} alt="Project film" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-background/30 group-hover:bg-background/10 transition-colors" />
          <button onClick={() => setPlaying(true)} aria-label="Watch the film"
            className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-sm tracking-[0.2em] uppercase text-white hover:bg-white/20 transition-colors">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor"><path d="M0 0l12 7-12 7z"/></svg>
              Watch the Film
            </span>
          </button>
        </>
      )}
    </div>
  );
}