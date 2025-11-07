"use client";

import Image from "next/image";

export default function ProfileIntro() {
  return (
    <div className="w-full flex items-center justify-center">
      {/* Inner white container */}
      <div className="max-w-6xl w-full h-58 mx-auto border border-gray-200 bg-white px-8 py-5 rounded-t-lg mt-12">
        <div className="flex items-start justify-between">
          {/* Left Section */}
          <div className="flex items-start space-x-3">
            {/* Profile Picture */}
            <div className="w-23 h-23 rounded-full overflow-hidden ">
              <Image
                src="/assets/profile-pic.png"
                alt="Danial A."
                width={80}
                height={80}
                className="object-cover w-full h-full"
              />
            </div>

            {/* Profile Info */}
            <div>
              {/* Name + Verified Badge */}
              <div className="flex items-center space-x-2">
                <h2 className="text-[34px] font-regular text-gray-900 font-[500]">
                  Danial A.
                </h2>

                {/* Verified Badge */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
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

              {/* Location + Time */}
              <p className="text-[#676767] text-[16px] flex items-center space-x-1 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#5e6d55"
                  className="w-5 h-5 mr-1"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>
                <span>Bhakkar, Pakistan – 4:25 am local time</span>
              </p>

              {/* Available Now Badge */}
              <div className="mt-3">
                <span className="inline-flex items-center text-[12px] text-blue-700 bg-[rgb(248,245,255)] px-3 py-1 rounded-full font-medium">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 mr-1"
                  >
                    <path
                      vectorEffect="non-scaling-stroke"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M12.99 3L6 13.06h5.28L10.17 21l6.99-10.06h-5.28L12.99 3z"
                    />
                  </svg>
                  Available now
                </span>
              </div>

              {/* ✅ 100% Job Success Badge (uniform font, same size & weight) */}
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center space-x-3">
                  {/* Circle container */}
                  <div
                    className="relative flex items-center justify-center"
                    style={{ width: "50px", height: "50px" }}
                  >
                    {/* Background ring */}
                    <svg
                      viewBox="0 0 40 40"
                      className="absolute inset-0"
                      aria-hidden="true"
                    >
                      <circle
                        cx="20"
                        cy="20"
                        r="15"
                        className="stroke-gray-200"
                        strokeWidth="2"
                        fill="none"
                      />
                      <circle
                        cx="20"
                        cy="20"
                        r="15"
                        className="stroke-blue-600"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="119.38 119.38"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Crown Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      className="w-5 h-5 text-blue-600"
                    >
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M18.37 19.002H5.63v-1.867h12.74v1.867zm.02-3.736H5.608L3 8.314l4.992 1.664L12 5l4.008 4.978L21 8.314l-2.61 6.952z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>

                  {/* Text (same font, same weight, same color) */}
                  <div
                    className="text-[16px] leading-[19px] text-[#242424]"
                    style={{
                      fontWeight: 500,
                      fontStyle: "normal",
                    }}
                  >
                    100% Job Success
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex flex-col items-end space-y-3 mt-3">
            {/* Three-dot Menu */}
            <button
              type="button"
              aria-expanded="false"
              className="border-2 border-green-600  text-green-600 rounded-full p-2 hover:bg-green-50 transition mb-5"
            >
              <span className="sr-only">More options</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <circle cx="12" cy="12" r="2.5" fill="currentColor" />
                <circle cx="19.5" cy="12" r="2.5" fill="currentColor" />
                <circle cx="4.5" cy="12" r="2.5" fill="currentColor" />
              </svg>
            </button>

            {/* Share Button */}
            <button
              type="button"
              aria-expanded="false"
              className="flex items-center text-[rgb(20,168,0)] hover:text-green-500 text-[16px] font-medium mt-15"
            >
              <span className="mr-1">Share</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="w-6 h-6 ml-1"
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit={10}
                  strokeWidth="1.5"
                  d="M18 10c1.7 0 3 1.021 3 2.357v6.286C21 19.979 19.7 21 18 21H6c-1.7 0-3-1.021-3-2.357v-6.286C3 11.021 4.3 10 6 10m6 3V3m4 4l-4-4-4 4"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
