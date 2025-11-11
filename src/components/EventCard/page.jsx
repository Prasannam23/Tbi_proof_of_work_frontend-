import { Calendar, Clock, MapPin, Monitor, Users, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const EventCard = ({ 
  event,
  onEdit,
  onViewRegistrations,
  onDelete
}) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getDateRange = () => {
    if (!event?.eventStartDate) return '';
    if (event?.eventStartDate === event?.eventEndDate) {
      return formatDate(event?.eventStartDate);
    }
    return `${formatDate(event?.eventStartDate)} - ${formatDate(event?.eventEndDate)}`;
  };

  const getTimeRange = () => {
    if (!event?.eventStartTime || !event?.eventEndTime) return '';
    return `${formatTime(event?.eventStartTime)} - ${formatTime(event?.eventEndTime)}`;
  };

  return (
    <div className="relative w-full max-w-[320px] mx-auto overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-xl hover:scale-105">
      
      <div className="relative h-36 bg-gradient-to-br from-blue-500 to-purple-600">
        {event?.coverImage ? (
          <img
            src={typeof event?.coverImage === 'string' ? event?.coverImage : URL.createObjectURL(event?.coverImage)}
            alt={event?.eventName}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            <div className="text-center text-white">
              <Calendar size={28} className="mx-auto mb-2 opacity-70" />
              <p className="text-base font-semibold opacity-90">Event Image</p>
            </div>
          </div>
        )}
        <div className="absolute top-2 left-2">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            event?.isEventOnline 
              ? 'bg-green-500 text-white' 
              : 'bg-blue-500 text-white'
          }`}>
            {event?.isEventOnline ? (
              <div className="flex items-center gap-1">
                <Monitor size={10} />
                Online
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <MapPin size={10} />
                In-person
              </div>
            )}
          </div>
        </div>
        <button
          onClick={onDelete}
          className="absolute z-10 p-1 text-white transition-all duration-200 bg-red-500 rounded-full shadow-lg top-2 right-2 hover:bg-red-600 hover:scale-110"
          aria-label="Delete event"
        >
          <Trash2 size={12} />
        </button>
      </div>

      <div className="p-3">
        <div className="mb-2">
          <span className="inline-block px-2 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded-full">
            {event?.eventType || 'Event'}
          </span>
        </div>
        <h3 className="mb-2 text-base font-bold text-gray-900 line-clamp-2">
          {event?.eventName || 'Untitled Event'}
        </h3>

        <div className="mb-3 space-y-1 text-xs text-gray-600">
          {event?.eventStartDate && (
            <div className="flex items-center gap-2">
              <Calendar size={12} className="text-gray-400" />
              <span>{getDateRange()}</span>
            </div>
          )}

          {(event?.eventStartTime || event?.eventEndTime) && (
            <div className="flex items-center gap-2">
              <Clock size={12} className="text-gray-400" />
              <span>{getTimeRange()}</span>
            </div>
          )}

          {event?.eventVenue && (
            <div className="flex items-center gap-2">
              {event?.isEventOnline ? (
                <Monitor size={12} className="text-gray-400" />
              ) : (
                <MapPin size={12} className="text-gray-400" />
              )}
              <span className="truncate">{event?.eventVenue}</span>
            </div>
          )}

          {event?.isRegistrationRequired && (
            <div className="flex items-center gap-2">
              <Users size={12} className="text-gray-400" />
              <span>Registration Required</span>
            </div>
          )}
        </div>

        {event?.eventDescription && (
          <p className="mb-3 text-xs text-gray-600 line-clamp-3">
            {event?.eventDescription}
          </p>
        )}

        <div className="flex flex-col gap-2">
          <Button
            onClick={onEdit}
            variant="outline"
            className="flex items-center justify-center flex-1 gap-2 text-xs transition-all duration-200 hover:scale-105"
          >
            <Edit size={12} />
            Edit Event
          </Button>

          {event?.isRegistrationRequired && <Button
            onClick={onViewRegistrations}
            className="flex items-center justify-center flex-1 gap-2 text-xs transition-all duration-200 bg-blue-600 hover:bg-blue-700 hover:scale-105"
          >
            <Users size={12} />
            View Registrations
          </Button>}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
