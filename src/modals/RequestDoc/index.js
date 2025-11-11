import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FileText } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { requestDocument } from '@/store/Action/incubationAction';

const RequestDocModal = ({ startupId }) => {
  const [open, setOpen] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleRequestDoc = () => {
    if (!docTitle.trim() || !description.trim()) {
      return;
    }
    dispatch(requestDocument(startupId, docTitle, description));
    setOpen(false);
    setDocTitle('');
    setDescription('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="bg-blue-50 text-blue-600 hover:bg-blue-100"
        >
          Request Document
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Request Document
          </DialogTitle>
        </DialogHeader>

        <div className="mt-6 space-y-6">
          <Card className="border-blue-100 bg-blue-50 p-4">
            <div className="flex items-start space-x-4">
              <div className="rounded-lg bg-blue-100 p-2">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="space-y-4">
                  <div>
                    <Label
                      htmlFor="docTitle"
                      className="text-sm font-medium text-gray-700"
                    >
                      Document Title
                    </Label>
                    <Input
                      id="docTitle"
                      value={docTitle}
                      onChange={e => setDocTitle(e.target.value)}
                      placeholder="Enter document title"
                      className="mt-1 bg-white"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="description"
                      className="text-sm font-medium text-gray-700"
                    >
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      placeholder="Enter document description"
                      className="mt-1 resize-none bg-white"
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <div className="text-sm text-gray-500">
              Clicking request will send a notification to the startup to upload
              the requested document.
            </div>

            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => {
                  setOpen(false);
                  setDocTitle('');
                  setDescription('');
                }}
                className="px-4"
              >
                Cancel
              </Button>
              <Button
                onClick={handleRequestDoc}
                className="bg-blue-600 px-4 hover:bg-blue-700"
                disabled={!docTitle.trim() || !description.trim()}
              >
                Request Document
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RequestDocModal;
