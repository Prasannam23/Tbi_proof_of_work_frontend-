'use client';

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UploadModal from '@/components/UploadContentModal/page';
import { fetchPartners, deletePartner } from '@/store/Action/websiteAction';
import AdminTable from '@/components/AdminTable/page';

const Page = () => {
  const dispatch = useDispatch();
  const { partnersData } = useSelector(state => state.websiteReducer || {});
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    dispatch(fetchPartners());
  }, [dispatch, refresh]);

  return (
    <div className="p-4 min-h-screen bg-[#FDFDFD]">
      <h1 className="mb-6 text-2xl font-bold text-center">TBI Partners</h1>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-4 py-2 text-white bg-blue-700 rounded hover:bg-blue-800"
        >
          Add Partner
        </button>
      </div>

      <AdminTable
        data={partnersData || []}
        onDelete={(id) => {
          dispatch(deletePartner(id));
          setRefresh(prev => !prev);
        }}
        columns={[
          { label: 'Name', key: 'name' },
          { label: 'Type', key: 'type' },
          { label: 'Link', key: 'link' },
        ]}
        imageKey="image"
        linkKey="link"
      />

      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        actionName="addPartner"
        setRefresh={setRefresh}
        fieldMap={{ addPartner: ['type', 'name', 'link'] }}
      />
    </div>
  );
};

export default Page;
