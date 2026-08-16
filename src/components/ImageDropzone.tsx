import { useRef, useState } from "react";
import { ImagePlus, LoaderCircle, UploadCloud } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface ImageDropzoneProps {
  title: string;
  description: string;
  multiple?: boolean;
  disabled?: boolean;
  onFilesSelected: (files: File[]) => Promise<void>;
}

export function ImageDropzone({
  title,
  description,
  multiple = false,
  disabled = false,
  onFilesSelected,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0 || disabled) {
      return;
    }

    setIsUploading(true);

    try {
      await onFilesSelected(Array.from(files));
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) {
          setIsDragging(true);
        }
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={async (event) => {
        event.preventDefault();
        setIsDragging(false);
        await handleFiles(event.dataTransfer.files);
      }}
      className={`rounded-[1.5rem] border border-dashed p-5 transition-colors ${
        isDragging
          ? "border-primary bg-primary/10"
          : "border-primary/20 bg-secondary/20"
      } ${disabled ? "opacity-60" : ""}`}
    >
      <div className="flex flex-col items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/15 bg-primary/12">
          {isUploading ? (
            <LoaderCircle className="h-5 w-5 animate-spin text-primary" />
          ) : (
            <UploadCloud className="h-5 w-5 text-primary" />
          )}
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={disabled || isUploading}
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus className="h-4 w-4" />
            {isUploading ? "Uploading..." : "Select image"}
          </Button>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={async (event) => {
          await handleFiles(event.target.files);
          event.target.value = "";
        }}
      />
    </div>
  );
}
