'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

const AdminTable = ({
  data = [],
  columns = [],
  onDelete = () => {},
  imageKey = 'image',
  linkKey,
}) => {
  const reversedData = [...data].reverse();

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-md">
      <table className="min-w-[600px] w-full text-xs sm:text-sm border-collapse">
        <thead className="bg-gray-100">
          <tr>
            {imageKey && <th className="p-3 text-left">Image</th>}
            {columns.map((col, index) => (
              <th key={index} className="p-3 text-left">
                {col.label}
              </th>
            ))}
            <th className="p-3 text-left">Remove</th>
          </tr>
        </thead>
        <tbody>
          {reversedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 2} className="p-4 text-center text-gray-500">
                No data available.
              </td>
            </tr>
          ) : (
            reversedData.map((row) => (
              <tr key={row.id} className="border-t hover:bg-gray-50">
                {imageKey && (
                  <td className="p-3">
                    <div className="w-12 h-12 overflow-hidden rounded sm:w-16 sm:h-16">
                      <img
                        src={row[imageKey] || '/placeholder.png'}
                        alt={row.name || 'Image'}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </td>
                )}
                {columns.map((col, index) => (
                  <td key={index} className="max-w-xs p-3 break-words">
                    {linkKey && col.key === linkKey ? (
                      <a
                        href={row[col.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 break-all hover:underline"
                      >
                        {row[col.key]}
                      </a>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
                <td className="p-3">
                  <Button
                    onClick={() => onDelete(row.id)}
                    className="flex items-center gap-1 px-2 py-1 text-xs text-white bg-red-500 rounded sm:px-3 hover:bg-red-600 sm:text-sm"
                  >
                    <Trash2 size={16} />
                    <span className="hidden sm:inline">Remove</span>
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTable;