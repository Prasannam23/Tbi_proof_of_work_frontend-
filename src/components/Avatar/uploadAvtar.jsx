import React, { useState, useRef } from "react";
import AvatarEditor from "react-avatar-editor";
import { useDispatch } from "react-redux";
import { uploadAvatar } from "@/store/Action/getAdminDetailAction";
import { Camera, X, Check, ZoomIn, ZoomOut } from "lucide-react";

const AvatarUploader = ({ currentAvatar }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const editorRef = useRef(null);

  const [image, setImage] = useState(null);
  const [scale, setScale] = useState(1);
  const [isEditing, setIsEditing] = useState(false);

  const handleFileChange = (e) => {
    if (!e.target.files.length) return;
    const file = e.target.files[0];
    setImage(file);
    setIsEditing(true);
    e.target.value = "";
  };

  const handleSave = () => {
    if (!editorRef.current) return;
    const canvas = editorRef.current.getImageScaledToCanvas();
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], "avatar.png", { type: "image/png" });
        dispatch(uploadAvatar(file))
      }
    }, "image/png");

    setIsEditing(false);
  };

  return (
    <>
      {/* Avatar Display */}
      <div className="relative flex h-fit items-center justify-center p-4">
        <div className="h-32 w-32 rounded-full overflow-hidden border-2 border-gray-200">
          <img
            src={currentAvatar || "/photo.svg"}
            alt="Avatar"
            className="h-full w-full object-cover"
          />
        </div>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="absolute bottom-4 right-4 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
        >
          <Camera size={16} />
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </div>

      {/* Edit Modal */}
      {isEditing && image && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 max-w-md w-full m-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Edit Avatar</h3>
              <button
                onClick={() => setIsEditing(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Avatar Editor */}
            <div className="flex flex-col items-center space-y-4">
              <AvatarEditor
                ref={editorRef}
                image={image}
                width={200}
                height={200}
                borderRadius={100}
                scale={scale}
                border={10}
              />

              {/* Zoom Controls */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setScale(Math.max(1, scale - 0.1))}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <ZoomOut size={16} />
                </button>
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="0.1"
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full"
                />
                <button
                  onClick={() => setScale(Math.min(3, scale + 0.1))}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <ZoomIn size={16} />
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 w-full">
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AvatarUploader;
