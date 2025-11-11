// MentorList.jsx
import React from "react";
import { Linkedin, User, Trash2 } from "lucide-react";
import DeleteModal from "@/modals/deleteModal";
import { deleteMentor } from "@/store/Action/mentorAction";
import { useDispatch } from "react-redux";

const MentorList = ({ mentors, loading, searchTerm }) => {
    const dispatch = useDispatch();

    const handleDeleteMentor = (mentorId) => {
        if (!mentorId) {
            console.error("Mentor ID is undefined");
            return;
        }
        dispatch(deleteMentor(mentorId));
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-900"></div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="overflow-x-auto max-h-[calc(100vh-250px)]">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 sticky top-0 z-10">
                        <tr>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Designation</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">LinkedIn</th>
                            <th scope="col" className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {mentors && mentors.length > 0 ? (
                            mentors.map((mentor) => (
                                <tr key={mentor._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10">
                                                {mentor?.avatar ? (
                                                    <img
                                                        src={mentor.avatar}
                                                        alt={`${mentor.name}'s avatar`}
                                                        className="h-10 w-10 rounded-full object-cover"
                                                        onError={(e) => {
                                                            e.target.onerror = null;
                                                            e.target.src = "/photo.svg";
                                                        }}
                                                    />
                                                ) : (
                                                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                                                        {mentor.name ? (
                                                            <span className="text-blue-900 font-medium">
                                                                {mentor.name.charAt(0).toUpperCase()}
                                                            </span>
                                                        ) : (
                                                            <User size={20} className="text-blue-900" />
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{mentor.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{mentor?.email}</div>
                                        <div className="text-sm text-gray-500">{mentor?.phone}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-50 text-blue-800">
                                            {mentor?.designation}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {mentor?.linkedinURL ? (
                                            <a
                                                href={mentor.linkedinURL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                                            >
                                                <Linkedin size={16} className="mr-1" /> Profile
                                            </a>
                                        ) : (
                                            <span className="text-gray-400">Not available</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <DeleteModal
                                            title="Delete Mentor"
                                            bodyText={`Are you sure you want to delete ${mentor.name}? This action cannot be undone.`}
                                            onRemove={() => handleDeleteMentor(mentor?.id)}
                                            buttonText="Delete"
                                            buttonComponent={
                                                <button className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                                                    <Trash2 className="h-4 w-4 mr-2" />
                                                    Delete
                                                </button>
                                            }
                                        />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-16 text-center">
                                    <div className="flex flex-col items-center justify-center text-gray-500">
                                        <User size={32} className="mb-2 text-gray-400" />
                                        <p className="text-gray-500">
                                            {searchTerm ? 'No mentors match your search criteria' : 'No mentors found. Add your first mentor!'}
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MentorList;