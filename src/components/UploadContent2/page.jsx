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

const UploadModal = ({ isOpen, onClose, setRefresh, actionName }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    link: '',
    description: '',
    designation:'',
  });

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({ name: '', link: '', description: '' });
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
      alert('Please upload an image.');
      return;
    }

    const data = new FormData();
    data.append('image', files[0]);

    Object.entries(formData).forEach(([key, value]) => {
      if (value) data.append(key, value);
    });

    switch (actionName) {
      case 'addPartner':
        dispatch(addPartner(data));
        handleCloseModal();
        break;
      case 'addPortfolioStartup':
        dispatch(addPortfolioStartup(data));
        handleCloseModal()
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
      <div className="w-full max-w-2xl p-6 bg-white rounded-lg shadow-xl dark:bg-gray-800">
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            Add
          </h2>
          <button
            onClick={handleCloseModal}
            className="p-1 text-gray-500 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        {/* Upload Form */}
        <form onSubmit={handleSubmit}>
          {/* Drag and Drop Area */}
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
            <Upload className="w-10 h-10 mx-auto mb-2 text-gray-400" />
            <p className="text-center text-gray-600 dark:text-gray-300">
              Drag & drop or click to upload an image
            </p>
            <input
              type="file"
              accept="image/*"
              multiple={false}
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* Image Preview */}
          {files.length > 0 && (
            <div className="flex justify-center mb-6">
              <img
                src={URL.createObjectURL(files[0])}
                className="object-cover w-32 h-32 rounded-full"
                alt="Preview"
              />
            </div>
          )}

          {/* Form Inputs */}
          <div className="grid grid-cols-1 gap-4 mb-6">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>
{actionName!=='addProtoTypingEquipment' && <div>
              <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                Link
              </label>
              <input
                type="text"
                name="link"
                value={formData.link}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>}
            

           
            {(actionName==='addIncubatorTeamMember'||actionName==='addSeedManagementCommitteeMember') ?<div>
              <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300"> Designation</label>
              <input
                name="designation"
                value={formData.designation}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>:<div>
              <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300"> 
                Description
              </label>
              <textarea
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>}  
             
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleCloseModal}
              className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
