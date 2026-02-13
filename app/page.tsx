"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [showLetter, setShowLetter] = useState(false);
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [showPromise, setShowPromise] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [unlockedLevel, setUnlockedLevel] = useState(0);
  const [activeMemory, setActiveMemory] = useState<number | null>(null);

  const audioRef = useRef<HTMLAudioElement>(null);
  const mapAudioRef = useRef<HTMLAudioElement>(null);

  const memories = [
    { src: "/photo1.jpeg", text: "The magic truly began here... ✨", title: "The Start", color: "from-pink-500 to-rose-500" },
    { src: "/photo2.jpeg", text: "Every path with you is a dream... ❤️", title: "Walk of Love", color: "from-purple-500 to-pink-500" },
    { src: "/photo3.jpeg", text: "Quiet moments, loud heartbeats... ☕", title: "Silent Soul", color: "from-amber-400 to-orange-500" },
    { src: "/photo6.jpeg", text: "You are my favorite person... 💖", title: "Heart's Home", color: "from-rose-500 to-violet-600" },
    { src: "/photo5.jpeg", text: "To forever and much more... 📖", title: "Our Destiny", color: "from-blue-500 to-purple-600" },
  ];

  const handlePlayMusic = () => {
    setShowLetter(true);
    setIsEnvelopeOpened(false);
    setShowPromise(false);
    setShowGallery(false);
    if (audioRef.current) {
      audioRef.current.play().catch((err) => console.log("Playback error:", err));
    }
    // Ensure map audio is stopped
    if (mapAudioRef.current) {
      mapAudioRef.current.pause();
      mapAudioRef.current.currentTime = 0;
    }
  };

  const handleOpenGallery = () => {
    setShowGallery(true);
    setShowLetter(false);
    if (mapAudioRef.current) {
      mapAudioRef.current.play().catch((err) => console.log("Playback error:", err));
    }
    // Ensure letter audio is stopped
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const closeModals = () => {
    setShowLetter(false);
    setIsEnvelopeOpened(false);
    setShowPromise(false);
    setShowGallery(false);
    setActiveMemory(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (mapAudioRef.current) {
      mapAudioRef.current.pause();
      mapAudioRef.current.currentTime = 0;
    }
  };

  const unlockNext = (index: number) => {
    setActiveMemory(index);
    if (index === unlockedLevel && unlockedLevel < memories.length - 1) {
      setTimeout(() => {
        setUnlockedLevel(unlockedLevel + 1);
      }, 1000);
    }
  };

  const openEnvelope = () => {
    setIsEnvelopeOpened(true);
  };

  return (
  <div className="relative min-h-screen w-full overflow-hidden bg-black font-sans text-white">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
      >
        <source src="/video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Aesthetic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" />
      <div className="absolute inset-0 bg-pink-500/10 mix-blend-overlay" />

      {/* Rose Petal Rain */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="animate-petal absolute text-red-500/40"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 5 + 7}s`,
              fontSize: `${Math.random() * 15 + 10}px`,
            }}
          >
            🌸
          </div>
        ))}
      </div>

      {/* Audio for Story (Letter) */}
      <audio ref={audioRef} loop>
        <source src="/song1.mpeg" type="audio/mpeg" />
      </audio>

      {/* Audio for Love Map (Gallery) */}
      <audio ref={mapAudioRef} loop>
        <source src="/song.mpeg" type="audio/mpeg" />
        {/* Placeholder for testing */}
        <source src="/song.mpeg" type="audio/mpeg" />
      </audio>

      {/* Main Content */}
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="animate-fade-in-up flex flex-col items-center gap-8">
          <div className="relative h-24 w-24 sm:h-32 sm:w-32">
            <div className="absolute inset-0 animate-ping rounded-full bg-pink-500/20" />
            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
              <span className="text-4xl sm:text-5xl">❤️</span>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="bg-gradient-to-r from-white via-pink-200 to-white bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-7xl md:text-8xl px-2">
              Dear Lokesh
            </h1>
            <p className="mx-auto max-w-2xl text-base font-light text-pink-50/80 sm:text-xl md:text-2xl font-serif italic px-4">
              "Every moment with you is a beautiful loop of love."
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row items-center">
            <button
              onClick={handlePlayMusic}
              className="group relative flex h-16 items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-10 text-xl font-medium text-black transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-pink-500/20"
            >
              <span className="relative z-10">Our Story 🎵</span>
              <div className="absolute inset-0 translate-y-full bg-gradient-to-r from-pink-500 to-rose-500 transition-transform duration-500 group-hover:translate-y-0" />
              <span className="relative z-10 group-hover:text-white transition-colors duration-500">Love Letter</span>
            </button>

            <button
              onClick={handleOpenGallery}
              className="group flex h-16 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-10 text-xl font-medium text-white backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/50 active:scale-95 shadow-lg"
            >
              <span>Love Map ✨</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-0 right-0 animate-pulse text-sm font-light tracking-[0.2em] text-white/40 uppercase">
          Forever & Always
        </div>
      </main>

      {/* Love Letter Modal */}
      {showLetter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 backdrop-blur-md animate-fade-in overflow-y-auto pt-20 pb-10">
          <div className="relative max-w-lg w-full min-h-[400px] flex items-center justify-center">
            {!isEnvelopeOpened ? (
              /* Envelope Cover */
              <div className="relative w-full aspect-[4/5] sm:aspect-[4/3] bg-[#fff0f3] rounded-2xl shadow-2xl flex flex-col items-center justify-center animate-slide-up border-4 border-white overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="absolute text-pink-400" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}>❤️</div>
                  ))}
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center gap-6">
                  <div className="text-pink-600 font-serif text-2xl font-bold tracking-widest animate-pulse">
                    A Special Message...
                  </div>

                  <button
                    onClick={openEnvelope}
                    className="relative flex items-center justify-center hover:scale-110 transition-transform duration-500 group active:scale-90"
                  >
                    <div className="absolute inset-0 bg-pink-500 blur-2xl opacity-30 animate-pulse rounded-full" />
                    <div className="relative text-8xl sm:text-9xl drop-shadow-2xl">❤️</div>
                    <div className="absolute text-white font-bold text-lg sm:text-xl tracking-tighter animate-bounce">
                      Click me
                    </div>
                  </button>

                  <div className="mt-4 text-pink-400 font-medium italic">
                    Open with love...
                  </div>
                </div>

                <div className="absolute top-0 left-0 w-16 h-16 border-t-8 border-l-8 border-pink-200 opacity-50" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-8 border-r-8 border-pink-200 opacity-50" />
              </div>
            ) : (
              /* Actual Letter Content */
              <div className="relative w-full bg-[#fffcf5] p-8 sm:p-12 rounded-2xl shadow-2xl border-2 border-pink-100 animate-letter-reveal overflow-hidden">
                {showPromise && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 p-8 text-center animate-fade-in">
                    <div className="mb-6 scale-150 animate-bounce text-5xl">💝</div>
                    <h2 className="text-3xl font-bold text-pink-600 font-serif leading-tight">
                      I promise to stay by your side forever! ❤️
                    </h2>
                    <div className="mt-8">
                      <button onClick={closeModals} className="rounded-full bg-pink-500 px-8 py-3 text-white font-medium hover:bg-pink-600 transition-all shadow-lg">Close 🌸</button>
                    </div>
                  </div>
                )}
                <div className="absolute top-4 right-4 text-pink-200 text-6xl opacity-20 rotate-12 uppercase font-black">LOVE</div>
                <div className="relative z-10 space-y-6 font-serif text-gray-800">
                  <div className="text-pink-600 text-2xl font-semibold mb-4 italic">To My Dearest Lokesh,</div>
                  <p className="text-lg leading-relaxed sm:text-xl text-justify first-letter:text-4xl first-letter:font-bold first-letter:text-pink-600 first-letter:mr-1">
                    I know you don’t always say much, but your quiet love speaks so loudly to my heart. Being with you feels calm and safe. I don’t need big promises or loud words — I just need you. I really, truly love you.
                  </p>
                  <div className="pt-6 border-t border-pink-100 text-center">
                    <p className="text-pink-500 font-semibold text-xl italic mb-6">Will you always stay by my side?</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                      <button onClick={closeModals} className="rounded-full bg-pink-500 px-8 py-3 text-white font-medium hover:bg-pink-600 transition-all shadow-lg hover:scale-105 active:scale-95">Yes, Always ❤️</button>
                      <button onClick={() => setShowPromise(true)} className="rounded-full border-2 border-pink-400 bg-white px-8 py-3 text-pink-500 font-medium hover:bg-pink-50 transition-all hover:scale-105">Every Single Day</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <button
              onClick={closeModals}
              className="absolute -top-12 -right-4 sm:-right-8 text-white/50 hover:text-white text-4xl"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Love Map Gallery Modal */}
      {showGallery && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0a0508] animate-fade-in">
          <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(219,39,119,0.1),_transparent)] pointer-events-none" />

          <div className="sticky top-0 z-50 flex items-center justify-between p-6 backdrop-blur-md bg-black/20">
            <h2 className="text-2xl font-serif font-bold bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent italic">
              Our Love Story Map 💍
            </h2>
            <button onClick={closeModals} className="text-white/40 hover:text-white transition-colors text-4xl">&times;</button>
          </div>

          <div className="relative min-h-screen py-16 flex flex-col items-center">
            {/* Map UI */}
            <div className="relative w-full max-w-sm sm:max-w-lg px-4 sm:px-6 flex flex-col items-center gap-20 sm:gap-28">
              {memories.map((memory, index) => {
                const isUnlocked = index <= unlockedLevel;
                const isEven = index % 2 === 0;

                return (
                  <div key={index} className={`relative flex items-center w-full ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                    <button
                      disabled={!isUnlocked}
                      onClick={() => unlockNext(index)}
                      className={`relative z-10 flex h-16 w-16 sm:h-24 sm:w-24 items-center justify-center rounded-full transition-all duration-700 shadow-2xl ${isUnlocked
                        ? `bg-gradient-to-br ${memory.color} hover:scale-110 active:scale-95 ring-4 ring-white/20`
                        : "bg-zinc-900 border border-white/5 cursor-not-allowed grayscale opacity-60"
                        }`}
                    >
                      <span className={`text-2xl sm:text-4xl transition-all duration-500 ${isUnlocked ? "drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" : ""}`}>
                        {isUnlocked ? "❤️" : "🔒"}
                      </span>
                      {isUnlocked && <div className="absolute inset-0 animate-pulse rounded-full bg-white/20" />}
                    </button>

                    <div className={`mx-4 sm:mx-8 ${isEven ? 'text-left' : 'text-right'}`}>
                      <h3 className={`text-lg sm:text-2xl font-bold font-serif italic ${isUnlocked ? 'bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent' : 'text-zinc-700'}`}>
                        {memory.title}
                      </h3>
                      <p className={`text-[10px] sm:text-sm tracking-[0.2em] uppercase font-bold ${isUnlocked ? 'text-pink-500 animate-pulse' : 'text-zinc-800'}`}>
                        {isUnlocked ? "Reveal Memory" : "Locked Level"}
                      </p>
                    </div>

                    {index < memories.length - 1 && (
                      <div className={`absolute top-full h-20 sm:h-28 w-1 sm:w-1.5 bg-gradient-to-b from-pink-500/40 to-transparent -z-0 ${isEven ? 'left-[31px] sm:left-[43px]' : 'right-[31px] sm:right-[43px]'}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* PHOTO REVEAL */}
          {activeMemory !== null && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 overflow-y-auto pt-10 pb-10">
              <div className="absolute inset-0 bg-black/95 backdrop-blur-xl animate-fade-in" onClick={() => setActiveMemory(null)} />

              <div className="relative max-w-2xl w-full animate-photo-entrance">
                <div className={`absolute -inset-10 bg-gradient-to-r ${memories[activeMemory].color} opacity-20 blur-[100px] animate-pulse`} />

                <div className="relative bg-white p-4 sm:p-6 rounded-sm shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                  <div className="relative aspect-[3/4] sm:aspect-video w-full overflow-hidden bg-zinc-100 group">
                    <Image
                      src={memories[activeMemory].src}
                      alt="Memory"
                      fill
                      className="object-cover animate-image-zoom shadow-inner"
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/10 Pointer-events-none" />
                  </div>

                  <div className="pt-8 pb-4 px-2 text-center">
                    <p className="font-handwriting text-3xl sm:text-4xl text-zinc-800 drop-shadow-sm leading-relaxed underline decoration-pink-200 underline-offset-8">
                      {memories[activeMemory].text}
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                      <button
                        onClick={() => setActiveMemory(null)}
                        className={`rounded-full bg-gradient-to-r ${memories[activeMemory].color} px-10 py-3 text-white font-bold shadow-xl hover:shadow-pink-500/40 transition-all hover:scale-105 active:scale-95`}
                      >
                        Continue Love Map 🗺️
                      </button>
                    </div>
                  </div>
                  <div className="absolute top-4 right-6 text-pink-400/20 text-4xl">✨</div>
                </div>
                <div className="absolute -top-10 -left-10 text-pink-500 animate-bounce delay-100 italic font-black text-2xl">I Love You</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Global CSS for animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');

        .font-handwriting { font-family: 'Dancing Script', cursive; }

        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(60px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes letter-reveal {
           from { opacity: 0; transform: translateY(100px) scale(0.8); }
           to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes photo-entrance {
          from { opacity: 0; transform: scale(0.8) rotate(-10deg); }
          to { opacity: 1; transform: scale(1) rotate(-2deg); }
        }
        @keyframes image-zoom {
          0% { transform: scale(1.1); filter: contrast(1.1) sepia(0.2); }
          100% { transform: scale(1); filter: contrast(1) sepia(0); }
        }
        @keyframes petal {
          0% { transform: translateY(-10vh) rotate(0deg) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg) translateX(50px); opacity: 0; }
        }

        .animate-fade-in { animation: fade-in 0.6s ease-out forwards; }
        .animate-slide-up { animation: slide-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-letter-reveal { animation: letter-reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-photo-entrance { animation: photo-entrance 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-image-zoom { animation: image-zoom 2s ease-out forwards; }
        .animate-petal { animation: petal 8s linear infinite; }
        .animate-fade-in-up { animation: slide-up 0.8s ease-out forwards; }
      `}</style>
    </div>
  );
}
