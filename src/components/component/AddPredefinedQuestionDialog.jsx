'use client';

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Trash } from 'lucide-react';

export function AddPredefinedQuestionDialog({
  isOpen,
  closeModal,
  questions,
  selectedQuestions,
  setSelectedQuestions,
  customQuestions,
  setCustomQuestions,
}) {
  const [activeTab, setActiveTab] = useState(0);

  const [questionTitle, setQuestionTitle] = useState('');
  const [questionType, setQuestionType] = useState('');
  const [options, setOptions] = useState([]);

  const updateOptions = (idx, val) => {
    setOptions(opt => {
      const updatedOptions = [...opt];
      updatedOptions[idx] = val;
      return updatedOptions;
    });
  };

  const addOption = () => {
    setOptions(opt => [...opt, '']);
  };

  const removeOption = idx => {
    setOptions(opt => opt.filter((_, i) => i !== idx));
  };

  const removeCustomQuestion = idx => {
    setCustomQuestions(ques => ques.filter((_, i) => i !== idx));
  };

  const handleAddCustomQuestion = e => {
    e.preventDefault();

    const newQues = {
      type: questionType,
      questionText: questionTitle,
    };

    if (options.length > 0) newQues.options = options;

    setCustomQuestions(q => [...q, newQues]);

    setQuestionTitle('');
    setQuestionType('');
    setOptions([]);
    closeModal();
  };

  const handleChange = (quesId, value) => {
    if (!value) setSelectedQuestions(ques => ques.filter(q => q.id !== quesId));
    else setSelectedQuestions(ques => [...ques, { id: quesId }]);
  };

  const isChecked = quesId =>
    Boolean(selectedQuestions.find(q => q.id === quesId));

  const handleSubmit = e => {
    e.preventDefault();
    closeModal();
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="flex h-[80vh] w-[90vw] max-w-4xl flex-col bg-white text-black">
        <DialogHeader className="flex flex-shrink-0 flex-row items-center justify-between border-b pb-4">
          <div className="flex items-center gap-2">
            <DialogTitle className="text-xl">Select Questions</DialogTitle>
          </div>
        </DialogHeader>
        <div className="flex border-b">
          <button
            type="button"
            className={`flex-1 px-4 py-2 text-center ${
              activeTab === 0 ? 'border-b-2 border-blue-500 font-bold' : ''
            }`}
            onClick={() => setActiveTab(0)}
          >
            Select Questions
          </button>
          <button
            type="button"
            className={`flex-1 px-4 py-2 text-center ${
              activeTab === 1 ? 'border-b-2 border-blue-500 font-bold' : ''
            }`}
            onClick={() => setActiveTab(1)}
          >
            Add Custom Question
          </button>
        </div>

        {activeTab === 0 && (
          <form
            className="flex h-full flex-col overflow-y-auto"
            onSubmit={handleSubmit}
          >
            <ScrollArea className="">
              <div className="flex flex-col gap-4 px-4 py-4">
                {questions &&
                  questions.map((question, idx) => (
                    <div
                      className="flex items-center gap-4"
                      key={`question-${idx}`}
                    >
                      <input
                        id={question.id}
                        type="checkbox"
                        checked={isChecked(question.id)}
                        onChange={e =>
                          handleChange(question.id, e.target.checked)
                        }
                      />
                      <Label htmlFor={question.id} className="grow">
                        {question.questionText}
                      </Label>
                    </div>
                  ))}

                {customQuestions &&
                  customQuestions.map((question, idx) => (
                    <div
                      className="flex items-center gap-4"
                      key={`customQues-${idx}`}
                    >
                      <input
                        id={`customQues${idx}`}
                        type="checkbox"
                        checked={true}
                        readOnly
                      />
                      <Label htmlFor={`customQues${idx}`} className="grow">
                        {question.questionText}
                      </Label>

                      <Button
                        variant="ghost"
                        type="button"
                        onClick={() => removeCustomQuestion(idx)}
                      >
                        <Trash />
                      </Button>
                    </div>
                  ))}
              </div>
            </ScrollArea>

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={closeModal}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="rounded-md bg-[#3b4db4] px-6 py-2 text-white"
              >
                Save
              </Button>
            </DialogFooter>
          </form>
        )}

        {activeTab === 1 && (
          <form
            className="flex h-full flex-col overflow-y-auto"
            onSubmit={handleAddCustomQuestion}
          >
            <ScrollArea className="">
              <div className="flex flex-col gap-4 px-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-sm font-medium">
                    Question Title
                  </Label>
                  <Input
                    id="title"
                    value={questionTitle}
                    onChange={e => {
                      setQuestionTitle(e.target.value);
                    }}
                    placeholder="Enter question title"
                    className="w-full"
                    autoComplete="off"
                    required
                  />
                  {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="questionType" className="text-sm font-medium">
                    Question Type
                  </Label>
                  <Select
                    onValueChange={val => setQuestionType(val)}
                    value={questionType}
                    required
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Question Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="smcq">Single MCQ</SelectItem>
                      <SelectItem value="mmcq">Multiple MCQ</SelectItem>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="file">File</SelectItem>
                    </SelectContent>
                  </Select>
                  {/* {error && <p className="text-sm text-red-500">{error}</p>} */}
                </div>

                {(questionType === 'smcq' || questionType === 'mmcq') && (
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Options</div>

                    <div className="flex flex-col gap-4">
                      {options.map((option, idx) => (
                        <div
                          key={`option-${idx}`}
                          className="flex items-center gap-2"
                        >
                          <Label
                            htmlFor={`option-${idx}`}
                            className="shrink-0 grow text-sm font-medium"
                          >
                            Option {idx + 1}:
                          </Label>

                          <Input
                            id={`option-${idx}`}
                            value={option}
                            onChange={e => updateOptions(idx, e.target.value)}
                            placeholder="Enter option"
                            className="grow"
                            autoComplete="off"
                            required
                          />

                          <Button
                            variant="ghost"
                            type="button"
                            onClick={() => removeOption(idx)}
                          >
                            <Trash />
                          </Button>
                        </div>
                      ))}

                      <Button
                        variant="ghost"
                        className="flex w-full items-center"
                        type="button"
                        onClick={addOption}
                      >
                        <Plus />
                        Add Option
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={closeModal}>
                Cancel
              </Button>
              <Button
                type="submit"
                className="rounded-md bg-[#3b4db4] px-6 py-2 text-white"
              >
                Add Question
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
