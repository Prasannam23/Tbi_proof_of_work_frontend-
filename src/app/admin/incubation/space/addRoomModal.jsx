import React, { useState } from 'react';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDispatch } from 'react-redux';
import { addRoom } from '@/store/Action/FacilityAction';

const AddRoomModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [roomName, setRoomName] = useState('');
    const [error, setError] = useState('');
    const dispatch = useDispatch();
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!roomName.trim()) {
            setError('Room name is required');
            return;
        }
        dispatch(addRoom(roomName))
            .then(() => {
                setRoomName('');
                setError('');
                setIsOpen(false);
            })
            .catch((err) => {
                setError(err?.message || "Failed to add room");
            });

        // Add your room creation logic here


        // Reset form and close modal

    };

    return (
        <>
            <Button className="bg-[#3b4db4]  text-white rounded-md px-6  py-5 w-fit" onClick={() => setIsOpen(true)}>
                Add  New Room
            </Button>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="sm:max-w-md bg-white ">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-semibold">Add New Room</DialogTitle>

                    </DialogHeader>

                    <form onSubmit={handleSubmit}>
                        <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="roomName" className="text-sm font-medium">
                                    Room Name
                                </Label>
                                <Input
                                    id="roomName"
                                    value={roomName}
                                    onChange={(e) => {
                                        setRoomName(e.target.value);
                                        setError('');
                                    }}
                                    placeholder="Enter room name"
                                    className="w-full"
                                    autoComplete="off"
                                />
                                {error && (
                                    <p className="text-sm text-red-500">{error}</p>
                                )}
                            </div>
                        </div>

                        <DialogFooter className="gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" className="bg-[#3b4db4]  text-white rounded-md px-6 py-2">
                                Add Room
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default AddRoomModal;