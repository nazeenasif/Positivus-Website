'use client';

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white">
      <div className="w-full flex justify-between items-center px-6 md:px-[100px] mt-[30px] md:mt-[60px]">
        
        {/* Logo */}
        <Link href="./">
          <motion.div className="py-2.5">
            <Image
              src="/assets/Logo.png"
              alt="Logo"
              width={220}
              height={36}
              className="h-auto"
            />
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:flex items-center gap-10"
        >
          <Link className="hover:scale-125 hover:transform duration-300 " href="/">About us</Link>
          <Link className="hover:scale-125 hover:transform duration-300 " href="/">Services</Link>
          <Link className="hover:scale-125 hover:transform duration-300 " href="/">Use Cases</Link>
          <Link className="hover:scale-125 hover:transform duration-300 " href="/">Pricing</Link>
          <Link className="hover:scale-125 hover:transform duration-300 " href="/">Blog</Link>

          <motion.button
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="px-[35px] py-5 hover:bg-[#B9FF66] rounded-[14px] border border-[#191A23] font-normal text-xl leading-7 hover:scale-110 hover:transform duration-300 "
          >
            Request a quote
          </motion.button>
        </motion.div>

        {/* Mobile Bars */}
        <div className="lg:hidden inline-block text-black">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes size={24} color="black" /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (Dropdown Animation) */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="overflow-hidden lg:hidden bg-white text-center px-6 pb-4 space-y-3 font-inter"
      >
        <Link className="block hover:scale-105 duration-200" href="/">About us</Link>
        <Link className="block hover:scale-105 duration-200" href="/">Services</Link>
        <Link className="block hover:scale-105 duration-200" href="/">Use Cases</Link>
        <Link className="block hover:scale-105 duration-200" href="/">Pricing</Link>
        <Link className="block hover:scale-105 duration-200" href="/">Blog</Link>
        <button className="w-full px-[35px] py-5 hover:bg-[#B9FF66]  rounded-[14px] border border-[#191A23] font-normal text-lg md:text-xl leading-7 hover:scale-105 duration-300">
          Request a quote
        </button>
      </motion.div>
    </nav>
  );
}
