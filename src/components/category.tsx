import { useMemo, useState } from "react";
import longl from "../assets/longl.png";

type Card = {
  id: string;
  title: string;
  imageSrc: string;
  bgClass?: string;
};

type Props = {
  leftCard: Card; // tall vertical
  middleBottomCard: Card; // square under the heading
  rightTopCard: Card; // square stacked
  rightBottomCard: Card; // square stacked (flower background)
  heading?: string;
  subheading?: string;
  onExplore?: () => void;
};

export default function CategorySection({
  leftCard,
  middleBottomCard,
  rightTopCard,
  rightBottomCard,
  heading = "Shop by Category",
  subheading = "Explore our full range of skincare products, each formulated to address different skin and goals",
  onExplore,
}: Props) {
  // mobile carousel cards
  const mobileCards = useMemo(
    () => [leftCard, middleBottomCard, rightTopCard, rightBottomCard],
    [leftCard, middleBottomCard, rightTopCard, rightBottomCard]
  );
  const [index, setIndex] = useState(0);

  function prev() {
    setIndex((i) => (i - 1 + mobileCards.length) % mobileCards.length);
  }
  function next() {
    setIndex((i) => (i + 1) % mobileCards.length);
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 lg:py-15 py-10">
      {/* DESKTOP / TABLET GRID (unchanged layout & styles) */}
      <div className="hidden md:grid grid-cols-3 gap-6 items-start">
        {/* LEFT: Tall vertical card */}
        <div className={`rounded-3xl overflow-hidden h-160 ${leftCard.bgClass} flex flex-col`}>
          <div className="flex-1 flex items-center justify-center px-2 py-4 relative group">
            {/* Put your left image here */}
            <img
              src={leftCard.imageSrc}
              alt={leftCard.title}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03] animate-fade-in"
            />
          </div>
          <div className="px-6 py-4">
            <div className="inline-block bg-white/95 rounded-full py-2 px-4 text-[16px] font-medium shadow">{leftCard.title}</div>
          </div>
        </div>

        {/* MIDDLE: Top: heading + CTA  Bottom: square card */}
        <div className="flex flex-col">
          <div className="flex flex-col items-center justify-center text-center px-4 py-18 rounded-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold lg:font-semibold text-[#4A3410] mb-3">{heading}</h2>
            <p className="text-black/70 mx-7 mb-6">{subheading}</p>

            <button
              onClick={onExplore}
              className="relative inline-flex items-center rounded-full px-6 py-3 bg-[#578404] border-3 text-white font-normal shadow-md hover:-translate-y-1 transition-transform duration-200 focus:outline-none active:translate-y-0 border-[#4C7501]
             bg-linear-to-b from-[#578404] via-[#578404] via-75% to-white/80
             [bg-size:100%_200%] [bg-position:0_0]"
            >
              Explore our Products
            </button>
          </div>

          {/* bottom: single square */}
          <div className={`rounded-3xl overflow-hidden flex items-center justify-center ${middleBottomCard.bgClass}`}>
            <div className="w-full h-74 flex flex-col items-center justify-center relative group">
              <img src={middleBottomCard.imageSrc} alt={middleBottomCard.title} className="h-67 object-cover transition-transform duration-500 group-hover:scale-[1.02] animate-fade-in"/>
              <div className="absolute left-6 top-60">
                <div className="bg-white/95 rounded-full py-2 px-4 text-[16px] font-medium shadow">{middleBottomCard.title}</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: two stacked squares */}
        <div className="flex flex-col gap-6">
          <div className={`rounded-3xl overflow-hidden p-4 flex items-center justify-center ${rightTopCard.bgClass}`}>
            <div className="w-full h-72 flex items-center justify-center relative group">
              <img src={rightTopCard.imageSrc} alt={rightTopCard.title} className="h-full object-contain transition-transform duration-600 group-hover:scale-[1.04] animate-float"/>
              <div className="absolute left-1 bottom-0">
                <div className="bg-white/95 rounded-full py-2 px-4 text-[16px] font-medium shadow">{rightTopCard.title}</div>
              </div>
            </div>
          </div>

          {/* RIGHT BOTTOM CARD (Flower + Lotion overlay) - preserve your positioning */}
          <div className={`rounded-3xl overflow-hidden flex items-center justify-center ${rightBottomCard.bgClass || 'bg-[#f7f7f7]'}`}>
            <div className="w-full h-74 flex relative group">
              {/* Background flower image (from prop) */}
              <img src={rightBottomCard.imageSrc} alt={rightBottomCard.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"/>

              {/* Lotion PNG overlay (the exact overlay you had positioned) */}
              <img src={longl} alt="Lotion Overlay" className="absolute object-contain w-full h-69 -left-22 -top-4 inset-0 transition-transform duration-700 group-hover:translate-y-1.5"/>

              <div className="absolute left-5 bottom-4">
                <div className="bg-white/95 rounded-full py-2 px-4 text-[16px] font-medium shadow">{rightBottomCard.title}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE: Carousel with equal-sized squares (one visible) */}
      <div className="md:hidden relative py-6">
        {/* MOBILE HEADING + CTA */}
        <div className="mb-6 text-center px-6">
          <h2 className="text-3xl font-semibold text-[#4A3410] mb-3">{heading}</h2>
          <p className="text-black/70 mb-10">{subheading}</p>
          <button
            onClick={onExplore}
            className="mb-4 inline-flex items-center rounded-full px-6 py-3 bg-[#578404] border-2 border-[#578404] text-white font-medium shadow-md hover:-translate-y-1 transition-transform duration-200"
          >
            Explore our Products
          </button>
        </div>

        {/* Left arrow - centered vertically on left edge */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-3 top-100 -translate-y-1/2 p-3 rounded-full bg-white shadow-lg text-xl font-bold z-20"
        >
          ‹
        </button>

        {/* Right arrow - centered vertically on right edge */}
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-3 top-100 -translate-y-1/2 p-3 rounded-full bg-white shadow-lg text-xl font-bold z-20"
        >
          ›
        </button>

        <div className="overflow-hidden">
          <div className="flex transition-transform duration-300" style={{ transform: `translateX(-${index * 100}%)` }}>
            {mobileCards.map((c) => (
              <div key={c.id} className="min-w-full px-4">
                <div className={`mx-auto rounded-2xl overflow-hidden shadow-md p-6 flex flex-col items-center justify-center ${c.bgClass || 'bg-white'}`}>
                  <div className="w-full h-60 flex items-center justify-center relative">
                    {/* base image */}
                    <img src={c.imageSrc} alt={c.title} className="h-85 w-full object-contain transition-transform duration-500 group-hover:scale-[1.02] animate-fade-in" />

                    {/* overlay lotion only for the right-bottom card (id === 'rb') */}
                    {c.id === "rb" && (
                      <img src={longl} alt="Lotion Overlay" className="absolute object-contain w-full h-69 -left-22 -top-6 inset-0 transition-transform duration-700 group-hover:translate-y-1.5" />
                      
                    )}
                  </div>

                  <div className="mt-3">
                    <div className="bg-white/95 rounded-full py-2 px-4 text-sm font-medium shadow inline-block">{c.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* dots */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {mobileCards.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} className={`w-2 h-2 rounded-full ${i === index ? 'bg-amber-700' : 'bg-gray-300'}`} aria-label={`Go to slide ${i + 1}`} />
          ))}
        </div>
      </div>

      {/* small helpful styles and subtle animations */}
      <style>{`
        img { max-width: 100%; }

        /* fade-in used for images and cards */
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn .5s ease-out; }

        /* float for product elements */
        @keyframes float { 0% { transform: translateY(0); } 50% { transform: translateY(-6px); } 100% { transform: translateY(0); } }
        .animate-float { animation: float 3s ease-in-out infinite; }

        /* slower float for overlay */
        @keyframes floatSlow { 0% { transform: translateY(0); } 50% { transform: translateY(-4px); } 100% { transform: translateY(0); } }
        .animate-float-slow { animation: floatSlow 4s ease-in-out infinite; }

        /* simple hover scale helper (also used with group-hover in desktop cards) */
        .hover-scale { transition: transform 0.45s ease; }
      `}</style>
    </section>
  );
}

/*
USAGE EXAMPLE (Home.tsx):

<CategorySection
  leftCard={{ id: 'left', title: 'Body Butter', imageSrc: ML, bgClass: 'bg-[#4C7501A8]' }}
  middleBottomCard={{ id: 'mid', title: 'Moisturizer', imageSrc: LC, bgClass: 'bg-[#627F2B]/80' }}
  rightTopCard={{ id: 'rt', title: 'Face Cream', imageSrc: CM, bgClass: 'bg-[#B6C796]' }}
  rightBottomCard={{ id: 'rb', title: 'Sunscreen', imageSrc: Flower, bgClass: 'bg-[#f7f7f7]' }}
  onExplore={() => console.log('go')}
 />
*/
