'use client';

import { capitalize } from '@/utils/captalise';
import AddmoreFacilities from './updateFacilitiesDialog';
import AddNewFacilities from './addnewDialog';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { fetchResources } from '@/store/Action/FacilityAction';
import Spinner from '@/components/component/spinner';
import { PlusCircle } from 'lucide-react';

export default function Page() {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const { loading, error, success, resources } = useSelector(
    state => state.fetchResource,
  );
  const { loading: addFacilityLoading } = useSelector(
    state => state.addResource,
  );
  const { loading: updateQuantity } = useSelector(
    state => state.updateResourceQuantity,
  );

  useEffect(() => {
    dispatch(fetchResources());
  }, []);

  useEffect(() => {
    if (resources) {
      setData(resources);
    }
  }, [resources]);

  return (
    <>
      {(loading || addFacilityLoading || updateQuantity) && <Spinner />}

      <div className="no-scrollbar flex h-full w-full overflow-hidden">
        <div className="custom-scrollbar my-1 h-[95%] w-full overflow-y-auto rounded-md p-6">
          <div className="sticky top-0 z-10 flex w-full pb-6">
            <div className="flex w-full items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                Facilities Management
              </h2>
              <AddNewFacilities />
            </div>
          </div>

          {data.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white p-8">
              <p className="mb-4 text-gray-500">No facilities available</p>
              <AddNewFacilities />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data.map(facility => (
                <div
                  key={facility.id}
                  className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:translate-y-[-2px] hover:shadow-md"
                >
                  <div className="flex w-full flex-col space-y-4">
                    {/* Header Section */}
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-gray-500">
                          Facility Name
                        </div>
                        <div className="text-xl font-semibold text-gray-900">
                          {capitalize(facility.resourceName) || 'N/A'}
                        </div>
                      </div>
                      <AddmoreFacilities
                        id={facility.id}
                        total={facility.totalQuantity}
                        assigned={
                          parseInt(facility?.totalQuantity) -
                          parseInt(facility?.remainingQuantity)
                        }
                      />
                    </div>

                    {/* Divider */}
                    <div className="w-full">
                      <hr className="h-px border-0 bg-gray-200" />
                    </div>

                    {/* Stats Section */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <div className="text-sm font-medium text-gray-600">
                          Available
                        </div>
                        <span className="text-lg font-semibold text-green-600">
                          {facility?.remainingQuantity || '0'}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm font-medium text-gray-600">
                          Assigned
                        </div>
                        <span className="text-lg font-semibold text-orange-600">
                          {parseInt(facility?.totalQuantity) -
                            parseInt(facility?.remainingQuantity)}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm font-medium text-gray-600">
                          Total
                        </div>
                        <span className="text-lg font-semibold text-indigo-600">
                          {facility.totalQuantity || '0'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
