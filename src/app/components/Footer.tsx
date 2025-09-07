'use client';
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer 
      initial = {{ opacity: 0, y: -50 }}
      animate = {{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="md:px-[100px] gap-2.5 mt-[80px] ">

      <div className="md:rounded-tl-[45px] grid items-center md:rounded-tr-[45px] px-5 md:px-[60px] pt-[50px] md:pt-[55px] pb-[30px] md:pb-[50px] gap-[37px] md:gap-[50px] bg-[#191A23] ">

        <div>
          <div className="md:flex md:gap-[155px]">

            <Link href="./" className="flex justify-center md:justify-start"><Image src="/assets/Logo-1.png" alt="Logo" width={144} height={23.61} className=" md:w-[180px] md:h-[29px] "/></Link>
            <div className="font-normal text-base md:text-lg text-white flex flex-col md:flex-row text-center md:my-0 my-[37px] gap-[15px] md:gap-10 ">
              <Link href="/" className="hover:transform hover:scale-125 duration-300 md:underline md:decoration-solid">About us</Link>
              <Link href="/" className="hover:transform hover:scale-125 duration-300 md:underline md:decoration-solid">Services</Link>
              <Link href="/" className="hover:transform hover:scale-125 duration-300 md:underline md:decoration-solid">Use Cases</Link>
              <Link href="/" className="hover:transform hover:scale-125 duration-300 md:underline md:decoration-solid">Pricing</Link>
              <Link href="/" className="hover:transform hover:scale-125 duration-300 md:underline md:decoration-solid hidden md:block">Blog</Link>
            </div>
            <div className="flex gap-5 justify-center md:justify-end ">
              <Image src="/Linkedin.png" alt="social icon" width={30} height={30} className="hover:transform hover:scale-150 duration-300" />
              <Image src="/facebook.png" alt="social icon" width={30} height={30} className="hover:transform hover:scale-150 duration-300" />
              <Image src="/twitter.png" alt="social icon" width={30} height={30}  className="hover:transform hover:scale-150 duration-300"/>              
            </div>
          </div>

        <div className="mt-[66px] flex flex-col items-center gap-10 md:flex-row md:justify-between md:items-start">
         {/* Contact Info */}
        <div className="gap-[27px] grid text-center md:text-left">
            <div>
              <h4 className="font-medium text-lg md:text-xl inline-block bg-[#B9FF66] rounded-[7px] px-[7px] gap-10">
                Contact us:
              </h4>
            </div>
        
            {/* Info */}
            <div className="gap-[15px] md:gap-5 grid md:my-0 my-[37px]">
              <p className="text-base md:text-lg font-normal text-white">
                Email: info@positivus.com
              </p>
              <p className="text-base md:text-lg font-normal text-white">
                Phone: 555-567-8901
              </p>
              <p className="text-base md:text-lg font-normal text-white">
                Address: 1234 Main St <br /> Moonstone City, Stardust State 12345
              </p>
            </div>
          </div>
        
          {/* Subscription Block */}
          <div className="bg-[#292A32] p-[30px] md:px-10 md:py-[58px] gap-[22px] md:gap-5 flex flex-col md:flex-row rounded-[14px] items-center w-full md:w-auto">
            <input
              type="email"
              placeholder="Email"
              className="w-full md:w-auto placeholder-[#FFFFFF] hover:transform hover:scale-105 duration-300 text-white caret-[#FFFFFF] rounded-[14px] px-[25px] md:px-[35px] py-[21px] md:py-[22px] border border-[#FFFFFF]"
            />
            <div className="bg-[#B9FF66] px-[35px] py-5 hover:transform hover:scale-105 duration-300 flex gap-2.5 rounded-[14px] mt-4 md:mt-0 md:ml-4 w-full md:w-auto justify-center">
              <button className="text-xl font-normal text-center leading-7">
                Subscribe to news
              </button>
            </div>
          </div>
        </div>
    
        </div>

        {/* Line and text */}
        <div className="grid gap-[50px] text-center ">
          <hr className=" border-white md:mt-[50px] " />
          <div className="md:flex md:gap-10 text-white">
            <p className="font-normal text-lg leading-7 ">© 2023 Positivus. All Rights Reserved.</p>
            <p className="font-normal text-lg leading-7 underline decoration-solid ">Privacy Policy</p>
          </div>
        </div>

      </div>
    </motion.footer>
  );
}
