
"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    basicInfo: "",
    gender: "",
    email: "",
    linkedin: "",
    status: "",
  });

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const videos = [
    {
      id: 1, 
      title: "Student abroad",
      description: "Hear from students who have taken the leap.",
      thumbnail: "/images/video1.jpg",
      url: "#",
    },
    {
      id: 2,
      title: "International Program Preview",
      description: "Learn more about the program in this preview.",
      thumbnail: "/images/video2.jpg",
      url: "#",
    },
    {
      id: 3,
      title: "Student Testimonial",
      description: "Listen to stories from participants.",
      thumbnail: "/images/video3.jpg",
      url: "#",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center px-4 py-10">
      {/* Header */}
      <div className="max-w-xl text-center mb-10 px-2 sm:px-0">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
          Welcome to Your Global Journey
        </h1>
        <p className="text-gray-700">
          Get ready to embark on an unforgettable international immersion
          experience. Watch these videos to learn more about the program and
          hear from students who have already taken the leap.
        </p>
      </div>

      {/* Video Cards */}
      <div className="flex flex-col md:flex-row gap-6 mb-10 w-full max-w-6xl px-2 sm:px-0">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-xl shadow-md overflow-hidden flex-1 border-2 border-gray-300"
          >
            <div className="relative w-full h-64">
              <Image
                src={video.thumbnail}
                alt={video.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white bg-opacity-80 rounded-full flex items-center justify-center hover:bg-opacity-100 transition cursor-pointer">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-gray-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-6.518-3.759A1 1 0 007 8.279v7.442a1 1 0 001.234.97l6.518-1.748a1 1 0 00.752-.97v-3.5a1 1 0 00-.752-.97z"
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg">{video.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{video.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Multi-Step Form */}
      <div className="w-full flex justify-center">
        <div className="max-w-4xl w-full bg-white shadow-lg rounded-2xl p-10 min-h-[450px]">
          {/* STEP 1: International Immersion Program */}
          {step === 1 && (
            <div className="bg-white w-full max-w-3xl mx-auto rounded-2xl shadow-lg p-6">
              <h1 className="text-center font-bold text-lg mb-6">
                International Immersion Program
              </h1>

              <div className="flex flex-col gap-4">
                <label className="text-gray-700 font-medium">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:border-blue-400"
                />

                <label className="text-gray-700 font-medium mt-2">
                  Basic Information
                </label>
                <textarea
                  name="basicInfo"
                  placeholder="Enter your basic information"
                  value={formData.basicInfo}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-gray-100 border border-gray-200 focus:outline-none focus:border-blue-400 resize-none h-32 sm:h-24"
                />
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={handleNext}
                  className="bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-600 transition"
                >
                  NEXT
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Dubai + Singapore */}
          {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Dubai (Form) */}
              <div className="bg-white shadow rounded-xl p-6 flex flex-col justify-between min-h-[400px]">
                <div>
                  <h2 className="text-xl font-bold">Dubai</h2>
                  <p className="text-gray-600 text-sm">A Hub for Global Minds</p>

                  <label className="block mt-6 text-sm font-medium">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 mt-2 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Gender</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mt-6 flex justify-between">
                  <button
                    onClick={handleBack}
                    className="bg-gray-400 text-white py-2 px-6 rounded-lg hover:bg-gray-500"
                  >
                    BACK
                  </button>
                  <button
                    onClick={handleNext}
                    className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700"
                  >
                    NEXT
                  </button>
                </div>
              </div>

              {/* Singapore (Info) */}
              <div className="bg-white shadow rounded-xl p-6 min-h-[400px]">
                <h2 className="text-xl font-bold">Singapore</h2>
                <p className="text-gray-600 text-sm">
                  Where Innovation Meets Tradition
                </p>

                <p className="mt-6 text-gray-700 text-sm leading-relaxed">
                  Explore world-class education, thriving diverse culture, and
                  unmatched opportunities in this futuristic city.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: Malaysia + Thailand */}
          {step === 3 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Malaysia (Form) */}
              <div className="bg-white shadow rounded-xl p-6 flex flex-col justify-between min-h-[400px]">
                <div>
                  <h2 className="text-xl font-bold">Malaysia</h2>
                  <p className="text-gray-600 text-sm">Enter your email</p>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 mt-6 focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="mt-6 flex justify-between">
                  <button
                    onClick={handleBack}
                    className="bg-gray-400 text-white py-2 px-6 rounded-lg hover:bg-gray-500"
                  >
                    BACK
                  </button>
                  <button
                    onClick={handleNext}
                    className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700"
                  >
                    NEXT
                  </button>
                </div>
              </div>

              {/* Thailand (Info) */}
              <div className="bg-white shadow rounded-xl p-6 min-h-[400px]">
                <h2 className="text-xl font-bold">Thailand</h2>
                <p className="text-gray-600 text-sm">
                  Land of Smiles and Opportunities
                </p>
                <p className="mt-6 text-gray-700 text-sm leading-relaxed">
                  Known for its friendly people, rich traditions, and dynamic
                  industries, Thailand is a great destination for growth and
                  exploration.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: Germany + France */}
          {step === 4 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Germany (Form) */}
              <div className="bg-white shadow rounded-xl p-6 flex flex-col justify-between min-h-[400px]">
                <div>
                  <h2 className="text-xl font-bold">Germany</h2>
                  <p className="text-gray-600 text-sm">
                    Enter your LinkedIn profile
                  </p>

                  <input
                    type="url"
                    name="linkedin"
                    placeholder="LinkedIn URL"
                    value={formData.linkedin}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 mt-6 focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="mt-6 flex justify-between">
                  <button
                    onClick={handleBack}
                    className="bg-gray-400 text-white py-2 px-6 rounded-lg hover:bg-gray-500"
                  >
                    BACK
                  </button>
                  <button
                    onClick={handleNext}
                    className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700"
                  >
                    NEXT
                  </button>
                </div>
              </div>

              {/* France (Info) */}
              <div className="bg-white shadow rounded-xl p-6 min-h-[400px]">
                <h2 className="text-xl font-bold">France</h2>
                <p className="text-gray-600 text-sm">
                  Where Elegance Meets Innovation
                </p>
                <p className="mt-6 text-gray-700 text-sm leading-relaxed">
                  A hub for fashion, art, and cutting-edge technology, France
                  offers unmatched cultural and professional experiences.
                </p>
              </div>
            </div>
          )}

          {/* STEP 5: Status + Japan */}
          {step === 5 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Status (Form) */}
              <div className="bg-white shadow rounded-xl p-6 flex flex-col justify-between min-h-[400px]">
                <div>
                  <h2 className="text-xl font-bold">Current Status</h2>
                  <p className="text-gray-600 text-sm">
                    Select your current status
                  </p>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 mt-6 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose status</option>
                    <option value="student">Student</option>
                    <option value="working">Working Professional</option>
                    <option value="looking">Looking for Opportunities</option>
                  </select>
                </div>

                <div className="mt-6 flex justify-between">
                  <button
                    onClick={handleBack}
                    className="bg-gray-400 text-white py-2 px-6 rounded-lg hover:bg-gray-500"
                  >
                    BACK
                  </button>
                  <button
                    onClick={() => alert("Form Submitted ✅")}
                    className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700"
                  >
                    SUBMIT
                  </button>
                </div>
              </div>

              {/* Japan (Info) */}
              <div className="bg-white shadow rounded-xl p-6 min-h-[400px]">
                <h2 className="text-xl font-bold">Japan</h2>
                <p className="text-gray-600 text-sm">
                  Tradition and Technology in Harmony
                </p>
                <p className="mt-6 text-gray-700 text-sm leading-relaxed">
                  Japan is a nation where rich traditions blend seamlessly with
                  groundbreaking innovations, making it an inspiring destination.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
