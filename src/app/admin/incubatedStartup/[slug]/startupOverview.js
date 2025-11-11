import React from "react";
import toast from "react-hot-toast";
import { FiCopy, FiLink, FiCheckCircle } from "react-icons/fi";
import { capitalize } from "@/utils/captalise";

const StartupOverview = ({ data }) => {
  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  return (
    <>
      {/* Status Section */}
      <div className="w-full mb-6 p-4 rounded-lg bg-blue-50 border-l-4 border-[#1E3A8A] flex items-center gap-2 pb-6">
        <FiCheckCircle className="text-[#1E3A8A] text-xl" />
        <h2 className="text-lg font-semibold text-[#1E3A8A] capitalize">Status: {data.status || "N/A"}</h2>
      </div>

      {/* General Details */}
      <h2 className="text-2xl font-semibold text-[#1b1b1b} mb-3 capitalize">General Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-800">
        {[
          { label: "Startup Name", value: capitalize(data.startupName) || "N/A" },
          { label: "Applicant Name", value: data.applicantName || "N/A" },
          { label: "Email", value: data.email || "N/A" },
          { label: "Phone", value: data.phone || "N/A" },
          { label: "Postal Address", value: data.postalAddress || "N/A" },
          { label: "Date of Birth", value: data.DOB ? new Date(data.DOB).toLocaleDateString() : "N/A" },
          { label: "Gender", value: data.gender || "N/A" },
          { label: "Category", value: data.category || "N/A" },
        ].map((item, index) => (
          <div key={index} className="border p-4 rounded-lg">
            <p className="font-medium text-gray-500 capitalize">{item.label}:</p>
            <p className="text-sm text-[#1b1b1b] flex items-center justify-between">
              {item.value}
              {item.value !== "N/A" && (
                <FiCopy
                  className="ml-2 text-[#1E3A8A] cursor-pointer hover:text-[#2563EB]"
                  onClick={() => handleCopy(item.value, item.label)}
                />
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Professional Details */}
      <h2 className="text-2xl font-semibold text-[#1b1b1b} mt-6 capitalize">Professional Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-800">
        {[
          { label: "Education", value: data.education || "N/A" },
          { label: "Experience", value: data.experience || "N/A" },
        ].map((item, index) => (
          <div key={index} className="border p-4 rounded-lg">
            <p className="font-medium text-gray-500 capitalize">{item.label}:</p>
            <p className="text-sm text-[#1b1b1b]">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Scheme Specific Answers */}
      <h2 className="text-2xl font-semibold text-[#1b1b1b} mt-6 capitalize">Scheme Specific Answers</h2>
      <div className="grid grid-cols-1 gap-4 text-gray-800">
        {data.schemeSpecificAnswers?.map((item) => (
          <div key={item.id} className="border p-4 rounded-lg flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-500 capitalize">{item.question.questionText}</p>
              {item.question.type === "link" ? (
                <a
                  href={item.answer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#1E3A8A] underline"
                >
                  {item.answer}
                </a>
              ) : (
                <p className="text-sm text-[#1b1b1b]">{item.answer || "N/A"}</p>
              )}
            </div>
            {item.answer && (
              <FiCopy
                className="ml-2 text-[#1E3A8A] cursor-pointer hover:text-[#2563EB]"
                onClick={() => handleCopy(item.answer, item.question.questionText)}
              />
            )}
          </div>
        ))}
      </div>

      {/* Dates */}
      <h2 className="text-2xl font-semibold text-[#1b1b1b} mt-6 capitalize">Dates</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-800 mb-[20px]">
        {[
          { label: "Created At", value: data.createdAt ? new Date(data.createdAt).toLocaleString() : "N/A" },
          { label: "Updated At", value: data.updatedAt ? new Date(data.updatedAt).toLocaleString() : "N/A" },
        ].map((item, index) => (
          <div key={index} className="border p-4 rounded-lg">
            <p className="font-medium text-gray-500 capitalize">{item.label}:</p>
            <p className="text-sm text-[#1b1b1b]">{item.value}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default StartupOverview;
