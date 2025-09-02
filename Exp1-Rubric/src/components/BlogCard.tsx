import React, { useState, useCallback } from 'react';
import { formatDate, truncateText } from '../utils/format';
import { BlogPost } from '../types/blog';

interface BlogCardProps {
  post: BlogPost;
  onClick?: (postId: string) => void;
  onEdit?: (post: BlogPost) => void;
  className?: string;
  variant?: 'compact' | 'full';
}

export const BlogCard: React.FC<BlogCardProps> = React.memo(({ 
  post, 
  onClick, 
  onEdit, 
  className = '',
  variant = 'full' 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = useCallback(() => {
    onClick?.(post.id);
  }, [onClick, post.id]);

  const handleEdit = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit?.(post);
  }, [onEdit, post]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  }, [handleClick]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const truncatedExcerpt = truncateText(post.excerpt, variant === 'compact' ? 100 : 150);
  const formattedDate = formatDate(post.publishedDate);

  return (
    <article
      className={`blog-card ${variant} ${className}`}
      role="article"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-labelledby={`post-title-${post.id}`}
      data-testid={`blog-card-${post.id}`}
    >
      <header className="blog-card-header">
        <h3 className="blog-card-title" id={`post-title-${post.id}`}>
          {post.title}
        </h3>
        <div className="blog-card-meta">
          <span>By {post.author}</span>
          <span aria-label={`Published ${formattedDate}`}>
            {formattedDate}
          </span>
          <span 
            className={`status-badge status-${post.status}`}
            aria-label={`Status: ${post.status}`}
          >
            {post.status}
          </span>
        </div>
      </header>

      <div className="blog-card-content">
        <p className="blog-card-excerpt">{truncatedExcerpt}</p>
        
        <div className="blog-card-tags" role="list" aria-label="Tags">
          {post.tags.map((tag) => (
            <span key={tag} className="blog-tag" role="listitem">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="blog-card-stats" aria-label="Post statistics">
          <span>👁️ {post.viewCount} views</span>
          <span>💬 {post.commentCount} comments</span>
        </div>
      </div>

      <footer className="blog-card-actions">
        <button
          className="btn-secondary"
          onClick={handleEdit}
          aria-label={`Edit ${post.title}`}
          type="button"
        >
          Edit
        </button>
        <button
          className="btn-primary"
          onClick={handleClick}
          aria-label={`View ${post.title}`}
          type="button"
        >
          View
        </button>
      </footer>
    </article>
  );
});

BlogCard.displayName = 'BlogCard';
