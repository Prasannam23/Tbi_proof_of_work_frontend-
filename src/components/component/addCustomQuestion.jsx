'use client';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Textarea } from '../ui/textarea';
import { DialogClose } from '@/components/ui/dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Toaster, toast } from 'react-hot-toast';

export function DialogDemo({ setCustomQuestion }) {
  const [newQuestion, setNewQuestion] = useState('');

  const handleSave = () => {
    const wordCount = newQuestion.trim().split(/\s+/).length;

    // Check if the question contains at least 4 words
    if (wordCount < 4) {
      toast.error('Please enter at least 4 words.');
      return;
    }

    setCustomQuestion(prevQuestions => [
      ...prevQuestions,
      {
        name: `${Date.now().toString()}-${Math.floor(Math.random() * 10000)}`,
        type: 'text',
        questionText: newQuestion,
      },
    ]);
    setNewQuestion(''); // Clear the input after saving
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="mr-3 bg-white px-5 py-4">
          Add Custom
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle>Add New Question</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Textarea
              className="focus h-32 w-[200px] min-w-[22vw] rounded-lg border border-gray-300 p-4"
              onChange={e => setNewQuestion(e.target.value)}
              value={newQuestion}
              placeholder="Type your question here"
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" onClick={handleSave}>
              Save
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
