import { motion } from "framer-motion";
import milk from "../assets/milk.png";
import star from "../assets/star.png";

export default function ReviewsSection() {
  const reviews = [
    {
      title: "A Game Changer for My Skin!",
      text: "I’ve struggled with dry skin for years and the tropical coconut bodybutter has been a life saver. My skin feels so smooth and moisturized.",
      author: "Joy S.",
    },
    {
      title: "A Game Changer for My Skin!",
      text: "I’ve struggled with dry skin for years and the tropical coconut bodybutter has been a life saver. My skin feels so smooth and moisturized.",
      author: "Joy S.",
    },
    {
      title: "A Game Changer for My Skin!",
      text: "I’ve struggled with dry skin for years and the tropical coconut bodybutter has been a life saver. My skin feels so smooth and moisturized.",
      author: "Joy S.",
    },
  ];

  return (
    <section className="relative w-full py-10 px-6 md:px-12 lg:px-20 overflow-hidden bg-white">

      {/* Left blur */}
      <div className="absolute left-0 top-10 lg:w-90 w-40 lg:h-30 h-15 bg-[#ABF620]/50 blur-[180px] rounded-full"></div>

      {/* Right blur */}
      <div className="absolute right-0 top-10 lg:w-90 w-40 lg:h-30 h-15 bg-[#ABF620]/50 blur-[180px] rounded-full"></div>

      {/* Slanted milk splash background image */}   
      <img
        src={milk}
        className="absolute lg:-top-63 -top-30 left-1/2 -translate-x-1/2 w-full md:w-180 lg:opacity-60 opacity-40 rotate-25" 
        alt="milk design"
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center relative z-10"
      >
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4A3410]">
          What Our Customers Are Saying
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Our customers love the difference our tropical coconut products have made in their routines.
          See what they have to say about the glow, hydration and confidence they’ve gained.
        </p>
      </motion.div>

      {/* Review cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-16 relative z-10 ">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl border border-[#9BAF68] p-5 shadow-sm"
          >
            <h3 className="font-semibold text-lg md:text-[18px] text-black/80">
              {review.title}
            </h3>

            <p className="mt-4 text-black/80 leading-tight">
              “{review.text}”
            </p>

            {/* Footer row: Author + stars */}
            <div className="mt-6 flex items-center justify-between">
              <span className="font-semibold text-black/80">{review.author}</span>

              {/* ★★★★★ Rating Icons */}
              <div className="flex gap-1">
                {/* Insert your star PNG here */}
                <img src={star} className="w-4 h-4" />
                <img src={star} className="w-4 h-4" />
                <img src={star} className="w-4 h-4" />
                <img src={star} className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
