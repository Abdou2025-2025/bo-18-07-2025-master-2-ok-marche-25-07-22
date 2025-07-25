import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";

export function useRealtimeUserPosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    let subscription: any;
    let isMounted = true;

    // Charger les posts initiaux
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('user_posts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (!error && isMounted) setPosts(data || []);
    };
    fetchPosts();

    // S'abonner aux changements en temps réel
    subscription = supabase
      .channel('user_posts_realtime_' + user.id)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'user_posts', filter: `user_id=eq.${user.id}` },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setPosts((prev) => [payload.new, ...prev]);
          } else if (payload.eventType === 'DELETE') {
            setPosts((prev) => prev.filter((p) => p.id !== payload.old.id));
          } else if (payload.eventType === 'UPDATE') {
            setPosts((prev) => prev.map((p) => p.id === payload.new.id ? payload.new : p));
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      if (subscription) supabase.removeChannel(subscription);
    };
  }, [user]);

  return posts;
} 