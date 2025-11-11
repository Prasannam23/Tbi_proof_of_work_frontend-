import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import DeleteModal from '@/modals/deleteModal';
import { removeOfficeSpace } from '@/store/Action/FacilityAction';
import { Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import AssignModal from './AssignModal';
import { deallocateOfficeSpace } from '@/store/Action/incubationAction';
import { capitalize } from '@/utils/captalise';
import RoomCard from './roomcard';
import { Dialog, DialogContent } from "@/components/ui/dialog";
import DeallocateModal from './DeallocateModal';

export default function RoomTable({ data, startups }) {
  const dispatch = useDispatch();
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isRoomDetailsOpen, setIsRoomDetailsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (data && data.length > 0 && !selectedRoom) {
      setSelectedRoom(data[0]);
    }
  }, [data, selectedRoom]);

  const handleRowClick = (room) => {
    setSelectedRoom(room);
    if (isMobile) {
      setIsRoomDetailsOpen(true);
    }
  };

  const handleDeallocate = (roomId) => {
    dispatch(deallocateOfficeSpace(roomId));
    setSelectedRoom(prev => (prev?.id === roomId ? null : prev));
    if (isMobile) setIsRoomDetailsOpen(false);
  };

  const handleRemove = (roomId) => {
    dispatch(removeOfficeSpace(roomId));
    setSelectedRoom(prev => (prev?.id === roomId ? null : prev));
    if (isMobile) setIsRoomDetailsOpen(false);
  };

  return (
    <div className="flex flex-col w-full gap-6 lg:flex-row">
      <div className="w-full lg:w-3/5 xl:w-2/3">
        <div className="bg-white border rounded-lg shadow-sm">
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full min-w-[500px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Room</th>
                  <th className="px-6 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data && data.length > 0 ? (
                  data.map((row) => (
                    <tr
                      key={row.id}
                      className={`cursor-pointer transition-colors duration-150 hover:bg-gray-50 ${
                        selectedRoom?.id === row.id && !isMobile ? 'bg-blue-50' : ''
                      }`}
                      
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap" 
                      onClick={() => handleRowClick(row)}>
                        {row.roomName}
                      </td>
                      <td className="px-6 py-4 text-center whitespace-nowrap">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold leading-5 ${
                            row.status === 'available'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {capitalize(row.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          {row.status === 'available' ? (
                            <AssignModal
                            id={row.id}
                            trigger={
                              <Button size="sm" className="text-white bg-blue-800 hover:bg-blue-600">
                              Assign
                            </Button>
                            }
                          />
                          ) : (
                            <DeallocateModal
                              onDeallocate={() => handleDeallocate(row.id)}
                              roomData={row}
                              trigger={
                                <Button size="sm" variant="outline">
                                  Deallocate
                                </Button>
                              }
                            />
                          )}
                          <DeleteModal
                            title="Remove Space"
                            bodyText="Are you sure you want to delete this room?"
                            onRemove={() => handleRemove(row.id)}
                            buttonComponent={
                              <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            }
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="py-8 text-center text-gray-500">
                      No rooms available. Add one to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

     
      <div className="hidden w-full lg:block lg:w-2/5 xl:w-1/3">
        <RoomCard selectedRoom={selectedRoom} />
      </div>

      
      <Dialog open={isRoomDetailsOpen} onOpenChange={setIsRoomDetailsOpen}>
        <DialogContent className="max-w-sm p-0 overflow-hidden bg-white rounded-lg md:max-w-md">
          <RoomCard selectedRoom={selectedRoom} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
