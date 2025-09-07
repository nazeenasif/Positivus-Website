"use client"; 

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="px-6 sm:px-12 lg:px-[100px] grid grid-cols-1 md:grid-cols-2 items-center my-10 md:my-[70px] gap-[108px]">
      <div className="max-w-full h-auto text-center md:text-left mx-auto md:mx-0 space-y-6">   

        <motion.h1 
          initial = {{ opacity: 0, y: -50 }}
          animate = {{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-none text-[43px] md:text-5xl lg:text-6xl font-medium leading-tight"
          >
          Navigating the digital landscape for success
        </motion.h1>

        <div className="order-2 md:order-none flex justify-center md:hidden">
          <Image
            src="/assets/hero-illustration.png"
            alt="Hero Illustration"
            width={400}
            height={515}
            className="w-full max-w-[350px] h-auto"
          />
        </div>

        <motion.p 
          initial={{ x: -200, opacity: 0 }} 
          animate={{ x: 0, opacity: 1 }}      
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-3 md:order-none font-normal text-base md:text-xl leading-7 text-gray-700"
        >
          Our digital marketing agency helps businesses <br className="hidden sm:block" />
          grow and succeed online through a range of <br className="hidden sm:block" /> 
          services including SEO, PPC, social media marketing, <br className="hidden sm:block" /> 
          and content creation.
        </motion.p>

        <motion.button 
          initial={{ y: 200, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}      
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-4 md:order-none bg-[#191A23] font-normal hover:scale-110 duration-300 hover:transform text-base md:text-xl leading-7 rounded-[14px] text-white px-6 md:px-[35px] py-3 md:py-5 transition hover:bg-[#34353d]">
          Book a Consultation
        </motion.button>
      </div>

      <div className="hidden md:flex justify-center">
        <Image
          src="/assets/hero-illustration.png"
          alt="Hero Illustration"
          width={400}
          height={515}
          className="w-full max-w-[600px] h-auto"
        />
      </div>
    </section>
  );
}

// "use client"; // required if using Next.js App Router

// import { motion } from "framer-motion";

// export default function HeroSection() {
//   return (
//     <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
//       <div className="text-center space-y-6 max-w-2xl">
        
//         {/* Heading */}
//         <motion.h1
//           initial={{ opacity: 0, y: -50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-5xl md:text-6xl font-bold"
//         >
//           Welcome to My Website 🚀
//         </motion.h1>

//         {/* Subheading */}
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.5, duration: 0.8 }}
//           className="text-lg md:text-xl text-gray-200"
//         >
//           Build modern, fast and beautiful websites with Next.js, Tailwind CSS, and Framer Motion.
//         </motion.p>

//         {/* Button */}
//         <motion.button
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.95 }}
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1, duration: 0.8 }}
//           className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition"
//         >
//           Get Started
//         </motion.button>
//       </div>
//     </section>
//   );
// }
