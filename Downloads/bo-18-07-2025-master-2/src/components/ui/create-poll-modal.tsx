import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CreatePollModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePoll: (pollData: {
    question: string;
    options: string[];
  }) => void;
  initialQuestion?: string;
  initialOptions?: string[];
  editMode?: boolean;
}

export const CreatePollModal = ({ isOpen, onClose, onCreatePoll, initialQuestion = "", initialOptions = ["", ""], editMode = false }: CreatePollModalProps) => {
  const [question, setQuestion] = useState(initialQuestion);
  const [options, setOptions] = useState(initialOptions.length >= 2 ? initialOptions : ["", ""]);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setQuestion(initialQuestion);
      setOptions(initialOptions.length >= 2 ? initialOptions : ["", ""]);
      setError(null);
    }
  }, [isOpen, initialQuestion, initialOptions]);

  const addOption = () => {
    if (options.length < 6) {
      setOptions([...options, ""]);
    }
  };

  const removeOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleCreate = () => {
    const validOptions = options.filter(option => option.trim() !== "");
    if (!question.trim()) {
      setError("Veuillez saisir une question");
      return;
    }
    if (validOptions.length < 2) {
      setError("Veuillez saisir au moins 2 options");
      return;
    }
    onCreatePoll({
      question: question.trim(),
      options: validOptions
    });
    onClose();
    toast({
      title: editMode ? "Sondage modifié !" : "Sondage créé !",
      description: editMode ? "Votre sondage a été mis à jour." : "Votre sondage a été publié avec succès.",
      duration: 2500
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto relative z-[99999] p-0 rounded-2xl overflow-hidden">
        <div className="bg-background p-6">
        <DialogHeader>
            <DialogTitle className="text-gradient-gold">{editMode ? "Modifier le sondage" : "Créer un sondage"}</DialogTitle>
          <DialogDescription>
              {editMode ? "Modifiez votre sondage pour recueillir les opinions de la communauté" : "Créez un sondage pour recueillir les opinions de la communauté"}
          </DialogDescription>
        </DialogHeader>
          <div className="space-y-4 mt-4">
          <div>
            <Label htmlFor="question">Question du sondage</Label>
            <Input
              id="question"
              placeholder="Posez votre question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Options de réponse</Label>
            <div className="space-y-2 mt-2">
              {options.map((option, index) => (
                  <div key={index} className="flex gap-2 items-center">
                  <Input
                    placeholder={`Option ${index + 1}`}
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                  />
                  {options.length > 2 && (
                    <Button
                      variant="outline"
                        size="icon"
                      onClick={() => removeOption(index)}
                        className="px-2 rounded-full"
                        aria-label="Supprimer l'option"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
            {options.length < 6 && (
              <Button
                variant="outline"
                size="sm"
                onClick={addOption}
                  className="mt-2 w-full rounded-full"
              >
                <Plus className="w-4 h-4 mr-2" />
                Ajouter une option
              </Button>
            )}
          </div>
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <div className="flex gap-2 pt-4">
              <Button variant="outline" onClick={onClose} className="flex-1 rounded-full">Annuler</Button>
              <Button onClick={handleCreate} className="flex-1 btn-golden rounded-full" disabled={!question.trim() || options.filter(o => o.trim()).length < 2}> {editMode ? "Modifier le sondage" : "Créer le sondage"}</Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};