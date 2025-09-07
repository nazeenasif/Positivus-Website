import Image from "next/image";

export default function Contact_us() {
  return (
    <section>
      {/* Heading */}
      <div className="px-5 flex flex-col md:flex-row items-center md:px-[100px] gap-5 md:gap-10">
        <h2 className="rounded-[7px] px-2 bg-[#B9FF66] inline-block font-medium text-3xl md:text-[40px]">
          Contact Us
        </h2>
        <p className="text-base md:text-lg font-normal text-center md:text-left">
          Connect with Us: Let`s Discuss Your <br /> Digital Marketing Needs
        </p>
      </div>

      {/* Main Container */}
      <div className="flex justify-center relative">
        <div className="bg-[#F3F3F3] py-10 mx-5 md:mx-32 my-16 w-full max-w-[1240px] px-5 md:px-[100px] md:pt-[60px] md:pb-[80px] rounded-[30px] md:rounded-[45px]">
          
          <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
            
            {/* FORM */}
            <div className="flex-1 w-full">
              {/* Radio buttons */}
              <div className="flex gap-8">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="option"
                    defaultChecked
                    className="w-5 h-5 rounded-full border-2 border-black appearance-none checked:border-[#B9FF66] checked:bg-[#B9FF66]"
                  />
                  <span className="text-lg">Say Hi</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="option"
                    className="w-5 h-5 rounded-full border-2 border-black appearance-none checked:border-[#B9FF66] checked:bg-[#B9FF66]"
                  />
                  <span className="text-lg">Get a Quote</span>
                </label>
              </div>

              {/* Input Fields */}
              <div className="grid gap-6 my-10 w-full">
                <div>
                  <label className="text-sm md:text-base">Name</label>
                  <input
                    type="text"
                    placeholder="Name"
                    name="name"
                    className="mt-2 rounded-[14px] border h-[60px] w-full md:w-[556px] bg-white border-black px-5 md:px-[30px] placeholder-[#898989]"
                  />
                </div>
                <div>
                  <label className="text-sm md:text-base">Email*</label>
                  <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    className="mt-2 rounded-[14px] border h-[60px] w-full md:w-[556px] bg-white border-black px-5 md:px-[30px] placeholder-[#898989]"
                  />
                </div>
                <div>
                  <label className="text-sm md:text-base">Message*</label>
                  <textarea
                    placeholder="Message"
                    name="message"
                    rows={6}
                    className="mt-2 w-full md:w-[556px] placeholder-[#898989] border bg-white border-black rounded-[14px] py-4 px-5 md:px-[30px]"
                  />
                </div>
              </div>

              {/* Button */}
              <div className="bg-[#191A23] w-full md:w-[556px] hover:scale-105 duration-300 hover:bg-[#333442] py-5 px-5 text-center rounded-[14px] text-white">
                <button className="text-lg md:text-xl">Send Message</button>
              </div>
            </div>

            {/* IMAGE */}
            <div className="hidden md:flex justify-center flex-1">
              <Image
                src="/assets/design.png"
                alt="design"
                width={368}
                height={649}
                className="w-[250px] md:w-[368px] ml-48 h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
