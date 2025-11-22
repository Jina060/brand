import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { RxTwitterLogo } from "react-icons/rx";

export default function Footer() {
  return (
    <footer className="w-full bg-[#F5FFF1] mt-36 py-18">
      <div className="max-w-7xl mx-auto lg:pl-16 lg:pr-0 px-6 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h1 className="text-[48px] font-bold text-[#376600] leading-none tracking-tight">
            BRAND
          </h1>

          <p className="text-lg text-[#355300] font-medium">+234690732424</p>

          {/* SOCIAL ICONS */}
          <div className="flex items-center space-x-6 text-[#355300] text-2xl">
            <FaFacebookF className="hover:text-[#4C7B00] duration-300 cursor-pointer" />
            <FaInstagram className="hover:text-[#4C7B00] duration-300 cursor-pointer" />
            <RxTwitterLogo className="hover:text-[#4C7B00] duration-300 cursor-pointer" />
            <FaWhatsapp className="hover:text-[#4C7B00] duration-300 cursor-pointer" />
          </div>
        </motion.div>

        {/* NEWSLETTER BOX */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-[#4C7B00] w-full h-45 pl-1 pr-6 py-10 text-white shadow-lg lg:col-span-2 flex flex-row gap-18 items-center justify-center"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-5">
              Let’s Get in Touch!
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Subscribe to our Newsletter
            </p>
          </div>
          {/* INPUT & BUTTON */}
          <div className=" bg-white rounded-2xl overflow-hidden w-80 flex h-14 shadow-md">
            <input
              type="email"
              placeholder="Email Address"
              className="px-5 py-1 text-black outline-none flex-1"
            />
            <button className="bg-black text-sm text-white px-4 py-4 font-semibold hover:bg-[#222] duration-300">
              SIGN UP
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
