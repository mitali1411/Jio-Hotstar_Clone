import React from 'react'
import Logo from '../assets/jio-logo.png'
import { Link } from "react-router-dom";
import { HiHome, HiMagnifyingGlass, HiTv } from "react-icons/hi2";
import { LuPopcorn } from "react-icons/lu";
import { FaRunning } from "react-icons/fa";
import { BiCategory } from "react-icons/bi";
import { IoPersonCircleOutline } from "react-icons/io5";

const menu = [
  { name: "Home", icon: HiHome, path: "/" },
  { name: "Search", icon: HiMagnifyingGlass, path: "/explore" },
  { name: "TV", icon: HiTv, path: "/shows" },
  { name: "Movies", icon: LuPopcorn, path: "/movies" },
  { name: "Sports", icon: FaRunning, path: "/sports" },
  { name: "Category", icon: BiCategory, path: "/categories" },
  { name: "Profile", icon: IoPersonCircleOutline, path: "/mypage" }
];

const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 h-screen w-[90px] bg-[#040714] flex flex-col items-center">

      {/* LOGO */}
      <Link to='/' className="py-6">
        <img src={Logo} className="w-[80px]" />
      </Link>

      {/* MENU CENTER */}
      <div className="flex flex-col gap-6 mt-auto mb-auto">

        {menu.map((item, index) => {
          const Icon = item.icon;

          return (
            <Link key={index} to={item.path}>

            <div
              className="relative group flex items-center justify-center 
              w-[40px] h-[40px] rounded-lg 
              hover:bg-white/10 transition duration-200 cursor-pointer"
            >

              <Icon size={26} color="white" />

              {/* Tooltip */}
              <span
                className="absolute left-12
                bg-black/80 backdrop-blur-sm
                text-white text-sm
                px-3 py-1 rounded-md
                opacity-0 translate-x-2
                group-hover:opacity-100 group-hover:translate-x-0
                transition duration-200
                whitespace-nowrap"
              >
                {item.name}
              </span>

            </div>

</Link>
          );
        })}

      </div>

    </div>
  )
}

export default Sidebar