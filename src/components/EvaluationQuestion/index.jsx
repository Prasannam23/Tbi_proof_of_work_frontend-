'use client';
import { useEffect, useState, useRef } from 'react';
import { Questions } from './question';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { fetchEvaluationQuestion } from '@/store/Action/evaltionQuestionAction';
import { addEvaluationQuestion } from '@/store/Action/evaltionQuestionAction';
import Spinner from '../component/spinner';
import { removeEvaluationQuestion } from '@/store/Action/evaltionQuestionAction';
import toast from 'react-hot-toast';
import { Button } from '../ui/button';
export default function EvaluationQuestions({ schemeId }) {
  const [questions, setQuestions] = useState([]);
  const questionRefs = useRef([]);
  const dispatch = useDispatch();
  const { loading, question, error, success } = useSelector(
    state => state.EvaluationQuestionReducer,
  );

  useEffect(() => {
    dispatch(fetchEvaluationQuestion(schemeId));
  }, [schemeId]);

  useEffect(() => {
    if (!success) {
      dispatch(fetchEvaluationQuestion(schemeId));
    } else {
      setQuestions(question.map(question => ({ ...question, status: 'old' })));
    }
  }, [question]);

  useEffect(() => {}, [questions]);

  function updateSpecificField(id, property, newValue) {
    setQuestions(prevQuestions =>
      prevQuestions.map(question =>
        question.id === id ? { ...question, [property]: newValue } : question,
      ),
    );
  }
  function handleSubmit() {
    const newQuestion = questions
      .filter(q => q.status == 'new')
      .map(q => ({ questionText: q?.questionText }));
    if (newQuestion.length === 0) {
      toast.error('No Question modified or added');
      return;
    }
    dispatch(addEvaluationQuestion(parseInt(schemeId), newQuestion));
  }

  function addNewQuestion() {
    setQuestions(prevQuestions => [
      ...prevQuestions,
      {
        id: uuidv4() + prevQuestions.length + 1,
        type: 'text',
        options: [],
        marks: 0,
        questionText: 'New question',
        status: 'new',
      },
    ]);

    setTimeout(() => {
      if (questionRefs.current[questions.length]) {
        questionRefs.current[questions.length].scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }, 250);
  }

  function setQuestionText(id, value) {
    updateSpecificField(id, 'questionText', value);
  }

  function deleteQuestion(index, id) {
    if (questions[index].status == 'new') {
      setQuestions(prevQuestions =>
        prevQuestions.filter((q, index) => q.id != id),
      );
      toast.success('Question removed succeffuly');
      return;
    }
    const newQuestion = questions
      .filter(q => q.status == 'new')
      .map(q => ({ questionText: q?.questionText }));
    if (newQuestion.length > 0) {
      toast.error('pls save local question');
    } else {
      const toremoveQuestion = [id];

      toast.promise(
        dispatch(removeEvaluationQuestion(schemeId, toremoveQuestion)),
        {
          loading: loading || 'Removing...',
          success: success ? (
            <b> Question Successfully removed! </b>
          ) : (
            'Successfully removed!'
          ),
          error: error ? (
            <b> {error?.messaage || 'Could not Remove.'}</b>
          ) : (
            'An error occurred.'
          ),
        },
      );
    }
  }

  function scrollToQuestion(index) {
    questionRefs.current.forEach(ref => {
      if (ref) ref.classList.remove('highlight');
    });

    if (questionRefs.current[index]) {
      questionRefs.current[index].scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      questionRefs.current[index].classList.add('highlight');

      setTimeout(() => {
        if (questionRefs.current[index]) {
          questionRefs.current[index].classList.remove('highlight');
        }
      }, 3000);
    }
  }

  return (
    <>
      {loading && <Spinner />}
      <div className="no-scrollbar m-2 flex h-[100%] w-[98%] flex-row justify-between overflow-hidden overflow-x-hidden">
        {/* Left Section */}
        <div className="m-2 flex h-[100%] max-h-[80vh] w-full flex-col sm:w-[65%]">
          <div className="no-scrollbar flex h-full max-h-[85vh] w-full flex-col overflow-y-scroll p-2">
            {questions.map((question, index) => (
              <div
                key={question.id}
                ref={el => (questionRefs.current[index] = el)}
              >
                <Questions
                  index={index}
                  question={question}
                  setQuestionText={setQuestionText}
                  deleteQuestion={deleteQuestion}
                />
              </div>
            ))}
          </div>
          <Button
            onClick={addNewQuestion}
            className="mt-2 w-fit rounded-md bg-[#1E3A8A] px-4 py-2 text-sm text-white"
          >
            Add New Question
          </Button>
          <div className="flex w-full items-center justify-center">
            <Button
              onClick={() => {
                handleSubmit();
              }}
              className="mb-2 mt-4 w-fit rounded-md bg-[#1E3A8A] px-10 py-4 text-white shadow-xl drop-shadow-xl"
            >
              Save Questions
            </Button>
          </div>
        </div>

        <div className="m-2 hidden h-full max-h-[80vh] w-full flex-col sm:flex sm:w-[24%]">
          <div className="custom-scrollbar flex h-full max-h-[85vh] w-full flex-col overflow-y-scroll p-2">
            {questions.map((question, index) => (
              <div
                key={question.id}
                className="mb-4 cursor-pointer rounded-lg border border-gray-100 bg-white p-4 transition-all duration-200 hover:shadow-md"
                onClick={() => scrollToQuestion(index)}
              >
                <div className="mb-3 flex items-start justify-between gap-2">
                  <h1 className="text-lg font-semibold text-gray-800">{`Question ${index + 1}`}</h1>
                  <div className="flex flex-col items-end">
                    <span className="mb-1 text-xs text-gray-500">Status</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        question.status === 'new'
                          ? 'border border-amber-200 bg-amber-50 text-amber-700'
                          : 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {question.status === 'new' ? 'Not Saved' : 'Saved'}
                    </span>
                  </div>
                </div>

                <div className="mt-2 w-full max-w-[280px]">
                  <p className="line-clamp-2 min-h-[40px] break-words text-sm text-gray-600">
                    {question.questionText || 'No question text'}
                  </p>
                </div>

                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full ${
                      question.status === 'new'
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                    }`}
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
