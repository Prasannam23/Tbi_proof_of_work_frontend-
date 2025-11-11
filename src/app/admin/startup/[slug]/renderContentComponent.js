import Filetable from '@/components/startup/filetable';
import StartupOverview from './startupOverview';
import Evaluation from '@/components/startup/evaluation';
import { FiFileText, FiCopy, FiExternalLink } from 'react-icons/fi';
import { MdOutlineDescription } from 'react-icons/md';
import { AiOutlineCheckCircle } from 'react-icons/ai';
import toast, { Toaster } from 'react-hot-toast';
import RequestChangesForm from './requestForm';
import ChangesDashboard from './chnagesComponent';
import Equipment from './equipmentComponet';
import EvaluationScore from './EvaluationPage';

const copyToClipboard = (text) => {
  navigator.clipboard.writeText(text);
  toast.success('Copied to clipboard!');
};

export const renderContent = (selectButton, data ,setSelectedButton) => {
  const fixedFiles = [
    {
      fileName: 'Resume',
      fileLink: data?.resume || '',
      id: 0,
    },
    {
      fileName: 'Concept Note',
      fileLink: data?.conceptNote || '',
      id: 1,
    },
    {
      fileName: 'Aspect Note',
      fileLink: data?.aspectNote || '',
      id: 2,
    },
    {
      fileName: 'Aadhar Card',
      fileLink: data?.aadhar || '',
      id: 3,
    },
    {
      fileName: 'Deck',
      fileLink: data?.deck || '',
      id: 2,
    },

  ];
 
  const changesFiles = (data?.additionalFiles || [])
    
    .map((change, index) => ({
      fileName: change?.filetitle||`Additonal File-${index +1}`,
      fileLink: change?.fileLink,
      id: index + change?.id,
      overView: 'additional files',
    }));

  const allFiles = [...fixedFiles, ...changesFiles];

  const requestedChanges = data?.changes || [];

  switch (selectButton) {
    case 1:
      return (
        <div className="mt-8 flex flex-col justify-start gap-4 max-sm:w-min max-sm:justify-center sm:max-xl:w-[600px]">
          <StartupOverview data={data} />
        </div>
      );

    case 2:
      return <Filetable files={allFiles} />;

    case 3:
      return <EvaluationScore regId={data.id} status={data?.status||"notevaluted"} />;

    case 4:
      return (
       <ChangesDashboard requestedChanges={requestedChanges}  id = {data?.id}/>
      );

    case 5:
      return (
        <div className="mx-auto my-5 w-full sm:w-[100%]">
          <RequestChangesForm data={data}  setSelectedButton={setSelectedButton}/>
        </div>
      );
    case 6:
      return (
<Equipment/>
      )

    default:
      return (
        <div>
          <h1>DEFAULT CASE</h1>
        </div>
      );
  }
};
