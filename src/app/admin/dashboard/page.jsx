'use client';
import { StatsBar } from '@/components/Statsbar';
import { useSelector, useDispatch } from 'react-redux';
import Spinner from '@/components/component/spinner';
import { useEffect, useState } from 'react';
import {
  fetchActivity,
  fetchAnnouncement,
} from '@/store/Action/dashboardActions';
import { Button } from '@/components/ui/button';
import {
  transformActivityData,
  transformAnnouncementData,
} from '@/utils/transform';
import GenericTable from '@/components/Tables/panelMember';
export default function Home() {
  // UI and Data State
  const [slider, setSlider] = useState(0);
  // Activity states
  const [filterStatus, setFilterStatus] = useState(0);
  const [pageIndex, setPageIndex] = useState(1);
  const [searchField, setSearchField] = useState('title');
  const [searchParam, setSearchParam] = useState('');
  const [refresh, setRefresh] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [activityData, setActivityData] = useState([]);
  const [activityPaginatedData, setActivityPaginatedData] = useState({});

  // Announcement states
  const [announcementFilterStatus, setAnnouncementFilterStatus] = useState(1);
  const [announcementPageIndex, setAnnouncementPageIndex] = useState(1);
  const [announcementSearchField, setAnnouncementSearchField] =
    useState('title');
  const [announcementSearchParam, setAnnouncementSearchParam] = useState('');
  const [announcementRefresh, setAnnouncementRefresh] = useState(false);
  const [announcementRowsPerPage, setAnnouncementRowsPerPage] = useState(10);
  const [announcementStartDate, setAnnouncementStartDate] = useState('');
  const [announcementEndDate, setAnnouncementEndDate] = useState('');
  const [announcementData, setAnnouncementData] = useState([]);
  const [announcementPaginatedData, setAnnouncementPaginatedData] = useState(
    {},
  );

  const dispatch = useDispatch();

  const { activityTableData, loading, announcementTableData } = useSelector(
    state => state.DashboardReducer,
  );

  // Fetch activity
  useEffect(() => {
    dispatch(
      fetchActivity(
        pageIndex,
        filterStatus,
        searchParam,
        searchField,
        rowsPerPage,
        startDate,
        endDate,
      ),
    );
  }, [
    pageIndex,
    filterStatus,
    searchParam,
    searchField,
    rowsPerPage,
    startDate,
    endDate,
  ]);

  // Fetch announcement
  useEffect(() => {
    dispatch(
      fetchAnnouncement(
        announcementPageIndex,
        announcementFilterStatus,
        announcementSearchParam,
        announcementSearchField,
        announcementRowsPerPage,
        announcementStartDate,
        announcementEndDate,
      ),
    );
  }, [
    announcementPageIndex,
    announcementFilterStatus,
    announcementSearchParam,
    announcementSearchField,
    announcementRowsPerPage,
    announcementStartDate,
    announcementEndDate,
  ]);

  // Refresh activity
  useEffect(() => {
    if (refresh) {
      dispatch(
        fetchActivity(
          pageIndex,
          filterStatus,
          searchParam,
          searchField,
          rowsPerPage,
          startDate,
          endDate,
        ),
      );
      setRefresh(false);
    }
  }, [refresh]);

  // Refresh announcement
  useEffect(() => {
    if (announcementRefresh) {
      dispatch(
        fetchAnnouncement(
          announcementPageIndex,
          announcementFilterStatus,
          announcementSearchParam,
          announcementSearchField,
          announcementRowsPerPage,
          announcementStartDate,
          announcementEndDate,
        ),
      );
      setAnnouncementRefresh(false);
    }
  }, [announcementRefresh]);

  // Transform activity data
  useEffect(() => {
    const tableData = transformActivityData(
      activityTableData?.activities || [],
    );
    setActivityPaginatedData(activityTableData?.pagination);
    setActivityData(tableData);
  }, [activityTableData]);

  // Transform announcement data
  useEffect(() => {
    const tableData = transformAnnouncementData(
      announcementTableData?.announcements || [],
    );
    setAnnouncementData(tableData);
    setAnnouncementPaginatedData(announcementTableData?.pagination);
  }, [announcementTableData]);

  // Responsive tab button class
  const tabButtonClass = active =>
    `mx-2 px-4 py-2 rounded transition-colors duration-200
    text-sm md:text-base
    ${
      active
        ? 'bg-[#1E3A8A] text-white'
        : 'bg-white text-gray-900 hover:bg-blue-700 hover:text-white border border-gray-300'
    }`;

  // Handle rows change
  const handleRowsChange = val => {
    if (slider === 0) setRowsPerPage(val);
    else setAnnouncementRowsPerPage(val);
  };

  // Handle date change
  const handleDateChange = (start, end) => {
    if (slider === 0) {
      setStartDate(start);
      setEndDate(end);
    } else {
      setAnnouncementStartDate(start);
      setAnnouncementEndDate(end);
    }
  };

  // Responsive main layout
  return (
    <>
      {loading && <Spinner />}
      <div className="flex h-full w-full flex-col overflow-hidden bg-gray-50">
        {/* Stats Bar */}
        <div className="min-h-[120px] w-full md:min-h-[170px]">
          <StatsBar />
        </div>

        {/* Tabs */}
        <div className="mt-2 flex w-full flex-row flex-wrap justify-start px-2 font-semibold md:px-8">
          <Button
            onClick={() => setSlider(0)}
            className={tabButtonClass(slider === 0)}
            aria-selected={slider === 0}
          >
            Task
          </Button>
          <Button
            onClick={() => setSlider(1)}
            className={tabButtonClass(slider === 1)}
            aria-selected={slider === 1}
          >
            Announcement
          </Button>
        </div>

        {/* Table */}
        <div className="custom-scrollbar relative mt-5 flex-1 overflow-auto">
          <div className="w-full overflow-x-auto px-2 md:px-8">
            <GenericTable
              data={slider === 0 ? activityData : announcementData}
              setRefresh={slider === 0 ? setRefresh : setAnnouncementRefresh}
              setPageIndex={
                slider === 0 ? setPageIndex : setAnnouncementPageIndex
              }
              pageIndex={slider === 0 ? pageIndex : announcementPageIndex}
              setFilterStatus={
                slider === 0 ? setFilterStatus : setAnnouncementFilterStatus
              }
              filterStatus={
                slider === 0 ? filterStatus : announcementFilterStatus
              }
              searchParam={slider === 0 ? searchParam : announcementSearchParam}
              searchField={slider === 0 ? searchField : announcementSearchField}
              setSearchField={
                slider === 0 ? setSearchField : setAnnouncementSearchField
              }
              setSearchParam={
                slider === 0 ? setSearchParam : setAnnouncementSearchParam
              }
              pagination={
                slider === 0 ? activityPaginatedData : announcementPaginatedData
              }
              tableType={slider === 0 ? 'activityTable' : 'announcementTable'}
              onRowsChange={handleRowsChange}
              rowsPerPage={slider === 0 ? rowsPerPage : announcementRowsPerPage}
              onDateChange={handleDateChange}
              startDate={slider === 0 ? startDate : announcementStartDate}
              endDate={slider === 0 ? endDate : announcementEndDate}
            />
          </div>
        </div>
      </div>
    </>
  );
}
