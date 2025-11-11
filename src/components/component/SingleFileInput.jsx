import { useRef, useState } from 'react';

export default function SingleFileInput({ file, setFile, acceptType, image }) {
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);

  const inputRef = useRef(null);

  const handleFileDragOver = e => {
    e.preventDefault();
    setIsDraggingFiles(true);
  };

  const handleFileDragLeave = () => {
    setIsDraggingFiles(false);
  };

  const handleFileDrop = e => {
    e.preventDefault();
    setIsDraggingFiles(false);
    const files = Array.from(e.dataTransfer.files);

    if (files.length === 0) return;

    setFile(files[0]);
  };

  const handleFileInput = e => {
    const files = Array.from(e.target.files);

    if (files.length === 0) return;

    setFile(files[0]);
  };

  const removeFile = () => {
    setFile(null);
  };

  return (
    <div>
      <div
        className={`cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition-colors ${
          isDraggingFiles
            ? 'border-indigo-600 bg-indigo-50'
            : 'border-gray-300 hover:border-indigo-400'
        }`}
        onDragOver={handleFileDragOver}
        onDragLeave={handleFileDragLeave}
        onDrop={handleFileDrop}
        onClick={() => inputRef.current.click()}
      >
        <input
          type="file"
          className="hidden"
          accept={acceptType || '*/*'}
          onChange={handleFileInput}
          ref={inputRef}
        />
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
        <p className="mt-1 text-sm text-gray-600">
          Drag and drop files here, or click to select files
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Upload presentations, documents, or any other relevant materials
        </p>
      </div>

      {/* File List */}
      {(file && !image) && (
        <ul className="mt-3 divide-y divide-gray-200 rounded-md border">
          <li className="flex items-center justify-between px-4 py-3 text-sm">
            <div className="flex items-center">
              <svg
                className="h-5 w-5 flex-shrink-0 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a3 3 0 00-3 3v4a5 5 0 0010 0V7a1 1 0 112 0v4a7 7 0 11-14 0V7a5 5 0 0110 0v4a3 3 0 11-6 0V7a1 1 0 012 0v4a1 1 0 102 0V7a3 3 0 00-3-3z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="ml-2 truncate">{file.name}</span>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="text-indigo-600 hover:text-indigo-900"
            >
              Remove
            </button>
          </li>
        </ul>
      )}

      {(file && image) && (
        <div className="group relative w-48">
          <div className="h-32 w-full overflow-hidden rounded-md border bg-gray-100">
            <img
              src={URL.createObjectURL(file)}
              alt={`Preview`}
              className="h-full w-full object-cover"
            />
          </div>
          <button
            type="button"
            onClick={removeFile}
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
          <p className="mt-1 truncate text-xs text-gray-500">{file.name}</p>
        </div>
      )}
    </div>
  );
}
