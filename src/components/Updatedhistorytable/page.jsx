'use client';
import React from 'react';

const UploadHistoryTable = ({ uploadedImages }) => {
  if (!uploadedImages?.length) {
    return (
      <div className="mt-6 text-center text-gray-500 dark:text-gray-300">
        No uploads yet.
      </div>
    );
  }

  return (
    <div className="mt-8 overflow-x-auto">
      <h3 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white">
        Upload History
      </h3>
      <table className="min-w-full border border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-800">
        <thead className="bg-gray-100 dark:bg-gray-700">
          <tr>
            <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-300">
              Image Preview
            </th>
            <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-300">
              Name
            </th>
            <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-300">
              Uploaded At
            </th>
          </tr>
        </thead>
        <tbody>
          {uploadedImages.map((img, index) => (
            <tr
              key={index}
              className="border-t border-gray-200 dark:border-gray-600"
            >
              <td className="px-4 py-2">
                <img
                  src={img.url}
                  alt={img.name}
                  className="h-16 w-16 rounded object-cover"
                />
              </td>
              <td className="px-4 py-2 text-gray-800 dark:text-gray-200">
                {img.name}
              </td>
              <td className="px-4 py-2 text-gray-600 dark:text-gray-400">
                {img.uploadedAt}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UploadHistoryTable;
