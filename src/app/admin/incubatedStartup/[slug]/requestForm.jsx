import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiSave, FiPlus } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { requestChangeRegistration } from '@/store/Action/startupAction';

export default function AdminChangeRequest({ data = {}, setSelectedButton }) {
  const { loading, success } = useSelector(state => state.StartupReducer);

  const {
    registrationId = 0,
    applicantName = '',
    schemeId = '',
    startupName = '',
    email = '',
    phone = '',
    postalAddress = '',
    category = '',
    education = '',
    experience = '',
    schemeSpecificAnswers = [],
  } = data;

  const initialData = {
    applicantName,
    schemeId,
    startupName,
    email,
    phone,
    postalAddress,
    category,
    education,
    experience,
  };

  const [selectedFields, setSelectedFields] = useState({});
  const [additionalFiles, setAdditionalFiles] = useState([]);
  const [fileTitle, setFileTitle] = useState('');
  const [fileNote, setFileNote] = useState('');
  const dispatch = useDispatch();
  useEffect(() => {
    if (success) {
      setSelectedFields({});
    }
  }, [success]);
  const handleFieldChange = (fieldName, note) => {
    setSelectedFields(prev => ({
      ...prev,
      [fieldName]: {
        ...prev[fieldName], // Preserve existing properties like 'id'
        note,
      },
    }));
  };

  const handleFileNoteAdd = () => {
    if (!fileTitle.trim() || !fileNote.trim()) {
      toast.error('Both file title and note are required.');
      return;
    }
    setAdditionalFiles(prev => [...prev, { fileTitle, note: fileNote }]);
    setFileTitle('');
    setFileNote('');
  };

  const handleCheckboxChange = (fieldKey, noteKey, id = null, note = '') => {
    setSelectedFields(prev => {
      const updatedFields = { ...prev };

      if (prev[fieldKey]) {
        delete updatedFields[fieldKey]; // Uncheck removes the field
      } else {
        updatedFields[fieldKey] = {
          id: id || fieldKey, // Use fieldKey as fallback if id is null
          note,
        };
      }

      return updatedFields;
    });
  };

  const handleSubmit = () => {
    const changes = [
      ...Object.keys(selectedFields).map(field => {
        if (field.startsWith('scheme')) {
          return {
            fieldName: 'schemeSpecificAnswers',
            id: selectedFields[field].id,
            note: selectedFields[field].note,
          };
        }
        return {
          fieldName: field,
          note: selectedFields[field].note,
        };
      }),
      ...additionalFiles.map(file => ({
        fieldName: 'additionalFiles',
        filetitle: file.fileTitle,
        note: file.note,
      })),
    ];

    if (changes.length === 0) {
      toast.error(
        'Please select at least one field or add an additional file.',
      );
      return;
    }
    dispatch(requestChangeRegistration(data.id, changes, setSelectedButton));
  };

  return (
    <div className="w-full space-y-8 rounded-lg border border-gray-300 bg-white p-6">
      <h1 className="mb-6 text-center text-2xl font-semibold">
        Request Changes
      </h1>

      <div className="space-y-4">
        <h2 className="mb-2 text-lg font-medium">Editable Fields</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {Object.entries(initialData).map(([key, value], idx) => (
            <div key={idx} className="rounded-md border border-gray-300 p-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id={`field-${key}`}
                  className="h-5 w-5 cursor-pointer rounded border-gray-300 focus:ring-1 focus:ring-gray-400"
                  checked={!!selectedFields[key]}
                  onChange={() =>
                    handleCheckboxChange(
                      key,
                      'note',
                      null,
                      selectedFields[key]?.note || '',
                    )
                  }
                />
                <label htmlFor={`field-${key}`} className="flex-1 text-sm">
                  <span className="font-medium capitalize">{key}:</span>
                  <span className="ml-2 text-gray-600">{value}</span>
                </label>
              </div>
              {selectedFields[key] && (
                <input
                  type="text"
                  value={selectedFields[key]?.note || ''}
                  placeholder={`Add note for ${key}`}
                  className="mt-2 w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  onChange={e => handleFieldChange(key, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Scheme Specific Answers */}
      <div>
        <h2 className="mb-2 text-lg font-medium">Scheme Specific Answers</h2>
        <div className="space-y-4">
          {schemeSpecificAnswers.map((item, idx) => {
            const fieldKey = `schemeAnswer-${idx}`;
            return (
              <div key={idx} className="rounded-md border border-gray-300 p-4">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={`schemeAnswer-${idx}`}
                    className="h-5 w-5 cursor-pointer rounded border-gray-300 focus:ring-1 focus:ring-gray-400"
                    checked={!!selectedFields[fieldKey]}
                    onChange={() =>
                      handleCheckboxChange(
                        fieldKey,
                        'note',
                        item.id || '',
                        selectedFields[fieldKey]?.note || '',
                      )
                    }
                  />
                  <label
                    htmlFor={`schemeAnswer-${idx}`}
                    className="flex-1 text-sm"
                  >
                    <span className="font-medium">
                      {item.question.questionText}:
                    </span>
                    <span className="ml-2 text-gray-600">{item.answer}</span>
                  </label>
                </div>
                {selectedFields[fieldKey] && (
                  <input
                    type="text"
                    value={selectedFields[fieldKey]?.note || ''}
                    placeholder={`Add note for this answer`}
                    className="mt-2 w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-1 focus:ring-gray-400"
                    onChange={e => handleFieldChange(fieldKey, e.target.value)}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
      {/* Additional Files */}
      <div>
        <h2 className="mb-2 text-lg font-medium">Request Additional Files</h2>
        <div className="flex flex-col gap-4 md:flex-row">
          <input
            type="text"
            value={fileTitle}
            placeholder="Enter file title"
            className="flex-1 rounded-md border border-gray-300 p-2"
            onChange={e => setFileTitle(e.target.value)}
          />
          <input
            type="text"
            value={fileNote}
            placeholder="Enter file note"
            className="flex-1 rounded-md border border-gray-300 p-2"
            onChange={e => setFileNote(e.target.value)}
          />
          <button
            onClick={handleFileNoteAdd}
            className="flex transform items-center gap-2 rounded-md bg-[#2850a1] px-4 py-2 text-white transition-transform hover:translate-y-1 hover:bg-[#4175d1]"
          >
            <FiPlus /> Add File
          </button>
        </div>
      </div>

      {/* File Preview */}
      <div>
        <div className="space-y-4">
          {additionalFiles.map((file, idx) => (
            <div key={idx} className="rounded-md border border-gray-300 p-4">
              <p className="font-medium">Title: {file.fileTitle}</p>
              <p className="text-gray-600">Note: {file.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={handleSubmit}
          className="flex transform items-center gap-2 rounded-md bg-[#2850a1] px-6 py-2 text-white transition-transform hover:translate-y-1 hover:bg-[#4175d1]"
        >
          <FiSave /> Submit Changes
        </button>
      </div>
    </div>
  );
}
