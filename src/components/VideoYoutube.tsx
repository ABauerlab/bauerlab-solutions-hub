"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/** Só carrega o player do YouTube depois do clique, para a página abrir leve. */
const VideoYoutube = ({ id, titulo }: { id: string; titulo: string }) => {
  const [tocando, setTocando] = useState(false);
  return (
    <div className="captura relative aspect-video bg-[#15101f]">
      {tocando ? (
        <iframe src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full" />
      ) : (
        <button type="button" onClick={() => setTocando(true)} className="group absolute inset-0 h-full w-full" aria-label={`Assistir: ${titulo}`}>
          <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" className="h-full w-full object-cover" width={1280} height={720} />
          <span className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-[#15101f] transition-transform duration-300 group-hover:scale-105 md:left-8 md:bottom-8">
            <Play size={18} aria-hidden className="fill-current" /> Assistir
          </span>
        </button>
      )}
    </div>
  );
};

export default VideoYoutube;
