import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiSave, FiPlus, FiFileText, FiX } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { requestChangeRegistration } from '@/store/Action/startupAction';
import { Button } from '@/components/ui/button';
import { DocumentViewer } from '@/components/component/DocumentViewer';

export default function AdminChangeRequest({ data = {}, setSelectedButton }) {
  const {loading,success} = useSelector(state => state.StartupReducer);

  const {
    id: registrationId,
    applicantName = '',
    startupName = '',
    phone = '',
    postalAddress = '',
    education = '',
    experience = '',
    resume = '',
    conceptNote = '',
    aspectNote = '',
    schemeSpecificAnswers = [],
    ideaDescription = '',
    companyDescription = '',
    companyWebsite = '',
  } = data;

  const initialData = {
    postalAddress,
    education,
    experience,
    ideaDescription,
    companyDescription,
    companyWebsite,
  };

  const existingFiles = [
    { title: 'Resume', key: 'resume', url: resume },
    { title: 'Concept Note', key: 'conceptNote', url: conceptNote },
    { title: 'Aspect Note', key: 'aspectNote', url: aspectNote },
  ].filter(file => file.url);

  const [selectedFields, setSelectedFields] = useState({});
  const [additionalFiles, setAdditionalFiles] = useState([]);
  const [fileChanges, setFileChanges] = useState({});
  const [fileTitle, setFileTitle] = useState('');
  const [fileNote, setFileNote] = useState('');

  const [isDocViewerOpen, setDocViewerOpen] = useState(false);
  const [currentDocumentUrl, setCurrentDocumentUrl] = useState('');

  const dispatch = useDispatch();

  useEffect(() => {
    if (success) {
      setSelectedFields({});
      setAdditionalFiles([]);
      setFileChanges({});
    }
  }, [success]);

  const handleFieldChange = (fieldName, note) => {
    setSelectedFields(prev => ({
      ...prev,
      [fieldName]: {
        ...prev[fieldName],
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
        delete updatedFields[fieldKey];
      } else {
        updatedFields[fieldKey] = {
          id: id || fieldKey,
          note,
        };
      }

      return updatedFields;
    });
  };

  const handleExistingFileChange = (fileKey, note) => {
    setFileChanges(prev => {
      if (!note.trim()) {
        const newState = { ...prev };
        delete newState[fileKey];
        return newState;
      }

      return {
        ...prev,
        [fileKey]: note,
      };
    });
  };

  const removeAdditionalFile = index => {
    setAdditionalFiles(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = () => {
    const changes = [
      // Field changes
      ...Object.keys(selectedFields).map(field => {
        if (field.startsWith('scheme')) {
          return {
            type: 'schemeSpecificAnswer',
            id: selectedFields[field].id,
            note: selectedFields[field].note,
          };
        }
        return {
          type: 'fieldChange',
          fieldName: field,
          note: selectedFields[field].note,
        };
      }),

      ...additionalFiles.map(file => ({
        type: 'additionalFile',
        filetitle: file.fileTitle,
        note: file.note,
      })),

      ...Object.entries(fileChanges).map(([fileKey, note]) => ({
        type: 'existingFile',
        filetitle: fileKey,
        note: note,
      })),
    ];

    if (changes.length === 0) {
      toast.error(
        'Please select at least one field or add a file change request.',
      );
      return;
    }

    dispatch(
      requestChangeRegistration(registrationId, changes, setSelectedButton),
    );
  };

  const openDocViewer = docLink => {
    setCurrentDocumentUrl(docLink);
    setDocViewerOpen(true);
  };

  return (
    <div className="w-full space-y-8 rounded-lg border border-gray-200 bg-white p-6 shadow-md">
      <h1 className="mb-6 border-b pb-4 text-center text-2xl font-semibold text-gray-800">
        Request Changes
      </h1>

      {/* Editable Fields */}
      {data &&
        data?.status &&
        [
          'new',
          'inreview_changes_requested',
          'inreview_changes_received',
          'reviewed',
        ].includes(data?.status) && (
          <>
            <div className="space-y-4">
              <h2 className="mb-2 flex items-center text-2xl font-medium text-gray-700">
                <FiFileText className="mr-2" /> Editable Fields
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {Object.entries(initialData).map(([key, value], idx) => (
                  <div
                    key={idx}
                    className={`border p-4 ${selectedFields[key] ? 'border-blue-300 bg-blue-50' : 'border-gray-200'} rounded-md shadow-sm transition-all duration-200 hover:shadow-md`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id={`field-${key}`}
                        className="h-5 w-5 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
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
                      <label
                        htmlFor={`field-${key}`}
                        className="flex-1 cursor-pointer text-sm"
                      >
                        <span className="font-medium capitalize text-gray-700">
                          {key}:
                        </span>
                        <span className="ml-2 text-gray-600">{value}</span>
                      </label>
                    </div>
                    {selectedFields[key] && (
                      <input
                        type="text"
                        value={selectedFields[key]?.note || ''}
                        placeholder={`Add note for ${key}`}
                        className="mt-3 w-full rounded-md border border-gray-300 p-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={e => handleFieldChange(key, e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

      <div className="border-t border-gray-200 pt-2">
        {[
          'evaluated',
          'evaluated_docs_requested',
          'evalluated_docs_received',
          'verified',
        ].includes(data.status) ? (
          schemeSpecificAnswers.filter(item => item.question.type === 'file')
            .length > 0 ? (
            <h2 className="mb-3 flex items-center text-2xl font-medium text-gray-700">
              <FiFileText className="mr-2" /> Scheme Specific Answers
            </h2>
          ) : (
            ''
          )
        ) : (
          <h2 className="mb-3 flex items-center text-2xl font-medium text-gray-700">
            <FiFileText className="mr-2" /> Scheme Specific Answers
          </h2>
        )}
        {/* <h2 className="mb-3 flex items-center text-2xl font-medium text-gray-700">
          <FiFileText className="mr-2" /> Scheme Specific Answers
        </h2> */}
        <div className="space-y-4">
          {[
            'evaluated',
            'evaluated_docs_requested',
            'evalluated_docs_received',
            'verified',
          ].includes(data.status)
            ? schemeSpecificAnswers
                .filter(item => item.question.type === 'file')
                .map((item, idx) => {
                  const fieldKey = `schemeAnswer-${idx}`;
                  return (
                    <div
                      key={idx}
                      className={`border p-4 ${selectedFields[fieldKey] ? 'border-blue-300 bg-blue-50' : 'border-gray-200'} rounded-md shadow-sm transition-all duration-200 hover:shadow-md`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          id={`schemeAnswer-${idx}`}
                          className="h-5 w-5 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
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
                          className="flex-1 cursor-pointer text-sm"
                        >
                          <span className="font-semibold text-gray-700">
                            {item.question.questionText}
                          </span>

                          <hr className="h-2" />

                          {item.question.type === 'text' && (
                            <span className="text-gray-600">
                              {item.answer || 'No Answer'}
                            </span>
                          )}

                          {item.question.type === 'smcq' && (
                            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                              <div className="rounded-md border-2 border-dashed border-zinc-400 px-4 py-2">
                                {item.option || 'No Answer'}
                              </div>
                            </div>
                          )}

                          {item.question.type === 'mmcq' && (
                            <div className="flex flex-wrap gap-2">
                              {item.options.map((opt, idx) => (
                                <div
                                  key={`Ques${item.question.id}opt${idx}`}
                                  className="rounded-md border-2 border-dashed border-zinc-400 px-4 py-2"
                                >
                                  {opt}
                                </div>
                              ))}

                              {item.options.length === 0 && (
                                <div className="rounded-md border-2 border-dashed border-zinc-400 px-4 py-2">
                                  No Answer
                                </div>
                              )}
                            </div>
                          )}

                          {item.question.type === 'file' && (
                            <Button
                              className="bg-blue-700 text-white transition-colors duration-100 hover:bg-blue-900"
                              onClick={() => openDocViewer(item.fileLink)}
                            >
                              View Attached File
                            </Button>
                          )}
                          {/* <span className="ml-2 text-gray-600">{item.answer}</span> */}
                        </label>
                      </div>
                      {selectedFields[fieldKey] && (
                        <input
                          type="text"
                          value={selectedFields[fieldKey]?.note || ''}
                          placeholder={`Add note for this answer`}
                          className="mt-3 w-full rounded-md border border-gray-300 p-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                          onChange={e =>
                            handleFieldChange(fieldKey, e.target.value)
                          }
                        />
                      )}
                    </div>
                  );
                })
            : schemeSpecificAnswers.map((item, idx) => {
                const fieldKey = `schemeAnswer-${idx}`;
                return (
                  <div
                    key={idx}
                    className={`border p-4 ${selectedFields[fieldKey] ? 'border-blue-300 bg-blue-50' : 'border-gray-200'} rounded-md shadow-sm transition-all duration-200 hover:shadow-md`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id={`schemeAnswer-${idx}`}
                        className="h-5 w-5 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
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
                        className="flex-1 cursor-pointer text-sm"
                      >
                        <span className="font-semibold text-gray-700">
                          {item.question.questionText}
                        </span>

                        <hr className="h-2" />

                        {item.question.type === 'text' && (
                          <span className="text-gray-600">
                            {item.answer || 'No Answer'}
                          </span>
                        )}

                        {item.question.type === 'smcq' && (
                          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                            <div className="rounded-md border-2 border-dashed border-zinc-400 px-4 py-2">
                              {item.option || 'No Answer'}
                            </div>
                          </div>
                        )}

                        {item.question.type === 'mmcq' && (
                          <div className="flex flex-wrap gap-2">
                            {item.options.map((opt, idx) => (
                              <div
                                key={`Ques${item.question.id}opt${idx}`}
                                className="rounded-md border-2 border-dashed border-zinc-400 px-4 py-2"
                              >
                                {opt}
                              </div>
                            ))}

                            {item.options.length === 0 && (
                              <div className="rounded-md border-2 border-dashed border-zinc-400 px-4 py-2">
                                No Answer
                              </div>
                            )}
                          </div>
                        )}

                        {item.question.type === 'file' && (
                          <Button
                            className="bg-blue-700 text-white transition-colors duration-100 hover:bg-blue-900"
                            onClick={() => openDocViewer(item.fileLink)}
                          >
                            View Attached File
                          </Button>
                        )}
                        {/* <span className="ml-2 text-gray-600">{item.answer}</span> */}
                      </label>
                    </div>
                    {selectedFields[fieldKey] && (
                      <input
                        type="text"
                        value={selectedFields[fieldKey]?.note || ''}
                        placeholder={`Add note for this answer`}
                        className="mt-3 w-full rounded-md border border-gray-300 p-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={e =>
                          handleFieldChange(fieldKey, e.target.value)
                        }
                      />
                    )}
                  </div>
                );
              })}
        </div>
      </div>

      {/* Existing Files */}
      <div className="border-t border-gray-200 pt-2">
        <h2 className="mb-3 flex items-center text-2xl font-medium text-gray-700">
          <FiFileText className="mr-2" /> Request Changes to Existing Files
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {existingFiles.map((file, idx) => (
            <div
              key={idx}
              className={`border p-4 ${fileChanges[file.key] ? 'border-blue-300 bg-blue-50' : 'border-gray-200'} rounded-md shadow-sm transition-all duration-200 hover:shadow-md`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-700">{file.title}</h3>
                <Button
                  variant="ghost"
                  onClick={() => openDocViewer(file.url)}
                  className="text-sm text-blue-600"
                >
                  View File
                </Button>
              </div>
              <textarea
                placeholder={`Describe required changes for ${file.title}...`}
                value={fileChanges[file.key] || ''}
                onChange={e =>
                  handleExistingFileChange(file.key, e.target.value)
                }
                className="mt-3 min-h-20 w-full rounded-md border border-gray-300 p-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-2">
        <h2 className="mb-3 flex items-center text-2xl font-medium text-gray-700">
          <FiPlus className="mr-2" /> Request Additional Files
        </h2>
        <div className="mb-4 flex flex-col items-end gap-4 md:flex-row">
          <div className="flex-1">
            <label
              htmlFor="fileTitle"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              File Title
            </label>
            <input
              id="fileTitle"
              type="text"
              value={fileTitle}
              placeholder="Enter file title"
              className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={e => setFileTitle(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <label
              htmlFor="fileNote"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              File Note
            </label>
            <input
              id="fileNote"
              type="text"
              value={fileNote}
              placeholder="Enter file note"
              className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={e => setFileNote(e.target.value)}
            />
          </div>
          <button
            onClick={handleFileNoteAdd}
            className="flex items-center gap-2 rounded-md bg-[#1E3A8A] px-4 py-2 text-white shadow-sm transition-all duration-200 hover:bg-blue-700"
          >
            <FiPlus /> Add File
          </button>
        </div>
      </div>

      {additionalFiles.length > 0 && (
        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Additional Files to Request
          </h3>
          <div className="space-y-3">
            {additionalFiles.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-md border border-gray-200 bg-gray-50 p-3 shadow-sm"
              >
                <div>
                  <p className="font-medium text-gray-700">
                    Title: {file.fileTitle}
                  </p>
                  <p className="text-sm text-gray-600">Note: {file.note}</p>
                </div>
                <button
                  onClick={() => removeAdditionalFile(idx)}
                  className="rounded-full p-1 text-red-500 transition-colors hover:bg-red-100"
                >
                  <FiX />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex justify-center border-t border-gray-200 pt-4">
        <button
          onClick={handleSubmit}
          className="flex transform items-center gap-2 rounded-md bg-[#1E3A8A] px-8 py-3 text-white shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? (
            'Processing...'
          ) : (
            <>
              <FiSave /> Submit Change Requests
            </>
          )}
        </button>
      </div>

      <DocumentViewer
        isOpen={isDocViewerOpen}
        closeModal={() => setDocViewerOpen(false)}
        title="View Attached Document"
        documentUrl={currentDocumentUrl}
      />
    </div>
  );
}
