import { motion } from "framer-motion";
import lotion from "../assets/lotion.png";
import Ellipse from "../assets/Ellipse.png";
import smallLotion from "../assets/smallLotion.png";
import StatsBar from "./StatsBar";

function Herosection() {
  return (
    <section className="lg:pt-26 pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO HEADER */}
        <div className="text-center mt-10 lg:mt-8">
          {/* Title: use clamp for fluid sizing */}
          <h1 className="font-bold text-[30px] sm:text-5xl lg:text-[64px] leading-tight text-[#4b3513]">
            TROPICAL COCONUT
          </h1>

          {/* decorative small line under heading (replace with image if you have one) */}
          <div className="flex items-center justify-center lg:mb-6 mb-5">
            <img src={Ellipse} alt={Ellipse} className="lg:w-130 w-75" />
          </div>

          <p className="mt-2 text-black font-normal lg:text-[20px] text-[15px] lg:mx-0 mx-10 lg:leading-6 ">
            Discover coconut paradise. Our coconut beauty products leave skin refreshing and hydrated.
          </p>

          {/* CTA buttons */}
          <div className="mt-6 lg:mt-12 flex mb-17 lg:mb-5 items-center justify-center gap-3">
            <motion.a
              whileHover={{ y: -3 }}
              className="inline-flex items-center text-[13px] lg:px-6 px-4 py-3 
             text-white rounded-full border-[3px] border-[#4C7501]
             bg-[#578404]
             bg-linear-to-b from-[#578404] via-[#578404] via-75% to-white/80
             [bg-size:100%_200%] [bg-position:0_0]
             shadow-md"
              href="#"
            >
              Explore our Products
             
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center lg:text-[16px] text-[13px] lg:px-5 px-3 py-3 border-3 border-[#4C7501] text-black rounded-full"
              href="#"
            >
              Speak to our aesthetician
            </motion.a>
          </div>
        </div>

        {/* HERO MIDDLE: product image + badges */}
        <div className="mt-8 lg:mt-0 lg:mb-0 mb-5 relative">
          <div className="mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              {/* central product image container */}
              <div className="relative">
                {/* background milk splash / decorative circle - replace with image or keep white */}
                <div className="w-full h-100 md:h-130 lg:h-130 xl:h-160 flex items-center justify-center ml-2">
                  {/* Replace the img src with your product image path */}
                  <img
                    src={lotion}
                    alt={lotion}
                    className="h-90 md:h-full object-cover relative lg:w-full w-100"
                  />
                </div>

                {/* left badge (hydrate) */}
                <div className="absolute lg:left-0 lg:top-1/4 left-5 top-14 transform -translate-y-1/2 flex items-center gap-2 lg:gap-3">
                  <img
                    src={smallLotion}
                    alt={smallLotion}
                    className="lg:w-9 lg:h-12 w-6"
                  />
                  <span className="lg:text-xl text-black font-light">
                    Hydrate
                  </span>
                </div>

                {/* right badge (nourish) */}
                <div className="absolute lg:right-0 right-9 lg:top-1/3 top-6 transform -translate-y-1/2 flex items-center gap-2 lg:gap-3">
                  <img
                    src={smallLotion}
                    alt={smallLotion}
                    className="lg:w-9 lg:h-12 w-6"
                  />
                  <span className="lg:text-xl text-black font-light">
                    Nourish
                  </span>
                </div>

                {/* bottom right badge (glow) */}
                <div className="absolute right-7 lg:right-35 bottom-10 flex items-center lg:gap-3 gap-2">
                  <img
                    src={smallLotion}
                    alt={smallLotion}
                    className="lg:w-9 lg:h-12 w-6"
                  />
                  <span className="text-xl text-black font-light">Glow</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <StatsBar />
    </section>
  );
}

export default Herosection;
