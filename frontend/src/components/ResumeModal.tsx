import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Minimize2, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleDownload = () => {
    const resumeUrl = 'https://drive.google.com/file/d/1-I3zY6O7ZqvsyQpCA0QTHOzlaFodQoRX/view?usp=sharing';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Sahil_Gautam_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenInNewTab = () => {
    window.open('https://drive.google.com/file/d/1-I3zY6O7ZqvsyQpCA0QTHOzlaFodQoRX/view?usp=sharing', '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
            isFullScreen ? 'bg-background' : 'bg-black/50 backdrop-blur-sm'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={`bg-background border border-border/20 rounded-2xl shadow-2xl ${
              isFullScreen 
                ? 'w-full h-full max-w-none max-h-none' 
                : 'max-w-4xl w-full max-h-[90vh]'
            }`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border/20">
              <h2 className="text-xl font-semibold">Sahil Gautam - Resume</h2>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDownload}
                  className="flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleOpenInNewTab}
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in New Tab
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFullScreen(!isFullScreen)}
                  className="flex items-center gap-2"
                >
                  {isFullScreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                  {isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Close
                </Button>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className={`${isFullScreen ? 'h-[calc(100vh-80px)]' : 'h-[calc(90vh-120px)]'}`}>
              <object
  data="https://drive.google.com/file/d/1-I3zY6O7ZqvsyQpCA0QTHOzlaFodQoRX/view?usp=sharing"
  type="application/pdf"
  className="w-full h-full rounded-b-2xl"
>
  <p>
    Your browser does not support inline PDFs. 
    <a href="https://drive.google.com/file/d/1-I3zY6O7ZqvsyQpCA0QTHOzlaFodQoRX/view?usp=sharing" target="_blank" rel="noopener noreferrer">Download Resume</a>
  </p>
</object>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};