"use client";
import { useState } from "react";
import { FiArrowRightCircle } from "react-icons/fi";
import { LGADropdown, SchoolDropdown } from "../../../components/GetDropDowns";
import Header from "@/components/Header";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import Button from "@/components/Button";
import FAQ from "@/landingComponents/FAQ";

export default function SignInPage() {
  const [formData, setFormData] = useState({
    lga: "",
    schoolCode: "",
    school: "",
    authCode: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      formData.lga &&
      formData.schoolCode &&
      formData.school &&
      formData.authCode
    ) {
      alert("Login successful! Redirecting to dashboard...");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header hideSchoolLogin={true} />

      <div className="py-12 mt-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Container */}
          <div className="bg-white rounded-4xl shadow-2xl py-12 px-8">
            {/* Centered Heading */}
            <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">
              School&apos;s{" "}
              <span className="relative inline-block">
                Login
                <svg
                  className="absolute left-0 right-0 -bottom-2 mx-auto"
                  width="90"
                  height="8"
                  viewBox="0 0 200 8"
                  fill="none"
                >
                  <path
                    d="M2 6C40 2 160 2 198 6"
                    stroke="#84cc16"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <div className="flex flex-col lg:flex-row gap-8 items-stretch">
              {/* Left Side - Image */}
              <div className="flex items-center justify-center bg-transparent rounded-lg w-full lg:w-1/2 min-h-[450px] relative">
                <img
                  src="/loginImage.svg"
                  alt="EDC Logo"
                  className="max-w-[450px] max-h-[450px] object-contain"
                />

                <div className="flex gap-2 items-center justify-center bg-[#FFEECC] rounded-lg text-xs text-black px-4 py-2 absolute -bottom-2 left-14">
                  <IoCheckmarkCircleOutline className="text-[#2B9B5B] w-5 h-5" />
                  <p>Student Registration</p>
                </div>
              </div>

              {/* Right Side - Login Form */}
              <div className="bg-white rounded-2xl shadow-xl border px-8 w-full lg:w-[420px] min-h-[350px] flex items-center">
                <div className="w-full">
                  <div className="space-y-2">
                    {/* LGA Field */}
                    <LGADropdown
                      value={formData.lga}
                      onChange={handleInputChange}
                      required={true}
                      name="lga"
                    />

                    {/* School Code Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        School Code
                      </label>
                      <input
                        type="text"
                        name="schoolCode"
                        value={formData.schoolCode}
                        onChange={handleInputChange}
                        placeholder="Enter School Code"
                        className="w-full px-3 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      />
                    </div>

                    {/* School Field */}
                    <SchoolDropdown
                      value={formData.school}
                      onChange={handleInputChange}
                      required={true}
                      name="school"
                    />

                    {/* Auth Code Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Auth Code
                      </label>
                      <input
                        type="password"
                        name="authCode"
                        value={formData.authCode}
                        onChange={handleInputChange}
                        placeholder="Enter Auth Code"
                        className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      />
                    </div>

                    {/* Login Button */}
                    {/* <button
                      onClick={handleSubmit}
                      className="w-full flex items-center justify-center gap-2 bg-[#7AC52D] hover:bg-white hover:text-black text-white font-medium py-2.5 px-4 rounded-full border-2 border-[#7AC52D] transition-colors duration-200 mt-6"
                    >
                      Login
                      <FiArrowRightCircle className="text-xl" />
                    </button> */}
                    <Button
                      text="School Login"
                      bgColor="bg-transparent"
                      hoverBgColor="hover:bg-[#7AC52D]"
                      hoverTextColor="hover:text-white"
                      textColor="text-[#182700]"
                      link="/admin/dashboard"
                      border="border-[#7AC52D]"
                      rounded="rounded-full "
                      icon={FiArrowRightCircle}
                      iconPosition="right"
                      size="lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FAQ />
    </div>
  );
}
