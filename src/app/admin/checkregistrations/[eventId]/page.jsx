'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllEventRegistrations, fetchRegistrationDetails } from '@/store/Action/eventAction';

const CheckRegistrationsPage = () => {
  const params = useParams();
  const eventId = params?.eventId;
  const dispatch = useDispatch();
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { loading, registrations: rawRegistrations, error } = useSelector(
    (state) => state.events
  );

  const { data: detailedData, loading: detailLoading } = useSelector(
    (state) => state.events
  );

  const registrations = Array.isArray(rawRegistrations)
    ? rawRegistrations
    : rawRegistrations?.registrations || [];

  useEffect(() => {
    if (eventId) {
      dispatch(fetchAllEventRegistrations(eventId));
    }
  }, [dispatch, eventId]);

  const openModal = (registration) => {
    const registrationId = registration.id;
    setSelectedRegistration({ id: registrationId, data: registration });

    if (!detailedData?.[registrationId]) {
      dispatch(fetchRegistrationDetails(registrationId));
    }

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Modal component
  const DetailsModal = () => {
    if (!selectedRegistration) return null;

    const registration = selectedRegistration.data;
    const detailData = detailedData?.[selectedRegistration.id];

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="w-full max-w-2xl p-6 mx-4 bg-white rounded-lg shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">
              Registration Details: {registration.name}
            </h3>
            <button
              onClick={closeModal}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2">
            <div className="p-4 rounded-lg bg-gray-50">
              <p className="text-sm text-gray-500">Name</p>
              <p className="text-lg font-medium text-gray-900">{registration.name || 'N/A'}</p>
            </div>
            <div className="p-4 rounded-lg bg-gray-50">
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-lg font-medium text-indigo-600">
                <a href={`mailto:${registration.email}`}>{registration.email}</a>
              </p>
            </div>
            <div className="p-4 rounded-lg bg-gray-50">
              <p className="text-sm text-gray-500">Phone</p>
              <p className="text-lg font-medium text-gray-900">
                {registration.phone ? (
                  <a href={`tel:${registration.phone}`} className="text-indigo-600 hover:text-indigo-900">
                    {registration.phone}
                  </a>
                ) : 'N/A'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-gray-50">
              <p className="text-sm text-gray-500">Registration Date</p>
              <p className="text-lg font-medium text-gray-900">
                {registration.createdAt ? new Date(registration.createdAt).toLocaleString() : 'N/A'}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="mb-4 text-lg font-medium text-gray-800">Responses</h4>

            {detailLoading && !detailData ? (
              <div className="flex justify-center p-8">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 border-2 border-t-2 border-indigo-500 rounded-full animate-spin border-t-transparent"></div>
                  <p className="text-lg font-medium text-indigo-600">Loading responses...</p>
                </div>
              </div>
            ) : detailData?.answers?.length > 0 ? (
              <div className="space-y-4">
                {detailData.answers.map((ans, i) => (
                  <div key={i} className="p-4 border border-gray-200 rounded-lg">
                    <p className="mb-2 text-sm font-medium text-gray-700">Question {i + 1}:</p>
                    <p className="mb-3 text-gray-800">{ans.questionText}</p>
                    <p className="mb-1 text-sm font-medium text-gray-700">Answer:</p>
                    <p className="text-gray-800">{ans.answer || 'No response'}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center rounded-lg bg-gray-50">
                <p className="text-gray-500">No responses available for this registration</p>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              onClick={closeModal}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-gray-50 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">Event Registrations</h1>
        <p className="mb-8 text-sm text-gray-600">
          Viewing all registrations for event ID:{' '}
          <span className="font-medium text-indigo-600">{eventId}</span>
        </p>

        {loading && (
          <div className="flex justify-center p-8 bg-white rounded-lg shadow">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-t-2 border-indigo-500 rounded-full animate-spin border-t-transparent"></div>
              <p className="text-lg font-medium text-indigo-600">Loading registrations...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-6 rounded-lg shadow bg-red-50">
            <div className="flex items-center text-red-800">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-lg font-medium">Error loading registrations</span>
            </div>
            <p className="mt-2 text-sm text-red-700">{error}</p>
          </div>
        )}

        {!loading && !error && registrations.length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-lg shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No registrations found</h3>
            <p className="mt-1 text-sm text-gray-500">There are no registrations for this event yet.</p>
          </div>
        )}

        {!loading && !error && registrations.length > 0 && (
          <div className="overflow-hidden bg-white rounded-lg shadow">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">#</th>
                    <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Phone</th>
                    <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Answers</th>
                    <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {registrations.map((reg, index) => (
                    <tr key={reg._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{index + 1}</td>
                      <td className="px-6 py-4 text-sm text-gray-800">{reg.name || 'N/A'}</td>
                      <td className="px-6 py-4 text-sm text-indigo-600">
                        <a href={`mailto:${reg.email}`}>{reg.email}</a>
                      </td>
                      <td className="px-6 py-4 text-sm text-indigo-600">
                        {reg.phone ? (
                          <a href={`tel:${reg.phone}`}>{reg.phone}</a>
                        ) : (
                          <span className="text-gray-500">N/A</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {reg.answers?.length > 0 ? (
                          <span className="px-2 py-1 text-xs font-medium text-green-800 bg-green-100 rounded-full">
                            {reg.answers.length} Answer{reg.answers.length !== 1 ? 's' : ''}
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs font-medium text-gray-800 bg-gray-100 rounded-full">No answers</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-right">
                        <button
                          onClick={() => openModal(reg)}
                          className="px-3 py-1 text-sm font-medium text-white bg-indigo-600 rounded hover:bg-indigo-700"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {isModalOpen && <DetailsModal />}
      </div>
    </div>
  );
};

export default CheckRegistrationsPage;
