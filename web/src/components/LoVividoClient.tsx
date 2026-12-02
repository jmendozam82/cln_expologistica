"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  EVENT_PILLARS,
  EVENT_RECAP_POSTER,
  EVENT_RECAP_VIDEO_URL,
  GALLERY_PHOTOS,
  HERO_REEL_PREVIEW_PHOTOS,
  type EventAlbumCategory,
  type EventPhoto,
} from "@/lib/evento-gallery";
import { EVENT_HASHTAG, EVENT_LOCATION, EVENT_MOTTO } from "@/lib/event";

type FilterTab = "all" | EventAlbumCategory;

function getEmbedUrl(url: string): string | null {
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`;
  }
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }
  return null;
}

export default function LoVividoClient() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [reelIndex, setReelIndex] = useState(0);
  const [videoStarted, setVideoStarted] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<EventPhoto | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const hasVideo = EVENT_RECAP_VIDEO_URL.trim().length > 0;
  const embedUrl = useMemo(
    () => (hasVideo ? getEmbedUrl(EVENT_RECAP_VIDEO_URL.trim()) : null),
    [hasVideo]
  );

  // Reel animado automático mientras no haya video o antes de reproducir
  useEffect(() => {
    if (hasVideo) return;
    const id = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % HERO_REEL_PREVIEW_PHOTOS.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [hasVideo]);

  const activePhotos = useMemo(() => {
    if (activeTab === "all") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const lightboxIndex = useMemo(() => {
    if (!lightboxPhoto) return -1;
    return activePhotos.findIndex((p) => p.id === lightboxPhoto.id);
  }, [activePhotos, lightboxPhoto]);

  const goLightbox = useCallback(
    (dir: -1 | 1) => {
      if (activePhotos.length === 0 || lightboxIndex < 0) return;
      const next =
        (lightboxIndex + dir + activePhotos.length) % activePhotos.length;
      setLightboxPhoto(activePhotos[next]);
    },
    [activePhotos, lightboxIndex]
  );

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPhoto(null);
      else if (e.key === "ArrowLeft") goLightbox(-1);
      else if (e.key === "ArrowRight") goLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxPhoto, goLightbox]);

  const visiblePillars = useMemo(() => {
    if (activeTab === "all") return EVENT_PILLARS;
    return EVENT_PILLARS.filter((p) => p.id === activeTab);
  }, [activeTab]);

  const handlePlayMp4 = () => {
    setVideoStarted(true);
    window.setTimeout(() => {
      void videoRef.current?.play().catch(() => {});
    }, 50);
  };

  const countByCategory = useMemo(
    () => ({
      aprender: GALLERY_PHOTOS.filter((p) => p.category === "aprender").length,
      conectar: GALLERY_PHOTOS.filter((p) => p.category === "conectar").length,
      compartir: GALLERY_PHOTOS.filter((p) => p.category === "compartir").length,
    }),
    []
  );

  return (
    <div className="flex flex-col w-full bg-gray-50">
      {/* ════════════════════ 1. HERO CON VIDEO DEL EVENTO ════════════════════ */}
      <section className="relative overflow-hidden bg-cln-950 text-white">
        {/* Fondo sutil unificado con las demás páginas (Home / Agenda / Speakers) */}
        <div className="absolute inset-0 bg-cln-950/70 mix-blend-multiply pointer-events-none" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-t from-cln-950 via-transparent to-transparent pointer-events-none"
          aria-hidden
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            opacity: 0.045,
          }}
          aria-hidden
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Columna izquierda: Tipografía y estilo consistente CLN */}
            <div className="lg:col-span-5 text-left animate-fade-up">
              <span className="inline-block py-1 px-3 rounded-full bg-cln-500/20 text-cln-300 border border-cln-500/30 text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm">
                {EVENT_MOTTO}
              </span>

              <h1 className="font-heading font-extrabold text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
                Así vivimos{" "}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cln-300 to-cln-500">
                  EXPO LOGÍSTICA · CLN · 2026
                </span>
              </h1>

              <p className="text-lg md:text-xl text-cln-200 font-light max-w-2xl mb-4 leading-relaxed">
                Revive los mejores momentos de una jornada inolvidable en{" "}
                <strong className="font-semibold text-white">{EVENT_LOCATION}</strong>.
              </p>

              <p className="text-sm md:text-base text-cln-300 font-medium max-w-2xl mb-8">
                Conocimiento de alto nivel, alianzas estratégicas y comunidad logística reunida en un solo lugar.
              </p>

              <div className="flex flex-col sm:flex-row items-start gap-3.5 mb-6">
                <a
                  href="#album-galeria"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 rounded-lg font-bold text-base shadow-lg shadow-orange-500/30 transition-all hover:-translate-y-1"
                >
                  Explorar álbum &darr;
                </a>
                <a
                  href="#aprender"
                  onClick={() => setActiveTab("all")}
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent hover:bg-white/10 text-white border border-white/30 px-7 py-3.5 rounded-lg font-bold text-base transition-all backdrop-blur-sm"
                >
                  Ver pilares ({GALLERY_PHOTOS.length} fotos)
                </a>
              </div>

              {/* Accesos rápidos por pilar */}
              <div className="flex flex-wrap gap-2">
                {EVENT_PILLARS.map((pillar) => (
                  <a
                    key={pillar.id}
                    href={`#${pillar.id}`}
                    onClick={() => setActiveTab("all")}
                    className="inline-flex items-center gap-2 rounded-full border border-cln-500/30 bg-cln-500/15 hover:bg-cln-500/25 px-3.5 py-1.5 text-xs font-semibold text-cln-200 transition-colors backdrop-blur-sm"
                  >
                    <span>{pillar.badge.split("·")[1]?.trim()}</span>
                    <span className="text-cln-300 font-bold">
                      {countByCategory[pillar.id]}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Columna derecha: Escenario de Video Hero (16:9) */}
            <div
              className="lg:col-span-7 animate-fade-up"
              style={{ animationDelay: "120ms" }}
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/15 bg-cln-900 shadow-[0_25px_75px_rgba(0,0,0,0.55)]">
                {hasVideo && embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title="Video Resumen EXPO LOGÍSTICA CLN 2026"
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : hasVideo ? (
                  <>
                    <video
                      ref={videoRef}
                      src={EVENT_RECAP_VIDEO_URL}
                      poster={EVENT_RECAP_POSTER}
                      controls={videoStarted}
                      playsInline
                      preload="metadata"
                      onPlay={() => setVideoStarted(true)}
                      className="h-full w-full object-cover"
                    />
                    {!videoStarted && (
                      <button
                        type="button"
                        onClick={handlePlayMp4}
                        aria-label="Reproducir video resumen del evento"
                        className="group absolute inset-0 flex flex-col items-center justify-center bg-cln-950/45 transition hover:bg-cln-950/30 cursor-pointer"
                      >
                        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-500 text-white shadow-2xl shadow-orange-500/40 transition-transform duration-300 group-hover:scale-110">
                          <svg
                            className="h-9 w-9 translate-x-0.5"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                        <span className="mt-4 rounded-full border border-white/20 bg-cln-950/75 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                          Ver Video Oficial del Evento
                        </span>
                      </button>
                    )}
                  </>
                ) : (
                  /* Reel dinámico mientras se carga la URL definitiva del video en nilogistic.com */
                  <div className="relative h-full w-full">
                    {HERO_REEL_PREVIEW_PHOTOS.map((src, idx) => (
                      <Image
                        key={src}
                        src={src}
                        alt="Momento destacado EXPO LOGÍSTICA CLN 2026"
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className={`object-cover transition-all duration-1000 ease-out ${
                          idx === reelIndex
                            ? "opacity-100 scale-105"
                            : "opacity-0 scale-100"
                        }`}
                      />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-cln-950/85 via-cln-950/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-200 backdrop-blur-md">
                          <span className="h-2 w-2 rounded-full bg-orange-400 animate-ping" />
                          Video Resumen Oficial · Próximamente
                        </span>
                        <p className="mt-2 font-heading text-lg sm:text-xl font-bold text-white">
                          Reel de apertura · {GALLERY_PHOTOS.length} momentos capturados
                        </p>
                      </div>

                      <a
                        href="#album-galeria"
                        className="inline-flex items-center gap-2 rounded-xl bg-white text-cln-950 hover:bg-orange-500 hover:text-white px-4 py-2.5 text-xs font-extrabold shadow-lg transition-colors"
                      >
                        Explorar Galería ↓
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Cinta de métricas del evento */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: `${GALLERY_PHOTOS.length}`, label: "Fotografías Oficiales" },
              { value: "4 Videos", label: "Video Principal + 3 Reels" },
              { value: "3 Pilares", label: "Aprender · Conectar · Compartir" },
              { value: EVENT_HASHTAG, label: "Comunidad Logística Nicaragüense" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm"
              >
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-orange-400">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-cln-100">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ 2. BARRA DE FILTROS ADHESIVA ════════════════════ */}
      <div
        id="album-galeria"
        className="sticky top-[88px] z-30 border-b border-gray-200 bg-white/95 backdrop-blur-md shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "all"
                  ? "bg-cln-950 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Todas ({GALLERY_PHOTOS.length})
            </button>
            {EVENT_PILLARS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveTab(p.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === p.id
                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/25"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {p.badge.split("·")[1]?.trim()} ({countByCategory[p.id]})
              </button>
            ))}
          </div>

          <span className="text-xs font-semibold text-gray-500 hidden sm:inline">
            Haz clic en cualquier fotografía para ampliar en pantalla completa
          </span>
        </div>
      </div>

      {/* ════════════════════ 3. ÁLBUMES: APRENDER · CONECTAR · COMPARTIR ════════════════════ */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {visiblePillars.map((pillar, pillarIdx) => {
          const photos = GALLERY_PHOTOS.filter((p) => p.category === pillar.id);
          const reelOnRight = pillarIdx % 2 === 1;

          return (
            <section key={pillar.id} id={pillar.id} className="scroll-mt-40 space-y-8">
              {/* Encabezado editorial del pilar */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-6">
                <div className="max-w-3xl space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-cln-950 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-400">
                    {pillar.badge}
                  </div>
                  <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-cln-950">
                    {pillar.title}
                  </h2>
                  <p className="text-base sm:text-lg font-semibold text-cln-700">
                    {pillar.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="shrink-0 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-cln-950 shadow-sm">
                    <span
                      className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${pillar.accentClass}`}
                    />
                    1 Reel · {photos.length} fotografías
                  </span>
                </div>
              </div>

              {/* Bloque completo: el Reel permanece sticky hasta el final de la última foto de la sección */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div
                  className={`lg:col-span-4 lg:sticky lg:top-40 ${
                    reelOnRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ReelVideoCard
                    title={pillar.badge.split("·")[1]?.trim() ?? pillar.title}
                    reelUrl={pillar.reelUrl}
                    posterUrl={pillar.reelPoster}
                    accentClass={pillar.accentClass}
                  />
                </div>

                <div
                  className={`lg:col-span-8 ${
                    reelOnRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="columns-1 sm:columns-2 gap-4 space-y-4">
                    {photos.map((photo, idx) => (
                      <PhotoCard
                        key={photo.id}
                        photo={photo}
                        label={pillar.badge.split("·")[1]?.trim() ?? ""}
                        delayMs={Math.min(idx * 45, 450)}
                        onOpen={() => setLightboxPhoto(photo)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ════════════════════ 4. CIERRE POST-EVENTO ════════════════════ */}
      <section className="bg-cln-950 text-white py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block rounded-full border border-orange-400/30 bg-orange-500/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-orange-300">
            {EVENT_HASHTAG} · Comunidad Logística Nicaragüense
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold">
            Gracias por construir juntos el encuentro logístico del año
          </h2>
          <p className="text-cln-200 max-w-2xl mx-auto text-base">
            Cada conferencia, alianza y conversación en EXPO LOGÍSTICA · CLN · 2026 impulsa el futuro de la cadena de suministro en Nicaragua y Centroamérica.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/ponentes"
              className="rounded-xl bg-orange-500 hover:bg-orange-600 px-6 py-3 font-bold text-sm text-white shadow-lg transition-colors"
            >
              Ver Speakers 2026
            </Link>
            <Link
              href="/patrocinadores"
              className="rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-6 py-3 font-bold text-sm text-white transition-colors"
            >
              Conocer Sponsors
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-white/25 bg-transparent hover:bg-white/10 px-6 py-3 font-bold text-sm text-cln-100 transition-colors"
            >
              Volver al Inicio
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════ 5. VISOR LIGHTBOX ════════════════════ */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cln-950/95 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative w-full max-w-6xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top controls */}
            <div className="w-full flex items-center justify-between gap-4 pb-3 text-white">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
                  {lightboxPhoto.category}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-300">
                  {lightboxIndex + 1} de {activePhotos.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={lightboxPhoto.src}
                  download={`${lightboxPhoto.id}.webp`}
                  className="rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-bold text-white transition-colors"
                >
                  Descargar
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(null)}
                  aria-label="Cerrar vista ampliada"
                  className="rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  ✕ Cerrar
                </button>
              </div>
            </div>

            {/* Image stage */}
            <div className="relative flex items-center justify-center w-full">
              <button
                type="button"
                onClick={() => goLightbox(-1)}
                aria-label="Foto anterior"
                className="absolute left-1 sm:left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 hover:bg-orange-500 text-white text-xl font-bold transition-colors cursor-pointer"
              >
                ‹
              </button>

              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                width={lightboxPhoto.width}
                height={lightboxPhoto.height}
                sizes="95vw"
                className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl"
                priority
              />

              <button
                type="button"
                onClick={() => goLightbox(1)}
                aria-label="Siguiente foto"
                className="absolute right-1 sm:right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 hover:bg-orange-500 text-white text-xl font-bold transition-colors cursor-pointer"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PhotoCard({
  photo,
  label,
  delayMs,
  onOpen,
}: {
  photo: EventPhoto;
  label: string;
  delayMs: number;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      style={{ animationDelay: `${delayMs}ms` }}
      className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-cln-950 shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl animate-fade-up cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500"
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cln-950/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end justify-between p-4">
        <span className="rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-bold text-white">
          {label}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg">
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 3 21 3 21 9" />
            <polyline points="9 21 3 21 3 15" />
            <line x1="21" x2="14" y1="3" y2="10" />
            <line x1="3" x2="10" y1="21" y2="14" />
          </svg>
        </span>
      </div>
    </button>
  );
}

function ReelVideoCard({
  title,
  reelUrl,
  posterUrl,
  accentClass,
}: {
  title: string;
  reelUrl: string;
  posterUrl: string;
  accentClass: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);
  const [isLandscape, setIsLandscape] = useState(false);

  const handlePlay = () => {
    setStarted(true);
    window.setTimeout(() => {
      void videoRef.current?.play().catch(() => {});
    }, 50);
  };

  return (
    <div className="overflow-hidden rounded-3xl bg-cln-950 text-white shadow-2xl ring-1 ring-black/10">
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${accentClass}`} />
          <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-orange-300">
            Reel · {title}
          </span>
        </div>
        <span className="text-[11px] font-semibold text-slate-300">Video CLN</span>
      </div>

      <div
        className={`relative w-full bg-black ${
          isLandscape ? "aspect-video" : "aspect-[9/16]"
        }`}
      >
        <video
          ref={videoRef}
          src={reelUrl}
          poster={posterUrl}
          controls={started}
          playsInline
          preload="metadata"
          onPlay={() => setStarted(true)}
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (v.videoWidth > 0 && v.videoHeight > 0) {
              setIsLandscape(v.videoWidth > v.videoHeight);
            }
          }}
          className="h-full w-full object-contain bg-cln-950"
        />

        {!started && (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Reproducir Reel de ${title}`}
            className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-cln-950/80 via-cln-950/30 to-transparent transition hover:bg-cln-950/35 cursor-pointer"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-white shadow-xl shadow-orange-500/40 transition-transform duration-300 group-hover:scale-110">
              <svg
                className="h-7 w-7 translate-x-0.5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="mt-3 rounded-full border border-white/25 bg-cln-950/75 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
              Reproducir Reel · {title}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
