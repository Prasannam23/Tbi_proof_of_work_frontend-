// MentorManagement.jsx
"use client"
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Search } from "lucide-react";
import { fetchAllMentors, searchFounders } from "@/store/Action/mentorAction";
import MentorList from "./addMentor/mentorList";
import AddMentorPopover from "./addMentor/addMentorComponent";
import AddFounderToMentorModal from "./addMentor/promoteFounderModal";

const Page = () => {
    const dispatch = useDispatch();
    const [searchTerm, setSearchTerm] = useState("");

    const { mentors, loading } = useSelector((state) => state.mentorReducer);

    useEffect(() => {
        dispatch(searchFounders(""))
        dispatch(fetchAllMentors());
    }, [dispatch]);

    const filteredMentors = mentors?.filter(mentor =>
        mentor?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor?.designation?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen p-2 bg-gray-50 sm:p-4 lg:p-6">
            <div className="mx-auto max-w-7xl">
                {/* Header Section */}
                <div className="p-4 mb-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 sm:mb-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex-1">
                            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl lg:text-3xl">
                                Mentor Management
                            </h1>
                            <p className="mt-1 text-sm text-gray-600 sm:text-base">
                                Manage all mentors in the system
                            </p>
                        </div>
                        
                        <div className="flex flex-col w-full gap-2 sm:flex-row sm:gap-3 sm:w-auto">
                            <AddMentorPopover />
                            <AddFounderToMentorModal />
                        </div>
                    </div>
                </div>

                <div className="p-4 mb-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 sm:mb-6">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <Search className="w-4 h-4 text-gray-400 sm:h-5 sm:w-5" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search mentors by name, email, or designation..."
                            className="w-full py-2 pl-10 pr-4 text-sm border border-gray-300 rounded-lg sm:py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-base"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                    <div className="p-4 sm:p-6">
                        <MentorList 
                            mentors={filteredMentors} 
                            loading={loading}
                            searchTerm={searchTerm}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;