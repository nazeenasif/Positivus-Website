'use client';
import Image from "next/image"
import { motion } from "framer-motion";

export default function Logos() {
  return (
    <section className="px-6 md:px-[100px] bg-white mt-[70px]">
      <motion.div 
        initial = {{ opacity: 0, y: -50 }}
        animate = {{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-3 md:flex md:justify-between gap-6 items-center justify-items-center">
        <Image src="/assets/Company logo.png"     alt="Logo 1" width={124} height={48} className="hover:scale-125 duration-300 mix-blend-luminosity" />
        <Image src="/assets/Company logo (1).png" alt="Logo 2" width={126} height={48} className="hover:scale-125 duration-300 mix-blend-luminosity" />
        <Image src="/assets/Company logo (2).png" alt="Logo 3" width={128} height={48} className="hover:scale-125 duration-300 mix-blend-luminosity" />
        <Image src="/assets/Company logo (3).png" alt="Logo 4" width={145} height={48} className="hover:scale-125 duration-300 mix-blend-luminosity" />
        <Image src="/assets/Company logo (4).png" alt="Logo 5" width={125} height={48} className="hover:scale-125 duration-300 mix-blend-luminosity" />
        <Image src="/assets/Company logo (5).png" alt="Logo 6" width={110} height={48} className="hover:scale-125 duration-300 mix-blend-luminosity" />
      </motion.div>
    </section>
  )
}
