import React from 'react';

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

const CategoryBadge: React.FC<CategoryBadgeProps> = ({ category, className = "" }) => {
  const getCategoryStyles = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'code-island':
        return 'bg-amber-500/20 text-amber-500 border-amber-500/30';
      case 'landing-page':
        return 'bg-cyan-500/20 text-cyan-500 border-cyan-500/30';
      default:
        return 'bg-white/10 text-gray-400 border-white/5';
    }
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getCategoryStyles(category)} ${className}`}>
      {category || 'GENERAL'}
    </span>
  );
};

export default CategoryBadge;
