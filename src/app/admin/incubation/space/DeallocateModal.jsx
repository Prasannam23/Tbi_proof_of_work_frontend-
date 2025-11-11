import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";

const DeallocateModal = ({ onDeallocate, roomData, trigger }) => {
    const [open, setOpen] = useState(false);

    const handleDeallocate = () => {
        onDeallocate(roomData);
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger || (
                    <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                        Deallocate
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Deallocate Space</DialogTitle>
                    <DialogDescription>
                        Are you sure you want to deallocate room {roomData.roomName}?
                    </DialogDescription>
                </DialogHeader>
                <div className="flex justify-end gap-3 mt-4">
                    <Button
                        variant="outline"
                        onClick={() => setOpen(false)}
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleDeallocate}
                        className="bg-yellow-600 hover:bg-yellow-700 text-white"
                    >
                        Confirm Deallocate
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default DeallocateModal;