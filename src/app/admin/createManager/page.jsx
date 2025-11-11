'use client';
import { useSelector, useDispatch } from 'react-redux';
import { Plus } from 'lucide-react';
import ManagerComponent from '@/components/Member/exitingManager';
import { FetchAllManagers } from '@/store/Action/managerAction';
import { useEffect, useState } from 'react';
import Spinner from '@/components/component/spinner';
import Link from 'next/link';

export default function CreateManager() {
  const [managers, setManager] = useState([]);
  const dispatch = useDispatch();
  const { loading, success, error, managersData } = useSelector(
    (state) => state.ManagerReducer,
  );

  useEffect(() => {
    if (managersData.length === 0) {
      dispatch(FetchAllManagers());
    }
  }, [success]);

  useEffect(() => {
    setManager(managersData);
  }, [managersData, success]);

  return (
    <>
      {loading && <Spinner />}
      {/* Added border and rounded corners to the outermost container */}
      <div className="w-full min-h-screen p-2 border border-gray-300 rounded-lg bg-gray-50 sm:p-4 lg:p-6">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden bg-white border border-gray-300 rounded-lg shadow-sm">
            <div className="px-3 py-4 border-b border-gray-200 sm:px-4 sm:py-5 md:px-6 md:py-6 lg:px-8 lg:py-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-blue-800 sm:text-xl md:text-2xl lg:text-3xl">
                    Existing Manager
                  </h3>
                  <p className="mt-1 text-xs text-gray-600 sm:text-sm md:text-base lg:hidden">
                    Manage your team managers
                  </p>
                </div>
                <div className="flex-shrink-0 w-full sm:w-auto">
                  <Link
                    href={'/admin/createManager/addNewManager'}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 text-xs sm:text-sm md:text-base font-medium text-white bg-blue-800 rounded-md hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 active:scale-95"
                  >
                    <Plus size={16} className="sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    <span className="whitespace-nowrap">Add New Manager</span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="px-3 py-4 sm:px-4 sm:py-5 md:px-6 md:py-6 lg:px-8 lg:py-8">
              <div className="grid w-full grid-cols-1 gap-3 sm:gap-4 md:gap-5 lg:gap-6 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2">
                {managers?.length > 0 ? (
                  managers.map((manager) => (
                    <div key={manager.id} className="w-full">
                      <ManagerComponent manager={manager} />
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 col-span-full sm:py-12 md:py-16 lg:py-20">
                    <div className="max-w-md px-4 mx-auto text-center">
                      <div className="mb-4">
                        <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gray-100 rounded-full sm:w-20 sm:h-20 md:w-24 md:h-24">
                          <Plus size={24} className="text-gray-400 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                        </div>
                      </div>
                      <h4 className="mb-2 text-sm font-medium text-gray-900 sm:text-base md:text-lg">
                        No managers found
                      </h4>
                      <p className="mb-4 text-xs text-gray-500 sm:text-sm md:text-base sm:mb-6">
                        Get started by adding your first manager to the system.
                      </p>
                      <Link
                        href={'/admin/createManager/addNewManager'}
                        className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 text-xs sm:text-sm md:text-base font-medium text-blue-800 bg-blue-50 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
                      >
                        <Plus size={16} className="sm:w-4 sm:h-4" />
                        Add First Manager
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

