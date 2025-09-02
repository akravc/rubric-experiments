import React, { useState, useCallback } from 'react';
import { BlogCard } from './BlogCard';
import { formatDate } from '../utils/format';
import { BlogPost } from '../types/blog';

interface BlogListProps {
  posts: BlogPost[];
  viewMode: 'list' | 'grid';
  onPostSelect?: (postId: string) => void;
  onPostEdit?: (post: BlogPost) => void;
  className?: string;
  loading?: boolean;
}

export const BlogList: React.FC<BlogListProps> = React.memo(({ 
  posts, 
  viewMode, 
  onPostSelect, 
  onPostEdit, 
  className = '',
  loading = false 
}) => {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const handlePostSelect = useCallback((postId: string) => {
    setSelectedPostId(postId);
    onPostSelect?.(postId);
  }, [onPostSelect]);

  const handlePostEdit = useCallback((post: BlogPost) => {
    onPostEdit?.(post);
  }, [onPostEdit]);

  if (loading) {
    return (
      <div className={`posts-container loading ${className}`} aria-live="polite">
        <div className="loading-spinner" aria-label="Loading posts"></div>
        <p>Loading posts...</p>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className={`empty-state ${className}`} role="region" aria-label="No posts available">
        <div className="empty-icon" aria-hidden="true">📝</div>
        <h3>No posts found</h3>
        <p>Start creating your first blog post to see it here.</p>
        <button className="btn-primary" type="button">
          Create New Post
        </button>
      </div>
    );
  }

  return (
    <div 
      className={`posts-container ${viewMode}-view ${className}`}
      role="region"
      aria-label={`Blog posts in ${viewMode} view`}
    >
      {posts.map((post) => (
        <BlogCard
          key={post.id}
          post={post}
          onClick={handlePostSelect}
          onEdit={handlePostEdit}
          variant={viewMode === 'grid' ? 'compact' : 'full'}
        />
      ))}
    </div>
  );
});

BlogList.displayName = 'BlogList';
