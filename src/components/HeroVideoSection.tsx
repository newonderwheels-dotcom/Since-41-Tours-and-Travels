"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MessageCircle,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Plane,
  ShieldCheck,
  Briefcase,
  PhoneCall,
} from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

export function HeroVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(true);
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [slowFallback, setSlowFallback] = useState(false);

  // Determine viewport (mount only ONE <video> element to avoid double streaming/audio)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Detect slow connections, Data Saver mode, or prefers-reduced-motion
  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: NetworkInformationLike };
    const saveData = nav.connection?.saveData === true;
    const effectiveType = nav.connection?.effectiveType;
    const isVerySlow = effectiveType === "slow-2g" || effectiveType === "2g";

    if (prefersReduced || saveData || isVerySlow) {
      setShouldLoadVideo(false);
      setSlowFallback(true);
    }
  }, []);

  // Attempt safe muted autoplay once the single active video element mounts
  useEffect(() => {
    if (!shouldLoadVideo || isDesktop === null || !videoRef.current) return;
    const el = videoRef.current;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [shouldLoadVideo, isDesktop]);

  const handleManualPlay = () => {
    if (!shouldLoadVideo) {
      setSlowFallback(false);
      setShouldLoadVideo(true);
      setTimeout(() => {
        videoRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
      }, 150);
      return;
    }

    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const whatsappHeroUrl = buildWhatsAppUrl(
    "Hello Since 41 Tours & Travels! I visited your website and would like to enquire about tour packages, visa assistance, or flight bookings."
  );

  return (
    <section
      aria-label="Since 41 Tours & Travels Hero"
      className="relative bg-navy-950 text-white overflow-hidden"
    >
      {/* Ambient cinematic background glow derived from the hero poster (no extra stock video) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/hero-poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20 blur-3xl scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/90 to-navy-950/95" />
        <div
          className="absolute -top-28 right-[12%] h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #e5b43b 0%, rgba(229,180,59,0) 70%)",
          }}
        />
      </div>

      {/* MOBILE HERO: Full vertical 9:16 video above the fold with minimal cropping */}
      <div className="relative lg:hidden">
        <div className="relative w-full aspect-[9/16] max-h-[84dvh] mx-auto bg-navy-900 overflow-hidden">
          {/* Instant LCP fallback poster */}
          <Image
            src="/images/hero-poster.webp"
            alt="Since 41 Tours & Travels storefront in Irinjalakuda, Kerala"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className={`object-cover object-center transition-opacity duration-700 ${
              videoReady && !videoError ? "opacity-0" : "opacity-100"
            }`}
          />

          {shouldLoadVideo && !videoError && isDesktop === false && (
            <video
              ref={videoRef}
              src="/api/hero-video"
              poster="/images/hero-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              width={478}
              height={850}
              onCanPlay={() => setVideoReady(true)}
              onPlaying={() => {
                setVideoReady(true);
                setIsPlaying(true);
              }}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoError(true)}
              className="absolute inset-0 h-full w-full object-cover object-center"
            >
              <source src="/api/hero-video" type="video/mp4" />
            </video>
          )}

          {/* Soft dark scrim strictly for readable text without obscuring branding */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/35 to-navy-950/30"
            aria-hidden="true"
          />

          {/* Compact video controls */}
          <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
            {shouldLoadVideo && !videoError && (
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-950/65 text-white border border-white/20 backdrop-blur-md"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={handleManualPlay}
              aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-950/65 text-white border border-white/20 backdrop-blur-md"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
          </div>

          {/* Mobile foreground hero copy */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-7 pt-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-navy-950/65 backdrop-blur-sm px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-300 mb-3">
              Irinjalakuda, Kerala
            </span>
            <h1 className="font-display text-[clamp(1.95rem,7vw,2.65rem)] font-bold leading-[1.08] tracking-tight text-white drop-shadow-sm">
              Your Journey, Our Commitment.
            </h1>
            <p className="mt-2.5 text-sm text-white/90 leading-relaxed max-w-md drop-shadow-sm">
              Travel, Visa Assistance, Flight Bookings &amp; More – All Under One Roof.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <Link
                href="/packages"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 text-navy-950 font-semibold text-sm px-5 py-3 shadow-lg"
              >
                Explore Tour Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 backdrop-blur-md text-white font-semibold text-sm px-5 py-3"
              >
                <MessageCircle className="w-4 h-4 text-gold-300" />
                Contact on WhatsApp
              </a>
            </div>
            {slowFallback && (
              <p className="mt-3 text-[11px] text-white/75">
                Showing optimized poster image for your connection. Tap play to stream video.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* DESKTOP HERO: Editorial split layout preserving exact 9:16 video aspect ratio */}
      <div className="relative hidden lg:block">
        <div className="mx-auto max-w-7xl px-6 py-12 xl:py-16 min-h-[calc(100dvh-112px)] max-h-[900px] grid grid-cols-12 items-center gap-10 xl:gap-14">
          {/* Left Copy Column */}
          <div className="col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/35 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
              <span className="h-2 w-2 rounded-full bg-gold-400" />
              Since 41 Tours &amp; Travels · Irinjalakuda, Kerala
            </div>

            <h1 className="font-display text-[clamp(2.85rem,4.5vw,4.4rem)] font-bold leading-[1.06] tracking-tight text-white">
              Your Journey,
              <br />
              <span className="text-gold-400">Our Commitment.</span>
            </h1>

            <p className="text-lg xl:text-xl text-white/85 leading-relaxed max-w-xl">
              Travel, Visa Assistance, Flight Bookings &amp; More – All Under One Roof.
            </p>

            <p className="text-sm text-white/65 max-w-lg leading-relaxed">
              {SITE.secondaryTagline} Discover curated international departures, domestic
              India holidays, Schengen &amp; GCC visa support, and Germany career pathways.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm xl:text-base px-7 py-3.5 transition-all shadow-[0_12px_30px_-10px_rgba(229,180,59,0.65)]"
              >
                Explore Tour Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/8 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-sm xl:text-base px-7 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-300" />
                Contact on WhatsApp
              </a>
            </div>

            {/* Quick Service Pills satisfying Visa Assistance, Flight Booking & Germany */}
            <div className="pt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
              <Link
                href="/visa-services"
                className="group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-gold-400/40 px-3.5 py-3 transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-xs font-medium text-white/90 group-hover:text-white">
                  Visa Assistance
                </span>
              </Link>
              <Link
                href="/ticket-booking"
                className="group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-gold-400/40 px-3.5 py-3 transition-all"
              >
                <Plane className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-xs font-medium text-white/90 group-hover:text-white">
                  Flight Booking
                </span>
              </Link>
              <Link
                href="/germany-opportunities"
                className="group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-gold-400/40 px-3.5 py-3 transition-all"
              >
                <Briefcase className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-xs font-medium text-white/90 group-hover:text-white">
                  Germany Careers
                </span>
              </Link>
              <a
                href={`tel:${SITE.helpline}`}
                className="group flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-gold-400/40 px-3.5 py-3 transition-all"
              >
                <PhoneCall className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-xs font-medium text-white/90 group-hover:text-white">
                  24×7 Helpline
                </span>
              </a>
            </div>
          </div>

          {/* Right Vertical 9:16 Video Showcase (exact natural aspect ratio preserved) */}
          <div className="col-span-5 flex justify-center xl:justify-end">
            <div className="relative w-full max-w-[350px] xl:max-w-[380px]">
              {/* Subtle gold corner glow behind frame */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2.2rem] opacity-40 blur-xl"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(229,180,59,0.55) 0%, rgba(11,31,58,0.15) 60%, rgba(229,180,59,0.35) 100%)",
                }}
                aria-hidden="true"
              />

              <div className="relative aspect-[478/850] w-full overflow-hidden rounded-[2rem] border border-gold-400/35 bg-navy-900 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.75)]">
                {/* Fallback poster image always ready for instant LCP */}
                <Image
                  src="/images/hero-poster.webp"
                  alt="Since 41 Tours & Travels promotional video preview"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="380px"
                  className={`object-cover object-center transition-opacity duration-700 ${
                    videoReady && !videoError ? "opacity-0" : "opacity-100"
                  }`}
                />

                {shouldLoadVideo && !videoError && isDesktop === true && (
                  <video
                    ref={videoRef}
                    src="/api/hero-video"
                    poster="/images/hero-poster.webp"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    width={478}
                    height={850}
                    onCanPlay={() => setVideoReady(true)}
                    onPlaying={() => {
                      setVideoReady(true);
                      setIsPlaying(true);
                    }}
                    onPause={() => setIsPlaying(false)}
                    onError={() => setVideoError(true)}
                    className="h-full w-full object-contain bg-navy-950"
                  >
                    <source src="/api/hero-video" type="video/mp4" />
                  </video>
                )}

                {/* Minimal top label & subtle bottom controls */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-navy-950/60 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/75 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                    Official Reel
                  </span>
                  <span className="text-[11px] font-medium text-white/80 bg-navy-950/55 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    {SITE.instagramHandle}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleManualPlay}
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/70 hover:bg-navy-900 text-white border border-white/20 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium transition-colors"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-gold-400" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-gold-400 ml-0.5" />
                        Play
                      </>
                    )}
                  </button>

                  {shouldLoadVideo && !videoError && (
                    <button
                      type="button"
                      onClick={handleToggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/70 hover:bg-navy-900 text-white border border-white/20 backdrop-blur-md transition-colors"
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-gold-400" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gold hairline */}
      <div className="gold-divider opacity-60" />
    </section>
  );
}
