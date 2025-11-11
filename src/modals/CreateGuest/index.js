'use client';
import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { createGuest } from '@/store/Action/panelMemberAction';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import toast from 'react-hot-toast';

function CreateGuest({ schemeId, setRefresh }) {
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.PanelReducer);
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState({
    name: '',
    email: '',
    phone: '',
    schemeId: schemeId || null,
  });

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const handleInputChange = e => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handlePublish = () => {
    if (!data.name || !data.email) {
      toast.error('pls enter name and email');
      return;
    }

    dispatch(createGuest(data));
    setRefresh(true);
    setIsOpen(false);
  };

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full max-w-lg"
          >
            <Card className="bg-white shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h2 className="text-xl font-semibold">Add New Guest</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleClose}
                  className="h-8 w-8 rounded-full"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={handleInputChange}
                    placeholder="Guest Name"
                    className="w-full"
                  />
                  <Input
                    type="email"
                    name="email"
                    value={data.email}
                    onChange={handleInputChange}
                    placeholder="Email"
                    className="w-full"
                  />
                </div>
                <Input
                  type="tel"
                  name="phone"
                  value={data.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number"
                  className="w-full"
                />
              </CardContent>
              <CardFooter className="flex justify-center pt-2">
                <Button
                  onClick={handlePublish}
                  disabled={loading}
                  className="w-[200px] bg-[#1E3A8A] hover:bg-[#3d68e0]"
                >
                  {loading ? 'Publishing...' : 'Publish'}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div>
      <Button
        onClick={handleOpen}
        className="bg-[#1E3A8A] text-white drop-shadow-md hover:bg-blue-700"
      >
        Add New Guest
      </Button>

      {typeof document !== 'undefined' &&
        ReactDOM.createPortal(modalContent, document.body)}
    </div>
  );
}

export default CreateGuest;
