import {
  updateScreeningQuestions,
} from '@/store/Action/fetchAllScreeningQuestionAction';
import { Plus, Trash } from 'lucide-react';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import AddQuestionDialog from '../component/AddQuestionDialog';
import { useRouter } from 'next/navigation';

const ProgramQuestions = ({ program }) => {
  const dispatch = useDispatch();
const router=useRouter();
  const [localQuestions, setLocalQuestions] = useState(program.questions || []);
  const [questionsToDelete, setQuestionsToDelete] = useState([]);
  const [addQuestionModalOpen, setAddQuestionModalOpen] = useState(false);

  useEffect(() => {
    if (program.questions) {
      setLocalQuestions(program.questions);
    }
  }, [program.questions]);

  const questionToAdd = useMemo(
    () => localQuestions.filter((q) => !q.id),
    [localQuestions]
  );

  const handleAddQuestionBtn = useCallback(() => {
    setAddQuestionModalOpen(true);
  }, []);

  const deleteLocalQuestion = useCallback((questionId) => {
    if (!questionId) return;
    setQuestionsToDelete((prev) => [...prev, { id: questionId }]);
    setLocalQuestions((prev) => prev.filter((q) => q.id !== questionId));
  }, []);

  const saveChanges = useCallback(() => {
    if (questionsToDelete.length === 0 && questionToAdd.length === 0) return;

    dispatch(updateScreeningQuestions(program.id, questionToAdd, questionsToDelete));
    setQuestionsToDelete([]);
    window.location.reload();
  }, [dispatch, program.id, questionToAdd, questionsToDelete]);

  return (
    <section>
      <h1 className="py-4 text-center text-xl font-bold">Scheme Questions</h1>

      <div className="flex flex-col gap-4 px-4">
        {localQuestions.map((ques, quesIdx) => (
          <div key={`localQues${quesIdx}`}>
            <div className="flex items-center justify-between pb-4">
              <h3 className="p-2 text-lg font-semibold">
                {ques.questionText}
              </h3>
              <button
                className="rounded-sm p-2 text-rose-600 transition-colors hover:bg-zinc-200"
                onClick={() => deleteLocalQuestion(ques.id)}
              >
                <Trash />
              </button>
            </div>

            {(ques.type === 'mmcq' || ques.type === 'smcq') && (
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {ques.options?.map((opt, idx) => (
                  <div
                    key={`Ques${quesIdx}opt${idx}`}
                    className="rounded-md border-2 border-dashed border-zinc-400 px-4 py-2"
                  >
                    {idx + 1}. {opt}
                  </div>
                ))}
              </div>
            )}

            {ques.type === 'text' && (
              <Textarea readOnly defaultValue="Text Question" />
            )}

            {ques.type === 'file' && (
              <Textarea readOnly defaultValue="File Input" />
            )}
          </div>
        ))}

        <div className="flex gap-4">
          <Button
            className="w-full bg-zinc-100 hover:bg-zinc-200 transition-colors duration-75 text-black"
            onClick={handleAddQuestionBtn}
          >
            <Plus className="mr-2" />
            Add Question
          </Button>

          <Button
            disabled={questionsToDelete.length === 0 && questionToAdd.length === 0}
            className="w-full text-white bg-blue-700 hover:bg-blue-900 transition-colors duration-75"
            onClick={saveChanges}
          >
            Save Changes
          </Button>
        </div>
      </div>

      <AddQuestionDialog
        isOpen={addQuestionModalOpen}
        closeModal={() => setAddQuestionModalOpen(false)}
        setCustomQuestions={setLocalQuestions}
      />
    </section>
  );
};

export default ProgramQuestions;
