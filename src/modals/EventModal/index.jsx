import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  addEvent,
  editEvent,
  fetchEventQuestions,
} from '@/store/Action/eventAction';
import { formatDateForInput } from '@/utils/transform';
import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useDispatch, useSelector } from 'react-redux';

const EventModal = ({ setShowModal, modalCase = 'create', event }) => {
  const { loading, eventQuestions, error } = useSelector(state => state.events);

  const dispatch = useDispatch();
  const [newQuestion, setNewQuestion] = useState('');
  const [isEventOnline, setIsEventOnline] = useState(false);
  const [originalEventData, setOriginalEventData] = useState(null);
  const [imagesToDelete, setImagesToDelete] = useState([]);
  const [isRegistrationRequired, setIsRegistrationRequired] = useState(true);
  const [newEventData, setNewEventData] = useState({
    eventName: '',
    eventType: '',
    eventVenue: '',
    eventDescription: '',
    eventStartDate: '',
    eventEndDate: '',
    eventStartTime: '',
    eventEndTime: '',
    isEventOnline: false,
    isRegistrationRequired: true,
    files: [],
    images: [],
    customQuestions: [],
  });
  const createFileFromUrl = (url, filename) => {
    return { name: filename || 'Existing file', url: url };
  };
  useEffect(() => {
    if (modalCase === 'edit' && event) {
      dispatch(fetchEventQuestions(event.id));
      const additionalImagesFiles = event.additionalImages
        ? event.additionalImages.map((url, index) =>
            createFileFromUrl(url, `Additional Image ${index + 1}`),
          )
        : [];

      const eventData = {
        ...event,
        files: event.coverImage
          ? [createFileFromUrl(event.coverImage, 'Cover Image')]
          : [],
        images: additionalImagesFiles,
        eventStartDate: formatDateForInput(event.eventStartDate),
        eventEndDate: formatDateForInput(event.eventEndDate),
      };

      setNewEventData(eventData);
      setOriginalEventData(JSON.parse(JSON.stringify(eventData)));
      setIsEventOnline(event.isEventOnline || false);
      setIsRegistrationRequired(
        event.isRegistrationRequired !== undefined
          ? event.isRegistrationRequired
          : true,
      );
    }
  }, [modalCase]);

  useEffect(() => {
    if (modalCase === 'edit' && event && eventQuestions) {
      const questionsData = eventQuestions.map(
        question => question.questionText,
      );
      setNewEventData(prevData => ({
        ...prevData,
        customQuestions: questionsData,
      }));
      if (originalEventData) {
        setOriginalEventData(prev => ({
          ...prev,
          customQuestions: questionsData,
        }));
      }
    }
  }, [eventQuestions]);
  const handleInputChange = e => {
    const { name, value } = e.target;
    setNewEventData({ ...newEventData, [name]: value });
  };
  const handleCheckRegistrations = () => {
    setIsRegistrationRequired(!isRegistrationRequired);
    if (isRegistrationRequired) {
      setNewEventData({ ...newEventData, customQuestions: [] });
      return;
    }
  };
  const {
    getRootProps: getFileRootProps,
    getInputProps: getFileInputProps,
    isDragActive: isFileDragActive,
  } = useDropzone({
    onDrop: acceptedFiles => {
      setNewEventData(prev => ({
        ...prev,
        files: [...prev.files, ...acceptedFiles],
      }));
    },
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
    },
    multiple: false,
  });

  const {
    getRootProps: getImageRootProps,
    getInputProps: getImageInputProps,
    isDragActive: isImageDragActive,
  } = useDropzone({
    onDrop: acceptedFiles => {
      setNewEventData(prev => ({
        ...prev,
        images: [...prev.images, ...acceptedFiles],
      }));
    },
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
    },
    multiple: true,
  });

  const removeFile = index => {
    const fileToRemove = newEventData.files[index];
    if (fileToRemove.isExisting && fileToRemove.url) {
      setImagesToDelete(prev => [...prev, fileToRemove.url]);
    }
    setNewEventData(prev => {
      const updatedFiles = [...prev.files];
      updatedFiles.splice(index, 1);
      return { ...prev, files: updatedFiles };
    });
  };

  const removeImage = index => {
    const imageToRemove = newEventData.images[index];
    if (imageToRemove.url) {
      setImagesToDelete(prev => [...prev, imageToRemove.url]);
    }

    setNewEventData(prev => {
      const updatedImages = [...prev.images];
      updatedImages.splice(index, 1);
      return { ...prev, images: updatedImages };
    });
  };

  const addQuestion = () => {
    if (newQuestion.trim()) {
      setNewEventData(prev => ({
        ...prev,
        customQuestions: [...prev.customQuestions, newQuestion.trim()],
      }));
      setNewQuestion('');
    }
  };

  const removeQuestion = index => {
    setNewEventData(prev => {
      const updatedQuestions = [...prev.customQuestions];
      updatedQuestions.splice(index, 1);
      return { ...prev, customQuestions: updatedQuestions };
    });
  };

  const createEvent = async () => {
    try {
      const formData = new FormData();
      formData.append('eventType', newEventData.eventType);
      formData.append('eventName', newEventData.eventName);
      formData.append('eventVenue', newEventData.eventVenue);
      formData.append('eventDescription', newEventData.eventDescription);
      formData.append('eventStartDate', newEventData.eventStartDate);
      formData.append('eventEndDate', newEventData.eventEndDate);
      formData.append('eventStartTime', newEventData.eventStartTime);
      formData.append('eventEndTime', newEventData.eventEndTime);
      formData.append('isRegistrationRequired', isRegistrationRequired);
      formData.append('isEventOnline', isEventOnline);
      newEventData.files.forEach(file => formData.append('coverImage', file));
      newEventData.images.forEach(image =>
        formData.append('additionalImages', image),
      );
      const eventItems = [
        ...newEventData.customQuestions.map(question => ({
          type: 'question',
          questionText: question,
        })),
      ];
      formData.append('eventQuestions', JSON.stringify(eventItems));
      dispatch(addEvent(formData));
      resetForm();
      setShowModal(false);
    } catch (err) {
      console.error('Error dispatching event:', err);
    }
  };
  const getChangedData = () => {
    if (!originalEventData) return newEventData;

    const changedData = {};
    const fieldsToCheck = [
      'eventName',
      'eventType',
      'eventVenue',
      'eventDescription',
      'eventStartDate',
      'eventEndDate',
      'eventStartTime',
      'eventEndTime',
    ];
    fieldsToCheck.forEach(field => {
      if (newEventData[field] !== originalEventData[field]) {
        changedData[field] = newEventData[field];
      }
    });
    if (isEventOnline !== originalEventData.isEventOnline) {
      changedData.isEventOnline = isEventOnline;
    }
    if (isRegistrationRequired !== originalEventData.isRegistrationRequired) {
      changedData.isRegistrationRequired = isRegistrationRequired;
    }

    const originalQuestions = originalEventData.customQuestions || [];
    const newQuestions = newEventData.customQuestions || [];
    if (JSON.stringify(originalQuestions) !== JSON.stringify(newQuestions)) {
      changedData.customQuestions = newQuestions;
    }

    const newFiles = newEventData.files.filter(file => !file.isExisting);
    if (newFiles.length > 0) {
      changedData.newCoverImage = newFiles;
    }

    const newImages = newEventData.images.filter(image => !image.isExisting);
    if (newImages.length > 0) {
      changedData.newAdditionalImages = newImages;
    }

    if (imagesToDelete.length > 0) {
      changedData.imagesToDelete = imagesToDelete;
    }
    return changedData;
  };

  const editEventFunction = async () => {
    try {
      const changedData = getChangedData();
      if (
        Object.keys(changedData).length === 0 &&
        imagesToDelete.length === 0
      ) {
        setShowModal(false);
        return;
      }
      const formData = new FormData();

      formData.append('eventId', event.id);
      const basicFields = [
        'eventName',
        'eventType',
        'eventVenue',
        'eventDescription',
        'eventStartDate',
        'eventEndDate',
        'eventStartTime',
        'eventEndTime',
      ];

      basicFields.forEach(field => {
        if (changedData[field] !== undefined) {
          formData.append(field, changedData[field]);
        }
      });
      if (changedData.isEventOnline !== undefined) {
        formData.append('isEventOnline', changedData.isEventOnline);
      }
      if (changedData.isRegistrationRequired !== undefined) {
        formData.append(
          'isRegistrationRequired',
          changedData.isRegistrationRequired,
        );
      }

      if (changedData.newCoverImage) {
        changedData.newCoverImage.forEach(file => {
          formData.append('coverImage', file);
        });
      }

      if (changedData.newAdditionalImages) {
        changedData.newAdditionalImages.forEach(image => {
          formData.append('additionalImages', image);
        });
      }

      if (changedData.customQuestions !== undefined) {
        const eventItems = changedData.customQuestions.map(question => ({
          type: 'question',
          questionText: question,
        }));
        formData.append('eventQuestions', JSON.stringify(eventItems));
      }

      if (changedData.imagesToDelete) {
        formData.append(
          'imagesToDelete',
          JSON.stringify(changedData.imagesToDelete),
        );
      }
      dispatch(editEvent(formData));
      resetForm();
      setShowModal(false);
    } catch (err) {
      console.error('Error updating event:', err);
    }
  };

  const resetForm = () => {
    setNewEventData({
      eventName: '',
      eventType: '',
      eventVenue: '',
      eventDescription: '',
      eventStartDate: '',
      eventEndDate: '',
      eventStartTime,
      eventEndTime,
      isRegistrationRequired,
      isEventOnline,
      files: [],
      images: [],
      customQuestions: [],
    });
    setNewQuestion('');
  };

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center px-4 pb-20 pt-4 text-center sm:block sm:p-0">
          <div className="fixed inset-0 transition-opacity" aria-hidden="true">
            <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm"></div>
          </div>

          <span
            className="hidden sm:inline-block sm:h-screen sm:align-middle"
            aria-hidden="true"
          >
            &#8203;
          </span>

          <div className="inline-block transform overflow-hidden rounded-lg bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle">
            <div className="max-h-screen overflow-y-auto bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
              <div className="mb-4 sm:flex sm:items-start">
                <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                  <h3 className="font-large text-lg leading-6 text-gray-900">
                    {modalCase === 'create' ? 'Create New Event' : 'Edit Event'}
                  </h3>
                </div>
              </div>

              <div>
                <Label htmlFor="eventName">1. Event Name</Label>
                <Input
                  id="eventName"
                  type="text"
                  className="mb-2 mt-1"
                  name="eventName"
                  placeholder="Enter event name"
                  value={newEventData.eventName}
                  onChange={handleInputChange}
                />
                <div className="mb-2 mt-4 flex items-center gap-3">
                  <Label>2. Offline</Label>
                  <Switch
                    checked={isEventOnline}
                    onCheckedChange={() => setIsEventOnline(!isEventOnline)}
                  />
                  <Label>Online</Label>
                </div>
                <div className="my-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label>3. Event Type</Label>
                    <Input
                      id="eventType"
                      type="text"
                      className="mb-2 mt-1"
                      name="eventType"
                      placeholder="e.g., Team Meeting, Workshop"
                      value={newEventData.eventType}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label>4. {isEventOnline ? 'Meeting URL' : 'Venue'}</Label>
                    <Input
                      id="eventVenue"
                      type="text"
                      className="mb-2 mt-1"
                      name="eventVenue"
                      placeholder={
                        isEventOnline
                          ? 'https://meet.google.com/khi-grua-ztv'
                          : 'TBI AUDITORIUM'
                      }
                      value={newEventData.eventVenue}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <Label>5.Event Description</Label>
                <Textarea
                  id="eventDescription"
                  name="eventDescription"
                  rows="3"
                  className="mb-2 mt-1"
                  placeholder="About Event"
                  value={newEventData.eventDescription}
                  onChange={handleInputChange}
                ></Textarea>

                <div className="my-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label>6. Start Date</Label>
                    <Input
                      id="eventStartDate"
                      type="date"
                      name="eventStartDate"
                      className="mt-1 block w-full"
                      value={newEventData.eventStartDate}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label>7. End Date</Label>
                    <Input
                      id="eventEndDate"
                      type="date"
                      name="eventEndDate"
                      className="mb-2 mt-1 block w-full"
                      value={newEventData.eventEndDate}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="my-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label>8. Start Time</Label>
                    <Input
                      id="eventStartTime"
                      type="time"
                      name="eventStartTime"
                      className="mt-1 block w-full"
                      value={newEventData.eventStartTime}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label>9. End Time</Label>
                    <Input
                      id="eventEndTime"
                      type="time"
                      name="eventEndTime"
                      className="mb-2 mt-1 block w-full"
                      value={newEventData.eventEndTime}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Files Dropzone */}
                <div>
                  <Label className="mb-1">10. Event Cover Image</Label>
                  <div
                    {...getFileRootProps()}
                    className={`cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors ${
                      isFileDragActive
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <input {...getFileInputProps()} />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mx-auto h-12 w-12 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                    {isFileDragActive ? (
                      <p className="mt-1 text-sm text-blue-600">
                        Drop the image here...
                      </p>
                    ) : (
                      <>
                        <p className="mt-1 text-sm text-gray-600">
                          Drag and drop image here, or click to select image
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Upload cover image...
                        </p>
                      </>
                    )}
                  </div>

                  {/* File List */}
                  {newEventData.files.length > 0 && (
                    <ul className="mt-3 divide-y divide-gray-200 rounded-md border">
                      {newEventData.files.map((file, index) => (
                        <div key={index} className="group relative">
                          <div className="h-24 w-full overflow-hidden rounded-md border bg-gray-100">
                            <img
                              src={file.url || URL.createObjectURL(file)}
                              alt={`Preview ${index}`}
                              className="h-full w-full object-cover"
                              onError={e => {
                                console.error('Image failed to load:', file);
                                e.target.style.display = 'none';
                              }}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                          <p className="mt-1 truncate text-xs text-gray-500">
                            {file.name}
                          </p>
                        </div>
                        // <li
                        //   key={index}
                        //   className="flex items-center justify-between px-4 py-3 text-sm"
                        // >
                        //   <div className="flex items-center">
                        //     <svg
                        //       className="h-5 w-5 flex-shrink-0 text-gray-400"
                        //       xmlns="http://www.w3.org/2000/svg"
                        //       viewBox="0 0 20 20"
                        //       fill="currentColor"
                        //     >
                        //       <path
                        //         fillRule="evenodd"
                        //         d="M8 4a3 3 0 00-3 3v4a5 5 0 0010 0V7a1 1 0 112 0v4a7 7 0 11-14 0V7a5 5 0 0110 0v4a3 3 0 11-6 0V7a1 1 0 012 0v4a1 1 0 102 0V7a3 3 0 00-3-3z"
                        //         clipRule="evenodd"
                        //       />
                        //     </svg>
                        //     <span className="ml-2 truncate">{file.name}</span>
                        //     <span className="ml-2 text-xs text-gray-400">
                        //       ({Math.round(file.size / 1024)} KB)
                        //     </span>
                        //   </div>
                        //   <button
                        //     type="button"
                        //     onClick={() => }
                        //     className="text-indigo-600 hover:text-indigo-900"
                        //   >
                        //     Remove
                        //   </button>
                        // </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mb-2 mt-2">
                  <Label className="mb-1">11. Event Images</Label>
                  <div
                    {...getImageRootProps()}
                    className={`cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors ${
                      isImageDragActive
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                  >
                    <input {...getImageInputProps()} />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mx-auto h-12 w-12 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    {isImageDragActive ? (
                      <p className="mt-1 text-sm text-green-600">
                        Drop the images here...
                      </p>
                    ) : (
                      <>
                        <p className="mt-1 text-sm text-gray-600">
                          Drag and drop images here, or click to select images
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Upload JPG, PNG, GIF or other image formats
                        </p>
                      </>
                    )}
                  </div>

                  {/* Image Preview */}
                  {newEventData.images.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {newEventData.images.map((image, index) => (
                        <div key={index} className="group relative">
                          <div className="h-24 w-full overflow-hidden rounded-md border bg-gray-100">
                            <img
                              src={image.url || URL.createObjectURL(image)}
                              alt={`Preview ${index}`}
                              className="h-full w-full object-cover"
                              onError={e => {
                                console.error('Image failed to load:', image);
                                e.target.style.display = 'none';
                              }}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                          <p className="mt-1 truncate text-xs text-gray-500">
                            {image.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="mb-2 mt-4 flex items-center gap-3">
                  <Label>12. Do you require participants to register? </Label>
                  <Switch
                    checked={isRegistrationRequired}
                    onCheckedChange={handleCheckRegistrations}
                  />
                </div>
                {isRegistrationRequired && (
                  <div>
                    <Label className="mb-1">
                      13. Registration Questions from Participants
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        value={newQuestion}
                        onChange={e => setNewQuestion(e.target.value)}
                        placeholder="Your Name"
                        className="mt-1 block w-full rounded-l-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      />
                      <Button
                        type="button"
                        onClick={addQuestion}
                        className="inline-flex items-center rounded-r-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                      >
                        Add
                      </Button>
                    </div>

                    {newEventData.customQuestions.length > 0 && (
                      <ul className="mt-3 divide-y divide-gray-200 rounded-md border">
                        {newEventData.customQuestions.map((question, index) => (
                          <li
                            key={index}
                            className="flex items-center justify-between px-4 py-3 text-sm"
                          >
                            <div className="w-5/6">
                              <span className="text-gray-700">
                                {index + 1}. {question}
                              </span>
                            </div>
                            <Button
                              type="button"
                              onClick={() => removeQuestion(index)}
                              className="bg-red-600 text-white hover:bg-red-900"
                            >
                              Remove
                            </Button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="gap-2 bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
              <Button
                type="button"
                className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:ml-3 sm:mt-0 sm:w-auto sm:text-sm"
                onClick={() => {
                  resetForm();
                  setShowModal(false);
                }}
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="inline-flex w-full justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm"
                onClick={() =>
                  modalCase === 'create' ? createEvent() : editEventFunction()
                }
              >
                Create
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EventModal;
