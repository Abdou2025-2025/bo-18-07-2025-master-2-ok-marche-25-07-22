import React, { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BarChart3, Image, Video } from "lucide-react";
import { CreatePollModal } from "@/components/ui/create-poll-modal";

export default function ClubCreatePostModal({
  isOpen,
  onClose,
  onPublish,
  profile,
}: {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (data: { text: string; file: File | null; fileType: string | null }) => void;
  profile: any;
}) {
  const [text, setText] = useState("");
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [showPollModal, setShowPollModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileType, setSelectedFileType] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Proper cleanup for blob URLs
  useEffect(() => {
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [selectedFile]);

  // Cleanup when modal closes
  useEffect(() => {
    if (!isOpen) {
      setText("");
      setSelectedFile(null);
      setSelectedFileType(null);
      setPreviewUrl(null);
    }
  }, [isOpen]);

  const reset = () => {
    setText("");
    setSelectedFile(null);
    setSelectedFileType(null);
    setPreviewUrl(null);
  };

  const handlePublish = () => {
    setLoading(true);
    onPublish({ text, file: selectedFile, fileType: selectedFileType });
    setLoading(false);
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-background rounded-3xl shadow-2xl max-w-md w-full mx-2 p-0 overflow-hidden animate-pop-in relative">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/30 bg-background/80 backdrop-blur sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={profile?.avatar} />
              <AvatarFallback>{profile?.name?.[0] || 'U'}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-lg leading-tight">Créer une publication</h3>
              <p className="text-xs text-muted-foreground">Exprime-toi auprès de la communauté</p>
            </div>
          </div>
          <Button size="icon" variant="ghost" onClick={() => { reset(); onClose(); }} className="rounded-full bg-yellow-400 hover:bg-yellow-500 text-white shadow z-10">✕</Button>
        </div>
        {/* Contenu */}
        <div className="p-6 space-y-4">
          <Textarea
            placeholder="Partage tes actus, opinions ou médias foot..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[100px] border-none bg-muted/20 focus:ring-2 focus:ring-primary/30 rounded-xl text-base resize-none shadow-inner"
          />
          {/* Preview média */}
          {(selectedFile) && (
            <div className="rounded-xl bg-muted/30 p-3 flex flex-col gap-2 relative">
              {selectedFile && (
                <div className="flex items-center gap-2">
                  {selectedFileType === 'image' ? <Image className="w-5 h-5 text-blue-500" /> : <Video className="w-5 h-5 text-red-500" />}
                  <span className="text-sm font-medium truncate flex-1">{selectedFile.name}</span>
                  <Button size="icon" variant="ghost" onClick={() => { setSelectedFile(null); setSelectedFileType(null); setPreviewUrl(null); }} className="rounded-full hover:bg-destructive/10">✕</Button>
                </div>
              )}
              {previewUrl && selectedFileType === 'image' && (
                <img src={previewUrl} alt="Aperçu" className="w-full h-40 object-cover rounded-lg border border-border/30 shadow" />
              )}
              {previewUrl && selectedFileType === 'video' && (
                <video src={previewUrl} className="w-full h-40 object-cover rounded-lg border border-border/30 shadow" controls />
              )}
            </div>
          )}
          {/* Actions médias */}
          <div className="flex items-center gap-3">
            <label className={`rounded-full border border-input bg-background hover:bg-primary/10 transition h-10 w-10 flex items-center justify-center cursor-pointer ${selectedFile ? 'bg-primary text-white' : ''}`}
              title="Ajouter une image ou une vidéo">
              <input
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={e => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (file.size > 10 * 1024 * 1024) {
                    alert("Le fichier ne doit pas dépasser 10MB");
                    return;
                  }
                  if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
                    alert("Seuls les fichiers image ou vidéo sont acceptés");
                    return;
                  }
                  setSelectedFile(file);
                  setSelectedFileType(file.type.startsWith('image/') ? 'image' : 'video');
                }}
              />
              <Image className="w-5 h-5" />
            </label>
          </div>
          {/* Boutons action */}
          <div className="flex flex-col gap-2 mt-4">
            <Button onClick={() => { reset(); onClose(); }} variant="outline" className="w-full rounded-full">Annuler</Button>
            <Button className="w-full rounded-full bg-gradient-to-r from-primary to-accent text-white font-bold shadow-lg text-base py-3 hover:scale-105 transition disabled:opacity-60" onClick={handlePublish} disabled={(!text.trim() && !selectedFile) || loading}>
              {loading ? <span className="animate-pulse">Publication...</span> : "Publier"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
} 