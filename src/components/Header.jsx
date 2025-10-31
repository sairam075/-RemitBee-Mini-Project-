"use client"
import { useContext } from "react";
import { Changa_One } from "next/font/google";
import { CiSearch } from "react-icons/ci";
import { SearchContext } from "./SearchProvider";

const changaFont = Changa_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Header() {
  const { search, setSearch } = useContext(SearchContext);

  return (
    <nav className="fixed top-0 z-100 flex border-b-2 border-neutral-100 items-center bg-white/60 backdrop-blur-xs justify-between pl-4 pr-4 md:pl-10 md:pr-10 w-full h-20">
      <div>
        <h1 className={`${changaFont.className} text-3xl bg-neutral-700 pb-0.5 md:text-4xl text-white pl-3  pr-3 rounded-lg shadow-2xl shadow-black/30`}>USERS</h1>
      </div>
      <div className="relative">
        <input
          className="p-3 pl-10 border-2 rounded-lg border-neutral-200 w-45 md:w-80 text-xs md:text-sm"
          type="search"
          name="search"
          placeholder="Search users.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <CiSearch className="absolute text-neutral-500 h-5 w-5 top-1/2 left-3 transform -translate-y-1/2" />
      </div>
    </nav>
  );
}
