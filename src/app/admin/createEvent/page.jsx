'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EventCard from '@/components/EventCard/page';
import { addEvent, deleteEvent, fetchEvents } from '@/store/Action/eventAction';
import EventModal from '@/modals/EventModal';
import { Button } from '@/components/ui/button';
import Spinner from '@/components/component/spinner';

export default function AdminPage() {
  const dispatch = useDispatch();

  const { loading, error, eventData: data } = useSelector(state => state.events);
  const [eventData, setEventData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalCase, setModalCase] = useState('create');
  const [event, setEvent] = useState({});

  const handleModalCase = event => {
    setEvent(event);
    setModalCase('edit');
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteEvent(id));
      await dispatch(fetchEvents());
    } catch (error) {
      console.error("Error deleting or fetching events:", error);
    }
  };

  useEffect(() => {
    if (showModal === false) {
      dispatch(fetchEvents());
    }
  }, [showModal, dispatch]);

  useEffect(() => {
    setEventData(data || []);
  }, [data]);

  return (
   
    <div className="p-3 m-3 border border-gray-300 rounded-lg bg-gray-50 sm:p-4 sm:m-8 lg:p-4 lg:m-4">
      <div className="flex flex-col w-full bg-gray-50">
        
        <header className="bg-white shadow-sm">
          <div className="container px-4 py-4 mx-auto max-w-7xl xs:px-6 sm:px-8 sm:py-6 md:py-8">
            <h1 className="text-xl font-bold text-gray-900 xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
              Event Management Dashboard
            </h1>
          </div>
        </header>

        
        <main className="container flex-1 w-full px-4 py-4 mx-auto max-w-7xl xs:px-6 sm:px-8 sm:py-6 md:py-8 lg:py-10">
          
          <div className="flex flex-col items-start justify-between w-full gap-3 mb-6 xs:gap-4 sm:flex-row sm:items-center sm:mb-8 md:mb-10">
            <h2 className="text-lg font-semibold text-gray-800 xs:text-xl sm:text-2xl md:text-3xl">
              All Events
            </h2>
            <Button
              className="w-full px-4 py-2 text-sm font-medium text-white transition-all duration-200 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 xs:px-6 xs:py-3 sm:w-auto sm:text-base md:px-8 md:py-4 md:text-lg"
              onClick={() => {
                setEvent({});
                setModalCase('create');
                setShowModal(true);
              }}
            >
              <span className="flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 mr-2 xs:w-5 xs:h-5 md:w-6 md:h-6"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Create Event
              </span>
            </Button>
          </div>

          
          <div className="w-full p-4 rounded-lg shadow-sm xs:p-6 sm:p-8 md:p-10">
            
            {loading && (
              <div className="flex justify-center py-12 xs:py-16 sm:py-20">
                <Spinner />
              </div>
            )}

            
            {!loading && eventData?.length === 0 && (
              <div className="py-12 text-center xs:py-16 sm:py-20">
                <div className="flex flex-col items-center justify-center space-y-4 ">
                  <svg
                    className="w-16 h-16 text-gray-400 xs:w-20 xs:h-20 sm:w-24 sm:h-24"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4m-6 0h6m-6 0V3m6 4v10a2 2 0 01-2 2H10a2 2 0 01-2-2V7"
                    />
                  </svg>
                  <p className="text-base text-gray-500 xs:text-lg sm:text-xl">
                    No events available.
                  </p>
                  <p className="text-sm text-gray-400 xs:text-base">
                    Create your first event to get started!
                  </p>
                </div>
              </div>
            )}

            
            {!loading && eventData?.length > 0 && (
              <div className="grid w-full gap-4  xs:gap-6 sm:gap-8 md:gap-8 lg:gap-10 auto-rows-fr place-items-center grid-cols-1 min-[500px]:grid-cols-1 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-3 min-[1400px]:grid-cols-3 min-[1700px]:grid-cols-4">
                {eventData?.map(event => (
                  <div key={event.id} className="w-full max-w-sm mx-auto ">
                    <EventCard
                      event={event}
                      eventId={event.id}
                      onDelete={() => handleDelete(event.id)}
                      onEdit={() => handleModalCase(event)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="mt-8 xs:mt-10 sm:mt-12 md:mt-16">
            <div className="text-center">
              <p className="text-sm text-gray-500 xs:text-base">
                {eventData?.length > 0 && (
                  <>
                    Showing {eventData.length} event{eventData.length !== 1 ? 's' : ''}
                  </>
                )}
              </p>
            </div>
          </div>
        </main>

        
        {showModal && (
          <EventModal
            setShowModal={setShowModal}
            modalCase={modalCase}
            event={event}
          />
        )}
      </div>
    </div>
  );
}
