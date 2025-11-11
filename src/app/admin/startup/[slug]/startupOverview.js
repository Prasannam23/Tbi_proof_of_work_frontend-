import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiCopy, FiLink, FiCheckCircle } from 'react-icons/fi';
import { capitalize } from '@/utils/captalise';
import { Button } from '@/components/ui/button';
import { DocumentViewer } from '@/components/component/DocumentViewer';

const StartupOverview = ({ data }) => {
  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  const [isDocViewerOpen, setDocViewerOpen] = useState(false);
  const [currentDocumentUrl, setCurrentDocumentUrl] = useState('');

  const openDocumentViewer = uri => {
    setCurrentDocumentUrl(uri);
    setDocViewerOpen(true);
  };

  return (
    <>
      {/* Status Section */}
      <div className="mb-6 flex w-full items-center gap-2 rounded-lg border-l-4 border-[#1E3A8A] bg-blue-50 p-4 pb-6">
        <FiCheckCircle className="text-xl text-[#1E3A8A]" />
        <h2 className="text-lg font-semibold capitalize text-[#1E3A8A]">
          Status: {data.status || 'N/A'}
        </h2>
      </div>

      {/* General Details */}
      <h2 className="text-[#1b1b1b} mb-3 text-2xl font-semibold capitalize">
        General Details
      </h2>
      <div className="grid grid-cols-1 gap-4 text-gray-800 md:grid-cols-2">
        {[
          {
            label: 'Startup Name',
            value: capitalize(data.startupName) || 'N/A',
          },
          { label: 'Applicant Name', value: data.applicantName || 'N/A' },
          { label: 'Email', value: data.email || 'N/A' },
          { label: 'Phone', value: data.phone || 'N/A' },
          { label: 'Postal Address', value: data.postalAddress || 'N/A' },
          {
            label: 'Date of Birth',
            value: data.DOB ? new Date(data.DOB).toLocaleDateString() : 'N/A',
          },
          { label: 'Gender', value: data.gender || 'N/A' },
          { label: 'Category', value: data.category || 'N/A' },
        ].map((item, index) => (
          <div key={index} className="rounded-lg border p-4">
            <p className="font-medium capitalize text-gray-500">
              {item.label}:
            </p>
            <p className="flex items-center justify-between text-sm text-[#1b1b1b]">
              {item.value}
              {item.value !== 'N/A' && (
                <FiCopy
                  className="ml-2 cursor-pointer text-[#1E3A8A] hover:text-[#2563EB]"
                  onClick={() => handleCopy(item.value, item.label)}
                />
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Professional Details */}
      <h2 className="text-[#1b1b1b} mt-6 text-2xl font-semibold capitalize">
        Professional Details
      </h2>
      <div className="grid grid-cols-1 gap-4 text-gray-800 md:grid-cols-2">
        {[
          { label: 'Education', value: data.education || 'N/A' },
          { label: 'Experience', value: data.experience || 'N/A' },
        ].map((item, index) => (
          <div key={index} className="rounded-lg border p-4">
            <p className="font-medium capitalize text-gray-500">
              {item.label}:
            </p>
            <p className="text-sm text-[#1b1b1b]">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Scheme Specific Answers */}
      <h2 className="text-[#1b1b1b} mt-6 text-2xl font-semibold capitalize">
        Scheme Specific Answers
      </h2>
      <div className="grid grid-cols-1 gap-4 text-gray-800">
        {data.schemeSpecificAnswers?.map(item => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <p className="font-medium capitalize text-gray-500">
                {item.question.questionText}
              </p>
              {item.question.type === 'text' ? (
                item.answer || 'N/A'
              ) : item.question.type === 'smcq' ? (
                item.option || ''
              ) : item.question.type === 'mmcq' ? (
                item.options.length > 0 ? (
                  item.options.join(', ')
                ) : (
                  'N/A'
                )
              ) : item.question.type === 'file' ? (
                <div className='flex gap-2'>
                <Button
                  variant="ghost"
                  className="border-2 border-blue-700 hover:border-blue-900 transition-colors duration-100 mt-2"
                  onClick={() => openDocumentViewer(item?.fileLink)}
                >
                  View Attached File
                </Button>
                <a
                  variant="ghost"
                  className="border-2 border-blue-700 p-1 rounded-sm hover:border-blue-900 transition-colors duration-100 mt-2"
                  href={item?.fileLink}
                >
                  Download Attached File
                </a>
                </div>
              ) : (
                ''
              )}

              {/* {item.question.type === 'link' ? (
                <a
                  href={item.answer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#1E3A8A] underline"
                >
                  {item.answer}
                </a>
              ) : (
                <p className="text-sm text-[#1b1b1b]">{item.answer || 'N/A'}</p>
              )} */}
            </div>
            {item.answer && (
              <FiCopy
                className="ml-2 cursor-pointer text-[#1E3A8A] hover:text-[#2563EB]"
                onClick={() =>
                  handleCopy(item.answer, item.question.questionText)
                }
              />
            )}
          </div>
        ))}
      </div>

      {/* Dates */}
      <h2 className="text-[#1b1b1b} mt-6 text-2xl font-semibold capitalize">
        Dates
      </h2>
      <div className="mb-[20px] grid grid-cols-1 gap-4 text-gray-800 md:grid-cols-2">
        {[
          {
            label: 'Created At',
            value: data.createdAt
              ? new Date(data.createdAt).toLocaleString()
              : 'N/A',
          },
          {
            label: 'Updated At',
            value: data.updatedAt
              ? new Date(data.updatedAt).toLocaleString()
              : 'N/A',
          },
        ].map((item, index) => (
          <div key={index} className="rounded-lg border p-4">
            <p className="font-medium capitalize text-gray-500">
              {item.label}:
            </p>
            <p className="text-sm text-[#1b1b1b]">{item.value}</p>
          </div>
        ))}
      </div>

      <DocumentViewer
        isOpen={isDocViewerOpen}
        closeModal={() => setDocViewerOpen(false)}
        documentUrl={currentDocumentUrl}
        title="View Attached Document"
      />
    </>
  );
};

export default StartupOverview;
