"use client";

import Image from "next/image";
import { useState } from "react";

/* ---------------------- Notification Icon Component ---------------------- */
function NotificationIcon({
  color = "#001e00",
  size = 24,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      role="img"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path
        vectorEffect="non-scaling-stroke"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
        strokeWidth="1.5"
        d="M19.273 17.564l-1.359-2.209c-.08-.082-.08-.245-.08-.327v-4.99c0-2.946-2.397-5.4-5.274-5.4h-.72c-2.877 0-5.274 2.372-5.274 5.4v5.072c0 .163 0 .245-.08.327l-1.359 2.045c-.32.41 0 1.064.56 1.064h13.027c.559.082.879-.491.559-.982z"
        clipRule="evenodd"
      ></path>
      <path
        vectorEffect="non-scaling-stroke"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
        strokeWidth="1.5"
        d="M12.16 4.636V3M9.842 18.628c0 1.308 1.04 2.372 2.318 2.372 1.279 0 2.318-1.064 2.318-2.372"
      ></path>
    </svg>
  );
}

/* ---------------------- Upwork Search Bar Component ---------------------- */
function UpworkSearchBar() {
  return (
    <div className="flex items-center bg-[#ffffff] border border-[#e4ebe4] rounded-md px-3 py-1.5 focus-within:ring-2 -ml-10">
      {/* 🔍 Search Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        role="img"
        className="w-5 h-5 text-[#001e00] mr-2"
      >
        <path
          vectorEffect="non-scaling-stroke"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeMiterlimit="10"
          strokeWidth="1.5"
          d="M10.688 18.377a7.688 7.688 0 100-15.377 7.688 7.688 0 000 15.377zm5.428-2.261L21 21"
        ></path>
      </svg>

      {/* Input Field */}
      <input
        type="search"
        placeholder="Search"
        aria-label="Search"
        className="outline-none bg-transparent text-[14px] text-[#181818] w-52 placeholder-[#767676] focus:placeholder-transparent"
      />

      {/* Dropdown */}
      <div className="ml-3 border-l border-[#e4ebe4] pl-3 flex items-center space-x-1 cursor-pointer select-none">
        <span className="text-[14px] text-[#181818]">Jobs</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          role="img"
          className="w-4 h-4 text-[#001e00]"
        >
          <path
            vectorEffect="non-scaling-stroke"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
            strokeWidth="1.5"
            d="M18 10l-6 5-6-5"
          ></path>
        </svg>
      </div>
    </div>
  );
}

/* ---------------------- Main Header Component ---------------------- */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Left Section: Logo + Navigation */}
        <div className="flex items-center space-x-10">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image
              src="/assets/upwork-logo1.png"
              alt="Upwork Clone Logo"
              width={80}
              height={30}
            />
          </div>

          {/* Navigation */}
          <nav className="flex space-x-6 font-medium text-[14px] leading-[20px] text-[#181818]">
            <a
              href="#"
              className="transition-colors duration-200 hover:text-[rgb(20,168,0)]"
            >
              Find work
            </a>
            <a
              href="#"
              className="transition-colors duration-200 hover:text-[rgb(20,168,0)]"
            >
              Deliver work
            </a>
            <a
              href="#"
              className="transition-colors duration-200 hover:text-[rgb(20,168,0)]"
            >
              Manage finances
            </a>
            <a
              href="#"
              className="transition-colors duration-200 hover:text-[rgb(20,168,0)]"
            >
              Messages
            </a>
          </nav>
        </div>

        {/* Right Section: Search + Notification + Profile */}
        <div className="flex items-center space-x-5">
          <UpworkSearchBar />

          {/* Notification Icon */}
          <button className="text-gray-600 hover:text-gray-800 relative">
            <NotificationIcon color="#001e00" size={24} />
            <span className="absolute top-0 right-0 inline-block w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Profile Picture */}
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <Image
              src="/assets/profile-pic.png"
              alt="Profile picture"
              width={30}
              height={30}
              className="object-cover w-full h-full"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-3 space-y-2 text-gray-700 font-medium">
          <a href="#" className="block hover:text-green-600">
            Find work
          </a>
          <a href="#" className="block hover:text-green-600">
            Deliver work
          </a>
          <a href="#" className="block hover:text-green-600">
            Manage finances
          </a>
          <a href="#" className="block hover:text-green-600">
            Messages
          </a>
        </div>
      )}
    </header>
  );
}
