import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchResourceRequests,
    fetchUnAllocatedOfficeSpaces
} from '@/store/Action/incubationAction';
import { Building2, Clock, MapPin, Users } from 'lucide-react';
import OfficeSpaceAssignModal from '@/components/modals/OfficeSpaceAssignModal';

const OfficeSpaceRequestsPage = () => {
    const dispatch = useDispatch();
    const {
        resourceRequests,
        unallocatedOfficeSpaces,
        loading
    } = useSelector(state => state.IncubationReducer);

    const [officeSpaceRequests, setOfficeSpaceRequests] = useState([]);

    useEffect(() => {
        dispatch(fetchResourceRequests());
        dispatch(fetchUnAllocatedOfficeSpaces());
    }, [dispatch]);

    useEffect(() => {
        // Filter office space requests from all requests
        const officeRequests = (resourceRequests || []).filter(
            request => request.type === 'office_space' && request.status === 'requested'
        );
        setOfficeSpaceRequests(officeRequests);
    }, [resourceRequests]);

    const RequestCard = ({ request }) => (
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <Building2 className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900">
                                {request.startup?.startupName || 'Unknown Startup'}
                            </h3>
                            <p className="text-sm text-gray-500">Office Space Request</p>
                        </div>
                    </div>

                    <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span>Requested: {new Date(request.createdAt).toLocaleDateString()}</span>
                        </div>

                        {request.preferredLocation && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPin className="w-4 h-4" />
                                <span>Preferred Location: {request.preferredLocation}</span>
                            </div>
                        )}

                        {request.requirements && (
                            <div className="text-sm text-gray-600">
                                <span className="font-medium">Requirements:</span> {request.requirements}
                            </div>
                        )}
                    </div>
                </div>

                <div className="ml-4">
                    <OfficeSpaceAssignModal
                        request={request}
                        startupId={request.startupId}
                        trigger={
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                                Assign Space
                            </button>
                        }
                    />
                </div>
            </div>
        </div>
    );

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Office Space Requests</h1>
                <p className="text-gray-600">Manage pending office space allocation requests</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-100 rounded-lg">
                            <Clock className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Pending Requests</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {officeSpaceRequests.length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-lg">
                            <Building2 className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Available Spaces</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {unallocatedOfficeSpaces?.length || 0}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <Users className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total Requests</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {resourceRequests?.filter(r => r.type === 'office_space').length || 0}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Requests List */}
            <div className="bg-gray-50 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Pending Requests</h2>

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
                        <span className="ml-3 text-gray-600">Loading requests...</span>
                    </div>
                ) : officeSpaceRequests.length > 0 ? (
                    <div className="space-y-4">
                        {officeSpaceRequests.map(request => (
                            <RequestCard key={request.id} request={request} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500">No pending office space requests</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OfficeSpaceRequestsPage;
