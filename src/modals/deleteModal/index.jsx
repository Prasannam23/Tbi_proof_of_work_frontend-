import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Trash2 } from 'lucide-react';
import { capitalize } from "@/utils/captalise";

export default function DeleteModal({ title, bodyText, onRemove, bg, buttonText="Delete", buttonComponent }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {buttonComponent ? buttonComponent : (
          <Button
            variant="destructive"
            
            className="w-fit px-4 py-2 bg-red-600 hover:bg-red-200 text-white transition-colors duration-200"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            {capitalize(buttonText) || "Delete"}
          </Button>
        )}
      </AlertDialogTrigger>

      <AlertDialogContent className="max-w-md bg-white">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-semibold text-gray-900">
            {title || "Confirm Deletion"}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-600 mt-2">
            {bodyText || "This action cannot be undone. This will permanently delete the mentor from our database."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mt-6">
          <AlertDialogCancel className="bg-gray-100 hover:bg-gray-200 text-gray-900">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onRemove}
            className={buttonText=='Delete'?'bg-red-600 hover:bg-red-700 text-white' : 'bg-blue-700 hover:bg-blue-700 text-white'}
          >
            {buttonText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}