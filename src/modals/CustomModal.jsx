'use client';
import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {
  addAnnouncement,
  assignActivity,
  assignActivityUser,
} from '@/store/Action/dashboardActions';
import { Button } from '@/components/ui/button';

function AddActivityModal({ setRefresh, tableType }) {
  const dispatch = useDispatch();
  const { loading, success, ActivityUsers } = useSelector(
    state => state.DashboardReducer,
  );

  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const [requirements, setRequirements] = useState('');

  useEffect(() => {
    if (ActivityUsers.length === 0) {
      dispatch(assignActivityUser());
    }
  }, []);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    setTitle('');
    setDescription('');
    setDate('');
    setSelectedUser('');
    setRequirements('');
    setIsOpen(false);}

  const handleActivityPublish = () => {
    if (!title || !description || !date || !selectedUser) {
      toast.error('Please fill all the fields');
      return;
    }

    const selectedUserData = ActivityUsers.find(
      user => user.id === parseInt(selectedUser),
    );
    const data = {
      title,
      description,
      date,
      assignedTo: {
        id: selectedUserData.id,
        role: selectedUserData.role,
      },
    };

    dispatch(assignActivity(data, setRefresh));
    handleClose();
  };

  const handleAnnouncementPublish = () => {
    if (!title || !description || !date || !requirements) {
      toast.error('Please fill all the fields');
      return;
    }

    const data = {
      title,
      description,
      date,
      requirements,
    };

    dispatch(addAnnouncement(data, setRefresh));

    handleClose();
  };
  const ModalContent = {
    activityTable: {
      title: 'Assign Task',
      bodyComponent: (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Title"
              className="rounded border border-gray-300 p-2"
            />
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full rounded border border-gray-300 p-2"
            />
          </div>

          {/* Assigned to Dropdown */}
          <div className="relative">
            <select
              value={selectedUser}
              onChange={e => setSelectedUser(e.target.value)}
              className="custom-scrollbar max-h-[300px] w-full overflow-y-auto rounded border border-gray-300 p-2"
            >
              <option value="" disabled>
                Select User
              </option>
              {ActivityUsers.map(user => (
                <option
                  key={user.id}
                  value={user.id}
                  className="cursor-pointer hover:bg-[#1E3A8A] hover:text-white"
                >
                  {user.firstName
                    ? `${user.firstName} ${user.lastName || ''} - ${user.role}`
                    : `User ${user.id} - ${user.role}`}
                </option>
              ))}
            </select>
          </div>

          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Description"
            className="h-24 w-full rounded border border-gray-300 p-2"
          ></textarea>
        </div>
      ),
      footerText: 'Assign',
      submitFunction: handleActivityPublish,
    },
    announcementTable: {
      title: 'Add Announcement',
      bodyComponent: (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Title"
              className="rounded border border-gray-300 p-2"
            />
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full rounded border border-gray-300 p-2"
            />
          </div>

          {/* Assigned to Dropdown */}
          <div className="relative">
            <input
              type="text"
              value={requirements}
              onChange={e => setRequirements(e.target.value)}
              placeholder="Requirements"
              className="w-full rounded border border-gray-300 p-2"
            />
          </div>

          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Description"
            className="h-24 w-full rounded border border-gray-300 p-2"
          ></textarea>
        </div>
      ),
      footerText: 'Add Announcement',
      submitFunction: handleAnnouncementPublish,
    },
  };
  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="bg-[#1b1b1b} fixed inset-0 z-50 flex items-center justify-center bg-opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative flex h-auto min-h-[250px] w-[90vw] max-w-lg flex-col justify-between rounded-xl bg-white p-6 shadow-2xl sm:w-[80vw] md:w-[50vw]"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Modal Header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {ModalContent?.[tableType]?.title}
              </h2>
              <button
                className="text-gray-500 hover:text-gray-800"
                onClick={handleClose}
              >
                <X size={30} />
              </button>
            </div>

            {/* Modal Body */}
            {ModalContent?.[tableType]?.bodyComponent}

            {/* Modal Footer */}
            <div className="mt-4 flex justify-center">
              <button
                className="w-[200px] rounded bg-[#1E3A8A] py-3 text-center text-white"
                onClick={ModalContent?.[tableType]?.submitFunction}
              >
                {ModalContent?.[tableType]?.footerText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <div>
        <Button
          onClick={handleOpen}
          className={`mx-2 bg-[#1E3A8A] text-white hover:bg-blue-700 active:bg-[#1E3A8A]`}
        >
          {ModalContent?.[tableType]?.title}
        </Button>

        {/* Render Modal Content to Body */}
        {typeof document !== 'undefined' &&
          ReactDOM.createPortal(modalContent, document.body)}
      </div>
    </>
  );
}

export default AddActivityModal;
