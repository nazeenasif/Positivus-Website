import Image from "next/image";


export default function Services() {
  return (
    <>
      <header className="px-5 text-center inline-block  md:px-[107px] bg-white my-[60px]  md:flex space-y-[30px] gap-[30px] ">
        <h2 className="bg-[#B9FF66] px-[7px] rounded-[7px] font-medium inline-block text-[40px] ">Services</h2>
        <p className="font-normal text-lg ">
          At our digital marketing agency, we offer a range of services to <br className="hidden md:inline-block" /> help businesses grow and succeed online. These services include:
        </p>
      </header>

      <section className="flex px-5 gap-2.5 md:px-[100px] md:my-20 md:gap-10 md:justify-around mb-20">

        <div className="bg-[#F3F3F3] rounded-[45px] hover:scale-105 duration-300 transition-all hidden md:flex items-center shadow-[0_5px_0_0_#191A23] border gap-[69px] border-[#191A23] p-[50px] justify-between ">
          <div className="grid gap-[93px]">
            <div>
             <h3 className="gap-2.5 px-[7px] rounded-[7px] bg-[#B9FF66] font-medium text-3xl">Search engine</h3>
             <h3 className="gap-2.5 px-[7px] rounded-[7px] bg-[#B9FF66] font-medium text-3xl">optimization</h3>
            </div>
            <div className="flex items-center gap-[15px] ">
              <Image src="/assets/arrow.png" alt="arrow icon" width={41} height={41} />
              <p className="font-normal text-xl ">Learn more</p>
            </div>
          </div>
          <div>
            <Image src="/assets/Illustration.png" alt="illustration" width={210} height={147}  />
          </div>
        </div>

        <div className="grid gap-[30px]">
         <div className="bg-[#B9FF66] rounded-[45px] hover:scale-105 duration-300 transition-all flex items-center border gap-[69px] shadow-[0_5px_0_0_#191A23] border-[#191A23] p-[50px] justify-between ">
           <div className="grid gap-[93px]">
             <div>
              <h3 className="gap-2.5 px-[7px] rounded-[7px] bg-[#FFFFFF] font-medium text-3xl ">Pay-per-click</h3>
              <h3 className="gap-2.5 px-[7px] rounded-[7px] bg-[#FFFFFF] font-medium text-3xl ">advertising</h3>
             </div>
              <div className="flex items-center gap-[15px] ">
               <Image src="/assets/arrow.png" alt="arrow icon" width={41} height={41} />
               <p className="font-normal text-xl ">Learn more</p>
             </div>
           </div>
           <div>
             <Image src="/assets/Illustration.png" alt="illustration" width={210} height={166.05}  />
           </div>
         </div>
 
         <div className="bg-[#F3F3F3] md:hidden rounded-[45px] hover:scale-105 duration-300 transition-all grid border gap-5 shadow-[0_5px_0_0_#191A23] border-[#191A23] p-[50px] justify-between ">
          <h3 className="text-[26px] font-medium ">Let’s make things happen</h3>
          <p className="font-normal text-base leading-6">
            Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
          </p>
          <button className="px-[35px] hover:scale-105 duration-300 hover:bg-[#333442] py-5 gap-2.5 rounded-[14px] bg-[#191A23] text-xl font-normal leading-7 text-[#FFFFFF]">
            Get your proposal
          </button>
         </div>
        </div>

      </section>
    </>    
  );
}
