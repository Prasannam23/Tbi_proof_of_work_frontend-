import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogOverlay
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Minus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { approveResource, rejectResourceRequest } from '@/store/Action/incubationAction';


const NumericInputModal = ({id , reqQuan , remQuan ,startupId}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [value, setValue] = useState(5);

    const dispatch = useDispatch();
    useEffect(()=>{
          setValue(reqQuan);
    },[id])

    const handleIncrement = () => {
        setValue(prev => prev + 1);
    };

    const handleDecrement = () => {
        setValue(prev => Math.max(0, prev - 1));
    };

    const handleInputChange = (e) => {
        const newValue = parseInt(e.target.value, 10);
        if (!isNaN(newValue)) {
            setValue(newValue);
        }
    };
     function Accept(){
        dispatch(approveResource(id , value ,startupId))
        setIsOpen(false)
     }
     function Reject(){
        dispatch(rejectResourceRequest(id,startupId))
        setIsOpen(false)

     }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="cursor-pointer px-4 py-2 bg-blue-900 rounded-md text-white"
            >
                Assigned
            </button>

            <Dialog
                open={isOpen}
                onOpenChange={setIsOpen}
            >
                {/* <DialogOverlay className=" border border-blue-500 bg-white opacity-25" /> */}
                <DialogContent className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-fit  px-9 py-7 rounded-lg bg-white">
                    <DialogHeader>
                        <DialogTitle className="text-center text-gray-800 font-normal mt-3 mr-2">
                            Type in the item number that will be allocated to the startup.
                        </DialogTitle>
                    </DialogHeader>

                    <div className="flex items-center justify-center   gap-4 py-6">
                        <Button
                            variant="outline"
                            onClick={handleDecrement}
                            className="h-8 w-8 rounded-full p-0 border border-gray-200"
                        >
                            <Minus className="h-4 w-4" />
                        </Button>

                        <Input
                            type="number"
                            value={value}
                            onChange={handleInputChange}
                            className="w-16 text-center text-lg pl-3 no-arrows"
                        />


                        <Button
                            variant="outline"
                            onClick={handleIncrement}
                            className="h-8 w-8 rounded-full p-0 border border-gray-200"
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>

                    <div className="flex gap-3 mt-2">
                        <button
                            variant="outline"
                            onClick={Reject}
                            className="flex-1 border border-red-500 text-red-500 px-6 py-2 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
                        >
                            Reject Request
                        </button>
                        <button
                            onClick={Accept}
                            className="flex-1 text-green-600 px-6 border border-green-600 py-2 rounded-md bg-green-50 hover:bg-green-100 transition-colors"
                        >
                            Accept Request
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default NumericInputModal;