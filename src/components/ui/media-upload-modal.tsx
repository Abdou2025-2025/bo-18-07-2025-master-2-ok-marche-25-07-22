import { useRef, useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, Image, Video } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface MediaUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File, type: 'image' | 'video') => void;
}

export const MediaUploadModal = ({ isOpen, onClose, onUpload }: MediaUploadModalProps) => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video' | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [selectedFile]);

  useEffect(() => {
    if (!isOpen) {
      setSelectedFile(null);
      setPreviewUrl(null);
      setFileType(null);
      setError(null);
    }
  }, [isOpen]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError("Le fichier ne doit pas dépasser 10MB");
      return;
    }
    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      setError("Seuls les fichiers image ou vidéo sont acceptés");
      return;
    }
    setSelectedFile(file);
    setFileType(file.type.startsWith('image/') ? 'image' : 'video');
    setError(null);
  };

  const handleUpload = () => {
    if (selectedFile && fileType) {
      onUpload(selectedFile, fileType);
      onClose();
      toast({
        title: `${fileType === 'image' ? 'Image' : 'Vidéo'} ajoutée !`,
        description: "Votre média a été sélectionné.",
        duration: 2500
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm mx-auto relative z-[99999] p-0 rounded-2xl overflow-hidden">
        <div className="bg-background p-6">
        <DialogHeader>
          <DialogTitle className="text-gradient-gold flex items-center gap-2">
            <Upload className="w-5 h-5" />
              Ajouter un média
          </DialogTitle>
          <DialogDescription>
              Ajoutez une photo ou une vidéo à votre publication (max 10MB)
          </DialogDescription>
        </DialogHeader>
          <div className="mt-4 space-y-4">
            {!selectedFile && (
              <div className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-primary/40 rounded-xl p-6 bg-muted/30 cursor-pointer hover:bg-primary/10 transition" onClick={() => fileInputRef.current?.click()} tabIndex={0} role="button" aria-label="Choisir un fichier">
                <Upload className="w-8 h-8 text-primary" />
                <span className="text-sm text-muted-foreground">Glissez-déposez ou cliquez pour choisir un fichier</span>
                <input
                  ref={fileInputRef}
                type="file"
                  accept="image/*,video/*"
                className="hidden"
                onChange={handleFileSelect}
              />
              </div>
            )}
            {selectedFile && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {fileType === 'image' ? <Image className="w-5 h-5 text-blue-500" /> : <Video className="w-5 h-5 text-red-500" />}
                  <span className="text-sm font-medium truncate flex-1">{selectedFile.name}</span>
                  <Button size="icon" variant="ghost" onClick={() => { setSelectedFile(null); setFileType(null); setPreviewUrl(null); }} className="rounded-full hover:bg-destructive/10">
                    ✕
                  </Button>
                </div>
                {previewUrl && fileType === 'image' && (
                  <img src={previewUrl} alt="Aperçu" className="w-full h-40 object-cover rounded-lg border border-border/30 shadow" />
                )}
                {previewUrl && fileType === 'video' && (
                  <video src={previewUrl} className="w-full h-40 object-cover rounded-lg border border-border/30 shadow" controls />
                )}
              </div>
            )}
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}
            <div className="flex gap-2 pt-4">
              <Button variant="outline" onClick={onClose} className="flex-1 rounded-full">Annuler</Button>
              <Button onClick={handleUpload} className="flex-1 btn-golden rounded-full" disabled={!selectedFile || !!error}>Valider</Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};