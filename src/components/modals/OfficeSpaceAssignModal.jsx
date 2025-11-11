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
import { Check, Search, Building2, MapPin, Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
    allocateOfficeSpace,
    fetchUnAllocatedOfficeSpaces,
    rejectResourceRequest
} from "@/store/Action/incubationAction";

const OfficeSpaceAssignModal = ({ request, trigger, startupId }) => {
    const [open, setOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [selectedOfficeSpace, setSelectedOfficeSpace] = useState(null);

    const { unallocatedOfficeSpaces, loading } = useSelector((state) => state.IncubationReducer);
    const dispatch = useDispatch();

    useEffect(() => {
        if (open) {
            dispatch(fetchUnAllocatedOfficeSpaces());
        }
    }, [open, dispatch]);

    const handleAssign = () => {
        if (selectedOfficeSpace) {
            // Allocate the selected office space to the startup
            dispatch(allocateOfficeSpace(selectedOfficeSpace.id, startupId));
            setOpen(false);
            setSelectedOfficeSpace(null);
            setInputValue("");
        }
    };

    const handleReject = () => {
        dispatch(rejectResourceRequest(request.id, startupId));
        setOpen(false);
        setSelectedOfficeSpace(null);
        setInputValue("");
    };

    const OfficeSpaceItem = ({ officeSpace, selected, onClick, isPreferred = false }) => (
        <div
            onClick={onClick}
            className={`flex items-center gap-3 px-3 py-4 rounded-lg cursor-pointer transition-all duration-200 border ${selected
                    ? 'bg-blue-50 border-blue-200'
                    : 'hover:bg-gray-50 border-gray-100'
                } ${isPreferred ? 'ring-2 ring-green-200 bg-green-50' : ''}`}
        >
            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                <Building2 className="w-5 h-5 text-blue-600" />
            </div>

            <div className="flex flex-col flex-1">
                <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">{officeSpace.roomName}</span>
                    {isPreferred && (
                        <div className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                            <Star className="w-3 h-3" />
                            Preferred
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {officeSpace.location || 'Location not specified'}
                    </span>
                    <span>Capacity: {officeSpace.capacity || 'N/A'}</span>
                    <span className="capitalize">Type: {officeSpace.type || 'Standard'}</span>
                </div>
            </div>

            {selected && <Check className="w-5 h-5 text-blue-600 shrink-0" />}
        </div>
    );

    // Filter office spaces based on search and separate preferred ones
    const filteredSpaces = (unallocatedOfficeSpaces || []).filter(space =>
        space.roomName.toLowerCase().includes(inputValue.toLowerCase()) ||
        (space.location && space.location.toLowerCase().includes(inputValue.toLowerCase()))
    );

    // Check if request has preferred office spaces
    const preferredSpaces = filteredSpaces.filter(space =>
        request.preferredOfficeSpaces?.includes(space.id)
    );

    const otherSpaces = filteredSpaces.filter(space =>
        !request.preferredOfficeSpaces?.includes(space.id)
    );

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className="bg-white sm:max-w-2xl max-h-[80vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-blue-600" />
                        Assign Office Space
                    </DialogTitle>
                    <p className="text-sm text-gray-600">
                        Office space request from <span className="font-medium">{request.startup?.startupName}</span>
                    </p>
                </DialogHeader>

                <div className="flex flex-col gap-4 flex-1 min-h-0">
                    {/* Request Details */}
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">Request Details</h4>
                        <div className="text-sm text-gray-600 space-y-1">
                            <p><span className="font-medium">Requested:</span> {new Date(request.createdAt).toLocaleDateString()}</p>
                            {request.requirements && (
                                <p><span className="font-medium">Requirements:</span> {request.requirements}</p>
                            )}
                            {request.preferredLocation && (
                                <p><span className="font-medium">Preferred Location:</span> {request.preferredLocation}</p>
                            )}
                        </div>
                    </div>

                    {/* Selected Office Space */}
                    {selectedOfficeSpace && (
                        <div className="p-3 border-2 border-blue-200 rounded-lg bg-blue-50">
                            <h4 className="text-sm font-medium text-blue-900 mb-2">Selected Office Space</h4>
                            <OfficeSpaceItem
                                officeSpace={selectedOfficeSpace}
                                selected={true}
                                onClick={() => {
                                    setSelectedOfficeSpace(null);
                                    setInputValue("");
                                }}
                            />
                        </div>
                    )}

                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute w-4 h-4 text-gray-400 left-3 top-3" />
                        <input
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Search office spaces..."
                            className="w-full py-2 pr-4 border rounded-md pl-9 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Office Spaces List */}
                    <ScrollArea className="flex-1 border rounded-md">
                        <div className="p-3 space-y-4">
                            {loading ? (
                                <div className="flex items-center justify-center py-8">
                                    <div className="animate-spin w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                                    <span className="ml-2 text-gray-600">Loading office spaces...</span>
                                </div>
                            ) : (
                                <>
                                    {/* Preferred Spaces */}
                                    {preferredSpaces.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-medium text-green-700 mb-3 flex items-center gap-2">
                                                <Star className="w-4 h-4" />
                                                Preferred Spaces
                                            </h4>
                                            <div className="space-y-2">
                                                {preferredSpaces
                                                    .filter(space => space.id !== selectedOfficeSpace?.id)
                                                    .map((space) => (
                                                        <OfficeSpaceItem
                                                            key={space.id}
                                                            officeSpace={space}
                                                            selected={false}
                                                            isPreferred={true}
                                                            onClick={() => {
                                                                setSelectedOfficeSpace(space);
                                                                setInputValue("");
                                                            }}
                                                        />
                                                    ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Other Available Spaces */}
                                    {otherSpaces.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-700 mb-3">
                                                Other Available Spaces
                                            </h4>
                                            <div className="space-y-2">
                                                {otherSpaces
                                                    .filter(space => space.id !== selectedOfficeSpace?.id)
                                                    .map((space) => (
                                                        <OfficeSpaceItem
                                                            key={space.id}
                                                            officeSpace={space}
                                                            selected={false}
                                                            onClick={() => {
                                                                setSelectedOfficeSpace(space);
                                                                setInputValue("");
                                                            }}
                                                        />
                                                    ))}
                                            </div>
                                        </div>
                                    )}

                                    {filteredSpaces.length === 0 && !loading && (
                                        <div className="text-center py-8">
                                            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                            <p className="text-gray-500">No office spaces available</p>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </ScrollArea>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t">
                        <Button
                            onClick={handleReject}
                            variant="outline"
                            className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                        >
                            Reject Request
                        </Button>
                        <Button
                            onClick={handleAssign}
                            disabled={!selectedOfficeSpace}
                            className="flex-1 bg-[#3b4db4] text-white hover:bg-[#2a3985]"
                        >
                            Assign Office Space
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default OfficeSpaceAssignModal;
