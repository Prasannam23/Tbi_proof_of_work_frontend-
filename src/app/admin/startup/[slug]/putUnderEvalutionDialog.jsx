import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  changeEvalutionDate,
  putUnderEvaluation,
} from '@/store/Action/startupAction';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const EvaluationModal = ({ regId, flag }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);
  const { loading, error, success } = useSelector(
    state => state.StartupReducer,
  );

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Default to today

  const handlePutUnderEvaluation = () => {
    if (flag == 1) {
      dispatch(changeEvalutionDate(regId, date));
    } else {
      toast.promise(
        dispatch(putUnderEvaluation(regId, date)).then(() => {
          setOpen(false); // Close modal on success
        }),
        {
          loading: loading || 'Putting...',
          success: <b>Startup put to underevaluation!</b>,
          error: error ? (
            <b>{error?.message || 'Could not Put.'}</b>
          ) : (
            'An error occurred.'
          ),
        },
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="p-2 border border-green-500 bg-green-500 text-lg font-semibold text-white transition-all duration-300 hover:bg-green-600">
          {flag == 1 ? 'Change Evaluation Date' : ' Put Under Evaluation'}
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-lg bg-white shadow-lg sm:max-w-[425px]">
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="text-xl font-bold text-gray-900">
            Set {flag == 1 && 'new'} Evaluation Date
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 px-4 py-6">
          <div className="flex flex-col space-y-3">
            <label className="text-sm font-medium text-gray-700">
              Select Date
            </label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="rounded-md border border-gray-200 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="YYYY-MM-DD"
            />
            <div className="text-sm text-gray-500">
              Format: YYYY-MM-DD (e.g., 2025-02-04)
            </div>
          </div>
          <div className="flex justify-end space-x-3 border-t pt-4">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-gray-200 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePutUnderEvaluation}
              className="bg-green-500 font-medium text-white shadow-sm hover:bg-green-600"
            >
              Confirm
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EvaluationModal;
