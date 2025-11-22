
import { motion } from "framer-motion";
import milk from "../assets/milk.png"; // <-- your BG splash
import ctapic from "../assets/ctapic.png"; // <-- your product image

export default function CTASection() {
  return (
    <section className="relative w-full bg-[#eefce0] overflow-hidden lg:py-8 pb-4 mt-15">

      <div className="mx-auto px-6 lg:px-18 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:h-80 h-130">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6 text-center lg:text-left"
        >
          <h2 className="text-3xl lg:text-[40px] font-bold text-[#4a3000]">
            Ready for a Glowing Skin?
          </h2>

          <p className="text-lg text-[#4a3000] max-w-lg">
            Join thousands of happier customers for a healthier and glowing skin.
          </p>

          <button className="bg-[#578404] border-3 border-[#4C7501] hover:bg-[#4f7a1d] transition text-white font-semibold px-6 py-3 rounded-full shadow-md bg-linear-to-b from-[#578404] via-[#578404] via-75% to-white/80
             [bg-size:100%_200%] [bg-position:0_0]">
            Explore more benefit
          </button>
        </motion.div>

        {/* RIGHT IMAGES */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative flex justify-center lg:justify-end w-full h-full"
        >
        
          {/* BACKGROUND SPLASH IMAGE */}
          <img
            src={milk}
            alt={milk}
            className="object-cover -top-48 lg:-top-60 -scale-x-100 absolute lg:w-550 w-300 h-100 lg:h-180 opacity-40 -rotate-30 select-none pointer-events-none"
          />

          {/* PRODUCT IMAGE – Positioned on top */}
          <img
            src={ctapic}
            alt="Product"
            className="absolute right-8 w-90 lg:top-0 -top-20 lg:w-160 drop-shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}
