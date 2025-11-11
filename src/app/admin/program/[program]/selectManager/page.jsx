'use client';
import { useEffect, useState } from 'react';
import { CiSearch } from 'react-icons/ci';
import { Input } from '@/components/ui/input';
import Manager from '@/components/Member/Manage';
import { useSelector, useDispatch } from 'react-redux';

import { useParams } from 'next/navigation';
import {
  RemoveManager,
  AssignManager,
  FetchAllManagers,
} from '@/store/Action/managerAction';
import Spinner from '@/components/component/spinner';
import { FetchProgram } from '@/store/Action/ProgramAction';

export default function SelectManager() {
  const params = useParams();
  const { managersData: data, loading } = useSelector(
    state => state.ManagerReducer,
  );

  const {
    loading: fetchProgramLoading,
    success: programSuccess,
    data: program,
  } = useSelector(state => state.fetchProgram);

  const dispatch = useDispatch();

  const [availableManagers, setAvailableManagers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedManager, setSelectedManager] = useState([]);

  useEffect(() => {
    if (!programSuccess) {
      dispatch(FetchProgram(params.program));
    } else {
    }
    setSelectedManager([
      ...(program?.programManagers || []),
      ...(program?.incubationManagers || []),
      ...(program?.investmentManagers || []),
    ]);
    dispatch(FetchAllManagers());
  }, [programSuccess]);

  useEffect(() => {
    if (data && data.length > 0) {
      setAvailableManagers(data);
    }
    const selectedIds = new Set(selectedManager.map(manager => manager.id));
    setAvailableManagers(prevAvailable =>
      prevAvailable.filter(manager => !selectedIds.has(manager.id)),
    );
  }, [data]);

  useEffect(() => {
    if (programSuccess && data.length > 0) {
      setSelectedManager([
        ...(program?.programManagers || []),
        ...(program?.incubationManagers || []),
        ...(program?.investmentManagers || []),
      ]);
    }
  }, [program, programSuccess]);

  useEffect(() => {
    setAvailableManagers(data);
    if (data.length > 0) {
      const selectedIds = new Set(selectedManager.map(manager => manager.id));
      setAvailableManagers(prevAvailable =>
        prevAvailable.filter(manager => !selectedIds.has(manager.id)),
      );
    }
  }, [selectedManager, data]);

  const handleRemove = manager => {
    dispatch(
      RemoveManager({
        schemeId: program?.id,
        schemeName: program.schemeName,
        manager,
      }),
    );
  };

  const handleAssign = manager => {
    dispatch(
      AssignManager({
        schemeId: program?.id,
        schemeName: program.schemeName,
        manager,
      }),
    );
  };

  const filteredAvailableManagers = availableManagers.filter(manager =>
    manager.username.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      {loading && <Spinner />}

      <div className="ml-3 flex h-full w-full flex-col items-center justify-start gap-3 p-3">
        <div className="flex h-fit w-[90%] flex-col items-center justify-start gap-4 rounded-lg p-4 shadow-md">
          <div className="flex w-full justify-start text-2xl font-bold">
            <span>Selected Managers</span>
          </div>
          {selectedManager.length > 0 ? (
            selectedManager.map(manager => (
              <Manager
                key={manager.id}
                name={
                  manager.firstName + '  ' + manager.lastName ||
                  manager.username
                }
                role={manager.managertype}
                avatar={manager.avatar || null}
                buttonText="Remove"
                onClickMethod={() => handleRemove(manager)}
              />
            ))
          ) : (
            <p className="text-gray-500">No selected managers.</p>
          )}
        </div>

        <div className="flex h-fit w-[90%] flex-col items-center justify-start gap-4 rounded-lg p-4 shadow-md">
          <div className="flex w-full justify-between text-2xl font-bold">
            <span>Available Managers</span>
            <div className="h-[50px] min-w-[50%]">
              <div className="relative w-full rounded-md drop-shadow-md">
                <span className="absolute inset-y-0 left-0 flex items-center rounded-md pl-3">
                  <CiSearch className="h-5 w-5 rounded-md bg-white text-gray-500" />
                </span>
                <Input
                  type="search"
                  placeholder="Search manager by name"
                  className="h-[50px] w-full rounded-md border border-gray-100 bg-white pl-10 placeholder:text-sm placeholder:text-[#7D8592] focus:border-gray-300"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
          {filteredAvailableManagers.length > 0 ? (
            filteredAvailableManagers.map(manager => (
              <>
                <Manager
                  key={manager.id}
                  name={manager.name || manager.username || 'name'}
                  role={manager.managertype}
                  avatar={manager.avatar || null}
                  buttonText="Assign"
                  buttonImg={false}
                  onClickMethod={() => handleAssign(manager)}
                />
              </>
            ))
          ) : (
            <p className="text-gray-500">No managers found.</p>
          )}
        </div>
      </div>
    </>
  );
}
