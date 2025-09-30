
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <>
      {/* Desktop Version */}
      <div className="hidden md:flex min-h-screen bg-gray-50 flex-col items-center justify-center p-6">
        <FormContainer step={step} nextStep={nextStep} prevStep={prevStep} />
      </div>

      {/* Mobile Version */}
      <div className="flex md:hidden min-h-screen bg-gray-50 flex-col items-center justify-center p-4">
        <FormContainer step={step} nextStep={nextStep} prevStep={prevStep} isMobile />
      </div>
    </>
  );
}

function FormContainer({
  step,
  nextStep,
  prevStep,
  isMobile = false,
}: {
  step: number;
  nextStep: () => void;
  prevStep: () => void;
  isMobile?: boolean;
}) {
  return (
    <div
      className={`bg-white w-full ${
        isMobile ? "max-w-md" : "max-w-2xl"
      } rounded-xl shadow p-6 sm:p-10 relative`}
    >
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-purple-100">
        <div
          className="h-1 bg-purple-600 transition-all duration-500"
          style={{
            width: `${isMobile ? (step / 6) * 100 : (step / 3) * 100}%`,
          }}
        ></div>
      </div>

      <AnimatePresence mode="wait">
        {/* ---------------- Desktop Steps (3 total) ---------------- */}
        {!isMobile && step === 1 && (
          <motion.div
            key="dstep1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl sm:text-4xl font-extrabold text-center mb-6 sm:mb-10">
              Tell us about yourself
            </h1>
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full border border-gray-200 rounded-md p-3 sm:p-4 bg-purple-50 focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <select
                  className="w-full border border-gray-200 rounded-md p-3 sm:p-4 bg-purple-50 focus:ring-2 focus:ring-purple-500"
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
            <div className="flex justify-end mt-6 sm:mt-10">
              <button
                onClick={nextStep}
                className="px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}

        {!isMobile && step === 2 && (
          <motion.div
            key="dstep2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl sm:text-4xl font-extrabold text-center mb-6 sm:mb-10">
              Contact Details
            </h1>
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-200 rounded-md p-3 sm:p-4 bg-purple-50 focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  placeholder="Enter your WhatsApp number"
                  className="w-full border border-gray-200 rounded-md p-3 sm:p-4 bg-purple-50 focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div className="flex justify-between mt-6 sm:mt-10">
              <button
                onClick={prevStep}
                className="px-6 py-3 border border-purple-600 text-purple-600 rounded-full hover:bg-purple-50"
              >
                Back
              </button>
              <button
                onClick={nextStep}
                className="px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}

        {!isMobile && step === 3 && (
          <motion.div
            key="dstep3"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl sm:text-4xl font-extrabold text-center mb-6 sm:mb-10">
              Professional Details
            </h1>
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                  LinkedIn Profile
                </label>
                <input
                  type="text"
                  placeholder="Enter LinkedIn URL"
                  className="w-full border border-gray-200 rounded-md p-3 sm:p-4 bg-purple-50 focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                  University / College Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your university or college name"
                  className="w-full border border-gray-200 rounded-md p-3 sm:p-4 bg-purple-50 focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div className="flex justify-between mt-6 sm:mt-10">
              <button
                onClick={prevStep}
                className="px-6 py-3 border border-purple-600 text-purple-600 rounded-full hover:bg-purple-50"
              >
                Back
              </button>
              <button
                onClick={() => alert("🎉 Thank you! Form submitted.")}
                className="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700"
              >
                Submit
              </button>
            </div>
          </motion.div>
        )}

        {/* ---------------- Mobile Steps (6 total) ---------------- */}
        {isMobile && step === 1 && (
          <StepWrapper title="Tell us about yourself" nextStep={nextStep}>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-gray-200 rounded-md p-3 bg-purple-50 focus:ring-2 focus:ring-purple-500 mb-4"
            />
            <select
              className="w-full border border-gray-200 rounded-md p-3 bg-purple-50 focus:ring-2 focus:ring-purple-500"
              defaultValue=""
            >
              <option value="" disabled>
                Select your gender
              </option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </StepWrapper>
        )}

        {isMobile && step === 2 && (
          <StepWrapper title="Email" nextStep={nextStep} prevStep={prevStep}>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-md p-3 bg-purple-50 focus:ring-2 focus:ring-purple-500"
            />
          </StepWrapper>
        )}

        {isMobile && step === 3 && (
          <StepWrapper title="WhatsApp" nextStep={nextStep} prevStep={prevStep}>
            <input
              type="text"
              placeholder="Enter your WhatsApp number"
              className="w-full border border-gray-200 rounded-md p-3 bg-purple-50 focus:ring-2 focus:ring-purple-500"
            />
          </StepWrapper>
        )}

        {isMobile && step === 4 && (
          <StepWrapper title="LinkedIn" nextStep={nextStep} prevStep={prevStep}>
            <input
              type="text"
              placeholder="Enter LinkedIn URL"
              className="w-full border border-gray-200 rounded-md p-3 bg-purple-50 focus:ring-2 focus:ring-purple-500"
            />
          </StepWrapper>
        )}

        {isMobile && step === 5 && (
          <StepWrapper
            title="University / College"
            nextStep={nextStep}
            prevStep={prevStep}
          >
            <input
              type="text"
              placeholder="Enter your university or college name"
              className="w-full border border-gray-200 rounded-md p-3 bg-purple-50 focus:ring-2 focus:ring-purple-500"
            />
          </StepWrapper>
        )}

        {isMobile && step === 6 && (
          <motion.div
            key="mstep6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl font-extrabold text-center mb-6">
              🎉 Thank You!
            </h1>
            <p className="text-center text-gray-600 mb-6">
              Your application has been completed. We will get back to you soon.
            </p>
            <div className="flex justify-center mt-6">
              <button
                onClick={() => alert("Form submitted successfully!")}
                className="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700"
              >
                Submit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepWrapper({
  title,
  children,
  nextStep,
  prevStep,
}: {
  title: string;
  children: React.ReactNode;
  nextStep: () => void;
  prevStep?: () => void;
}) {
  return (
    <motion.div
      key={title}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-2xl font-extrabold text-center mb-6">{title}</h1>
      {children}
      <div className="flex justify-between mt-6">
        {prevStep ? (
          <button
            onClick={prevStep}
            className="px-6 py-3 border border-purple-600 text-purple-600 rounded-full hover:bg-purple-50"
          >
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          onClick={nextStep}
          className="px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700"
        >
          Next
        </button>
      </div>
    </motion.div>
  );
}