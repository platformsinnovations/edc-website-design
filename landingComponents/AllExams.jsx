import React from "react";
import Button from "../components/Button";

const exams = [
  {
    image: "/examPSLCE.svg",
    label: "PSCLE",
    title: "Primary School Leaving Certificate Examination",
    description: "The official exit exam for Primary 6 pupils in Abia State.",
  },
  {
    image: "/examGPT.svg",
    label: "GPT",
    title: "General Placement Test",
    description:
      "or pupils transitioning from Primary to Junior Secondary School.",
  },
  {
    image: "/examMCPE.svg",
    label: "MCPE",
    title: "Mandatory Central Promotion Examination",
    description:
      "Required for all SSS2 students seeking to write to Senior WAEC examination.",
  },
];

const AllExams = () => {
  return (
    <div className="flex gap-8 justify-center">
      {exams.map((exam, idx) => (
        <div
          key={exam.label}
          className="relative pb-4 my-16 flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden"
          style={{ width: 340, height: 460 }}
        >
          {/* TOP IMAGE */}
          <div className="relative" style={{ width: 340, height: 248 }}>
            <img
              src={exam.image}
              alt={exam.label}
              className="w-[340px] h-[248px] object-cover rounded-t-2xl"
            />
            <p className="absolute left-4 text-center bottom-4 bg-white text-black w-2/6 px-4 py-2 rounded-full text-lg font-bold shadow">
              {exam.label}
            </p>
          </div>
          {/* BOTTOM SECTION */}
          <div className="flex flex-col justify-between px-6 pt-4 pb-2 flex-1">
            <h2 className="text-2xl font-bold mb-1 text-[#182700]">
              {exam.title}
            </h2>
            <p className="text-[#868E8B] mb-2">{exam.description}</p>
            <div className="flex gap-2">
              <Button
                text="Register"
                bgColor="bg-[#7AC52D]"
                hoverBgColor="hover:bg-white"
                hoverTextColor="hover:text-black"
                iconPosition="right"
                textColor="text-black"
                link="/auth/sign-in"
                border="border-[#7AC52D]"
                rounded="rounded-full "
                size="lg"
                className="w-2/4"
              />

              <Button
                text="Check Result"
                bgColor="bg-white"
                hoverBgColor="hover:bg-[#7AC52D]"
                hoverTextColor="hover:text-black"
                iconPosition="right"
                textColor="text-black"
                link="/check-result"
                border="border-[#7AC52D]"
                rounded="rounded-full "
                size="lg"
                className="w-2/4"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllExams;
