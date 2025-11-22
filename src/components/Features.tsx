import { motion } from "framer-motion";
import woman from "../assets/woman.jpg";
import one from "../assets/one.png";
import two from "../assets/two.png";
import three from "../assets/three.png";
import four from "../assets/four.png";
import five from "../assets/five.png";
import six from "../assets/six.png";
/**
 * FEATURES SECTION
 * - Supports PNG icons for each feature
 * - Center image responsive & animated
 * - Two-column features, image in middle on large screens
 * - Fully stacked & clean on mobile
 */

type Feature = {
  title: string;
  text: string;
  icon?: string; // Added support for icons
};

const leftFeatures: Feature[] = [
  {
    title: "Anti-Aging",
    text: "Coconut helps to reduce the appearance of fine lines and wrinkles.",
    icon: one,
  },
  {
    title: "Skin Repair",
    text: "Coconut oil helps repair damaged skin and improve overall texture.",
    icon: two,
  },
  {
    title: "Soothing",
    text: "Helps soothe irritated skin, making it perfect for sensitive skin.",
    icon: three,
  },
];

const rightFeatures: Feature[] = [
  {
    title: "Hydration",
    text: "Locks in moisture to keep your skin soft and supple.",
    icon: four,
  },
  {
    title: "Nourishment",
    text: "Enriched with essential vitamins and nutrients.",
    icon: five,
  },
  {
    title: "Natural Glow",
    text: "Restores radiance and reduces dullness of the skin.",
    icon: six,
  },
];

 function Features() {
  return (
    <section className="md:py-17">
      <div className="max-w-7xl mx-auto px-7 sm:px-6 lg:px-16">

        {/* ---------------- HEADER ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#4A3410]">
            Why Choose Our Coconut Skincare Products
          </h2>

          <p className="mt-4 text-black/70 text-[16px] lg:text-lg sm:text-base lg:mx-13 lg:font-medium">
            Discover skincare crafted with pure, natural ingredients.. elevate
            your beauty routine with solutions designed to nourish, protect and
            renew your skin.
          </p>

          <div className="mt-9">
            <a
              href="#"
              className="inline-block px-6 py-2 lg:py-3 lg:px-7 rounded-full border-3 border-[#4C7501] bg-[#578404] text-white text-sm lg:text-[16px] shadow-inner hover:translate-y-1 transition-transform bg-linear-to-b from-[#578404] via-[#578404] via-75% to-white/80
             [bg-size:100%_200%] [bg-position:0_0]"
            >
              Explore more benefit
            </a>
          </div>
        </motion.div>

        {/* ---------------- MAIN GRID (FEATURES + IMAGE) ---------------- */}
        <div className="mt-10 md:mt-10">
          <div className="grid grid-cols-1 md:grid-cols-4 items-center">

            {/* LEFT FEATURES */}
            <div className="order-1 md:order-0">
              <div className="space-y-7 lg:space-y-12">
                
                  {leftFeatures.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex flex-col items-start gap-1"
                  >
                    <div className="flex flex-row items-center justify-center">
                    <img
                      src={f.icon}
                      alt={f.title}
                      className="w-7 h-9 object-contain"
                    />
                      <span className="ml-2"><h3 className="text-xl md:text-[20px] font-semibold text-[#2b2b2b]">
                        {f.title}
                      </h3></span>
                      </div>

                      <div>
                      <p className="text-black/70 text-[17px] md:text-[16px]">
                        {f.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CENTER IMAGE */}
            <div className="order-0 flex justify-center md:col-span-2 mb-10 lg:mb-0">
              <motion.div
                className="lg:w-130 lg:h-100 max-w-md rounded-2xl overflow-hidden shadow-md"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src={woman}
                  alt="Skincare model"
                  className="lg:w-full lg:h-full relative object-cover object-left"
                
                />
              </motion.div>
            </div>

            {/* RIGHT FEATURES */}
            <div className="order-2 md:order-0 mt-7 lg:mt-0">
              <div className="space-y-7 lg:space-y-12">
                {rightFeatures.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex flex-col items-start gap-1 justify-start"
                  >
                    <div className="flex flex-row items-center justify-center">
                    <img
                      src={f.icon}
                      alt={f.title}
                      className="w-7 h-9 object-contain"
                    />

                      <span className="ml-2"><h3 className="text-xl md:text-[20px] font-semibold text-[#2b2b2b]">
                        {f.title}
                      </h3>
                      </span> 
                      </div>
                      <div>
                      <p className="text-black/70 text-[17px] md:text-[16px]">
                        {f.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
export default Features;