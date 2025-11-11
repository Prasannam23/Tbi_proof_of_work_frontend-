'use client';

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UploadModal from '@/components/UploadContent2/page';
import { fetchIncubatorTeam, deleteIncubatorTeamMember } from '@/store/Action/websiteAction';
import AdminTable from '@/components/AdminTable/page';

const Page = () => {
  const dispatch = useDispatch();
  const { incubatorTeam } = useSelector(state => state.websiteReducer || {});
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchIncubatorTeam());
  }, [dispatch]);

  return (
    <div className="p-4 min-h-screen bg-[#FDFDFD]">
      <h1 className="mb-6 text-2xl font-bold text-center">Incubator Team</h1>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-4 py-2 text-white bg-blue-700 rounded hover:bg-blue-800"
        >
          Add Member
        </button>
      </div>

      <AdminTable
        data={incubatorTeam || []}
        onDelete={(id) => dispatch(deleteIncubatorTeamMember(id))}
        columns={[
          { label: 'Name', key: 'name' },
          { label: 'Designation', key: 'designation' },
          { label: 'Link', key: 'link' },
        ]}
        imageKey="image"
        linkKey="link"
      />

      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        actionName="addIncubatorTeamMember"
      />
    </div>
  );
};

export default Page;
