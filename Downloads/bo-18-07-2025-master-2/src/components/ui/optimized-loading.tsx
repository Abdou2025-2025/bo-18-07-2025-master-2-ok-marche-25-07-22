import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface PostSkeletonProps {
  count?: number;
}

export const PostSkeleton: React.FC<PostSkeletonProps> = ({ count = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="animate-pulse">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              {/* Avatar skeleton */}
              <Skeleton className="h-10 w-10 rounded-full" />
              
              <div className="flex-1 space-y-2">
                {/* Header skeleton */}
                <div className="flex items-center space-x-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-4 rounded-full" />
                  <Skeleton className="h-3 w-16" />
                </div>
                
                {/* Content skeleton */}
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                
                {/* Media skeleton */}
                <Skeleton className="h-48 w-full rounded-lg" />
                
                {/* Actions skeleton */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-4">
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-8 w-16" />
                  </div>
                  <Skeleton className="h-8 w-8 rounded-full" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  text = 'Chargement...' 
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 space-y-3">
      <div className={`animate-spin rounded-full border-b-2 border-primary ${sizeClasses[size]}`} />
      {text && (
        <p className="text-sm text-muted-foreground animate-pulse">{text}</p>
      )}
    </div>
  );
};

interface InfiniteScrollLoaderProps {
  isLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}

export const InfiniteScrollLoader: React.FC<InfiniteScrollLoaderProps> = ({
  isLoading,
  hasMore,
  onLoadMore
}) => {
  if (!hasMore) {
    return (
      <div className="text-center py-8">
        <p className="text-sm text-muted-foreground">
          Vous avez atteint la fin des publications
        </p>
      </div>
    );
  }

  if (isLoading) {
    return <PostSkeleton count={2} />;
  }

  return (
    <div className="flex justify-center py-4">
      <button
        onClick={onLoadMore}
        className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
      >
        Charger plus
      </button>
    </div>
  );
};

interface OptimizedLoadingProps {
  isLoading: boolean;
  error: string | null;
  children: React.ReactNode;
  skeleton?: React.ReactNode;
  onRetry?: () => void;
}

export const OptimizedLoading: React.FC<OptimizedLoadingProps> = ({
  isLoading,
  error,
  children,
  skeleton,
  onRetry
}) => {
  if (isLoading) {
    return skeleton || <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-8 space-y-4">
        <div className="text-center space-y-2">
          <p className="text-lg font-semibold text-destructive">
            Erreur de chargement
          </p>
          <p className="text-sm text-muted-foreground max-w-md">
            {error}
          </p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Réessayer
          </button>
        )}
      </div>
    );
  }

  return <>{children}</>;
}; 