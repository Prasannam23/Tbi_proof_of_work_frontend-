'use client';

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UploadModal from '@/components/UploadContent2/page';
import {
  fetchSeedCommittee,
  deleteSeedManagementCommitteeMember,
} from '@/store/Action/websiteAction';
import AdminTable from '@/components/AdminTable/page';

const Page = () => {
  const dispatch = useDispatch();
  const { seedCommitteeMembers } = useSelector(state => state.websiteReducer || {});
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchSeedCommittee());
  }, [dispatch]);

  return (
    <div className="p-4 min-h-screen bg-[#FDFDFD]">
      <h1 className="mb-6 text-2xl font-bold text-center">Prototyping Equipments Members</h1>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-4 py-2 text-white bg-blue-700 rounded hover:bg-blue-800"
        >
          Add Member
        </button>
      </div>

      <AdminTable
        data={seedCommitteeMembers || []}
        onDelete={(id) => dispatch(deleteSeedManagementCommitteeMember(id))}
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
        actionName="addSeedManagementCommitteeMember"
      />
    </div>
  );
};

export default Page;
