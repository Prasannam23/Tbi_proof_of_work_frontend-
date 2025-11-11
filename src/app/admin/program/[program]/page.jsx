'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import Spinner from '@/components/component/spinner';
import Panel from '@/components/panel';
import { RegistrationTable } from './table';
import { fetchRegistration } from '@/store/Action/registrationAction';
import EvaluationQuestions from '@/components/EvaluationQuestion';
import ProgramOverview from './programOverView';
import IncubatedStartupsTable from '@/components/Tables/incubatedStartupTable';
import ProgramQuestions from '@/components/Program/ProgramQuestions';
import { Button } from '@/components/ui/button';
import { FetchProgram } from '@/store/Action/ProgramAction';

const TabButtons = [
  { id: 3, label: 'Program Info' },
  { id: 4, label: 'Startups' },
  { id: 0, label: 'Registrations' },
  { id: 1, label: 'Panel' },
  { id: 2, label: 'Evaluation Question' },
  { id: 5, label: 'Scheme Questions' },
];

export default function Page({ params }) {
  const searchTab = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const fallbackId = parseInt(pathname.split('/')?.[3]);
  const dispatch = useDispatch();
  const tab = parseInt(searchTab.get("tab") || "3");
  const view = parseInt(searchTab.get("view") || "1");
  const [selectWin, setSelectWin] = useState(tab);
  const [nav, setNav] = useState(view);
  const [searchParam, setSearchParam] = useState("");
  const [pageIndex, setPageIndex] = useState(1);
  const [pageTable, setPageTable] = useState(Array(11).fill({}));
  const [data, setData] = useState(null);
  const [programId, setProgramId] = useState(fallbackId);
  const [program, setProgram] = useState({});
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });

  const { error, success, loading, data: programData } = useSelector((state) => state.fetchProgram);
  const reg = useSelector((state) => state.fetchRegistration);

  // Initial program fetching 
  useEffect(() => {
    dispatch(FetchProgram(params.program));
  }, [params.program]);

  // set up program upon fetching
  useEffect(() => {
    if (programData) {
      setProgram(programData);
    }
  }, [programData]);

  useEffect(() => {

    const fallbackId = parseInt(pathname.split('/')?.[3]);
    setProgramId(fallbackId);
  }, []);
  // Fetch the registrations when page changes
  useEffect(() => {
    const hasData = pageTable[nav - 1]?.[pageIndex];
    if (!hasData && success && !loading) {
      dispatch(
        fetchRegistration({
          currentPage: pageIndex,
          filterStatus: nav - 1,
          searchParam,
          schemeId: params.program,
          dateRange: dateRange.startDate || dateRange.endDate ? dateRange : null,
        })
      );
    }
  }, [success, loading, pageIndex, nav, params.program, searchParam, pageTable, dateRange]);

  // Store registration results in cache
  useEffect(() => {
    if (reg.success && reg.schemeId == params.program) {
      const statusKeyMap = [
        "newReg",
        "inReview-changes-requested",
        "inReview-changes-recieved",
        "reviewed",
        "underEvalution",
        "evaluated",
        "evaluated_docs_requested",
        "evaluated_docs_received",
        "verified",
        "onboarded",
        "rejected",
      ];

      const key = statusKeyMap[reg.filterStatus];
      const currentPage = reg?.[key]?.pagination?.currentPage;

      if (reg.filterStatus !== undefined && currentPage !== undefined) {
        const cache = pageTable[reg.filterStatus] || {};
        if (!cache[currentPage]) {
          setPageTable((prev) => {
            const updated = [...prev];
            updated[reg.filterStatus] = {
              ...updated[reg.filterStatus],
              [currentPage]: reg[key],
            };
            return updated;
          });
        }
      }
    }
  }, [reg, pageTable, params.program]);

  // Set table data from cache
  useEffect(() => {
    const cachedData = pageTable[nav - 1]?.[pageIndex];
    setData(cachedData || []);
  }, [pageTable, nav, pageIndex]);


  useEffect(() => {
    setPageIndex(1);
  }, [nav]);


  useEffect(() => {
    setSelectWin(tab);
  }, [tab]);

  useEffect(() => {
    setNav(view);
  }, [view]);

  const handleSelectButton = (btn) => {
    router.replace(`?tab=${btn}`);
  };

  const changeView = (newView) => {
    const params = new URLSearchParams(window.location.search);
    params.set("view", newView);
    router.replace(`?${params.toString()}`);
  };

  return (
    <>
      {reg.loading && <Spinner />}
      {error ? (
        <div className="flex justify-center items-center h-screen">
          <Button onClick={() => window.location.reload()}>REFRESH THE PAGE</Button>
        </div>
      ) : (
        <div className="relative flex flex-col h-screen w-full overflow-hidden px-1">
          {/* Tab Buttons: Horizontal scroll on mobile */}
          <div className="sticky top-0 z-10 w-full bg-white">
            <div className="w-full overflow-x-auto">
              <div className="flex flex-nowrap gap-2 sm:gap-4 items-center px-2 sm:px-4 pb-2 sm:pb-6">
                {TabButtons.map((btn) => (
                  <Button
                    key={btn.id}
                    onClick={() => handleSelectButton(btn.id)}
                    className={`whitespace-nowrap h-9 px-3 sm:px-4 rounded-md border text-sm sm:text-lg transition-all duration-300
                  ${selectWin === btn.id
                        ? 'bg-[#1E3A84] text-white hover:bg-blue-600'
                        : 'bg-white text-black hover:bg-[#1E3A8A] hover:text-white'}`}
                  >
                    {btn.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>


          {selectWin === 0 && (
            <div className="w-full">

              <div className="block lg:hidden w-full overflow-x-auto my-2">
                <div className="flex flex-nowrap gap-1 pb-2  pt-3 px-2 border-l border-r border-t border-gray-200 min-w-max">
                  {[
                    '1. New Application',
                    '2. Review Changes Requested',
                    '3. Review Changes Received',
                    '4. Reviewed',
                    '5. Under Evaluation',
                    '6. Evaluated',
                    '7. Evaluated docs requested',
                    '8. Evaluated docs received',
                    '9. Verified',
                    '10. Onboarded',
                    '11. Rejected',
                  ].map((label, index) => (
                    <button
                      key={index}
                      onClick={() => changeView(index + 1)}
                      className={`whitespace-nowrap px-2 py-1 border rounded text-xs transition-all duration-200
              ${nav === index + 1
                          ? 'bg-[#1E3A84] text-white border-[#1E3A84]'
                          : 'text-gray-600 border-gray-200 hover:bg-[#1E3A8A] hover:text-white bg-white'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop: Multi-row grid */}
              <div className="hidden lg:block border-l border-r border-t border-gray-200 p-2">
                <div className="grid grid-cols-6  gap-4">
                  {[
                    '1. New Application',
                    '2. Review Changes Requested',
                    '3. Review Changes Received',
                    '4. Reviewed',
                    '5. Under Evaluation',
                    '6. Evaluated',
                    '7. Evaluated docs requested',
                    '8. Evaluated docs received',
                    '9. Verified',
                    '10. Onboarded',
                    '11. Rejected',
                  ].map((label, index) => (
                    <button
                      key={index}
                      onClick={() => changeView(index + 1)}
                      className={`px-2 py-2 border rounded text-xs transition-all duration-200 text-center
              ${nav === index + 1
                          ? 'bg-[#1E3A84] text-white border-[#1E3A84]'
                          : 'text-gray-600 border-gray-200 hover:bg-[#1E3A8A] hover:text-white bg-white'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Main Content Area: More vertical space for table */}
          <div className="flex-1 min-h-0 w-full border border-gray-200 pb-4 overflow-y-auto">
            {selectWin === 0 && (
              <div className={`transition-opacity duration-500 ${reg.loading ? 'opacity-0' : 'opacity-100'}`}>
                {!reg.loading && (
                  <div className="overflow-x-auto">
                    <RegistrationTable
                      data={data || []}
                      setPageIndex={setPageIndex}
                      pageIndex={pageIndex}
                      setSearchParam={setSearchParam}
                      searchParam={searchParam}
                      setDateRange={setDateRange}
                      dateRange={dateRange}
                    />
                  </div>
                )}
              </div>
            )}
            {selectWin === 1 && <Panel schemeId={programId} />}
            {selectWin === 2 && <EvaluationQuestions schemeId={programId} />}
            {selectWin === 3 && <ProgramOverview program={program} />}
            {selectWin === 4 && <IncubatedStartupsTable schemeID={programId} />}
            {selectWin === 5 && <ProgramQuestions program={program} />}
          </div>
        </div>
      )}
    </>


  );
}