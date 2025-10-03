"use client";
import Image from "next/image";
import { FiArrowRightCircle } from "react-icons/fi";
import Button from "./Button";


const AdminHeader = () => {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
      {/* Left side - Logo and Text */}
      <div className="flex items-center">
        <Image
          src="/edcLogo.svg"
          alt="EDC Logo"
          width={50}
          height={50}
          className="mr-4"
        />
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-gray-800">EDC-ABIA</h1>
          <p className="text-sm text-gray-600">
            Official Exam Portal, Abia State
          </p>
        </div>
      </div>

      {/* Right side - Welcome message and Logout */}
      <div className="flex items-center gap-4">
        <p className="text-gray-700">Welcome {"Admin"}</p>
        {/* <button
          onClick={() => {
            // Logout logic will be implemented here
            console.log('Logout clicked');
          }}
          className="px-4 py-2 bg-transparent rounded-full border border-[#7AC52D] text-black hover:text-white hover:bg-[#7AC52D] hover:border-[#6DAA24] transition-colors"
        >
          Log Out
        </button> */}
        <Button
          text="Log Out"
          bgColor="bg-transparent"
          hoverBgColor="hover:bg-[#7AC52D]"
          hoverTextColor="hover:text-white"
          textColor="text-[#182700]"
          link="/auth/sign-in"
          border="border-[#7AC52D]"
          rounded="rounded-full "
          icon={FiArrowRightCircle}
          iconPosition="right"
          size="lg"
        />
      </div>
    </header>
  );
};

export default AdminHeader;
