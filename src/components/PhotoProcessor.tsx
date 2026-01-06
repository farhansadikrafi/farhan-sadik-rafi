import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, Loader2, Check } from 'lucide-react';
import { removeBackground, loadImage } from '@/utils/backgroundRemoval';
import { useToast } from '@/hooks/use-toast';

interface PhotoProcessorProps {
  onPhotoProcessed: (imageUrl: string) => void;
}

export const PhotoProcessor: React.FC<PhotoProcessorProps> = ({ onPhotoProcessed }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isProcessed, setIsProcessed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please select an image file.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      toast({
        title: "Processing image...",
        description: "Removing background, this may take a moment.",
      });

      // Load the image
      const imageElement = await loadImage(file);
      
      // Remove background
      const processedBlob = await removeBackground(imageElement);
      
      // Create URL for the processed image
      const processedImageUrl = URL.createObjectURL(processedBlob);
      
      // Call the callback with the new image URL
      onPhotoProcessed(processedImageUrl);
      
      setIsProcessed(true);
      toast({
        title: "Success!",
        description: "Background removed successfully.",
      });
      
    } catch (error) {
      console.error('Error processing image:', error);
      toast({
        title: "Processing failed",
        description: "There was an error removing the background. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="absolute top-4 right-4 z-10">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      <Button
        onClick={handleButtonClick}
        disabled={isProcessing}
        variant="secondary"
        size="sm"
        className="backdrop-blur-md bg-background/80 border border-border/50"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Processing...
          </>
        ) : isProcessed ? (
          <>
            <Check className="w-4 h-4 mr-2" />
            Processed
          </>
        ) : (
          <>
            <Upload className="w-4 h-4 mr-2" />
            Update Photo
          </>
        )}
      </Button>
    </div>
  );
};