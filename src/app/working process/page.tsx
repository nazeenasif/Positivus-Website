import Image from "next/image";

const steps = [
  {id: "01",title: "Consultation",desc: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."},
  {id: "02",title: "Research and Strategy Development",desc: "Our team will conduct in-depth market research, analyze competitors, and identify opportunities. Based on these insights, we will create a tailored strategy designed to achieve your business goals effectively."},
  {id: "03",title: "Implementation",desc: "Once the strategy is finalized, we will put the plan into action. This includes launching campaigns, creating content, and executing all agreed-upon marketing tactics to start driving results."},
  {id: "04",title: "Monitoring and Optimization",desc: "We will continuously monitor performance metrics and analyze data to ensure everything is on track. Based on insights, we’ll optimize campaigns and make adjustments for maximum efficiency."},
  {id: "05",title: "Reporting and Communication",desc: "You’ll receive regular progress reports with clear insights into performance and results. We’ll also maintain transparent communication so you are always informed about the process."},
  {id: "06",title: "Continual Improvement",desc: "We believe in long-term growth. After achieving initial goals, we’ll look for new opportunities, refine strategies, and introduce innovative approaches to ensure sustained business success."},
]

export default function Working_Process() {
  return (
    <section className="relative w-full">
      {/* Heading */}
      <div className="px-5 flex flex-col md:flex-row items-center md:px-[100px] gap-[30px] md:gap-10 ">
        <div className="text-center">
          <h2 className="rounded-[7px] px-[7px] bg-[#B9FF66] text-center inline-block font-medium text-4xl md:text-[40px]">
            Our Working <span className="hidden md:inline-block">Process</span>
          </h2>
          <h2 className="rounded-[7px] px-[7px] md:hidden bg-[#B9FF66] text-center inline-block font-medium text-4xl md:text-[40px]">
             Process
          </h2>
        </div>
        <p className="text-base md:text-lg font-normal text-center md:text-left">
          Step-by-Step Guide to Achieving <br /> Your Business Goals
        </p>
      </div>

      {/* Steps */}
      <div className="md:px-[100px] gap-5 grid md:gap-[30px] my-[30px] md:my-[80px]">
        {steps.map(({ id, title, desc }, index) => (
          <div
            key={id}
            className={`group rounded-[45px] border p-[30px] mx-5 md:px-[60px] md:py-[41px] border-[#191A23] shadow-[0_5px_0_0_#191A23] transition-all duration-300 
            ${index === 0 ? "bg-[#B9FF66]" : "bg-[#F3F3F3] hover:bg-[#B9FF66]"}`}
          >
            <div className="flex justify-between items-center">
              <div className="flex gap-[25px] items-center">
                <p className="text-[30px] md:text-[60px] font-medium">{id}</p>
                <h3 className="text-lg md:text-[30px] font-medium">{title}</h3>
              </div>
              <Image
                src="/Plusicon.png"
                alt="toggle icon"
                width={30}
                height={30}
                className="w-[30px] h-auto md:w-[58px] md:h-auto"
              />
            </div>

            {/* Para Section */}
            <div
              className={`transition-all duration-500 ease-in-out 
              ${index === 0 
                ? "max-h-[500px] opacity-100 mt-[30px]" 
                : "max-h-0 opacity-0 overflow-hidden group-hover:max-h-[500px] group-hover:opacity-100 mt-0 group-hover:mt-[30px]"}`}
            >
              <hr className="my-[30px]" />
              <p className="text-lg font-normal">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
