"use client"
import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import AvatarEditor from "react-avatar-editor";
import { User, Briefcase, Linkedin, Mail, Phone, Plus, Loader, X, Camera, ZoomIn, ZoomOut } from "lucide-react";
import { addMentor } from "@/store/Action/mentorAction";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogOverlay,
} from "@/components/ui/dialog";

const AddMentorModal = () => {
    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.mentorReducer);
    const [isOpen, setIsOpen] = useState(false);

    // Avatar editor state
    const fileInputRef = useRef(null);
    const editorRef = useRef(null);
    const [avatarImage, setAvatarImage] = useState(null);
    const [avatarScale, setAvatarScale] = useState(1);
    const [isEditingAvatar, setIsEditingAvatar] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        linkedinURL: "",
        designation: "",
        avatar: null, // Store the avatar file here
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleAvatarUpload = (e) => {
        if (!e.target.files.length) return;
        const file = e.target.files[0];
        setAvatarImage(file);
        setIsEditingAvatar(true);
        e.target.value = "";
    };

    const cancelAvatarEdit = () => {
        setIsEditingAvatar(false);
        // Don't reset the preview if we already have one
        if (!avatarPreview) {
            setAvatarImage(null);
        }
    };

    const saveAvatar = () => {
        if (!editorRef.current) return;

        const canvas = editorRef.current.getImageScaledToCanvas();

        // Set preview
        setAvatarPreview(canvas.toDataURL());

        // Convert to blob for submission
        canvas.toBlob((blob) => {
            if (blob) {
                const file = new File([blob], "mentor-avatar.png", { type: "image/png" });
                setFormData(prev => ({ ...prev, avatar: file }));
            }
        }, "image/png");

        setIsEditingAvatar(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Create form data object to send to backend
        const mentorFormData = new FormData();

        // Append all text fields
        Object.entries(formData).forEach(([key, value]) => {
            if (value !== null && value !== "") {
                mentorFormData.append(key, value);
            }
        });

        await dispatch(addMentor(mentorFormData));
        resetForm();
        setIsOpen(false);
    };

    const resetForm = () => {
        setFormData({
            name: "",
            email: "",
            phone: "",
            linkedinURL: "",
            designation: "",
            avatar: null,
        });
        setAvatarImage(null);
        setAvatarPreview(null);
        setAvatarScale(1);
    };

    return (
        <>
            {/* Trigger Button */}
            <Button
                onClick={() => setIsOpen(true)}
                className="flex items-center px-3 py-2 text-sm font-medium text-white transition-all duration-300 bg-blue-900 rounded-lg shadow-md sm:px-4 sm:py-2 lg:px-6 lg:py-2 sm:text-base hover:bg-blue-800 hover:shadow-lg"
            >
                <Plus size={16} className="mr-1 sm:mr-2" strokeWidth={2.5} />
                <span className="hidden sm:inline">Add New Mentor</span>
                <span className="sm:hidden">Add Mentor</span>
            </Button>

            {/* Main Modal */}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogOverlay className="bg-black/50 backdrop-blur-sm" />
                <DialogContent className="w-[95vw] sm:w-[90vw] md:w-[85vw] lg:w-[700px] xl:w-[700px] max-w-[700px] max-h-[90vh] sm:max-h-[95vh] p-0 rounded-xl shadow-2xl border-0 bg-white fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 rounded-md sm:px-6 sm:py-4 lg:py-5 bg-gradient-to-r from-blue-900 to-blue-800">
                        <DialogTitle className="text-lg font-bold text-white sm:text-xl lg:text-2xl">Add New Mentor</DialogTitle>
                    </div>

                    <div className="max-h-[calc(90vh-60px)] sm:max-h-[calc(95vh-80px)] overflow-y-auto">
                        <form onSubmit={handleSubmit} className="p-4 space-y-4 bg-white sm:p-6 lg:p-8 sm:space-y-6">
                            {/* Avatar Upload Section */}
                            <div className="flex flex-col items-center mb-4 sm:mb-6 lg:mb-8">
                                <label className="block mb-2 text-base font-medium text-gray-800 sm:mb-3 sm:text-lg">
                                    Profile Picture
                                </label>
                                <div className="relative">
                                    <div className="w-24 h-24 overflow-hidden transition-all duration-300 border-4 border-gray-100 rounded-full shadow-md sm:w-32 sm:h-32 lg:w-40 lg:h-40 bg-gray-50 hover:shadow-lg">
                                        {avatarPreview ? (
                                            <img
                                                src={avatarPreview}
                                                alt="Avatar Preview"
                                                className="object-cover w-full h-full"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center w-full h-full bg-gray-100">
                                                <User size={32} className="text-gray-400 sm:hidden" strokeWidth={1.5} />
                                                <User size={40} className="hidden text-gray-400 sm:block lg:hidden" strokeWidth={1.5} />
                                                <User size={56} className="hidden text-gray-400 lg:block" strokeWidth={1.5} />
                                            </div>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="absolute p-2 sm:p-2.5 lg:p-3 text-white transition-all duration-300 bg-blue-600 rounded-full shadow-lg bottom-1 right-1 sm:bottom-2 sm:right-2 hover:bg-blue-700 hover:shadow-xl"
                                    >
                                        <Camera size={14} className="sm:hidden" strokeWidth={2} />
                                        <Camera size={16} className="hidden sm:block lg:hidden" strokeWidth={2} />
                                        <Camera size={20} className="hidden lg:block" strokeWidth={2} />
                                    </button>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleAvatarUpload}
                                        accept="image/*"
                                        className="hidden"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                                {/* Name Field */}
                                <div className="sm:col-span-2 lg:col-span-1">
                                    <label className="block mb-2 text-sm font-medium text-gray-800 sm:text-base">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none sm:pl-4">
                                            <User size={18} className="text-blue-600 sm:hidden" strokeWidth={2} />
                                            <User size={20} className="hidden text-blue-600 sm:block" strokeWidth={2} />
                                        </div>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="block w-full p-3 pl-10 text-sm transition-all duration-200 border border-gray-300 rounded-lg shadow-sm sm:p-4 sm:pl-12 sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div className="sm:col-span-2 lg:col-span-1">
                                    <label className="block mb-2 text-sm font-medium text-gray-800 sm:text-base">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none sm:pl-4">
                                            <Mail size={18} className="text-blue-600 sm:hidden" strokeWidth={2} />
                                            <Mail size={20} className="hidden text-blue-600 sm:block" strokeWidth={2} />
                                        </div>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="block w-full p-3 pl-10 text-sm transition-all duration-200 border border-gray-300 rounded-lg shadow-sm sm:p-4 sm:pl-12 sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            placeholder="mentor@example.com"
                                        />
                                    </div>
                                </div>

                                {/* Phone Field */}
                                <div className="sm:col-span-2 lg:col-span-1">
                                    <label className="block mb-2 text-sm font-medium text-gray-800 sm:text-base">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none sm:pl-4">
                                            <Phone size={18} className="text-blue-600 sm:hidden" strokeWidth={2} />
                                            <Phone size={20} className="hidden text-blue-600 sm:block" strokeWidth={2} />
                                        </div>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="block w-full p-3 pl-10 text-sm transition-all duration-200 border border-gray-300 rounded-lg shadow-sm sm:p-4 sm:pl-12 sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            placeholder="+1 (555) 123-4567"
                                        />
                                    </div>
                                </div>

                                {/* Designation Field */}
                                <div className="sm:col-span-2 lg:col-span-1">
                                    <label className="block mb-2 text-sm font-medium text-gray-800 sm:text-base">
                                        Designation
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none sm:pl-4">
                                            <Briefcase size={18} className="text-blue-600 sm:hidden" strokeWidth={2} />
                                            <Briefcase size={20} className="hidden text-blue-600 sm:block" strokeWidth={2} />
                                        </div>
                                        <input
                                            type="text"
                                            name="designation"
                                            value={formData.designation}
                                            onChange={handleChange}
                                            required
                                            className="block w-full p-3 pl-10 text-sm transition-all duration-200 border border-gray-300 rounded-lg shadow-sm sm:p-4 sm:pl-12 sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            placeholder="Senior Software Engineer"
                                        />
                                    </div>
                                </div>

                                {/* LinkedIn URL Field - Full Width */}
                                <div className="sm:col-span-2">
                                    <label className="block mb-2 text-sm font-medium text-gray-800 sm:text-base">
                                        LinkedIn Profile
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none sm:pl-4">
                                            <Linkedin size={18} className="text-blue-600 sm:hidden" strokeWidth={2} />
                                            <Linkedin size={20} className="hidden text-blue-600 sm:block" strokeWidth={2} />
                                        </div>
                                        <input
                                            type="url"
                                            name="linkedinURL"
                                            value={formData.linkedinURL}
                                            onChange={handleChange}
                                            required
                                            className="block w-full p-3 pl-10 text-sm transition-all duration-200 border border-gray-300 rounded-lg shadow-sm sm:p-4 sm:pl-12 sm:text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            placeholder="https://linkedin.com/in/username"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="flex flex-col justify-end gap-3 mt-6 sm:flex-row sm:gap-4 sm:mt-8 lg:mt-10">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => { setIsOpen(false); resetForm(); }}
                                    className="w-full px-4 py-3 text-sm font-medium transition-all duration-200 border-2 border-gray-300 rounded-lg sm:w-auto sm:px-6 sm:text-base hover:bg-gray-50"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full px-6 py-3 text-sm font-medium text-white transition-all duration-300 rounded-lg shadow-md sm:w-auto sm:px-8 sm:text-base bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 hover:shadow-lg"
                                >
                                    {loading ? (
                                        <>
                                            <Loader size={18} className="mr-2 sm:mr-3 animate-spin" />
                                            Adding...
                                        </>
                                    ) : (
                                        "Add Mentor"
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Avatar Editor Modal */}
            <Dialog open={isEditingAvatar} onOpenChange={setIsEditingAvatar}>
                <DialogOverlay className="bg-black/50 backdrop-blur-sm" />
                <DialogContent className="w-[95vw] sm:w-[90vw] md:w-[500px] lg:w-[500px] max-w-[500px] max-h-[90vh] sm:max-h-[95vh] p-0 transform -translate-x-1/2 -translate-y-1/2 bg-white border-0 shadow-2xl rounded-xl top-1/2 left-1/2 overflow-hidden">
                    <DialogHeader className="px-4 py-3 sm:px-6 sm:py-4 bg-gradient-to-r from-blue-900 to-blue-800 rounded-t-xl">
                        <DialogTitle className="text-lg font-bold text-white sm:text-xl">Edit Profile Picture</DialogTitle>
                    </DialogHeader>
                    <div className="max-h-[calc(90vh-60px)] sm:max-h-[calc(95vh-80px)] overflow-y-auto">
                        <div className="flex flex-col items-center p-4 space-y-4 sm:p-6 sm:space-y-6 lg:space-y-8">
                            <div className="p-3 shadow-inner sm:p-4 lg:p-5 bg-gray-50 rounded-xl">
                                <AvatarEditor
                                    ref={editorRef}
                                    image={avatarImage}
                                    width={200}
                                    height={200}
                                    borderRadius={100}
                                    scale={avatarScale}
                                    border={20}
                                    className="shadow-md rounded-xl sm:w-[240px] sm:h-[240px] lg:w-[240px] lg:h-[240px]"
                                />
                            </div>

                            {/* Zoom Controls */}
                            <div className="flex items-center w-full p-3 space-x-3 rounded-lg sm:p-4 sm:space-x-4 bg-gray-50">
                                <button
                                    onClick={() => setAvatarScale(Math.max(1, avatarScale - 0.1))}
                                    className="flex-shrink-0 p-2 text-blue-700 transition-all duration-200 bg-white rounded-full shadow-sm hover:text-blue-900"
                                    type="button"
                                >
                                    <ZoomOut size={16} className="sm:hidden" strokeWidth={2.5} />
                                    <ZoomOut size={18} className="hidden sm:block" strokeWidth={2.5} />
                                </button>
                                <input
                                    type="range"
                                    min="1"
                                    max="3"
                                    step="0.1"
                                    value={avatarScale}
                                    onChange={(e) => setAvatarScale(Number(e.target.value))}
                                    className="flex-1 w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-700"
                                />
                                <button
                                    onClick={() => setAvatarScale(Math.min(3, avatarScale + 0.1))}
                                    className="flex-shrink-0 p-2 text-blue-700 transition-all duration-200 bg-white rounded-full shadow-sm hover:text-blue-900"
                                    type="button"
                                >
                                    <ZoomIn size={16} className="sm:hidden" strokeWidth={2.5} />
                                    <ZoomIn size={18} className="hidden sm:block" strokeWidth={2.5} />
                                </button>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col w-full mt-4 space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={cancelAvatarEdit}
                                    className="w-full px-4 py-3 text-sm font-medium transition-all duration-200 border-2 border-gray-300 rounded-lg sm:flex-1 sm:px-6 sm:text-base hover:bg-gray-50"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="button"
                                    onClick={saveAvatar}
                                    className="w-full px-4 py-3 text-sm font-medium text-white transition-all duration-300 rounded-lg shadow-md sm:flex-1 sm:px-6 sm:text-base bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 hover:shadow-lg"
                                >
                                    Apply Changes
                                </Button>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default AddMentorModal;