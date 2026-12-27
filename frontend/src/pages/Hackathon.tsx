import Layout from "@/components/layout/Layout";
import Silk from "@/components/Silk";
import ideavoLogo from "@/assets/wordmark-dark.png";
import unstopLogo from "@/assets/Unstop/Unstop_idGARQA_PG_0.png";

const Hackathon = () => {
  return (
    <Layout>
      <style>{`
        @keyframes algoheist-polaroid-drop {
          0% {
            opacity: 0;
            transform: translateY(-28px) rotate(-6deg) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) rotate(-3deg) scale(1);
          }
        }

        @keyframes algoheist-photo-develop {
          0% {
            filter: blur(12px) brightness(1.8) saturate(0.6) sepia(0.15);
          }
          55% {
            filter: blur(3px) brightness(1.25) saturate(0.85) sepia(0.3);
          }
          100% {
            filter: blur(0px) brightness(0.95) contrast(1.05) sepia(0.45);
          }
        }

        @keyframes algoheist-stamp-land {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) rotate(-12deg) scale(2.4);
          }
          70% {
            opacity: 1;
            transform: translate(-50%, -50%) rotate(-12deg) scale(0.94);
          }
          100% {
            opacity: 0.92;
            transform: translate(-50%, -50%) rotate(-12deg) scale(1);
          }
        }

        .algoheist-polaroid {
          transform: rotate(-3deg);
          animation: algoheist-polaroid-drop 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .algoheist-photo-surface {
          filter: blur(0px) brightness(0.95) contrast(1.05) sepia(0.45);
          animation: algoheist-photo-develop 3s ease-out 0.1s both;
        }

        .algoheist-stamp {
          top: 50%;
          left: 50%;
          opacity: 0.92;
          transform: translate(-50%, -50%) rotate(-12deg) scale(1);
          animation: algoheist-stamp-land 0.42s cubic-bezier(0.2, 0.9, 0.3, 1.1) 3.1s both;
        }

        @media (prefers-reduced-motion: reduce) {
          .algoheist-polaroid {
            animation: none;
            opacity: 1;
            transform: rotate(-3deg);
          }

          .algoheist-photo-surface {
            animation: none;
            filter: blur(0px) brightness(0.95) contrast(1.05) sepia(0.45);
          }

          .algoheist-stamp {
            animation: none;
            opacity: 0.92;
            transform: translate(-50%, -50%) rotate(-12deg) scale(1);
          }
        }
      `}</style>

      <div className="relative overflow-hidden bg-[#0a0a0a] text-white">
        {/* Global background glow for continuity */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#FA7518]/10 blur-[140px]" />
          <div className="absolute top-[35%] right-[8%] h-[280px] w-[280px] rounded-full bg-[#FA7518]/[0.05] blur-[120px]" />
          <div className="absolute bottom-[10%] left-[5%] h-[260px] w-[260px] rounded-full bg-[#FA7518]/[0.05] blur-[120px]" />
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden min-h-[88vh]">
          <div className="absolute inset-0 z-0">
            <Silk
              speed={3}
              scale={1}
              color="#FA7518"
              noiseIntensity={1.3}
              rotation={0}
            />
          </div>

          <div className="absolute inset-0 z-[1] bg-black/55" />
          <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/60 via-black/35 to-[#0a0a0a]" />
          <div className="absolute inset-0 z-[2] bg-[radial-gradient(circle_at_top,rgba(250,117,24,0.22),transparent_34%)]" />

          <div className="container-tight relative z-10 flex min-h-[88vh] items-center py-20 md:py-24">
            <div className="w-full max-w-5xl mx-auto text-center">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6">
                AlgoHeist{" "}
                <span className="text-[#FA7518] drop-shadow-[0_0_18px_rgba(250,117,24,0.35)]">
                  2026
                </span>
              </h1>

              {/* Nostalgic memory photo */}
              <div className="my-10 sm:my-12 px-2">
                <figure className="algoheist-polaroid mx-auto w-full max-w-[340px] rounded-[4px] bg-[#f3e6d0] p-3.5 pb-5 sm:p-4 sm:pb-6 shadow-[0_28px_60px_rgba(0,0,0,0.65),0_10px_24px_rgba(0,0,0,0.45)]">
                  <div className="relative h-[230px] w-full overflow-hidden rounded-[2px]">
                    <div
                      aria-hidden="true"
                      className="algoheist-photo-surface absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(circle at 28% 22%, rgba(255, 217, 184, 0.22), transparent 52%), radial-gradient(circle at 75% 78%, rgba(250, 117, 24, 0.24), transparent 50%), linear-gradient(150deg, #2a1406 0%, #5c2a0a 52%, #8a4512 100%)",
                      }}
                    />

                    <div className="algoheist-stamp pointer-events-none absolute whitespace-nowrap rounded-[4px] border-[3px] border-[#ffd9b8] px-4 py-1.5 text-lg font-bold uppercase tracking-[0.18em] text-[#ffd9b8] shadow-[0_0_0_2px_rgba(255,217,184,0.22)_inset] sm:px-5 sm:py-2 sm:text-[26px]">
                      EVENT OVER
                    </div>
                  </div>

                  <figcaption
                    className="mt-4 text-center text-[26px] leading-tight text-[#3a2414] sm:text-[28px]"
                    style={{ fontFamily: "'Caveat', cursive", fontWeight: 600 }}
                  >
                    22 March 2026. What a day!
                  </figcaption>
                </figure>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
                <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-4 text-center shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
                  <p className="text-xs uppercase tracking-[0.14em] text-white/60 mb-3">
                    Sponsored By
                  </p>
                  <img
                    src={ideavoLogo}
                    alt="IDEAVO AI"
                    className="h-10 md:h-12 w-auto mx-auto object-contain"
                  />
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-5 py-4 text-center shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
                  <p className="text-xs uppercase tracking-[0.14em] text-white/60 mb-3">
                    Powered By
                  </p>
                  <img
                    src={unstopLogo}
                    alt="Unstop"
                    className="h-10 md:h-12 w-auto mx-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Hackathon;