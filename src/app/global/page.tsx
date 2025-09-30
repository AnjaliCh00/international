"use client";

import Link from "next/link";

export default function MultiStepForm() {
  return (
    <>
      {/* Desktop: visible on md and above */}
      <div className="hidden md:flex min-h-screen bg-[#FAF7FC] flex-col items-center justify-center p-6">
        {/* Header */}
        <h1 className="text-5xl font-bold mb-2 text-center">
          Global Immersion Program
        </h1>

        <p className="text-gray-600 mb-6 text-center text-base">
          Step into global opportunities for MBA students
        </p>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8 w-full max-w-6xl">
          <Card
            video="https://www.w3schools.com/html/mov_bbb.mp4"
            title="Explore the Alps"
            desc="Experience the breathtaking views of the Alps."
          />
          <Card
            video="https://www.w3schools.com/html/movie.mp4"
            title="Discover Tokyo"
            desc="Immerse yourself in the vibrant culture of Tokyo."
          />
          <Card
            video="https://www.w3schools.com/html/mov_bbb.mp4"
            title="Relax in Bali"
            desc="Unwind on the beautiful beaches of Bali."
          />
        </div>

        {/* Message */}
        <p className="text-black font-semibold mb-4 text-center flex items-center gap-2">
          ⏳ Complete your application within 3 minutes! Don’t miss this
          Opportunity
        </p>
        <div className="w-11/12 md:w-3/4 h-2 bg-red-500 rounded-full"></div>

        {/* Button */}
        <Link href="/global/application">
          <button className="bg-[#3F7181] text-white px-20 py-3 rounded-xl shadow-md mt-4">
            Start Application
          </button>
        </Link>
      </div>

      {/* Mobile: visible below md */}
      <div className="flex md:hidden min-h-screen bg-[#FAF7FC] flex-col items-center justify-center p-4">
        {/* Header */}
        <h1 className="text-lg font-bold mb-2 text-center">
          Global Immersion Program
        </h1>

        <p className="text-gray-600 mb-6 text-center text-sm">
          Step into global opportunities for MBA students
        </p>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8 w-full">
          <Card
            video="https://www.w3schools.com/html/mov_bbb.mp4"
            title="Explore the Alps"
            desc="Experience the breathtaking views of the Alps."
          />
          <Card
            video="https://www.w3schools.com/html/movie.mp4"
            title="Discover Tokyo"
            desc="Immerse yourself in the vibrant culture of Tokyo."
          />
          <Card
            video="https://www.w3schools.com/html/mov_bbb.mp4"
            title="Relax in Bali"
            desc="Unwind on the beautiful beaches of Bali."
          />
        </div>

        {/* Message */}
        <p className="text-black font-semibold mb-4 text-center flex items-center gap-2">
          ⏲️ Only 3 minutes left to apply!
        </p>
        <div className="w-11/12 h-2 bg-red-500 rounded-full"></div>

        {/* Button */}
        <Link href="/global/application" className="w-full">
          <button className="w-full bg-black text-white px-10 py-3 rounded-lg shadow-md mt-4">
            Start Application
          </button>
        </Link>
      </div>
    </>
  );
}

function Card({
  video,
  title,
  desc,
}: {
  video: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Video */}
      <video
        src={video}
        className="w-full h-40 sm:h-48 object-cover"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="p-3 sm:p-4">
        <h3 className="font-semibold text-base sm:text-lg">{title}</h3>
        <p className="text-gray-600 text-xs sm:text-sm">{desc}</p>
      </div>
    </div>
  );
}
