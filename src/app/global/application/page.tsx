"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Phone, Linkedin, GraduationCap } from "lucide-react";
import axios from "axios";

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    Gender: "",
    email: "",
    whatsapp: "",
    linkedin: "",
    university: "",
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = async () => {
    try {
      setErrorMessage(""); // clear previous errors

      if (step === 1) {
        // ✅ Validate fullName
        if (!formData.fullName || formData.fullName.trim().length < 3) {
          setErrorMessage("Full name must be at least 3 characters long.");
          return;
        }

        // ✅ Validate Gender
        const allowedGenders = ["male", "female", "other"];
        if (
          !formData.Gender ||
          !allowedGenders.includes(formData.Gender.toLowerCase())
        ) {
          setErrorMessage("Please select a valid gender (male, female, other).");
          return;
        }

        // ✅ Create new Application
        const res = await axios.post("/api/application", {
          fullName: formData.fullName.trim(),
          Gender: formData.Gender.toLowerCase(),
        });
        setUserId(res.data.id);
      } else {
        if (!userId) throw new Error("Application ID not found");

        const updateFields: any = {};

        // ✅ Step 2: Email validation
        if (step === 2) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(formData.email)) {
            setErrorMessage("Please enter a valid email address.");
            return;
          }
          updateFields.email = formData.email.trim();
        }

        // ✅ Step 3: WhatsApp strict validation
        if (step === 3) {
          let number = formData.whatsapp.trim();

          // ✅ Remove all non-digit characters
          number = number.replace(/\D/g, "");

          // ✅ Ensure exactly 10 digits only
          if (number.length !== 10) {
            setErrorMessage("WhatsApp number must be exactly 10 digits.");
            return;
          }

          // ✅ Add +91 automatically
          number = "+91" + number;

          updateFields.whatsapp = number;
        }

        // ✅ Step 4: LinkedIn validation
        if (step === 4) {
          try {
            const url = new URL(formData.linkedin);
            if (!url.hostname.includes("linkedin.com")) {
              setErrorMessage("Please enter a valid LinkedIn profile URL.");
              return;
            }
          } catch {
            setErrorMessage("Please enter a valid LinkedIn profile URL.");
            return;
          }
          updateFields.linkedin = formData.linkedin.trim();
        }

        // ✅ Step 5: University validation
        if (step === 5) {
          if (!formData.university || formData.university.trim().length < 2) {
            setErrorMessage(
              "University/College name must be at least 2 characters."
            );
            return;
          }
          updateFields.university = formData.university.trim();
        }

        // ✅ Update Application
        await axios.patch(`/api/application/${userId}`, updateFields);
      }

      setStep((prev) => prev + 1);
    } catch (err) {
      console.error(err);
      setErrorMessage("Something went wrong. Try again.");
    }
  };

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:flex min-h-screen bg-gray-50 flex-col items-center justify-center p-6">
        <FormContainer
          step={step}
          formData={formData}
          handleChange={handleChange}
          handleNext={handleNext}
          errorMessage={errorMessage}
          isMobile={false}
        />
      </div>

      {/* Mobile */}
      <div className="flex md:hidden min-h-screen bg-[#FAF7FC] flex-col items-center justify-start p-4 relative">
        <FormContainer
          step={step}
          formData={formData}
          handleChange={handleChange}
          handleNext={handleNext}
          errorMessage={errorMessage}
          isMobile
        />
      </div>
    </>
  );
}

function FormContainer({
  step,
  formData,
  handleChange,
  handleNext,
  errorMessage,
  isMobile = false,
}: {
  step: number;
  formData: any;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  handleNext: () => void;
  errorMessage: string;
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
    <div className="w-full flex flex-col items-center pb-24">
      {!isThankYou && (
        <div className="w-full max-w-md mb-6">
          <p className="text-sm font-medium text-black mb-2">
            Step {step} of {isMobile ? 5 : 3}
          </p>
          <div className="w-full h-2 bg-gray-200 rounded-full">
            <div
              className="h-2 bg-[#804C99] rounded-full transition-all duration-500"
              style={{
                width: `${isMobile ? (step / 5) * 100 : (step / 3) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      )}

      {currentHeading && (
        <h1
          className={`${
            isMobile
              ? "text-xl font-extrabold text-black text-left w-full mb-6"
              : "text-8xl font-bold font-inter text-[#120D1C] text-left"
          }`}
        >
          {currentHeading}
        </h1>
      )}

      <AnimatePresence mode="wait">
        {/* ---------- MOBILE ---------- */}
        {isMobile && (
          <div className="w-full max-w-md flex flex-col space-y-6">
            {step === 1 && (
              <>
                <InputField
                  icon={User}
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                />

                <select
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleChange}
                  className="w-full rounded-md p-3 pr-10 bg-[#F3EAF7] text-[#804C99] focus:outline-none"
                >
                  <option value="" disabled>
                    Gender
                  </option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>

                {errorMessage && (
                  <p className="text-red-600 text-sm mt-2">{errorMessage}</p>
                )}
              </>
            )}

            {step === 2 && (
              <>
                <InputField
                  icon={Mail}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                />
                {errorMessage && (
                  <p className="text-red-600 text-sm mt-2">{errorMessage}</p>
                )}
              </>
            )}

           {step === 3 && (
  <>
    <InputField
      icon={Phone}
      type="tel"
      name="whatsapp"
      value={formData.whatsapp}
      onChange={handleChange}
      placeholder="WhatsApp Number"
    />
    {errorMessage && (
      <p className="text-red-600 text-sm mt-2">{errorMessage}</p>
    )}
  </>
)}


            {step === 4 && (
              <>
                <InputField
                  icon={Linkedin}
                  type="text"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
                  placeholder="LinkedIn Profile"
                />
                {errorMessage && (
                  <p className="text-red-600 text-sm mt-2">{errorMessage}</p>
                )}
              </>
            )}

            {step === 5 && (
              <>
                <InputField
                  icon={GraduationCap}
                  type="text"
                  name="university"
                  value={formData.university}
                  onChange={handleChange}
                  placeholder="University / College"
                />
                {errorMessage && (
                  <p className="text-red-600 text-sm mt-2">{errorMessage}</p>
                )}
              </>
            )}

            {step === 6 && <ThankYouMobile />}
          </div>
        )}

        {/* ---------- DESKTOP ---------- */}
        {!isMobile && (
          <div className="w-full max-w-2xl space-y-6">
            {step === 1 && (
              <StepWrapper handleNext={handleNext} step={step}>
                <LabeledInput
                  icon={User}
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  label="Full Name"
                  placeholder="Enter your full name"
                />
                <LabeledSelect
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleChange}
                  label="Gender"
                  options={["female", "male", "other"]}
                />
                {errorMessage && (
                  <p className="text-red-600 text-sm mt-2 text-center">
                    {errorMessage}
                  </p>
                )}
              </StepWrapper>
            )}

            {step === 2 && (
              <StepWrapper handleNext={handleNext} step={step}>
                <LabeledInput
                  icon={Mail}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  label="Email"
                  placeholder="Enter your email"
                />
                <LabeledInput
                  icon={Phone}
                  type="text"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  label="WhatsApp"
                  placeholder="Enter your WhatsApp number"
                />
                {errorMessage && (
                  <p className="text-red-600 text-sm mt-2 text-center">
                    {errorMessage}
                  </p>
                )}
              </StepWrapper>
            )}

            {step === 3 && (
              <StepWrapper handleNext={handleNext} step={step}>
                <LabeledInput
                  icon={Linkedin}
                  type="text"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
                  label="LinkedIn"
                  placeholder="Enter LinkedIn URL"
                />
                <LabeledInput
                  icon={GraduationCap}
                  type="text"
                  name="university"
                  value={formData.university}
                  onChange={handleChange}
                  label="University / College"
                  placeholder="Enter your university or college"
                />
                {errorMessage && (
                  <p className="text-red-600 text-sm mt-2 text-center">
                    {errorMessage}
                  </p>
                )}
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
                <h2 className="text-8xl font-bold text-[#120D1C] mb-6">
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

/* -------------------- Reusable Components -------------------- */

function InputField({ icon: Icon, ...props }: any) {
  return (
    <div className="relative w-full">
      <input
        {...props}
        className="w-full rounded-md p-3 pr-10 bg-[#F3EAF7] text-[#804C99] focus:outline-none"
      />
      {Icon && (
        <Icon className="absolute right-3 top-1/2 -translate-y-1/2 text-[#804C99] w-5 h-5" />
      )}
    </div>
  );
}

function LabeledInput({ icon: Icon, label, ...props }: any) {
  return (
    <div className="w-[70%] mx-auto mt-6">
      <label className="block text-xl font-semibold mb-2">{label}</label>
      <div className="relative w-full">
        <input
          {...props}
          className="w-full border border-[#F0E8F2] rounded-md p-2 pr-10 text-[#804C99] bg-[#F0E8F2]"
        />
        {Icon && (
          <Icon className="absolute right-3 top-1/2 -translate-y-1/2 text-[#804C99] w-5 h-5" />
        )}
      </div>
    </div>
  );
}

function LabeledSelect({ label, options, ...props }: any) {
  return (
    <div className="w-[70%] mx-auto mt-6">
      <label className="block text-xl font-semibold mb-2">{label}</label>
      <select
        {...props}
        className="w-full border border-[#F0E8F2] rounded-md p-2 bg-[#F0E8F2] pr-10 text-[#804C99]"
      >
        <option value="" disabled>
          Select {label}
        </option>
        {options.map((opt: string) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function StepWrapper({
  children,
  handleNext,
  step,
  isMobile = false,
}: {
  children: React.ReactNode;
  handleNext: () => void;
  step: number;
  isMobile?: boolean;
}) {
  return (
    <motion.div
      key={`step-${step}`}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col h-full"
    >
      {children}

      {/* ✅ Desktop button */}
      {!isMobile && (
        <div className="flex justify-center mt-20">
          <button
            onClick={handleNext}
            className="px-100 py-3 text-xl bg-[#804C99] text-white rounded-full font-semibold hover:bg-[#6c3f80] transition"
          >
            Next
          </button>
        </div>
      )}

      {/* ✅ Mobile button */}
      {isMobile && (
        <div className="fixed bottom-6 left-0 right-0 flex justify-center">
          <button
            onClick={handleNext}
            className="w-[90%] px-20 py-3 text-lg bg-[#804C99] text-white rounded-full font-semibold shadow-lg hover:bg-[#6c3f80] transition"
          >
            Next
          </button>
        </div>
      )}
    </motion.div>
  );
}

function ThankYouMobile() {
  return (
    <motion.div
      key="mstep6"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4 }}
      className="w-full text-center flex-1 flex flex-col justify-between"
    >
      <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
        <div
          className="h-2 bg-[#804C99] rounded-full transition-all duration-500"
          style={{ width: "100%" }}
        />
      </div>
      <div className="flex-1 flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-[#120D1C] mb-4">
          Thank You <br /> for Applying!
        </h2>
        <p className="text-base text-gray-700 leading-relaxed px-4">
          We've received your details. Our team will connect with you soon.
        </p>
      </div>
    </motion.div>
  );
}
