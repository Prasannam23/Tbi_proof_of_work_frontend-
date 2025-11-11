import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "@/components/ui/alert-dialog";
import { useEffect, useState } from "react";
  
 export  const ReviewDialog = ({ open, onOpenChange, onConfirm, startupName  ,status}) => {
  const [flag ,setFlag] = useState("Review")
  useEffect(()=>{
    if(status=="evaluated"||status=="evaluated_docs_received"||status=="evaluated_docs_requested"){
         setFlag("Verify")
    }
  },[status])
    return (
      <AlertDialog open={open} onOpenChange={onOpenChange}>
        <AlertDialogContent className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
          <AlertDialogHeader className="space-y-3">
            <AlertDialogTitle className="text-xl font-semibold text-gray-900">
              Confirm Direct {flag}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-600">
              <p className="mb-2">
                This action will directly {flag} the startup. All pending changes will be accepted
                and any requested changes will be deleted.
              </p>
              <div className="mt-4 p-3 bg-gray-50 rounded-md">
                <p className="font-medium text-gray-700">Startup Name:</p>
                <p className="text-gray-600">{startupName}</p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6 flex gap-3">
            <AlertDialogCancel className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-md transition-colors">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={onConfirm}
              className="flex-1 px-4 py-2 bg-green-500 text-white hover:bg-green-600 rounded-md transition-colors"
            >
              Confirm {flag}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  };