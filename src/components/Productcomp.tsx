"use client";
import { motion } from "framer-motion";
import { IoChevronForward } from "react-icons/io5";
import { IoChevronDown } from "react-icons/io5";
import LC from "../assets/LC.png";
import CM from "../assets/CM.png";
import tube from "../assets/tube.png";
import longl from "../assets/longl.png";

function Productcomp() {
  return (
    <div className="w-full flex flex-col items-center pb-10 lg:mt-27 lg:px-20 px-4 mt-17">
      {/* BREADCRUMB */}
      <div className="w-full py-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-2 text-sm border-b">
          <a
            href="/"
            className="text-black hover:text-[#578404] font-medium text-lg"
          >
            Home
          </a>
          <IoChevronForward className="text-gray-500" />
          <span className="text-black text-lg font-medium">Products</span>
        </div>
      </div>

      {/* PAGE TITLE */}
      <div className="max-w-7xl w-full lg:mt-10 mt-3 px-4">
        <h1 className="text-3xl font-bold text-[#2a2a2a]">Products</h1>
      </div>

      {/* FILTERS */}
      <div className="max-w-6xl w-full flex lg:flex-row flex-col lg:justify-between lg:items-center gap-4 mt-8 px-4">
        {/* Category */}
        <div className="flex items-center gap-2">
          <span className="text-gray-700 font-medium">Category:</span>
          <div className="flex items-center border px-3 py-2 rounded-lg cursor-pointer bg-white shadow-sm">
            All Products
            <IoChevronDown className="ml-2 text-gray-500" />
          </div>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="text-gray-700 font-medium">Sort By:</span>
          <div className="flex items-center border px-3 py-2 rounded-lg cursor-pointer bg-white shadow-sm">
            Featured
            <IoChevronDown className="ml-2 text-gray-500" />
          </div>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div className="max-w-7xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 gap-7 mt-14 px-4">
        {/* CARD 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="bg-[#B6C796] shadow-lg rounded-3xl p-4 flex flex-col items-center border border-gray-200 mb-4 h-auto">
            <img src={CM} alt={CM} className="w-full h-55 object-contain" />
          </div>

          <div className="">
            <p className="text-xl text-[#4A3410] font-semibold">
              Ceramide Buffet Day
            </p>
            <p className="text-xl text-[#4A3410] font-semibold">
              Cream for the Face- 50g
            </p>
            <p className="text-lg">N13,000</p>
          </div>
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="bg-[#B6C796] shadow-lg rounded-3xl p-4 flex flex-col items-center border border-gray-200 mb-4 h-auto">
            <img src={LC} alt={LC} className="w-full h-55 object-contain" />
          </div>

          <div className="">
            <p className="text-xl text-[#4A3410] font-semibold">
              Ceramide Buffet Day
            </p>
            <p className="text-xl text-[#4A3410] font-semibold">
              Cream for the Face- 50g
            </p>
            <p className="text-lg">N13,000</p>
          </div>
        </motion.div>

        {/* CARD 3 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="bg-[#B6C796] shadow-lg rounded-3xl p-4 flex flex-col items-center border border-gray-200 mb-4 h-auto">
            <img src={tube} alt={tube} className="w-full h-55 object-contain" />
          </div>

          <div className="">
            <p className="text-xl text-[#4A3410] font-semibold">
              Ceramide Buffet Day
            </p>
            <p className="text-xl text-[#4A3410] font-semibold">
              Cream for the Face- 50g
            </p>
            <p className="text-lg">N13,000</p>
          </div>
        </motion.div>

        {/* CARD 4 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <div className="bg-[#B6C796] shadow-lg rounded-3xl p-4 flex flex-col items-center border border-gray-200 mb-4 h-auto">
            <img
              src={longl}
              alt={longl}
              className="w-full h-55 object-contain"
            />
          </div>
          <div className="">
            <p className="text-xl text-[#4A3410] font-semibold">
              Ceramide Buffet Day
            </p>
            <p className="text-xl text-[#4A3410] font-semibold">
              Cream for the Face- 50g
            </p>
            <p className="text-lg">N13,000</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
export default Productcomp;
