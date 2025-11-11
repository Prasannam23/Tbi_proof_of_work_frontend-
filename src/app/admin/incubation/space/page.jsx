"use client";
import { useDispatch, useSelector } from "react-redux";
import AddRoomModal from "./addRoomModal";
import RoomTable from "./officeSpaceTable";
import Spinner from "@/components/component/spinner";
import { useEffect } from "react";
import { fetchOfficeSpaces } from "@/store/Action/FacilityAction";
import { fetchUnallocatedStartups } from "@/store/Action/incubationAction";

export default function Page() {
  const { loading: addRoomLoading } = useSelector((state) => state.addRoom);
  const { loading, officeSpaces } = useSelector((state) => state.fetchAllOfficeSpaces);
  const removeOffice = useSelector((state) => state.removeOffice);
  const { unallocatedStartups } = useSelector((state) => state.IncubationReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchOfficeSpaces());
    dispatch(fetchUnallocatedStartups());
  }, [dispatch]);

  return (
    <>
      {(addRoomLoading || loading || removeOffice.loading) && <Spinner />}
      
     
      
      
        <div className="min-h-screen p-3 m-4 bg-white border border-gray-300 rounded-lg shadow-smw-full sm:p-3 md:p-3 lg:p-3 dark:bg-gray-900">
          
          <div className="flex flex-col items-start justify-between gap-3 p-4 mb-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:flex-row sm:items-center sm:gap-4 lg:gap-6 sm:mb-6 lg:mb-8 dark:bg-gray-800 sm:p-5 lg:p-6 dark:border-gray-700">
            
           
            <div className="flex-1 min-w-0">
              <h1 className="text-xl font-bold leading-tight text-gray-900 sm:text-2xl lg:text-3xl xl:text-4xl dark:text-white">
                Office Space Management
              </h1>
              <p className="hidden mt-1 text-sm text-gray-600 sm:text-base lg:text-lg dark:text-gray-400 sm:mt-2 sm:block">
                Manage and allocate office spaces for startups
              </p>
            </div>
            
            <div className="flex-shrink-0 hidden w-full sm:flex sm:w-auto">
              <div className="w-full sm:w-auto">
                <AddRoomModal />
              </div>
            </div>
          </div>
          
          <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            
            <div className="hidden px-4 py-3 border-b border-gray-200 lg:block sm:px-6 lg:px-8 sm:py-4 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 sm:text-xl lg:text-2xl dark:text-white">
                Office Space Details
              </h2>
              <p className="mt-1 text-sm text-gray-600 sm:text-base dark:text-gray-400">
                View and manage all office spaces and their allocations
              </p>
            </div>
            
            <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-100 dark:scrollbar-track-gray-800">
              <div className="min-w-full">
                <RoomTable
                  data={officeSpaces || []}
                  startups={unallocatedStartups || []}
                />
              </div>
            </div>
          </div>

          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-lg sm:hidden dark:bg-gray-800 dark:border-gray-700">
            <div className="flex justify-center">
              <AddRoomModal />
            </div>
          </div>
          
          <div className="h-20 sm:hidden"></div>
        </div>
      
      
    </>
  );
}