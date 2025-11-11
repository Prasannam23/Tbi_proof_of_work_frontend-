import React from 'react';
import { Building2, Users, Calendar, ArrowUpRight, FileText, Clock, CheckCircle, Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from 'next/navigation';

const RoomCard = ({ selectedRoom }) => {
    const navigate = useRouter();

    if (!selectedRoom) {
        return (
            <Card className="w-full max-w-md bg-gradient-to-br from-blue-50 to-white">
                <CardContent className="flex flex-col items-center justify-center h-64 text-center p-6">
                    <Building2 className="w-12 h-12 text-blue-200 mb-4" />
                    <p className="text-gray-500">Select a room to view details</p>
                </CardContent>
            </Card>
        );
    }

    const isOccupied = selectedRoom.status === 'occupied' && selectedRoom.startup;

    if (!isOccupied) {
        return (
            <Card className="w-full max-w-md bg-gradient-to-br from-green-50 to-white">
                <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">Room {selectedRoom.roomName}</h2>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                            Available
                        </span>
                    </div>
                    <div className="flex flex-col items-center justify-center h-48 text-center space-y-4">
                        <Building2 className="w-16 h-16 text-green-400" />
                        <div>
                            <p className="text-gray-700 font-semibold text-lg">Ready for Allocation</p>
                            <p className="text-sm text-gray-500 mt-2">
                                This space is available for new startups
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <Card className="w-full max-w-md overflow-hidden">
            <div className="relative h-32 bg-gradient-to-r from-[#3b4db4] to-[#6071d2]">
                <div className="absolute -bottom-12 left-6 h-24 w-24 rounded-xl overflow-hidden ring-4 ring-white bg-white">
                    <img
                        src={selectedRoom.startup.startupLogo || '/photo.svg'}
                        alt={selectedRoom.startup.startupName}
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            <CardContent className="pt-16 pb-6 px-6">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            {selectedRoom.startup.startupName}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">Room {selectedRoom.roomName}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {selectedRoom.startup.status}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="space-y-4">
                        <div className="flex items-center text-gray-600">
                            <Users className="w-4 h-4 mr-2 text-blue-500" />
                            <span className="text-sm">Name: {selectedRoom?.startup?.founder?.name}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                            <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                            <span className="text-sm">Created: {formatDate(selectedRoom.startup.createdAt)}</span>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center text-gray-600">
                            <Clock className="w-4 h-4 mr-2 text-blue-500" />
                            <span className="text-sm">Allocated: {formatDate(selectedRoom.updatedAt)}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                            <CheckCircle className="w-4 h-4 mr-2 text-blue-500" />
                            <span className="text-sm">Scheme : {selectedRoom.startup?.scheme?.schemeName}</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3 mb-6">
                    <a
                        href={selectedRoom.startup.conceptNote}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                        <FileText className="w-5 h-5 text-blue-500 mr-3" />
                        <span className="text-sm text-gray-700">View Concept Note</span>
                        <Link className="w-4 h-4 ml-auto text-gray-400" />
                    </a>

                    <a
                        href={selectedRoom.startup.aspectNote}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                        <FileText className="w-5 h-5 text-blue-500 mr-3" />
                        <span className="text-sm text-gray-700">View Aspect Note</span>
                        <Link className="w-4 h-4 ml-auto text-gray-400" />
                    </a>
                </div>

                <Button
                    className="w-full bg-[#3b4db4] hover:bg-blue-700 text-white flex items-center justify-center gap-2 h-12 rounded-lg"
                    onClick={() => navigate.push(`/admin/incubatedStartup/${selectedRoom.startup.id}`)}
                >
                    View Complete Details
                    <ArrowUpRight className="w-5 h-5" />
                </Button>
            </CardContent>
        </Card>
    );
};

export default RoomCard;