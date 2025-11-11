import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Check, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { searchFounders, makeFounderMentor } from "@/store/Action/mentorAction";
import { toast } from "react-hot-toast";

const AddFounderToMentorModal = () => {
    const [open, setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedFounder, setSelectedFounder] = useState(null);
    const dispatch = useDispatch();

    // Get founders list from Redux store
    const { searchResults: founders, loading } = useSelector((state) => state.mentorReducer || {});

    // Search for founders when query changes
    useEffect(() => {
        if (searchQuery.trim().length > 0) {
            dispatch(searchFounders(searchQuery));
        }
    }, [searchQuery, dispatch]);

    const handlePromoteToMentor = () => {
        if (selectedFounder) {
            dispatch(makeFounderMentor(selectedFounder.id));
            setOpen(false);
            setSelectedFounder(null);
            setSearchQuery("");
        }
    };

    // Founder item component for reuse
    const FounderItem = ({ founder, selected, onClick }) => (
        <div
            onClick={onClick}
            className="flex items-center gap-3 py-3 cursor-pointer hover:bg-slate-100 rounded-md"
        >
            {founder.avatar ? (
                <img
                    src={founder.avatar}
                    alt={founder.name}
                    className="w-8 h-8 rounded-full object-cover"
                />
            ) : (
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500 text-sm">
                        {founder.name?.charAt(0)?.toUpperCase() || "?"}
                    </span>
                </div>
            )}
            <div className="flex flex-col flex-1">
                <span className="font-medium">{founder.name || "Unnamed"}</span>
                <span className="text-sm text-gray-500">
                    {founder.startup?.startupName || "No startup"}
                </span>
            </div>
            {selected && <Check className="h-4 w-4 text-blue-600 shrink-0" />}
        </div>
    );

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="default" className="bg-[#3b4db4] px-7 rounded-md text-white">
                    Add Founder to Mentor
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-white">
                <DialogHeader>
                    <DialogTitle>Add Founder as Mentor</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4">
                    {selectedFounder && (
                        <div className="border rounded-lg p-2 bg-slate-50">
                            <FounderItem
                                founder={selectedFounder}
                                selected={true}
                                onClick={() => {
                                    setSelectedFounder(null);
                                    setSearchQuery("");
                                }}
                            />
                        </div>
                    )}

                    <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search founders..."
                            className="w-full pl-9 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <ScrollArea className="h-fit max-h-[300px] border rounded-md">
                        <div className="p-2">
                            {loading ? (
                                <div className="p-4 text-center text-gray-500">Searching...</div>
                            ) : founders && founders.length > 0 ? (
                                founders
                                    .filter(
                                        (founder) =>
                                            founder.name &&
                                            founder.id !== selectedFounder?.id &&
                                            !founder.isMentor
                                    )
                                    .map((founder) => (
                                        <FounderItem
                                            key={founder.id}
                                            founder={founder}
                                            selected={false}
                                            onClick={() => {
                                                setSelectedFounder(founder);
                                                setSearchQuery("");
                                            }}
                                        />
                                    ))
                            ) : (
                                <div className="p-4 text-center text-gray-500">
                                    {searchQuery.length > 0
                                        ? "No founders found"
                                        : "Type to search founders"}
                                </div>
                            )}
                        </div>
                    </ScrollArea>

                    <Button
                        onClick={handlePromoteToMentor}
                        disabled={!selectedFounder}
                        variant="default"
                        className="w-full bg-[#3b4db4]"
                    >
                        Promote to Mentor
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AddFounderToMentorModal;