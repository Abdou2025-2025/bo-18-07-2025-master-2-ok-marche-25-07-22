import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVertical, Edit3, Flag, Heart, Bookmark, Trash2, CheckCircle2, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PostActionsMenuProps {
  postId: string;
  isOwnPost: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onFavorite?: () => void;
  onReport?: () => void;
  onShare?: () => void;
  isFavorited?: boolean;
  isReported?: boolean;
}

export const PostActionsMenu = ({ 
  postId, 
  isOwnPost, 
  onEdit, 
  onDelete,
  onFavorite, 
  onReport,
  onShare,
  isFavorited = false,
  isReported = false
}: PostActionsMenuProps) => {
  const { toast } = useToast();

  const handleEdit = () => {
    onEdit?.();
    toast({
      title: "Modification",
      description: "Mode édition activé pour ce post"
    });
  };

  const handleDelete = () => {
    onDelete?.();
    toast({
      title: "Suppression",
      description: "Le post a été supprimé",
      variant: "destructive"
    });
  };

  const handleFavorite = () => {
    onFavorite?.();
    toast({
      title: isFavorited ? "Retiré des favoris" : "Ajouté aux favoris",
      description: isFavorited ? "Post retiré de vos favoris" : "Post ajouté à vos favoris"
    });
  };

  const handleReport = () => {
    onReport?.();
    toast({
      title: "Signalement",
      description: "Ce post a été signalé aux modérateurs"
    });
  };

  const handleShare = () => {
    onShare?.();
    toast({
      title: "Partage",
      description: "Options de partage ouvertes"
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-full shadow-lg bg-black/70 backdrop-blur-md hover:bg-black/90 transition-all duration-200">
          <MoreVertical className="h-5 w-5 text-[#FFD700] group-hover:scale-110 transition-transform duration-150" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="z-50 min-w-[10rem] overflow-hidden rounded-2xl border border-[#FFD700]/30 p-2 text-white shadow-2xl bg-black/90 backdrop-blur-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2">
        <div className="px-2 py-1 text-xs font-semibold text-[#FFD700] tracking-wide select-none">Plus d'options</div>
        <DropdownMenuSeparator className="my-2 h-px bg-gradient-to-r from-transparent via-[#FFD700]/60 to-transparent opacity-80" />
        {isOwnPost && (
          <>
            <DropdownMenuItem onClick={handleEdit} className="cursor-pointer group rounded-lg transition-all focus:bg-[#FFD700]/20 focus:text-[#FFD700] hover:bg-[#FFD700]/10">
              <Edit3 className="w-5 h-5 mr-2 text-[#FFD700] group-hover:scale-110 transition-transform duration-150" />
              <span className="font-medium text-[#FFD700]">Modifier</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleDelete} className="cursor-pointer text-destructive group rounded-lg transition-all focus:bg-[#FFD700]/20 focus:text-[#FFD700] hover:bg-[#FFD700]/10">
              <Trash2 className="w-5 h-5 mr-2 text-[#FFD700] group-hover:scale-110 transition-transform duration-150" />
              <span className="font-medium text-[#FFD700]">Supprimer</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-2 h-px bg-gradient-to-r from-transparent via-[#FFD700]/60 to-transparent opacity-80" />
          </>
        )}
        <DropdownMenuItem onClick={handleReport} className="cursor-pointer text-destructive group rounded-lg transition-all focus:bg-[#FFD700]/20 focus:text-[#FFD700] hover:bg-[#FFD700]/10">
          <Flag className={`w-5 h-5 mr-2 ${isReported ? 'text-[#FFD700] animate-shake' : 'text-[#FFD700] group-hover:scale-110 transition-transform duration-150'}`} />
          <span className="font-medium text-[#FFD700]">{isReported ? 'Déjà signalé' : 'Signaler'}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};