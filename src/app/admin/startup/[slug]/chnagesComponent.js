import React, { useState } from 'react';
import { MdOutlineDescription, MdCheckCircle, MdPending } from 'react-icons/md';
import { FiFileText, FiExternalLink, FiCopy, FiTrash2 } from 'react-icons/fi';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { submitFinalReview, deleteChange } from '@/store/Action/startupAction';
import DeleteModal from '@/modals/deleteModal';
import { useDispatch } from 'react-redux';
import { DocumentViewer } from '@/components/component/DocumentViewer';
const ChangesDashboard = ({ requestedChanges, id }) => {
  const dispatch = useDispatch();

  const [isDocViewerOpen, setDocViewerOpen] = useState(false);
  const [currentDocumentUrl, setCurrentDocumentUrl] = useState('');

  const openDocViewer = docLink => {
    setCurrentDocumentUrl(docLink);
    setDocViewerOpen(true);
  };

  const handleAccept = changeId => {
    const changees = [parseInt(changeId)];
    dispatch(submitFinalReview(id, changees, []));
  };

  const handleReject = changeId => {
    const changees = [parseInt(changeId)];
    dispatch(submitFinalReview(id, [], changees));
  };

  const handleDelete = changeId => {
    const changes = [parseInt(changeId)];
    dispatch(deleteChange(id, changes));
  };

  const copyToClipboard = text => {
    navigator.clipboard.writeText(text);
  };

  const getStatusColor = status => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const pendingChanges = requestedChanges.filter(
    change => change.status === 'changes_requested',
  );
  const receivedChanges = requestedChanges.filter(
    change => change.status === 'changes_received',
  );

  const ChangeCard = ({ change, isPending }) => (
    <Card className="mb-4 transition-all duration-200 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <MdOutlineDescription className="text-xl text-blue-600" />
            <h3 className="text-lg font-semibold">
              {change.type === 'additionalFile' ||
              change.type === 'existingFile'
                ? change.filetitle
                : change.type === 'schemeSpecificAnswer'
                  ? change.schemeAnswerRef?.question?.questionText
                  : 'Unnamed Change'}
            </h3>
          </div>
          <Badge className={`${getStatusColor(change.status)} px-3 py-1`}>
            {change.status}
          </Badge>
        </div>

        {change.filetitle && (
          <div className="mb-4 flex items-center gap-4 rounded-md bg-gray-50 p-3">
            <FiFileText className="text-blue-600" />
            <span className="font-medium">{change.filetitle}</span>

            {change.type === 'existingFile' && (
              <Button
                variant="secondary"
                // size="sm"
                onClick={() => openDocViewer(change.oldValue)}
              >
                View Attached File
              </Button>
            )}
            {change.type === 'additionalFile' && (
              <Button
                className="bg-blue-600 text-white hover:bg-blue-700 hover:text-white"
                variant="secondary"
                // size="sm"
                onClick={() => openDocViewer(change.newValue)}
              >
                View Submitted File
              </Button>
            )}
          </div>
        )}

        {!change.filetitle && (
          <div className="space-y-3">
            {change.oldValue !== null && (
              <div className="flex items-center gap-2 rounded-md bg-gray-50 p-3">
                <span className="font-medium text-gray-600">Previous:</span>
                {change.type === 'schemeSpecificAnswer' &&
                change.schemeAnswerRef?.question?.type === 'file' ? (
                  <Button
                    variant="ghost"
                    // size="sm"
                    onClick={() => openDocViewer(change.oldValue)}
                  >
                    View Attached File
                  </Button>
                ) : change.schemeAnswerRef?.question?.type === 'text' ||
                  change.schemeAnswerRef?.question?.type === 'smcq' ? (
                  <span className="flex-1">{change.oldValue}</span>
                ) : change.schemeAnswerRef?.question?.type === 'mmcq' ? (
                  <span className="flex-1">
                    {(() => {
                      try {
                        const parsed = JSON.parse(change.oldValue);
                        return Array.isArray(parsed)
                          ? parsed.join(', ')
                          : change?.oldValue;
                      } catch {
                        return change?.oldValue;
                      }
                    })()}
                  </span>
                ) : (
                  <span className="flex-1">{change.oldValue}</span>
                )}
              </div>
            )}
            {change.newValue !== null && (
              <div className="flex items-center gap-2 rounded-md bg-blue-50 p-3">
                <span className="font-medium text-gray-600">New:</span>
                {/* <span className="flex-1">{change.newValue}</span> */}
                {change.type === 'schemeSpecificAnswer' &&
                change.schemeAnswerRef?.question?.type === 'file' ? (
                  <Button
                    variant="ghost"
                    // size="sm"
                    onClick={() => openDocViewer(change.newValue)}
                  >
                    View Attached File
                  </Button>
                ) : change.schemeAnswerRef?.question?.type === 'text' ||
                  change.schemeAnswerRef?.question?.type === 'smcq' ? (
                  <span className="flex-1">{change.newValue}</span>
                ) : change.schemeAnswerRef?.question?.type === 'mmcq' ? (
                  <span className="flex-1">
                    {(() => {
                      try {
                        const parsed = JSON.parse(change?.newValue);
                        return Array.isArray(parsed)
                          ? parsed.join(', ')
                          : change?.newValue;
                      } catch {
                        return change?.newValue;
                      }
                    })()}
                  </span>
                ) : (
                  <span className="flex-1">{change.newValue}</span>
                )}

                {change.schemeAnswerRef?.question?.type !== 'file' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(change.newValue)}
                  >
                    <FiCopy />
                  </Button>
                )}
              </div>
            )}
          </div>
        )}

        {change.note && (
          <div className="mt-4 rounded-md bg-gray-50 p-3 text-gray-600">
            <p className="text-sm italic">{change.note}</p>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <span className="text-sm text-gray-500">
            Updated: {new Date(change.updatedAt).toLocaleString()}
          </span>

          <div className="flex gap-2">
            {!isPending && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-green-600 hover:bg-green-50"
                  onClick={() => handleAccept(change.id)}
                >
                  <MdCheckCircle className="mr-1" />
                  Accept
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:bg-red-50"
                  onClick={() => handleReject(change.id)}
                >
                  <MdPending className="mr-1" />
                  Reject
                </Button>
              </>
            )}
            {isPending && (
              <DeleteModal
                title="Delete Changes"
                bodyText="These Requested Changes will be deleted Arey uou sure?"
                onRemove={() => handleDelete(change.id)}
                buttonText="Delete"
              />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="mx-auto max-w-5xl p-6">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Changes Dashboard
          </CardTitle>
        </CardHeader>
      </Card>

      <Tabs defaultValue="received" className="w-full">
        <TabsList className="mb-6 w-full border-b bg-transparent p-0">
          <div className="flex w-full gap-8">
            <TabsTrigger
              value="received"
              className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent transition-colors hover:text-blue-600 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600"
            >
              <span className="text-lg font-medium">Changes Received</span>
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                {receivedChanges.length}
              </Badge>
            </TabsTrigger>

            <TabsTrigger
              value="pending"
              className="flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent transition-colors hover:text-blue-600 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600"
            >
              <span className="text-lg font-medium">Pending Changes</span>
              <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                {pendingChanges.length}
              </Badge>
            </TabsTrigger>
          </div>
        </TabsList>

        <div className="mt-6">
          <TabsContent value="received" className="mt-0">
            {receivedChanges.length > 0 ? (
              <div className="grid gap-4">
                {receivedChanges.map(change => (
                  <ChangeCard
                    key={change.id}
                    change={change}
                    isPending={false}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center py-12">
                  <p className="text-lg text-gray-500">No changes received</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="pending" className="mt-0">
            {pendingChanges.length > 0 ? (
              <div className="grid gap-4">
                {pendingChanges.map(change => (
                  <ChangeCard
                    key={change.id}
                    change={change}
                    isPending={true}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center py-12">
                  <p className="text-lg text-gray-500">No pending changes</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </div>
      </Tabs>

      <DocumentViewer
        isOpen={isDocViewerOpen}
        closeModal={() => setDocViewerOpen(false)}
        documentUrl={currentDocumentUrl}
        title="View Attached Document"
      />
    </div>
  );
};

export default ChangesDashboard;
