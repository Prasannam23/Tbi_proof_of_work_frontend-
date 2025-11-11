'use client';
import React, { useState, useCallback, useRef } from 'react';
import { X, Upload } from 'lucide-react';
import { useDispatch } from 'react-redux';

import {
  addIncubatorTeamMember,
  addPartner,
  addPortfolioStartup,
  addProtoTypingEquipment,
  addSeedManagementCommitteeMember,
} from '@/store/Action/websiteAction';

const UploadModal = ({ isOpen, onClose, actionName, setRefresh, fieldMap }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({});

  const currentFields = fieldMap?.[actionName] || [];

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({});
    setFiles([]);
  };

  const handleCloseModal = () => {
    onClose();
    resetForm();
  };

  const handleFileChange = e => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
  };

  const handleDrop = useCallback(e => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    const imageFiles = droppedFiles.filter(file =>
      file.type.startsWith('image/'),
    );
    setFiles(imageFiles);
  }, []);

  const handleSubmit = e => {
    e.preventDefault();

    if (files.length === 0) {
      alert('Please upload at least one image.');
      return;
    }

    const data = new FormData();
    data.append('image', files[0]);

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    switch (actionName) {
      case 'addPartner':
        dispatch(addPartner(data));
        handleCloseModal();
        break;
      case 'addPortfolioStartup':
        dispatch(addPortfolioStartup(data, handleCloseModal, setRefresh));
        break;
      case 'addProtoTypingEquipment':
        dispatch(addProtoTypingEquipment(data));
        handleCloseModal();
        break;
      case 'addSeedManagementCommitteeMember':
        dispatch(addSeedManagementCommitteeMember(data));
        handleCloseModal();
        break;
      case 'addIncubatorTeamMember':
        dispatch(addIncubatorTeamMember(data));
        handleCloseModal();
        break;
      default:
        alert('Invalid upload action.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Upload Content
          </h2>
          <button
            onClick={handleCloseModal}
            className="rounded-full p-1 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div
            onClick={() => fileInputRef.current.click()}
            onDragEnter={e => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={e => {
              e.preventDefault();
              setIsDragging(false);
            }}
            onDragOver={e => e.preventDefault()}
            onDrop={handleDrop}
            className={`mb-6 w-full cursor-pointer rounded-lg border-2 border-dashed p-6 ${
              isDragging
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-300'
            }`}
          >
            <Upload className="mb-2 h-10 w-10 text-gray-400" />
            <p className="text-gray-600 dark:text-gray-300">
              Drag & drop or click to upload an image
            </p>
            <input
              type="file"
              multiple={false}
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {files.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {files.map((file, index) => (
                <img
                  key={index}
                  src={URL.createObjectURL(file)}
                  className="h-16 w-16 rounded object-cover"
                  alt={`Preview ${index}`}
                />
              ))}
            </div>
          )}

          <div className="mb-6 grid grid-cols-2 gap-4">
            {currentFields.map(field => (
              <div
                key={field}
                className={field === 'description' ? 'col-span-2' : ''}
              >
                <label className="mb-1 block text-sm font-medium capitalize text-gray-700 dark:text-gray-300">
                  {field}
                </label>
                {field === 'description' ? (
                  <textarea
                    name={field}
                    rows="3"
                    value={formData[field] || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    required
                  />
                ) : field === 'type' && actionName === 'addPartner' ? (
                  <select
                    name="type"
                    value={formData.type || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    required
                  >
                    <option value="">Select Partner Type</option>
                    <option value="government">Government</option>
                    <option value="nationalInternationalEcosystem">
                      Ecosystem
                    </option>
                    <option value="csrPartner">CSR Partner</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    name={field}
                    value={formData[field] || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    required
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleCloseModal}
              className="rounded-md bg-gray-200 px-4 py-2 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Upload
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
