'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPanelMember } from '@/store/Action/panelMemberAction';
import { PanelTable } from '../Tables/panelMember/panelTable';
import Spinner from '../component/spinner';
import CreateGuest from '@/modals/CreateGuest';
import { Button } from '../ui/button';

export default function Panel({ schemeId }) {
  const [filterStatus, setFilterStatus] = useState(0);
  const [data, setData] = useState([]);
  const [searchParam, setSearchParam] = useState('');
  const [refresh, setRefresh] = useState(false);
  const [pageIndex, setPageIndex] = useState(1);
  const [paginatedData, setPaginatedData] = useState({});
  const { loading, panelMembers } = useSelector(state => state.PanelReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      fetchPanelMember({
        currentPage: pageIndex,
        filterStatus: filterStatus,
        searchParam: searchParam,
        schemeId,
      }),
    );
    setRefresh(false);
  }, [refresh, searchParam, pageIndex, filterStatus, schemeId]);

  useEffect(() => {
    setData(panelMembers?.panelMembers);
    setPaginatedData(panelMembers?.pagination);
  }, [panelMembers]);

  return (
    <>
      {loading && <Spinner />}
      <div className="flex h-full w-full flex-col gap-6 rounded-xl bg-white p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-100">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Button
              onClick={() => setFilterStatus(0)}
              size="sm"
              className={`
                px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 
                border-2 min-w-[100px] hover:scale-[1.02] active:scale-[0.98]
                ${filterStatus === 0
                  ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700 shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700'
                }
              `}
            >
              Selected
            </Button>
            <Button
              onClick={() => setFilterStatus(1)}
              size="sm"
              className={`
                px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 
                border-2 min-w-[100px] hover:scale-[1.02] active:scale-[0.98]
                ${filterStatus === 1
                  ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700 shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700'
                }
              `}
            >
              Available
            </Button>
          </div>

          {/* Create Guest Button */}
          <div className="flex justify-end">
            <CreateGuest schemeId={schemeId} setRefresh={setRefresh} />
          </div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-blue-500"></div>
          <span className="text-sm text-gray-600 font-medium">
            {filterStatus === 0 ? 'Showing Selected Members' : 'Showing Available Members'}
          </span>
        </div>

        {/* Table Section */}
        <div className="flex-1 overflow-hidden rounded-lg border border-gray-200 bg-white">
          <PanelTable
            data={data}
            pagination={paginatedData}
            setRefresh={setRefresh}
            pageIndex={pageIndex}
            schemeId={schemeId}
            setPageIndex={setPageIndex}
            setFilterStatus={setFilterStatus}
            searchParam={searchParam}
            setSearchParam={setSearchParam}
            filterStatus={filterStatus}
          />
        </div>
      </div>
    </>
  );
}