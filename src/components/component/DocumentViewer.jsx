'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, Download, X } from 'lucide-react';
import DocViewer, { PDFRenderer } from 'react-doc-viewer-agt';

import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

export function DocumentViewer({ documentUrl, title, isOpen, closeModal }) {
  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="flex h-[80vh] w-[90vw] max-w-4xl flex-col bg-white text-black">
        <DialogHeader className="flex flex-shrink-0 flex-row items-center justify-between border-b pb-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-muted-foreground" />
            <DialogTitle className="text-xl">
              {title || 'Document Viewer'}
            </DialogTitle>
          </div>
          <div className="flex items-center gap-2">
            {documentUrl && (
              <Button className="mr-4" variant="outline" size="icon" asChild>
                <a href={documentUrl} download>
                  <Download className="h-4 w-4" />
                </a>
              </Button>
            )}
          </div>
        </DialogHeader>

        <ScrollArea className="mt-4 flex-grow">
          {documentUrl && (
            <DocViewer
              documents={[{ uri: documentUrl }]}
              pluginRenderers={[PDFRenderer]}
            />
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
