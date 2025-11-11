'use client';

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getStartupDetail,
  directReviewStartup,
  onboardStartup,
  rejectStartup,
} from '@/store/Action/startupAction';
import { renderContent } from './renderContentComponent';
import { capitalize } from '@/utils/captalise';
import Spinner from '@/components/component/spinner';
import { ReviewDialog } from '@/modals/ReviewDiglog';
import toast from 'react-hot-toast';
import { useParams, useSearchParams } from 'next/navigation';
import EvaluationModal from './putUnderEvalutionDialog';
import { useRouter } from 'next/navigation';
import NavigationButtons from '@/components/buttons/navigationButton';
import DeleteModal from '@/modals/deleteModal';
import { Button } from '@/components/ui/button';

export default function Page({ params }) {
    const { loading,startupDetails,success } = useSelector(state => state.StartupReducer);
  const searchParams = useSearchParams();
  const router = useRouter();
  const tab = searchParams.get('tab');
  const [data, setData] = useState(null);
  const [selectedButton, setSelectedButton] = useState(1);
  const [showReviewDialog, setShowReviewDialog] = useState(false);

  const dispatch = useDispatch();
  useEffect(() => {
    if (tab) {
      const parsedTab = parseInt(tab);
      if (!isNaN(parsedTab)) {
        setSelectedButton(parsedTab);
      }
    }
  }, [tab]);
  


  useEffect(() => {
    const id = params.slug.split('-')[0];

    dispatch(getStartupDetail(id));
  }, [dispatch, params.slug]);

  useEffect(() => {
    if (success) {
      setData(startupDetails);
    }
  }, [startupDetails]);

  const handleDirectReview = async () => {
    if (data.id) {
      dispatch(directReviewStartup(data.id));
      window.location.reload();
    } else {
      toast.error('reg deleted succeffuly');
    }
  };

  function handleSelectButton(btn) {
    router.replace(`?tab=${btn}`);
  }

  function onBoard() {
    dispatch(onboardStartup(data.id));
    window.location.reload();
  }
  function Reject() {
    dispatch(rejectStartup(data.id));
    window.location.reload();
  }

  return (
    <>
      {loading && <Spinner />}

      <div className="w-full px-4">
        <NavigationButtons />
        <div className="flex h-[80vh] w-full flex-col gap-2 border border-gray-300 bg-gray-50 px-3 py-2 sm:flex-row">
          {/* Sidebar */}
          <div className="flex h-[100%] w-full flex-col items-center overflow-y-auto border-r border-gray-300 bg-white p-4 shadow-md sm:w-1/4">
            <img
              src={
                data?.startupLogo ||
                'https://as2.ftcdn.net/v2/jpg/02/38/40/55/1000_F_238405533_yyX4K55OmH2LiM7LQ01ITn6kl0b6J6K8.jpg'
              }
              alt="Startup Logo"
              className="mb-6 h-[160px] w-[150px] rounded-lg"
            />
            <div className="flex w-full flex-col gap-4">
              <button
                onClick={() => handleSelectButton(1)}
                className={`h-[50px] w-full rounded-lg border border-gray-200 text-center font-medium transition-all duration-500 ${
                  selectedButton === 1
                    ? 'translate-x-1 bg-[#1E3A8A] text-white'
                    : 'bg-white text-gray-700 hover:bg-[#1E3A8A] hover:text-white'
                }`}
              >
                Overview
              </button>

              <button
                onClick={() => handleSelectButton(2)}
                className={`h-[50px] w-full rounded-lg border border-gray-200 text-center font-medium transition-all duration-500 ${
                  selectedButton === 2
                    ? 'translate-x-1 bg-[#1E3A8A] text-white'
                    : 'bg-white text-gray-700 hover:bg-[#1E3A8A] hover:text-white'
                }`}
              >
                Files/Docs
              </button>

              <button
                onClick={() => handleSelectButton(3)}
                className={`h-[50px] w-full rounded-lg border border-gray-200 text-center font-medium transition-all duration-500 ${
                  selectedButton === 3
                    ? 'translate-x-1 bg-[#1E3A8A] text-white'
                    : 'bg-white text-gray-700 hover:bg-[#1E3A8A] hover:text-white'
                }`}
              >
                Evaluation History
              </button>

              {!['rejected', 'onboarded', 'underevaluation'].includes(data?.status) && (
                <button
                  onClick={() => handleSelectButton(4)}
                  className={`h-[50px] w-full rounded-lg border border-gray-200 text-center font-medium transition-all duration-500 ${
                    selectedButton === 4
                      ? 'translate-x-1 bg-[#1E3A8A] text-white'
                      : 'bg-white text-gray-700 hover:bg-[#1E3A8A] hover:text-white'
                  }`}
                >
                  Changes
                </button>
              )}

              {[
                'evaluated',
                'evaluated_docs_requested',
                'evaluated_docs_received',
                'verified',
                'new',
                'inreview_changes_requested',
                'inreview_changes_received',
                'reviewed',
              ].includes(data?.status) && (
                <>
                  <button
                    onClick={() => handleSelectButton(5)}
                    className={`h-[50px] w-full rounded-lg border border-gray-200 text-center font-medium transition-all duration-500 ${
                      selectedButton === 5
                        ? 'translate-x-1 bg-[#1E3A8A] text-white'
                        : 'bg-white text-gray-700 hover:bg-[#1E3A8A] hover:text-white'
                    }`}
                  >
                    Additional Changes
                  </button>
                </>
              )}

              {/* Direct Review Button */}
              {(data?.status == 'inreview_changes_received' ||
                data?.status == 'new' ||
                data?.status == 'inreview_changes_requested') && (
                <button
                  onClick={() => setShowReviewDialog(true)}
                  className="mt-4 h-[50px] w-full rounded-lg border border-green-500 bg-green-500 text-lg font-semibold text-white transition-all duration-300 hover:bg-green-600"
                >
                  Direct Review
                </button>
              )}
              {(data?.status == 'evaluated' ||
                data?.status == 'evaluated_docs_received' ||
                data?.status == 'evaluated_docs_requested') && (
                <button
                  onClick={() => setShowReviewDialog(true)}
                  className="mt-4 h-[50px] w-full rounded-lg border border-green-500 bg-green-500 text-lg font-semibold text-white transition-all duration-300 hover:bg-green-600"
                >
                  Direct Verify
                </button>
              )}
              {data?.status == 'reviewed' &&
                data?.status != 'underevaluation' && (
                  <EvaluationModal regId={data.id} />
                )}
              {(data?.status === 'underevaluation' ||
                data?.status === 'evaluated' ||
                data?.status === 'evaluated_docs_received' ||
                data?.status === 'evaluated_docs_requested') && (
                <EvaluationModal regId={data.id} flag={1} />
              )}

              {data?.status == 'verified' && (
                <div className="flex-col gap-2 justify-between px-4">
                  <DeleteModal
                    title={'Onboard Startup'}
                    bodyText={'Are you sure you want  to Onboard this Startup ?'}
                    onRemove={onBoard}
                    buttonText={'Onboard'}
                    buttonComponent={
                      <Button className="rounded-md bg-[#1E3A8A] hover:bg-blue-600 hover:text-white mb-2 px-4 py-2 text-white">
                        Onboard
                      </Button>
                    }
                  />
                  <DeleteModal
                    title={'Reject Startup'}
                    bodyText={'Are you sure  you want to Reject Startup'}
                    onRemove={Reject}
                    buttonText={'On Board'}
                    buttonComponent={
                      <Button className="rounded-md bg-red-500 hover:bg-red-600 hover:text-white px-6 py-2 text-white">
                        Reject
                      </Button>
                    }
                  />
                </div>
              )}
            </div>
          </div>

          {/* Content Area */}
          <div className="h-[100%] w-full overflow-y-auto rounded-lg bg-white p-6 shadow-lg sm:w-3/4">
            <div className="mb-6">
              <h4 className="mb-2 text-xl font-bold">
                {capitalize(data?.startupName) || 'Startup Name'}
              </h4>
              <p className="text-gray-600">
                {capitalize(data?.ideaDescription) || 'No description provided'}
              </p>
            </div>
            <div className="h-[60vh] max-h-full">
              {renderContent(
                selectedButton || 1,
                data || {},
                setSelectedButton,
              )}
            </div>
          </div>
        </div>
      </div>

      <ReviewDialog
        open={showReviewDialog}
        onOpenChange={setShowReviewDialog}
        onConfirm={handleDirectReview}
        status={data?.status}
        startupName={data?.startupName || 'Untitled Startup'}
      />
    </>
  );
}
