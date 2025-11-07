"use client";

import Image from "next/image";

export default function ProfileSidebar() {
  return (
    <aside className="w-full md:w-[320px] lg:w-[340px] bg-white border border-[#e4ebe4] border-t-0 border-r-0 rounded-[8px] rounded-t-none shadow-[0_1px_4px_rgba(0,0,0,0.08)] font-[500] text-[16px] leading-[24px] text-[#181818]">
      {/* === View Profile === */}
      <section className="border-b border-[#e4ebe4] px-5 py-5">
        <div className="flex items-center justify-between mb-4">
          <h5
            className="m-0"
            style={{
              fontWeight: 550,
              color: "rgb(24, 24, 24)",
              fontSize: "20px",
              lineHeight: "24px",
            }}
          >
            View profile
          </h5>
        </div>
        <ul className="space-y-2">
          <li className="font-[500] text-[16px] leading-[24px] text-[#5e6d55] hover:text-[#181818] cursor-pointer transition-colors duration-200">
            Front-End Development
          </li>
          <li className="font-[500] text-[16px] leading-[24px] text-[#181818] bg-[#E9E9E9] pl-3 py-1 rounded-[6px]">
            All work
          </li>
        </ul>
      </section>

      {/* === Earnings & Jobs === */}
      <section className="border-b border-[#e4ebe4] px-5 py-5">
        <div className="flex justify-between">
          <div>
            <div className="text-[20px] font-[600] text-[#181818]">$65</div>
            <div className="text-[14px] text-[#5e6d55]">Total earnings</div>
          </div>
          <div>
            <div className="text-[20px] font-[600] text-[#181818]">3</div>
            <div className="text-[14px] text-[#5e6d55]">Total jobs</div>
          </div>
        </div>
      </section>

      {/* === Meet Danial Section === */}
      <section className="border-b border-[#e4ebe4] px-5 py-5">
        <h5 className="text-[16px] font-[600] text-[#181818] mb-3">
          Meet Danial A.
        </h5>
        <div className="relative rounded-[6px] overflow-hidden">
          <Image
            src="https://img.youtube.com/vi/GYWOFuFhHWs/maxresdefault.jpg"
            alt="Intro video thumbnail"
            width={400}
            height={225}
            className="rounded-[6px]"
          />
          <button
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="bg-black bg-opacity-60 rounded-full p-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="w-8 h-8 stroke-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 6l8 6-8 6z"
                />
              </svg>
            </div>
          </button>
        </div>
      </section>

      {/* === Availability === */}
      <section className="border-b border-[#e4ebe4] px-5 py-5">
        <h5
          className="mb-3"
          style={{
            fontWeight: 550,
            color: "rgb(24, 24, 24)",
            fontSize: "20px",
            lineHeight: "24px",
          }}
        >
          Hours per week
        </h5>

        <div
          className="mb-1"
          style={{
            fontWeight: 500,
            color: "rgb(24, 24, 24)",
            fontSize: "16px",
            lineHeight: "23px",
          }}
        >
          More than 30 hrs/week
        </div>

        <p
          className="mb-3"
          style={{
            fontWeight: 500,
            color: "rgb(24, 24, 24)",
            fontSize: "16px",
            lineHeight: "24px",
          }}
        >
          &lt; 24 hrs response time
        </p>

        {/* Upwork-style "Open to contract-to-hire" */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[#108a00] text-[16px]"></span>
          <span className="text-[#181818] text-[16px] font-[500]">
            Open to contract-to-hire
          </span>
          <span className="text-[#FFFFFF] bg-[#181818] text-[12px] font-[600] rounded-full px-2 py-[1px]">
            New
          </span>
        </div>
      </section>

      {/* === Languages === */}
      <section className="border-b border-[#e4ebe4] px-5 py-5">
        <h5 className="text-[16px] font-[600] text-[#181818] mb-3">
          Languages
        </h5>
        <div>
          <span className="font-[600]">English:</span>{" "}
          <span className="text-[#676767]">Native or Bilingual</span>
        </div>
      </section>

      {/* === Verifications === */}
      <section className="border-b border-[#e4ebe4] px-5 py-5">
        <h5 className="text-[16px] font-[600] text-[#181818] mb-3">
          Verifications
        </h5>
        <div className="flex items-center space-x-2">
          <span className="font-[600]">ID:</span>
          <div className="flex items-center text-[#000000]">
            <span>Verified</span>
            <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path
                    fill="var(--icon-color, #086ADD)"
                    fillRule="evenodd"
                    vectorEffect="non-scaling-stroke"
                    stroke="var(--icon-color,#086ADD)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                    strokeWidth="1.5"
                    d="M20.4 13.1c.8 1 .3 2.5-.9 2.9-.8.2-1.3 1-1.3 1.8 0 1.3-1.2 2.2-2.5 1.8-.8-.3-1.7 0-2.1.7-.7 1.1-2.3 1.1-3 0-.5-.7-1.3-1-2.1-.7-1.4.4-2.6-.6-2.6-1.8 0-.8-.5-1.6-1.3-1.8-1.2-.4-1.7-1.8-.9-2.9.5-.7.5-1.6 0-2.2-.9-1-.4-2.5.9-2.9.8-.2 1.3-1 1.3-1.8C5.9 5 7.1 4 8.3 4.5c.8.3 1.7 0 2.1-.7.7-1.1 2.3-1.1 3 0 .5.7 1.3 1 2.1.7 1.4-.5 2.6.5 2.6 1.7 0 .8.5 1.6 1.3 1.8 1.2.4 1.7 1.8.9 2.9-.4.6-.4 1.6.1 2.2z"
                    clipRule="evenodd"
                  ></path>
                  <path
                    d="M9 12.75L11.25 15 15 9.75"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
          </div>
        </div>
      </section>

      {/* === Education === */}
      <section className="px-5 py-5">
        <h5 className="text-[16px] font-[600] text-[#181818] mb-3">
          Education
        </h5>
        <div>
          <div className="font-[600]">Gomal University</div>
          <div className="text-[#676767] text-[15px]">
            Master of Information Technology (MIT), Computer Engineering
          </div>
          <div className="text-[#676767] text-[15px]">2017 – 2021</div>
        </div>
      </section>
    </aside>
  );
}
