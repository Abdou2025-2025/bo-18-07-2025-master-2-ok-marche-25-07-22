import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Play, Heart, MessageCircle, Share2 } from "lucide-react";
import PostActionsMenu from "@/components/ui/post-actions-menu";
import { Input } from "@/components/ui/input";
import ClubPostCard from "./ClubPostCard";

export default function ClubPostFeed({
  posts,
  profile,
  onLike,
  onComment,
  onShare,
  onEdit,
  onDelete,
  onFavorite,
  onReport
}: {
  posts: any[];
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
    <div className="space-y-4">
      {posts.map((post, index) => (
        <ClubPostCard
          key={post.id}
          post={post}
          profile={profile}
          onLike={onLike}
          onComment={onComment}
          onShare={onShare}
          onEdit={onEdit}
          onDelete={onDelete}
          onFavorite={onFavorite}
          onReport={onReport}
        />
      ))}
    </div>
  );
} 