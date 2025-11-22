import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import faqpic from "../assets/faqpic.png"
import plus from "../assets/plus.png"
import minus from "../assets/minus.png"

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqData = [
    {
      question: "Are your products suitable for all skin types?",
      answer:
        "Yes! Our products are designed for all skin types. The natural ingredients in our skincare range are gentle and effective, providing hydration without irritation.",
    },
    {
      question: "How often do I use the skincare products?",
      answer:
        "For best results, use our products daily as part of your morning and night routine.",
    },
    {
      question: "Where are the products made?",
      answer: "All our products are responsibly made using quality ingredients.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full pt-16 pb-3 px-8 md:px-12 lg:px-20 relative overflow-hidden">
      {/* Right-side faint green blur */}
      <div className="absolute right-30 top-1/3 w-90 h-90 bg-[#ECFFDE] blur-[150px] rounded-full hidden md:block"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-15 items-center relative">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-[29px] md:text-4xl font-semibold text-[#4A3410] leading-tight">
            Frequently Asked Question
          </h2>

          <p className="text-black/70 leading-7 lg:text-[18px] text-[15px] lg:font-medium max-w-xl">
            Have questions about our product? We’ve got answers! Discover everything 
            you need to know about using tropical coconut products, their benefits 
            and how they fit into your routine.
          </p>

          {/* PRODUCT IMAGE CLUSTER */}
          <div className="relative w-full mt-4">
            {/* main JPEG image */}
            <img
              src={faqpic}  
              alt={faqpic}
              className="w-full max-w-md"
            />

          </div>
        </motion.div>

        {/* RIGHT SIDE: FAQ ACCORDION */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-7 relative z-10 -top-15"
        >
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`w-full bg-white shadow-md shadow-black/5 rounded-xl px-6 lg:py-12 py-6 cursor-pointer transition-all`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm md:text-lg font-medium text-black/90">
                  {faq.question}
                </h3>

                {/* ICON TO INSERT */}
                {activeIndex === index ? (
                  <img
                    src={minus}  // <-- PUT YOUR MINUS ICON PNG HERE
                    className="lg:w-9 w-7 lg:h-9 h-7"
                  />
                ) : (
                  <img
                    src={plus}   // <-- PUT YOUR PLUS ICON PNG HERE
                    className="lg:w-9 w-7 lg:h-9 h-7"
                  />
                )}
              </div>

              {/* ANSWER DROPDOWN */}
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="text-gray-600 mt-4 overflow-hidden"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
