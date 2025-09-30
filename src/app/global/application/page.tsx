"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Phone, Linkedin, GraduationCap } from "lucide-react";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextStep = () => setStep((prev) => prev + 1);

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:flex min-h-screen bg-gray-50 flex-col items-center justify-center p-6">
        <FormContainer step={step} nextStep={nextStep} isMobile={false} />
      </div>

      {/* Mobile */}
      <div className="flex md:hidden min-h-screen bg-gray-50 flex-col items-center justify-center p-4">
        <FormContainer step={step} nextStep={nextStep} isMobile />
      </div>
    </>
  );
}

function FormContainer({
  step,
  nextStep,
  isMobile = false,
}: {
  step: number;
  nextStep: () => void;
  isMobile?: boolean;
}) {
  const headingsMobile = [
    "Tell us about yourself",
    "What’s your best email?",
    "Share your WhatsApp number",
    "Drop your LinkedIn profile",
    "Where are you studying?",
  ];
  const headingsDesktop = [
    <>Tell us about<br /> yourself</>,
    <>How can we<br />contact you?</>,
    <>Professional<br />& Academic</>,
  ];

  const currentHeading = isMobile
    ? headingsMobile[step - 1]
    : headingsDesktop[step - 1];

  const isThankYou = (isMobile && step === 6) || (!isMobile && step === 4);

  return (
    <div className="w-full flex flex-col items-center">
      {/* ✅ Progress Bar ABOVE heading */}
      {!isThankYou && (
        <div className="w-full max-w-2xl mb-8 relative">
          <div className="w-full h-2 bg-purple-100 rounded-full">
            <div
              className="h-2 bg-[#804C99] rounded-full transition-all duration-500"
              style={{
                width: `${isMobile ? (step / 5) * 100 : (step / 3) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      )}

      {/* Heading */}
      {currentHeading && (
        <h1
          className={`${
            isMobile
              ? "text-2xl font-extrabold"
              : "text-8xl font-bold font-inter text-[#120D1C] text-left"
          } text-center mb-8`}
        >
          {currentHeading}
        </h1>
      )}

      <AnimatePresence mode="wait">
        {/* ---------------- MOBILE ---------------- */}
        {isMobile && (
          <div className="bg-white w-full max-w-md rounded-xl shadow p-6 relative space-y-6">
            {step === 1 && (
              <StepWrapper nextStep={nextStep} isMobile step={step}>
                {/* Full Name */}
                <div className="w-full">
                  <label className="block text-lg font-semibold mb-2">
                    Full Name
                  </label>
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full border border-[#804C99] rounded-md p-2 pr-10"
                    />
                    <User className="absolute right-3 top-1/2 -translate-y-1/2 text-[#804C99] w-5 h-5" />
                  </div>
                </div>

                {/* Gender */}
                <div className="w-full mt-6">
                  <label className="block text-lg font-semibold mb-2">
                    Gender
                  </label>
                  <div className="relative w-full">
                    <select
                      className="w-full border border-gray-200 rounded-md p-2 bg-purple-50 pr-10"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select your gender
                      </option>
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </StepWrapper>
            )}

            {step === 2 && (
              <StepWrapper nextStep={nextStep} isMobile step={step}>
                {/* Email */}
                <div className="w-full">
                  <label className="block text-lg font-semibold mb-2">
                    Email
                  </label>
                  <div className="relative w-full">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full border border-gray-200 rounded-md p-2 bg-purple-50 pr-10"
                    />
                    <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  </div>
                </div>
              </StepWrapper>
            )}

            {step === 3 && (
              <StepWrapper nextStep={nextStep} isMobile step={step}>
                {/* WhatsApp */}
                <div className="w-full">
                  <label className="block text-lg font-semibold mb-2">
                    WhatsApp Number
                  </label>
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Enter your WhatsApp number"
                      className="w-full border border-gray-200 rounded-md p-2 bg-purple-50 pr-10"
                    />
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  </div>
                </div>
              </StepWrapper>
            )}

            {step === 4 && (
              <StepWrapper nextStep={nextStep} isMobile step={step}>
                {/* LinkedIn */}
                <div className="w-full">
                  <label className="block text-lg font-semibold mb-2">
                    LinkedIn
                  </label>
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Enter LinkedIn URL"
                      className="w-full border border-gray-200 rounded-md p-2 bg-purple-50 pr-10"
                    />
                    <Linkedin className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  </div>
                </div>
              </StepWrapper>
            )}

            {step === 5 && (
              <StepWrapper nextStep={nextStep} isMobile step={step}>
                {/* University */}
                <div className="w-full">
                  <label className="block text-lg font-semibold mb-2">
                    University / College
                  </label>
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Enter your university or college name"
                      className="w-full border border-gray-200 rounded-md p-2 bg-purple-50 pr-10"
                    />
                    <GraduationCap className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  </div>
                </div>
              </StepWrapper>
            )}

            {step === 6 && (
              <motion.div
                key="mstep6"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="w-full text-center"
              >
                <h2 className="text-4xl font-bold font-inter text-[#120D1C] mb-4">
                  Thank You for Applying!
                </h2>
                <p className="text-lg text-gray-700 max-w-md mx-auto leading-relaxed">
                  We've received your details. Our team will connect with you
                  soon.
                </p>
              </motion.div>
            )}
          </div>
        )}

        {/* ---------------- DESKTOP ---------------- */}
        {!isMobile && (
          <div className="w-full max-w-2xl space-y-6">
            {step === 1 && (
              <StepWrapper nextStep={nextStep} step={step}>
                {/* Full Name */}
                <div className="w-[70%] mx-auto">
                  <label className="block text-xl font-semibold mb-2">
                    Full Name
                  </label>
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full border border-[#F0E8F2] rounded-md p-2 pr-10 text-[#804C99] bg-[#F0E8F2]"
                    />
                    <User className="absolute right-3 top-1/2 -translate-y-1/2 text-[#804C99] w-5 h-5" />
                  </div>
                </div>

                {/* Gender */}
                <div className="w-[70%] mx-auto mt-6">
                  <label className="block text-xl font-semibold mb-2">
                    Gender
                  </label>
                  <div className="relative w-full">
                    <select
                      className="w-full border border-[#F0E8F2] rounded-md p-2 bg-[#F0E8F2] pr-10 text-[#804C99]"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select your gender
                      </option>
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </StepWrapper>
            )}

            {step === 2 && (
              <StepWrapper nextStep={nextStep} step={step}>
                {/* Email */}
                <div className="w-[70%] mx-auto">
                  <label className="block text-xl font-semibold mb-2">
                    Email
                  </label>
                  <div className="relative w-full">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full border border-[#F0E8F2] rounded-md p-2 bg-[#F0E8F2] pr-10 text-[#804C99]"
                    />
                    <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-[#804C99] w-5 h-5" />
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="w-[70%] mx-auto mt-6">
                  <label className="block text-xl font-semibold mb-2">
                    WhatsApp Number
                  </label>
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Enter your WhatsApp number"
                      className="w-full border border-[#F0E8F2] rounded-md p-2 bg-[#F0E8F2] pr-10 text-[#804C99]"
                    />
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-[#804C99] w-5 h-5" />
                  </div>
                </div>
              </StepWrapper>
            )}

            {step === 3 && (
              <StepWrapper nextStep={nextStep} step={step}>
                {/* LinkedIn */}
                <div className="w-[70%] mx-auto">
                  <label className="block text-xl font-semibold mb-2">
                    LinkedIn
                  </label>
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Enter LinkedIn URL"
                      className="w-full border border-[#F0E8F2] rounded-md p-2 bg-[#F0E8F2] pr-10 text-[#804C99]"
                    />
                    <Linkedin className="absolute right-3 top-1/2 -translate-y-1/2 text-[#804C99] w-5 h-5" />
                  </div>
                </div>

                {/* University */}
                <div className="w-[70%] mx-auto mt-6">
                  <label className="block text-xl font-semibold mb-2">
                    University / College
                  </label>
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Enter your university or college name"
                      className="w-full border border-[#F0E8F2] rounded-md p-2 bg-[#F0E8F2] pr-10 text-[#804C99]"
                    />
                    <GraduationCap className="absolute right-3 top-1/2 -translate-y-1/2 text-[#804C99] w-5 h-5" />
                  </div>
                </div>
              </StepWrapper>
            )}

            {step === 4 && (
              <motion.div
                key="dstep4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="text-center py-16 px-6"
              >
                <h2 className="text-8xl font-bold font-inter text-[#120D1C] mb-6">
                  Thank You for Applying!
                </h2>
                <p className="text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
                  We've received your details. Our team will connect with you
                  soon.
                </p>
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepWrapper({
  children,
  nextStep,
  isMobile = false,
  step,
}: {
  children: React.ReactNode;
  nextStep: () => void;
  isMobile?: boolean;
  step: number;
}) {
  const isThankYou = (isMobile && step === 6) || (!isMobile && step === 4);

  return (
    <motion.div
      key="step"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4 }}
    >
      {children}
      {/* ✅ Hide Next button on Thank You page */}
      {!isThankYou && (
        <div className="flex justify-center">
          <button
            onClick={nextStep}
            className={`mt-8 ${
              isMobile ? "w-[90%] py-4 text-lg" : "px-100 py-2 text-xl mt-20"
            } bg-[#804C99] text-[#FAF7FC] rounded-full font-semibold`}
          >
            Next
          </button>
        </div>
      )}
    </motion.div>
  );
}
