"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  ArrowRight,
  BookOpen,
  CheckCircle,
  Clock,
  CircleX
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { Card, CardContent } from '@/components/ui/card';

const SchemeCards = () => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const { programs: schemes } = useSelector(state => state.ProgramReducer);

  const filteredSchemes = schemes?.filter(scheme =>
    scheme.schemeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scheme.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleExpand = (id, e) => {
    e.stopPropagation();
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-7xl">
        
        <div className="mb-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 text-4xl font-bold text-gray-900"
          >
            Technology Business Incubator
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Explore and manage government initiatives and programs
          </motion.p>
        </div>

        {/* Search Section */}
        <Card className="mb-10">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full max-w-xl">
                <Search className="absolute w-5 h-5 text-gray-400 -translate-y-1/2 left-3 top-1/2" />
                <Input
                  type="text"
                  placeholder="Search by scheme name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 text-lg transition-all border-gray-200 rounded-full shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                />
              </div>

            </div>
          </CardContent>
        </Card>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredSchemes.map((scheme) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card
                className="group cursor-pointer overflow-hidden  overflow-y-auto transition-all duration-300 hover:shadow-lg h-[70vh]"
                onClick={() => router.push(`/admin/program/${scheme.id}`)}
              >
                
                <div className="relative w-full h-64 overflow-hidden">
                  {scheme.coverImg ? (
                    <img
                      src={scheme.coverImg}
                      alt={scheme.schemeName}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full bg-gradient-to-r from-blue-50 to-indigo-50">
                      <BookOpen className="w-20 h-20 text-blue-200" />
                    </div>
                  )}
                  <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:opacity-100" />
                </div>

                <CardContent className="p-6">

                  <div className="flex items-center gap-2 mb-4">
                    {scheme?.registrationStatus==='open' ? <span className="flex items-center px-3 py-1 text-sm text-green-600 rounded-full bg-green-50">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Registration Open
                    </span>:scheme?.registrationStatus==='closed' ? <span className="flex items-center px-3 py-1 text-sm text-red-600 rounded-full bg-red-50">
                      <CircleX className="w-4 h-4 mr-1" />
                      Registration Closed
                    </span>:<></>}
                 
                   
                   
                  </div>

                  {/* Scheme Title & Description */}
                  <h3 className="mb-3 text-2xl font-semibold text-gray-900">
                    {scheme.schemeName}
                  </h3>
                  <p className={`text-gray-600 ${expandedId === scheme.id ? '' : 'line-clamp-2'}`}>
                    {scheme.description}
                  </p>

                  {scheme.description.length > 150 && (
                    <button
                      onClick={(e) => handleExpand(scheme.id, e)}
                      className="mt-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      {expandedId === scheme.id ? 'Show less' : 'Read more'}
                    </button>
                  )}






                  <div className="flex items-center justify-between mt-6">
                    <span className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      ID: {scheme.id}
                    </span>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 px-4 py-2 text-blue-600 transition-all rounded-full group bg-blue-50 hover:bg-blue-100"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredSchemes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-center"
          >
            <BookOpen className="w-20 h-20 mx-auto text-gray-400" />
            <h3 className="mt-6 text-2xl font-medium text-gray-600">
              No schemes found
            </h3>
            <p className="mt-2 text-gray-500">
              Try adjusting your search terms or filters to find what you're looking for
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
export default SchemeCards;