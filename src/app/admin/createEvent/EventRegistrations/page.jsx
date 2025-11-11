"use client"
import React, { useState } from "react";
import { Search, Users, Phone, Briefcase, Hash, Download, Filter } from "lucide-react";

const registrations = [
  { id: "U001", name: "Alice Johnson", position: "Manager", number: "+91-9876543210", email: "alice@company.com", registeredAt: "2024-01-15" },
  { id: "U002", name: "Bob Smith", position: "Developer", number: "+91-9123456789", email: "bob@company.com", registeredAt: "2024-01-14" },
  { id: "U003", name: "Charlie Lee", position: "Designer", number: "+91-9988776655", email: "charlie@company.com", registeredAt: "2024-01-13" },
  { id: "U004", name: "Diana Prince", position: "Product Manager", number: "+91-9876543211", email: "diana@company.com", registeredAt: "2024-01-12" },
  { id: "U005", name: "Edward Norton", position: "Lead Developer", number: "+91-9123456790", email: "edward@company.com", registeredAt: "2024-01-11" },
];

const EventRegistrationPage = ({ eventName = "Tech Conference 2024", registrationsList = registrations }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("table"); // table or cards
  const [selectedRegistrations, setSelectedRegistrations] = useState([]);

  const filteredRegistrations = registrationsList.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSelection = (id) => {
    setSelectedRegistrations(prev =>
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedRegistrations(
      selectedRegistrations.length === filteredRegistrations.length 
        ? [] 
        : filteredRegistrations.map(user => user.id)
    );
  };

  const RegistrationCard = ({ user, index }) => (
    <div className="relative p-6 overflow-hidden transition-all duration-300 transform bg-white border border-gray-100 shadow-sm group rounded-xl hover:shadow-xl hover:border-blue-200 hover:-translate-y-1">
      <div className="absolute top-0 right-0 w-20 h-20 -mt-10 -mr-10 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10"></div>
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 text-lg font-bold text-white bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
              <p className="flex items-center text-sm text-gray-500">
                <Hash className="w-3 h-3 mr-1" />
                {user.id}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              #{index + 1}
            </span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center text-gray-600">
            <Briefcase className="w-4 h-4 mr-3 text-gray-400" />
            <span className="text-sm">{user.position}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Phone className="w-4 h-4 mr-3 text-gray-400" />
            <span className="font-mono text-sm">{user.number}</span>
          </div>
          {user.email && (
            <div className="flex items-center text-gray-600">
              <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">{user.email}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <h1 className="text-3xl font-bold text-transparent sm:text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                {eventName}
              </h1>
              <p className="flex items-center mt-2 text-gray-600">
                <Users className="w-4 h-4 mr-2" />
                <span className="font-semibold text-blue-600">{filteredRegistrations.length}</span>
                <span className="ml-1">registered participants</span>
              </p>
            </div>
            
            <div className="flex flex-col gap-3 sm:flex-row">
              <button 
                onClick={() => setViewMode(viewMode === 'table' ? 'cards' : 'table')}
                className="flex items-center justify-center px-4 py-2 space-x-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                <Filter className="w-4 h-4" />
                <span>{viewMode === 'table' ? 'Card View' : 'Table View'}</span>
              </button>
              <button className="flex items-center justify-center px-4 py-2 space-x-2 transition-colors bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search and Controls */}
      <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="p-6 mb-6 bg-white border border-gray-100 shadow-sm rounded-xl">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
              <input
                type="text"
                placeholder="Search by name, position, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-3 pl-10 pr-4 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={selectAll}
                className="px-4 py-3 text-gray-700 transition-colors bg-gray-100 rounded-lg hover:bg-gray-200 whitespace-nowrap"
              >
                {selectedRegistrations.length === filteredRegistrations.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>
          </div>
          
          {selectedRegistrations.length > 0 && (
            <div className="p-3 mt-4 rounded-lg bg-blue-50">
              <p className="text-sm text-blue-800">
                {selectedRegistrations.length} participant{selectedRegistrations.length !== 1 ? 's' : ''} selected
              </p>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-xl">
          {filteredRegistrations.length === 0 ? (
            <div className="py-12 text-center">
              <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="mb-2 text-lg font-medium text-gray-900">No registrations found</h3>
              <p className="text-gray-500">
                {searchTerm ? 'Try adjusting your search terms.' : 'No one has registered yet.'}
              </p>
            </div>
          ) : viewMode === 'cards' ? (
            <div className="p-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredRegistrations.map((user, index) => (
                  <RegistrationCard key={user.id} user={user} index={index} />
                ))}
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left">
                      <input
                        type="checkbox"
                        checked={selectedRegistrations.length === filteredRegistrations.length}
                        onChange={selectAll}
                        className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">#</th>
                    <th className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Participant</th>
                    <th className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">ID</th>
                    <th className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Position</th>
                    <th className="px-6 py-4 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Contact</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredRegistrations.map((user, index) => (
                    <tr
                      key={user.id}
                      className={`hover:bg-blue-50 transition-colors ${
                        selectedRegistrations.includes(user.id) ? 'bg-blue-50' : ''
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={selectedRegistrations.includes(user.id)}
                          onChange={() => toggleSelection(user.id)}
                          className="text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center w-10 h-10 mr-3 text-sm font-bold text-white rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            {user.email && (
                              <div className="text-sm text-gray-500">{user.email}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-sm text-gray-500 whitespace-nowrap">
                        {user.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {user.position}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono text-sm text-gray-500 whitespace-nowrap">
                        {user.number}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventRegistrationPage;