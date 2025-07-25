import React from "react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CommentModal } from "@/components/ui/comment-modal";
import { ShareModal } from "@/components/ui/share-modal";
import { PostActionsMenu } from "@/components/ui/post-actions-menu";
import { CreatePollModal } from "@/components/ui/create-poll-modal";
import { MediaUploadModal } from "@/components/ui/media-upload-modal";
import { supabase } from "@/lib/supabase";
import { useNavigate } from "react-router-dom";
import { 
  Heart, 
  MessageCircle, 
  Plus, 
  Image, 
  Video, 
  BarChart3, 
  Trophy, 
  Users, 
  Bookmark, 
  Share2,
  Edit3,
  Play,
  Send
} from "lucide-react";
import ClubCreatePostModal from "./ClubCreatePostModal";
import ClubPostFeed from "./ClubPostFeed";

// Interface pour les posts
interface Post {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
    verified: boolean;
  };
  content: string;
  image?: string;
  video?: string;
  poll?: {
    question: string;
    options: Array<{
      text: string;
      votes: number;
      voted: boolean;
    }>;
  };
  stats?: {
    goals: number;
    assists: number;
    matches: number;
  };
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  type: "post" | "poll" | "stats";
  isLiked: boolean;
  likedBy: string[];
  isFavorite: boolean;
  isReported: boolean;
  canEdit?: boolean;
}

interface Comment {
  id: string;
  user_id: string;
  post_id: string;
  content: string;
  likes: number;
  created_at: string;
  user?: {
    name: string;
    avatar: string;
  };
}

// Données de test pour le feed initial
const initialFeedData: Post[] = [
  {
    id: "demo-1",
    user: {
      id: "demo-user-1",
      name: "Alex Martin",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      verified: true
    },
    content: "Mbappé mérite vraiment le Ballon d'Or cette année ! Ses performances au Real sont exceptionnelles 🔥⚽",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    likes: 127,
    comments: 23,
    shares: 8,
    timestamp: "il y a 2h",
    type: "post",
    isLiked: false,
    likedBy: [],
    isFavorite: false,
    isReported: false
  },
  {
    id: "demo-2",
    user: {
      id: "demo-user-2",
      name: "Sophie Durand",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop",
      verified: false
    },
    content: "Sondage : Qui selon vous mérite le top 3 cette année ?",
    poll: {
      question: "Votre top 3 Ballon d'Or 2025 ?",
      options: [
        { text: "Mbappé, Haaland, Bellingham", votes: 45, voted: false },
        { text: "Haaland, Mbappé, Pedri", votes: 32, voted: false },
        { text: "Bellingham, Mbappé, Haaland", votes: 23, voted: false }
      ]
    },
    likes: 89,
    comments: 34,
    shares: 12,
    timestamp: "il y a 4h",
    type: "poll",
    isLiked: false,
    likedBy: [],
    isFavorite: false,
    isReported: false
  }
];

// Ajout d'un helper pour uploader sur Supabase Storage
const BUCKET_NAME = 'media';
async function uploadToSupabaseStorage(file: File, fileType: string) {
  if (!file) return null;
  const fileExt = file.name.split('.').pop();
  const folder = fileType === 'video' ? 'videos' : 'images';
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
  const { data, error } = await supabase.storage.from(BUCKET_NAME).upload(fileName, file, { upsert: true });
  if (error) throw error;
  // Récupérer l'URL publique
  const { data: publicUrlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(fileName);
  return publicUrlData?.publicUrl || null;
}

export default function Club() {
  const { user, isAuthenticated } = useAuth();
  const { profile, updateProfile } = useProfile();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>(initialFeedData);
  const [userPosts, setUserPosts] = useState<any[]>([]);
  const [newPost, setNewPost] = useState("");
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [editingPost, setEditingPost] = useState<any>(null);
  
  // Debug useEffect
  useEffect(() => {
    console.log('State changed - showComments:', showComments, 'selectedPost:', selectedPost);
  }, [showComments, selectedPost]);
  
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileType, setSelectedFileType] = useState<'image' | 'video' | null>(null);
  const [commentInput, setCommentInput] = useState("");
  const [showCommentInput, setShowCommentInput] = useState<string | null>(null);
  const [postComments, setPostComments] = useState<{ [key: string]: Comment[] }>({});
  const [favoritePostIds, setFavoritePostIds] = useState<string[]>([]);
  const currentUserId = user?.id || "guest-user";
  const { toast } = useToast();

  // États pour l'optimisation
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [lastFetchTime, setLastFetchTime] = useState<number>(0);
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  // Fonction optimisée pour charger les posts avec toutes les interactions en une seule requête
  const loadOptimizedPosts = async (pageNum: number = 0, isRefresh: boolean = false) => {
    if (!supabase || !isAuthenticated) return;

    const now = Date.now();
    const isCacheValid = now - lastFetchTime < CACHE_DURATION;
    
    // Si ce n'est pas un refresh et que le cache est valide, ne pas recharger
    if (!isRefresh && isCacheValid && pageNum === 0) {
      return;
    }

    try {
      setLoading(pageNum === 0);
      setIsLoadingMore(pageNum > 0);

      const POSTS_PER_PAGE = 10;
      const from = pageNum * POSTS_PER_PAGE;
      const to = from + POSTS_PER_PAGE - 1;

      // Requête simplifiée sans JOINs complexes
      const { data: postsData, error: postsError } = await supabase
        .from('user_posts')
        .select('*')
        .order('created_at', { ascending: false })
        .range(from, to);

      if (postsError) throw postsError;

      if (postsData) {
        // Charger les profils utilisateurs en parallèle
        const userIds = [...new Set(postsData.map(post => post.user_id))];
        const { data: profilesData } = await supabase
          .from('profiles')
          .select('id, name, avatar, is_admin')
          .in('id', userIds);

        // Charger les likes en parallèle
        const postIds = postsData.map(post => post.id);
        const { data: likesData } = await supabase
          .from('user_post_likes')
          .select('post_id, user_id')
          .in('post_id', postIds);

        // Charger les commentaires en parallèle
        const { data: commentsData } = await supabase
          .from('user_post_comments')
          .select('id, post_id, user_id, content, likes, created_at')
          .in('post_id', postIds)
          .order('created_at', { ascending: true });

        // Charger les favoris en parallèle
        const { data: favoritesData } = await supabase
          .from('user_post_favorites')
          .select('post_id, user_id')
          .in('post_id', postIds);

        // Organiser les données
        const profilesMap = new Map(profilesData?.map(p => [p.id, p]) || []);
        const likesByPost = new Map();
        const commentsByPost = new Map();
        const favoritesByPost = new Map();

        // Organiser les likes par post
        likesData?.forEach(like => {
          if (!likesByPost.has(like.post_id)) {
            likesByPost.set(like.post_id, []);
          }
          likesByPost.get(like.post_id).push(like.user_id);
        });

        // Organiser les commentaires par post
        commentsData?.forEach(comment => {
          if (!commentsByPost.has(comment.post_id)) {
            commentsByPost.set(comment.post_id, []);
          }
          commentsByPost.get(comment.post_id).push(comment);
        });

        // Organiser les favoris par post
        favoritesData?.forEach(fav => {
          if (!favoritesByPost.has(fav.post_id)) {
            favoritesByPost.set(fav.post_id, []);
          }
          favoritesByPost.get(fav.post_id).push(fav.user_id);
        });

        // Traitement des posts
        const processedPosts = postsData.map(post => {
          const profile = profilesMap.get(post.user_id);
          const likes = likesByPost.get(post.id) || [];
          const comments = commentsByPost.get(post.id) || [];
          const favorites = favoritesByPost.get(post.id) || [];
          
          return {
            id: post.id,
            user: {
              id: post.user_id,
              name: profile?.name || 'Utilisateur',
              avatar: profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
              verified: profile?.is_admin || false
            },
            content: post.content || "",
            image: post.image_url,
            video: post.video_url,
            poll: post.poll_data,
            likes: likes.length,
            comments: comments.length,
            shares: post.shares || 0,
            timestamp: new Date(post.created_at).toLocaleString('fr-FR'),
            type: post.post_type || "post",
            isLiked: likes.includes(currentUserId),
            likedBy: likes,
            isFavorite: favorites.includes(currentUserId),
            isReported: false,
            canEdit: post.user_id === currentUserId
          };
        });

        // Mettre à jour les commentaires
        const commentsByPostObj: { [key: string]: Comment[] } = {};
        commentsByPost.forEach((comments, postId) => {
          commentsByPostObj[postId] = comments.map(comment => ({
            id: comment.id,
            user_id: comment.user_id,
            post_id: comment.post_id,
            content: comment.content,
            likes: comment.likes,
            created_at: comment.created_at,
            user: profilesMap.get(comment.user_id) ? {
              name: profilesMap.get(comment.user_id)!.name,
              avatar: profilesMap.get(comment.user_id)!.avatar
            } : undefined
          }));
        });

        setPostComments(prev => ({ ...prev, ...commentsByPostObj }));

        // Mettre à jour les posts
        if (pageNum === 0) {
          setUserPosts(postsData);
          setPosts([...processedPosts, ...initialFeedData.map(demo => ({ 
            ...demo, 
            isFavorite: favoritesByPost.has(demo.id) 
          }))]);
        } else {
          setUserPosts(prev => [...prev, ...postsData]);
          setPosts(prev => [...prev, ...processedPosts]);
        }

        // Vérifier s'il y a plus de données
        setHasMore(postsData.length === POSTS_PER_PAGE);
        setPage(pageNum);
        setLastFetchTime(now);
      }
    } catch (error) {
      console.error('Error loading optimized posts:', error);
      toast({
        title: "Erreur de chargement",
        description: "Impossible de charger les publications",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
      setIsLoadingMore(false);
    }
  };

  // Charger les posts optimisés
  useEffect(() => {
    if (isAuthenticated && user) {
      loadOptimizedPosts(0, true);
    }
  }, [user, isAuthenticated]);

  // Fonction pour charger plus de posts (pagination)
  const loadMorePosts = () => {
    if (!isLoadingMore && hasMore) {
      loadOptimizedPosts(page + 1);
    }
  };

  // Fonction pour rafraîchir les données
  const refreshPosts = () => {
    loadOptimizedPosts(0, true);
  };

  // Optimisation : Mettre à jour les posts après création/modification
  const updatePostInCache = (updatedPost: any) => {
    setUserPosts(prev => prev.map(p => p.id === updatedPost.id ? updatedPost : p));
    setPosts(prev => prev.map(p => p.id === updatedPost.id ? updatedPost : p));
  };

  // Optimisation : Ajouter un nouveau post au cache
  const addPostToCache = (newPost: any) => {
    setUserPosts(prev => [newPost, ...prev]);
    setPosts(prev => [newPost, ...prev]);
  };

  const requireAuth = (action: () => void) => {
    if (!isAuthenticated) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour effectuer cette action.",
        variant: "destructive"
      });
      return;
    }
    action();
  };

  const handleLike = async (postId: string) => {
    if (!isAuthenticated) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour aimer ce post.",
        variant: "destructive"
      });
      return;
    }

    const post = posts.find(p => p.id === postId);
    const hasLiked = post?.likedBy?.includes(currentUserId) || false;
    
    // Optimisation : Mise à jour optimiste de l'UI
    const updatedPost = {
      ...post,
      isLiked: !hasLiked,
      likedBy: hasLiked 
        ? post.likedBy.filter(id => id !== currentUserId)
        : [...post.likedBy, currentUserId],
      likes: hasLiked ? post.likes - 1 : post.likes + 1
    };
    
    setPosts(prev => prev.map(p => p.id === postId ? updatedPost : p));
    
    try {
      if (supabase) {
        if (hasLiked) {
          // Retirer le like
          await supabase
            .from('user_post_likes')
            .delete()
            .eq('post_id', postId)
            .eq('user_id', currentUserId);
        } else {
          // Ajouter le like
          await supabase
            .from('user_post_likes')
            .insert([{ post_id: postId, user_id: currentUserId }]);
        }

        // Mettre à jour le compteur dans user_posts si c'est un post utilisateur
        const userPost = userPosts.find(p => p.id === postId);
        if (userPost) {
          const newLikes = hasLiked ? (userPost.likes || 1) - 1 : (userPost.likes || 0) + 1;
          await supabase
            .from('user_posts')
            .update({ likes: newLikes })
            .eq('id', postId);
        }
      }

      // Mettre à jour l'état local
      setPosts(posts.map(post => {
        if (post.id === postId) {
          const newLikedBy = hasLiked 
            ? post.likedBy.filter((id: string) => id !== currentUserId)
            : [...(post.likedBy || []), currentUserId];
          
          return {
            ...post,
            isLiked: !hasLiked,
            likes: hasLiked ? post.likes - 1 : post.likes + 1,
            likedBy: newLikedBy
          };
        }
        return post;
      }));
      
      toast({
        title: !hasLiked ? "Post aimé ❤️" : "Like retiré",
        description: !hasLiked ? "Vous avez aimé cette publication" : "Vous avez retiré votre like"
      });
    } catch (error) {
      console.error('Error handling like:', error);
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder votre like",
        variant: "destructive"
      });
    }
  };

  const handleComment = (post: any) => {
    console.log('handleComment called with post:', post);
    console.log('Setting selectedPost to:', post);
    console.log('Setting showComments to true');
    setSelectedPost(post);
    setShowComments(true);
  };

  const handleAddComment = async (postId: string, content: string) => {
    if (!isAuthenticated || !content.trim()) return;

    try {
      if (supabase) {
        const { data, error } = await supabase
          .from('user_post_comments')
          .insert([{
            user_id: currentUserId,
            post_id: postId,
            content: content.trim()
          }])
          .select(`
            id,
            user_id,
            post_id,
            content,
            likes,
            created_at,
            profiles(name, avatar)
          `)
          .single();

        if (error) throw error;

        const newComment: Comment = {
          ...data,
          user: data.profiles ? {
            name: data.profiles.name,
            avatar: data.profiles.avatar
          } : {
            name: profile?.name || "Vous",
            avatar: profile?.avatar || ""
          }
        };

        // Mettre à jour les commentaires locaux
        setPostComments(prev => ({
          ...prev,
          [postId]: [...(prev[postId] || []), newComment]
        }));

        // Mettre à jour le compteur dans user_posts
        const userPost = userPosts.find(p => p.id === postId);
        if (userPost) {
          const newCount = (userPost.comments_count || 0) + 1;
          await supabase
            .from('user_posts')
            .update({ comments_count: newCount })
            .eq('id', postId);
        }

        // Mettre à jour l'état des posts
        setPosts(posts.map(post => 
          post.id === postId 
            ? { ...post, comments: post.comments + 1 }
            : post
        ));

        toast({
          title: "Commentaire ajouté !",
          description: "Votre commentaire a été publié avec succès."
        });
      }
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: "Erreur",
        description: "Impossible de publier votre commentaire",
        variant: "destructive"
      });
    }
  };

  const handleShare = (post: any) => {
    setSelectedPost({
      title: `Publication de ${post.user.name}`,
      description: post.content,
      url: `https://ballondor2025.com/post/${post.id}`
    });
    setShowShare(true);
    
    // Increment share count
    setPosts(posts.map(p => 
      p.id === post.id 
        ? { ...p, shares: p.shares + 1 }
        : p
    ));
  };

  const handleVotePoll = async (postId: string, optionIndex: number) => {
    if (!isAuthenticated) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour voter.",
        variant: "destructive"
      });
      return;
    }

    setPosts(prevPosts => prevPosts.map(post => {
      if (post.id === postId && post.poll) {
        const currentVotedIndex = post.poll.options.findIndex((opt: any) => opt.voted);
        
        if (currentVotedIndex === optionIndex) {
          return post;
        }
        
        const updatedOptions = post.poll.options.map((option: any, index: number) => {
          if (currentVotedIndex !== -1) {
            if (index === currentVotedIndex) {
              return { ...option, votes: option.votes - 1, voted: false };
            }
            if (index === optionIndex) {
              return { ...option, votes: option.votes + 1, voted: true };
            }
          } else {
            if (index === optionIndex) {
              return { ...option, votes: option.votes + 1, voted: true };
            }
          }
          return option;
        });
        
        return {
          ...post,
          poll: {
            ...post.poll,
            options: updatedOptions
          }
        } as any;
      }
      return post;
    }));

    toast({
      title: "Vote enregistré !",
      description: "Votre vote a été pris en compte dans le sondage."
    });
  };

  const handleCreatePost = async (data: { text: string; file: File | null; fileType: string | null }) => {
    const { text, file, fileType } = data;
    if (!isAuthenticated) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour créer un post.",
        variant: "destructive"
      });
      return;
    }
    if (!text.trim() && !file) {
      toast({
        title: "Contenu requis",
        description: "Veuillez ajouter du texte ou un média",
        variant: "destructive"
      });
      return;
    }
    setLoading(true);
    try {
      let mediaUrl = null;
      // Gérer l'upload de fichier sur Supabase Storage
      if (file) {
        if (file.size > 10 * 1024 * 1024) {
          throw new Error("Le fichier est trop volumineux (max 10MB)");
        }
        mediaUrl = await uploadToSupabaseStorage(file, fileType === 'video' ? 'videos' : 'images');
      }
      let dataToInsert = null;
      if (supabase) {
        const insertData: any = {
          user_id: currentUserId,
          content: text.trim(),
          post_type: fileType === 'video' ? 'video' : fileType === 'image' ? 'image' : 'text',
          likes: 0,
          comments_count: 0,
          shares: 0
        };
        if (fileType === 'image' && mediaUrl) {
          insertData.image_url = mediaUrl;
        } else if (fileType === 'video' && mediaUrl) {
          insertData.video_url = mediaUrl;
        }
        const { data: insertedData, error } = await supabase
          .from('user_posts')
          .insert([insertData])
          .select()
          .single();
        if (error) throw error;
        dataToInsert = insertedData;
      } else {
        // localStorage fallback
        const stored = JSON.parse(localStorage.getItem('userPosts') || '[]');
        dataToInsert = {
          id: crypto.randomUUID(),
          user_id: currentUserId,
          content: text.trim(),
          post_type: fileType || "text",
          likes: 0,
          comments_count: 0,
          shares: 0,
          created_at: new Date().toISOString(),
          image_url: fileType === 'image' ? mediaUrl : null,
          video_url: fileType === 'video' ? mediaUrl : null
        };
        stored.push(dataToInsert);
        localStorage.setItem('userPosts', JSON.stringify(stored));
      }
      // Mettre à jour les stats du profil
      if (profile && profile.stats) {
        await updateProfile({
          stats: {
            ...profile.stats,
            posts: profile.stats.posts + 1
          }
        });
      }
      const newPostData: Post = {
        id: dataToInsert?.id || Date.now().toString(),
        user: {
          id: currentUserId,
          name: profile?.name || "Vous",
          avatar: profile?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
          verified: false
        },
        content: text.trim(),
        image: fileType === 'image' ? mediaUrl : undefined,
        video: fileType === 'video' ? mediaUrl : undefined,
        likes: 0,
        comments: 0,
        shares: 0,
        timestamp: "maintenant",
        type: "post",
        isLiked: false,
        likedBy: [],
        isFavorite: false,
        isReported: false,
        canEdit: true
      };
      
      // Optimisation : Ajouter directement au cache local
      addPostToCache(dataToInsert);
      setPosts([newPostData, ...posts]);
      setUserPosts([dataToInsert, ...userPosts]);
      // Reset form
      setNewPost("");
      setSelectedFile(null);
      setSelectedFileType(null);
      setShowCreatePost(false);
      setEditingPost(null);
      toast({
        title: "Publication créée !",
        description: `Votre ${fileType === 'video' ? 'vidéo' : fileType === 'image' ? 'photo' : 'post'} a été publié avec succès.`
      });
    } catch (error) {
      console.error('Error creating post:', error);
      toast({
        title: "Erreur",
        description: "Impossible de publier le post",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePost = async () => {
    if (!isAuthenticated || !editingPost) {
      return;
    }

    if (!newPost.trim() && !selectedFile) {
      toast({
        title: "Contenu requis",
        description: "Veuillez ajouter du texte ou un média",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      let mediaUrl = editingPost.image || editingPost.video;
      
      // Gérer le nouveau fichier
      if (selectedFile) {
        if (selectedFile.size > 10 * 1024 * 1024) {
          throw new Error("Le fichier est trop volumineux (max 10MB)");
        }
        mediaUrl = await uploadToSupabaseStorage(selectedFile, selectedFileType === 'video' ? 'videos' : 'images');
      }

      if (supabase) {
        const updateData: any = {
          content: newPost.trim(),
          updated_at: new Date().toISOString()
        };

        if (selectedFileType === 'image' && mediaUrl) {
          updateData.image_url = mediaUrl;
          updateData.video_url = null;
        } else if (selectedFileType === 'video' && mediaUrl) {
          updateData.video_url = mediaUrl;
          updateData.image_url = null;
        }
        
        const { error } = await supabase
          .from('user_posts')
          .update(updateData)
          .eq('id', editingPost.id);
        
        if (error) throw error;
      } else {
        // localStorage fallback
        const stored = JSON.parse(localStorage.getItem('userPosts') || '[]');
        const updated = stored.map((post: any) => 
          post.id === editingPost.id 
            ? { 
                ...post, 
                content: newPost.trim(), 
                updated_at: new Date().toISOString(),
                image_url: selectedFileType === 'image' ? mediaUrl : post.image_url,
                video_url: selectedFileType === 'video' ? mediaUrl : post.video_url
              }
            : post
        );
        localStorage.setItem('userPosts', JSON.stringify(updated));
      }

      // Mettre à jour l'état local
      setPosts(posts.map(p => 
        p.id === editingPost.id 
          ? { 
              ...p, 
              content: newPost.trim(),
              image: selectedFileType === 'image' ? mediaUrl : p.image,
              video: selectedFileType === 'video' ? mediaUrl : p.video
            }
          : p
      ));
      
      setUserPosts(userPosts.map(p => 
        p.id === editingPost.id 
          ? { 
              ...p, 
              content: newPost.trim(), 
              updated_at: new Date().toISOString(),
              image_url: selectedFileType === 'image' ? mediaUrl : p.image_url,
              video_url: selectedFileType === 'video' ? mediaUrl : p.video_url
            }
          : p
      ));
      
      // Reset form
      setEditingPost(null);
      setNewPost("");
      setSelectedFile(null);
      setSelectedFileType(null);
      setShowCreatePost(false);
      
      toast({
        title: "Post modifié !",
        description: "Votre publication a été mise à jour avec succès."
      });
    } catch (error) {
      console.error('Error updating post:', error);
      toast({
        title: "Erreur",
        description: error instanceof Error ? error.message : "Impossible de modifier votre post",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEditPost = (post: Post) => {
    setEditingPost(post);
    setNewPost(post.content);
    setShowCreatePost(true);
  };

  const handleDeletePost = async (postId: string) => {
    if (!isAuthenticated) return;

    try {
      if (supabase) {
        await supabase
          .from('user_posts')
          .delete()
          .eq('id', postId);
      } else {
        const stored = JSON.parse(localStorage.getItem('userPosts') || '[]');
        const updated = stored.filter((post: any) => post.id !== postId);
        localStorage.setItem('userPosts', JSON.stringify(updated));
      }

      setPosts(posts.filter(p => p.id !== postId));
      setUserPosts(userPosts.filter(p => p.id !== postId));
      
      toast({
        title: "Post supprimé",
        description: "Votre publication a été supprimée avec succès."
      });
    } catch (error) {
      console.error('Error deleting post:', error);
      toast({
        title: "Erreur",
        description: "Impossible de supprimer le post",
        variant: "destructive"
      });
    }
  };

  const handleCreatePoll = async (pollData: { question: string; options: string[] }) => {
    if (!isAuthenticated) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour créer un sondage.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      let data = null;
      
      if (supabase) {
        const { data: insertedData, error } = await supabase
          .from('user_posts')
          .insert([{
            user_id: currentUserId,
            content: pollData.question,
            post_type: "poll",
            poll_data: {
              question: pollData.question,
              options: pollData.options.map(option => ({ text: option, votes: 0, voted: false }))
            },
            likes: 0,
            comments_count: 0,
            shares: 0
          }])
          .select()
          .single();
        
        if (error) throw error;
        data = insertedData;
      } else {
        const stored = JSON.parse(localStorage.getItem('userPosts') || '[]');
        data = {
          id: crypto.randomUUID(),
          user_id: currentUserId,
          content: pollData.question,
          post_type: "poll",
          poll_data: {
            question: pollData.question,
            options: pollData.options.map(option => ({ text: option, votes: 0, voted: false }))
          },
          likes: 0,
          comments_count: 0,
          shares: 0,
          created_at: new Date().toISOString()
        };
        stored.push(data);
        localStorage.setItem('userPosts', JSON.stringify(stored));
      }

      const post: Post = {
        id: data?.id || Date.now().toString(),
        user: {
          id: currentUserId,
          name: profile?.name || "Vous",
          avatar: profile?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
          verified: false
        },
        content: "",
        poll: data?.poll_data,
        likes: 0,
        comments: 0,
        shares: 0,
        timestamp: "maintenant",
        type: "poll",
        isLiked: false,
        likedBy: [],
        isFavorite: false,
        isReported: false,
        canEdit: true
      };
      
      setPosts([post, ...posts]);
      setUserPosts([data, ...userPosts]);
      
      toast({
        title: "Sondage créé !",
        description: "Votre sondage a été publié avec succès."
      });
    } catch (error) {
      console.error('Error creating poll:', error);
      toast({
        title: "Erreur",
        description: "Impossible de créer le sondage",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMediaUpload = (file: File, mediaType: 'image' | 'video') => {
    if (file.size > 10 * 1024 * 1024) { // 10MB max
      toast({
        title: "Fichier trop volumineux",
        description: "Le fichier ne doit pas dépasser 10MB",
        variant: "destructive"
      });
      return;
    }

    setSelectedFile(file);
    setSelectedFileType(mediaType);
    setShowMediaModal(false);
    
    toast({
      title: `${mediaType === 'image' ? 'Photo' : 'Vidéo'} sélectionnée`,
      description: "Ajoutez du texte et publiez votre contenu"
    });
  };

  const handleUserClick = (userId: string) => {
    if (userId === currentUserId) {
      navigate('/profile');
    } else {
      // Pour les autres utilisateurs, on pourrait naviguer vers leur profil public
      toast({
        title: "Profil utilisateur",
        description: "Navigation vers les profils publics bientôt disponible"
      });
    }
  };

  const resetCreateForm = () => {
    setNewPost("");
    setSelectedFile(null);
    setSelectedFileType(null);
    setShowCreatePost(false);
    setEditingPost(null);
  };

  const handleCreatePostFromModal = ({ text, file, fileType }: { text: string; file: File | null; fileType: string | null }) => {
    // Appelle la logique de création de post existante (handleCreatePost ou similaire)
    // Tu peux adapter ici pour gérer le texte et le média
    // Par exemple :
    handleCreatePost({ text, file, fileType });
  };

  // Correction des accès à profile
  const userProfile = Array.isArray(profile) ? profile[0] : profile;

  // Ajout/suppression favoris (save)
  const handleFavorite = async (postId: string) => {
    if (!isAuthenticated) {
      toast({
        title: "Connexion requise",
        description: "Vous devez être connecté pour sauvegarder ce post.",
        variant: "destructive"
      });
      return;
    }
    const post = posts.find(p => p.id === postId);
    const isFav = post?.isFavorite;
    try {
      if (supabase) {
        if (isFav) {
          await supabase
            .from('user_post_favorites')
            .delete()
            .eq('post_id', postId)
            .eq('user_id', user.id);
        } else {
          const { error, status } = await supabase
            .from('user_post_favorites')
            .insert([{ post_id: postId, user_id: user.id }]);
          if (error && (error.code === '23505' || status === 409)) {
            // Déjà favori, on ignore ou on affiche un toast sympa
            toast({
              title: 'Déjà dans vos favoris',
              description: 'Ce post est déjà sauvegardé.',
            });
            return;
          } else if (error) {
            throw error;
          }
        }
      }
      setPosts(posts.map(p =>
        p.id === postId ? { ...p, isFavorite: !isFav } : p
      ));
      toast({
        title: isFav ? 'Retiré des favoris' : 'Ajouté aux favoris',
        description: isFav ? 'Le post a été retiré de vos favoris.' : 'Le post a été ajouté à vos favoris.',
      });
    } catch (error) {
      if (error?.status === 409) {
        toast({
          title: 'Déjà dans vos favoris',
          description: 'Ce post est déjà sauvegardé.',
        });
      } else {
        console.error('Erreur favoris:', error);
        toast({
          title: 'Erreur',
          description: 'Impossible de modifier vos favoris.',
          variant: 'destructive',
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-card/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-40">
        <div className="flex items-center justify-between p-4 max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-primary animate-float" />
            <h1 className="text-2xl font-bold text-gradient-gold">Club</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              className="btn-golden" 
              onClick={() => requireAuth(() => setShowCreatePost(true))}
            >
              <Plus className="w-4 h-4 mr-2" />
              Poster
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6 animate-fade-in">
        {/* Create/Edit Post */}
        <ClubCreatePostModal
          isOpen={showCreatePost}
          onClose={() => setShowCreatePost(false)}
          onPublish={handleCreatePostFromModal}
          profile={userProfile}
        />

        {/* Feed */}
        <ClubPostFeed
          posts={posts}
          profile={userProfile}
          onLike={handleLike}
          onComment={handleComment}
          onShare={handleShare}
          onEdit={handleEditPost}
          onDelete={handleDeletePost}
          onFavorite={handleFavorite}
          onReport={() => {}}
        />

        {/* Loading indicator */}
        {loading && (
          <div className="flex justify-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        )}

        {/* Load more button */}
        {hasMore && !loading && (
          <div className="flex justify-center py-4">
            <Button 
              onClick={loadMorePosts}
              disabled={isLoadingMore}
              variant="outline"
              className="w-full max-w-xs"
            >
              {isLoadingMore ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
                  Chargement...
                </>
              ) : (
                'Charger plus de posts'
              )}
            </Button>
          </div>
        )}

        {/* Refresh button */}
        {!loading && posts.length > 0 && (
          <div className="flex justify-center py-2">
            <Button 
              onClick={refreshPosts}
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
            >
              Actualiser
            </Button>
          </div>
        )}

        {/* Recommendations Section */}
        <Card className="card-golden">
          <CardContent className="p-4 text-center space-y-3">
            <Trophy className="w-12 h-12 text-primary mx-auto animate-glow" />
            <h3 className="font-bold text-gradient-gold">
              Rejoignez la conversation !
            </h3>
            <p className="text-sm text-muted-foreground">
              Partagez vos opinions sur le Ballon d'Or 2025 avec la communauté
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• Créez des posts et sondages</p>
              <p>• Participez aux discussions</p>
              <p>• Suivez vos joueurs favoris</p>
              <p>• Votez pour les meilleurs contenus</p>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Comment Modal */}
      {selectedPost && (
        <CommentModal 
          isOpen={showComments}
          onClose={() => {
            console.log('Closing comment modal');
            setShowComments(false);
          }}
          postId={selectedPost.id || selectedPost}
        />
      )}

      {/* Share Modal */}
      {selectedPost && (
        <ShareModal
          isOpen={showShare}
          onClose={() => setShowShare(false)}
          content={selectedPost}
        />
      )}

      {/* Media Upload Modal */}
      <MediaUploadModal
        isOpen={showMediaModal}
        onClose={() => setShowMediaModal(false)}
        onUpload={handleMediaUpload}
      />
    </div>
  );
}