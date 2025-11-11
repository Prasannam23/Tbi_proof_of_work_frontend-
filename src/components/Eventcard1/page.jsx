
import React from 'react';

export default function EventCard({ event, onDelete, onEdit }) {
  return (
    <div className="flex flex-col overflow-hidden transition-shadow duration-200 bg-white border border-gray-100 rounded-lg shadow hover:shadow-md">
      {/* Event Image */}
      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="object-cover w-full h-40 sm:h-48 md:h-40"
        />
      )}

      {/* Event Content */}
      <div className="flex flex-col flex-1 p-4">
        <h3 className="mb-1 text-lg font-semibold text-gray-900 truncate">{event.title}</h3>
        <p className="mb-2 text-sm text-gray-600 line-clamp-2">{event.description}</p>
        <div className="mb-4 text-xs text-gray-500">
          {event.date && <span>{new Date(event.date).toLocaleDateString()}</span>}
        </div>
        <div className="flex gap-2 mt-auto">
          <button
            onClick={onEdit}
            className="flex-1 px-2 py-1 text-xs text-white transition bg-blue-500 rounded hover:bg-blue-600"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="flex-1 px-2 py-1 text-xs text-white transition bg-red-500 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
