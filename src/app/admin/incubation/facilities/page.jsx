'use client';
import { useEffect, useState } from 'react';
import { StartupFacilitiesTable } from './startupTable';
import { useDispatch, useSelector } from 'react-redux';
import { fetchResourceRequests } from '@/store/Action/incubationAction';
import Spinner from '@/components/component/spinner';
export default function Page() {
  const [data, setData] = useState();
  const dispatch = useDispatch();
  const { loading, resourceRequests } = useSelector(
    state => state.IncubationReducer,
  );
  useEffect(() => {
    dispatch(fetchResourceRequests());
  }, []);
  useEffect(() => {
    if (resourceRequests) {
      setData(resourceRequests);
    }
  }, [resourceRequests]);
  return (
    <>
      {loading && <Spinner />}
      <div className="flex h-full w-full flex-col overflow-hidden px-4 py-2">
        <div className="custom-scrollbar flex h-full w-full flex-col items-center justify-center overflow-y-auto">
          <StartupFacilitiesTable data={data} />
        </div>
      </div>
    </>
  );
}
