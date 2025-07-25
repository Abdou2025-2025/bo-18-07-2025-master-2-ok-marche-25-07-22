import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Play, Heart, MessageCircle, Share2 } from "lucide-react";
import { PostActionsMenu } from "@/components/ui/post-actions-menu";
import { Input } from "@/components/ui/input";

export default function ClubPostCard({
  post,
  profile,
  onLike,
  onComment,
  onShare,
  onEdit,
  onDelete,
  onFavorite,
  onReport
}: {
  post: any;
  profile: any;
  onLike: (id: string) => void;
  onComment: (post: any) => void;
  onShare: (post: any) => void;
  onEdit: (post: any) => void;
  onDelete: (id: string) => void;
  onFavorite: (id: string) => void;
  onReport: (id: string) => void;
}) {
  return (
    <Card className="card-golden">
      <CardContent className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Avatar 
            className="w-10 h-10 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
          >
            <AvatarImage src={post.user?.avatar} />
            <AvatarFallback>{post.user?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 
                className="font-semibold text-sm cursor-pointer hover:text-primary transition-colors"
              >
                {post.user?.name}
              </h3>
              {post.user?.verified && (
                <Badge className="bg-primary text-primary-foreground text-xs px-2 py-0.5">
                  <Trophy className="w-3 h-3 mr-1" />
                  Vérifié
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{post.timestamp}</p>
          </div>
          <PostActionsMenu
            postId={post.id}
            isOwnPost={post.canEdit || false}
            onEdit={() => onEdit(post)}
            onDelete={() => onDelete(post.id)}
            onFavorite={() => onFavorite(post.id)}
            onReport={() => onReport(post.id)}
            onShare={() => onShare(post)}
            isFavorited={post.isFavorite}
            isReported={post.isReported}
          />
        </div>
        {/* Content */}
        <div>
          {post.content && (
            <p className="text-sm leading-relaxed mb-3">{post.content}</p>
          )}
          {post.image && (
            <img 
              src={post.image} 
              alt="Post image"
              className="w-full rounded-lg mb-3"
            />
          )}
          {post.video && (
            <div className="relative mb-3">
              <video 
                src={post.video} 
                className="w-full rounded-lg"
                controls
                poster={post.image}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Play className="w-12 h-12 text-white/80 drop-shadow-lg" />
              </div>
            </div>
          )}
        </div>
        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLike(post.id)}
              className={`flex items-center gap-2 ${post.isLiked ? 'text-red-500' : 'text-muted-foreground'}`}
            >
              <Heart 
                size={16} 
                className={post.isLiked ? 'fill-current' : ''}
              />
              <span className="text-xs">{post.likes}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onComment(post)}
              className="flex items-center gap-2 text-muted-foreground"
            >
              <MessageCircle size={16} />
              <span className="text-xs">{post.comments}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onFavorite(post.id)}
              className={`flex items-center gap-2 ${post.isFavorite ? 'text-[#FFD700]' : 'text-muted-foreground'}`}
              aria-label={post.isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={post.isFavorite ? '#FFD700' : 'none'} stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bookmark w-4 h-4">
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
              </svg>
            </Button>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground"
            onClick={() => onShare(post)}
          >
            <Share2 size={16} className="mr-1" />
            <span className="text-xs">{post.shares}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
} 