import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ================= MAIN APP COMPONENT =================
export default function App() {
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [showMain, setShowMain] = useState(false);
  const [unlockTime] = useState(() => {
    return new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
  });
  const [remainingMs, setRemainingMs] = useState(() => Math.max(0, unlockTime - Date.now()));
  const [isUnlocked, setIsUnlocked] = useState(() => Date.now() >= unlockTime);
  const [audioNeedsGesture, setAudioNeedsGesture] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const updateCountdown = () => {
      const remaining = Math.max(0, unlockTime - Date.now());
      setRemainingMs(remaining);
      if (remaining === 0) {
        setIsUnlocked(true);
      }
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(intervalId);
  }, [unlockTime]);

  const startAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.play().catch((error) => {
      if (error.name === 'NotAllowedError') {
        setAudioNeedsGesture(true);
      } else {
        console.error('Could not play song.mp3:', error);
      }
    });
  };

  const handleEnvelopeOpen = () => {
    if (isEnvelopeOpened) return;
    setIsEnvelopeOpened(true);
    startAudio();
  };

  const PHOTOS = [
    { id: 1, src: '/images/photo3.jpg', classes: 'absolute top-[16%] left-[4%] sm:left-[8%] w-[45%] sm:w-[32%]', rotate: -8 },
    { id: 2, src: '/images/photo4.jpg', classes: 'absolute top-[6%] right-[3%] sm:right-[6%] w-[43%] sm:w-[30%]', rotate: 11 },
    { id: 3, src: '/images/photo5.jpg', classes: 'absolute top-[42%] left-[3%] sm:left-[7%] w-[46%] sm:w-[34%]', rotate: -5 },
    { id: 4, src: '/images/photo6.jpg', classes: 'absolute top-[36%] right-[4%] sm:right-[8%] w-[45%] sm:w-[33%]', rotate: 9 },
    { id: 5, src: '/images/photo7.jpg', classes: 'absolute top-[72%] left-[5%] sm:left-[9%] w-[45%] sm:w-[32%]', rotate: -10 },
    { id: 6, src: '/images/photo8.jpg', classes: 'absolute top-[68%] right-[4%] sm:right-[8%] w-[44%] sm:w-[31%]', rotate: 7 },
  ];

  const handleRestart = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const countdownParts = [
    { label: 'Days', value: Math.floor(remainingMs / 86400000) },
    { label: 'Hours', value: Math.floor((remainingMs % 86400000) / 3600000) },
    { label: 'Minutes', value: Math.floor((remainingMs % 3600000) / 60000) },
    { label: 'Seconds', value: Math.floor((remainingMs % 60000) / 1000) },
  ];

  return (
    <div className={`w-full bg-[#3B0811] text-white ${showMain ? 'overflow-y-auto' : 'h-screen overflow-hidden'}`}>
      <audio
        ref={audioRef}
        src="/images/song.mp3"
        loop
        preload="none"
        onPlay={() => setAudioNeedsGesture(false)}
        onError={() => console.error('Could not load /images/song.mp3')}
      />

      <AnimatePresence>
        {!isUnlocked && (
          <motion.section
            key="countdown-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[70] flex min-h-screen flex-col items-center justify-center overflow-y-auto px-5 py-6 text-center"
            style={{
              background:
                'radial-gradient(ellipse at 50% 15%, rgba(139, 54, 76, 0.7), #3B0811 58%, #1c0309 100%)',
            }}
          >
            <div className="pointer-events-none absolute -left-24 top-12 h-64 w-64 rounded-full border border-[#f3e3ce]/10 sm:left-10 sm:top-16" />
            <div className="pointer-events-none absolute -bottom-36 -right-20 h-80 w-80 rounded-full border border-[#f3e3ce]/10 sm:bottom-[-10rem] sm:right-12" />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative my-auto w-full max-w-lg rounded-[2rem] border border-[#f3e3ce]/25 bg-[#3b0811]/55 px-6 py-7 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-md sm:px-10 sm:py-9"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#f3e3ce]/35 bg-[#f3e3ce]/10 text-[#f3e3ce] shadow-[0_0_35px_rgba(243,227,206,0.18)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 fill-current">
                  <path d="m12 2 2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1L12 2Zm7 13 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
                </svg>
              </div>

              <p className="mt-5 font-serif text-xs uppercase tracking-[0.3em] text-[#e8bdad]">
                A little surprise is waiting
              </p>
              <h1 className="mt-3 font-script text-5xl leading-tight text-[#f3e3ce] drop-shadow-md sm:text-6xl">
                Happy New Year
              </h1>
              <p className="mt-4 font-serif text-base text-white/85 sm:text-lg">
                It will be open at <span className="whitespace-nowrap text-[#f3e3ce]">1/1/2027</span>
              </p>

              <div
                aria-label="Countdown until the surprise opens"
                aria-live="polite"
                className="mt-8 grid grid-cols-4 gap-2 sm:gap-3"
              >
                {countdownParts.map(({ label, value }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-[#f3e3ce]/15 bg-black/15 px-1 py-3 sm:py-4"
                  >
                    <p className="font-serif text-2xl tabular-nums text-[#f3e3ce] sm:text-4xl">
                      {String(value).padStart(2, '0')}
                    </p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-white/60 sm:text-[10px]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-7 font-serif text-sm italic text-[#e8bdad]">
                Made with love, just for you
              </p>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {isUnlocked && isEnvelopeOpened && audioNeedsGesture && (
        <button
          type="button"
          onClick={startAudio}
          className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-[#f3e3ce]/40 bg-[#58323E] px-6 py-3 font-serif text-sm text-[#f3e3ce] shadow-xl"
        >
          اضغطي هنا لتشغيل الأغنية
        </button>
      )}
      
      {/* ================= SECTION 1: THE ENVELOPE ================= */}
      <AnimatePresence>
        {!showMain && (
          <motion.section
            key="envelope-screen"
            exit={{ opacity: 0 }} 
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex h-screen w-full flex-col items-center justify-center bg-[#3B0811]"
          >
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-30 mb-1 font-hand text-3xl text-[#f3e3ce] drop-shadow-md sm:text-4xl"
            >
              open me!
            </motion.p>

            <div 
              className="relative flex h-52 w-72 items-center justify-center cursor-pointer overflow-hidden sm:h-56 sm:w-80"
              onClick={handleEnvelopeOpen}
            >
              <motion.img 
                src="/images/envelope-closed.png"
                alt="Closed Envelope"
                className="relative z-20 h-full w-full object-cover drop-shadow-2xl"
                animate={isEnvelopeOpened ? { scale: 1.5, opacity: 0 } : { scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.8 }}
                onAnimationComplete={() => {
                  if (isEnvelopeOpened) {
                    setShowMain(true);
                  }
                }}
                whileHover={!isEnvelopeOpened ? { scale: 1.05 } : {}}
                whileTap={!isEnvelopeOpened ? { scale: 0.95 } : {}}
              />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ================= SECTION 2: GREETING HERO ================= */}
      <section id="hero-section" className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center overflow-hidden py-10">
        <div 
          className="absolute -left-2 top-0 h-full w-20 pointer-events-none z-30 opacity-95 sm:-left-4 sm:w-36"
          style={{ backgroundImage: "url('/images/flowers-left.png')", backgroundRepeat: 'repeat-y', backgroundSize: '100% auto', backgroundPosition: 'left top' }}
        ></div>
        <div 
          className="absolute -right-2 top-0 h-full w-20 pointer-events-none z-30 opacity-95 sm:-right-4 sm:w-36"
          style={{ backgroundImage: "url('/images/flowers-right.png')", backgroundRepeat: 'repeat-y', backgroundSize: '100% auto', backgroundPosition: 'right top' }}
        ></div>

        <p className="z-10 mt-8 font-serif text-sm uppercase tracking-[0.15em] text-[#f3e3ce] drop-shadow-sm max-w-xs sm:max-w-md">
          To the most beautiful girl!
        </p>
        
        <h1 className="z-10 my-2 font-script text-[6.5rem] leading-none text-[#f3e3ce] drop-shadow-md sm:text-[9rem]">
          Darin
        </h1>
        
        <p className="z-10 font-serif text-sm uppercase tracking-[0.2em] text-[#f3e3ce] drop-shadow-sm">
          Happy new year, love
        </p>

        <p className="z-10 mt-5 mb-2 font-sans text-[13px] text-white/90 tracking-wide sm:text-sm"></p>

        <div className="relative z-10 mt-10 h-64 w-[310px] sm:h-80 sm:w-[420px] flex items-end justify-center">
          <div className="absolute bottom-0 h-44 w-full bg-[#dcc6ad] rounded-md shadow-inner sm:h-56"></div>
          
          <div className="absolute bottom-28 left-4 z-10 h-44 w-32 -rotate-12 bg-white p-2 shadow-polaroid sm:bottom-36 sm:left-6 sm:h-56 sm:w-40">
            <img src="/images/photo2.jpg" className="h-full w-full object-cover" alt="Pic 1" />
          </div>
          <div className="absolute bottom-24 right-4 z-10 h-44 w-32 rotate-12 bg-white p-2 shadow-polaroid sm:bottom-32 sm:right-6 sm:h-56 sm:w-40">
            <img src="/images/photo1.jpg" className="h-full w-full object-cover" alt="Pic 2" />
          </div>

          <div 
            className="relative z-20 h-32 w-full bg-[#f3e3ce] shadow-[-2px_-4px_12px_rgba(0,0,0,0.08)] rounded-b-md sm:h-40"
            style={{ clipPath: 'polygon(0 0, 50% 15%, 100% 0, 100% 100%, 0 100%)' }}
          ></div>
        </div>

        <div className="z-10 mt-16 mb-8 rounded-full bg-[#58323E] px-14 py-3.5 font-serif text-sm uppercase tracking-[0.3em] text-[#f3e3ce] shadow-xl hover:scale-105 transition-transform cursor-pointer border border-[#f3e3ce]/20">
          I love u
        </div>
      </section>

      {/* ================= SECTION 3: LETTER ================= */}
      <section className="relative flex min-h-screen flex-col items-center justify-start sm:justify-center py-20 px-4 overflow-hidden">
        <div 
          className="absolute -left-2 top-0 h-full w-20 pointer-events-none z-30 opacity-95 sm:-left-4 sm:w-36"
          style={{ backgroundImage: "url('/images/flowers-left.png')", backgroundRepeat: 'repeat-y', backgroundSize: '100% auto', backgroundPosition: 'left top' }}
        ></div>
        <div 
          className="absolute -right-2 top-0 h-full w-20 pointer-events-none z-30 opacity-95 sm:-right-4 sm:w-36"
          style={{ backgroundImage: "url('/images/flowers-right.png')", backgroundRepeat: 'repeat-y', backgroundSize: '100% auto', backgroundPosition: 'right top' }}
        ></div>

        <div 
          className="z-10 relative mx-auto aspect-[11/20] w-full max-w-[550px] overflow-hidden drop-shadow-2xl flex flex-col items-center justify-center text-center"
          style={{
            backgroundImage: "url('/images/lace paper.png')",
            backgroundSize: '100% 100%',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="letter-scroll-viewport absolute inset-x-[14%] top-[27%] bottom-[21%] overflow-hidden rounded-[2%]">
            <div className="letter-scroll h-full w-full overflow-x-hidden overflow-y-auto overscroll-contain touch-pan-y px-[10%] pt-16 pb-8 sm:px-[12%] sm:pt-20 sm:pb-12">
              <p className="font-letter text-[16px] sm:text-2xl lg:text-3xl font-bold text-[#4a362f] mb-3 sm:mb-5">
                To my favorite person,
              </p>
              <p className="font-letter text-[11.5px] sm:text-[15px] lg:text-[17px] leading-[1.9] sm:leading-[2.2] font-bold text-[#4a362f]">
               عارفة يا حبيبتي، أنا ساعات ببقى عايز أقولك كلام كتير أوي، بس مش بعرف أرتب اللي جوايا ولا أوصفلك إنتي بالنسبالي إيه.

أنا كل اللي عايزه إنك تبقي عارفة إنك مش مجرد واحدة بحبها، إنتي بقيتي جزء من يومي وتفكيري وتفاصيلي، بقيت أفرح من قلبي لما تكوني مبسوطة، وأفضل أفكر إيه اللي مضايقك لو حاسس إنك مش على بعضك.

أنا مش بوعدك إننا عمرنا ما هنختلف، ولا إن كل أيامنا هتبقى حلوة، بس أوعدك إني مش هستهون بيكي ولا باللي بينا، وإن مهما الدنيا شغلتنا أو حصل بينا زعل، هيفضل ليكي مكانتك عندي.

نفسي تبقي مطمنة وإنتي معايا، متحتاجيش تفكري كتير إذا كنتي غالية ولا لأ، ولا تسألي نفسك أنا بحبك قد إيه، لأنك لو تعرفي إنتي واخدة حتة قد إيه من قلبي مكنتيش شكّيتي لحظة.

أنا عايزك في كل المراحل، في أيامنا الحلوة وأيامنا الصعبة، في نجاحنا وتعبنا، في ضحكنا وخناقنا ومصالحاتنا 😂❤️

ونفسي ييجي يوم نبص لبعض ونفتكر كل حاجة، ونقول إن كل التعب ده كان يستاهل عشان وصلنا لبعض.

بحبك يا أجمل حاجة اختارتها قلبي، وربنا يديمك في حياتي ويجمعنا دايماً على خير. ❤️

**وهفضل كل يوم أختار قلبك من وسط الدنيا كلها، وأدعي ربنا يفضل جامعنا على خير، وتفضلي دايماً منورة حياتي، يا نور عيني  . بحبك ي دارين 

حبيبتي دارين
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: PHOTO COLLAGE ================= */}
      <section className="relative w-full overflow-hidden px-4 py-10 sm:px-10 min-h-screen">
        
        <div 
          className="absolute -left-2 top-0 h-full w-20 pointer-events-none z-30 opacity-95 sm:-left-4 sm:w-36"
          style={{ backgroundImage: "url('/images/flowers-left.png')", backgroundRepeat: 'repeat-y', backgroundSize: '100% auto', backgroundPosition: 'left top' }}
        ></div>
        <div 
          className="absolute -right-2 top-0 h-full w-20 pointer-events-none z-30 opacity-95 sm:-right-4 sm:w-36"
          style={{ backgroundImage: "url('/images/flowers-right.png')", backgroundRepeat: 'repeat-y', backgroundSize: '100% auto', backgroundPosition: 'right top' }}
        ></div>

        <div className="relative mx-auto w-full max-w-5xl h-[1400px] sm:h-[1800px] z-10 mt-10">
          
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute top-0 left-[20%] font-serif text-3xl sm:text-5xl uppercase leading-snug tracking-widest text-[#f3e3ce] drop-shadow-md z-20"
          >
            MY FAV PICS <br /> OF YOU
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute top-[32%] left-0 w-full text-center z-30 pointer-events-none"
          >
            <p className="font-sans text-[13px] sm:text-[18px] text-white font-semibold tracking-wide drop-shadow-lg px-2">
            </p>
          </motion.div>

          {PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8, rotate: photo.rotate }}
              animate={{ opacity: 1, scale: 1, rotate: photo.rotate }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              whileHover={{ scale: 1.05, rotate: photo.rotate, zIndex: 40 }}
              className={`z-10 bg-white p-2 sm:p-3 shadow-[0_8px_25px_rgba(0,0,0,0.25)] transition-transform duration-300 ${photo.classes}`}
            >
              <img 
                src={photo.src} 
                alt={`Collage pic ${photo.id}`} 
                className="h-full w-full aspect-[3/4] object-cover" 
              />
            </motion.div>
          ))}

        </div>

        <div className="relative z-20 mt-8 pb-12 flex justify-center">
          <motion.button
            type="button"
            onClick={handleRestart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-[#58323e] px-10 py-4 font-serif text-sm uppercase tracking-widest text-[#f3e3ce] shadow-xl border border-[#f3e3ce]/20"
          >
            Read it again
          </motion.button>
        </div>

      </section>

    </div>
  );
}