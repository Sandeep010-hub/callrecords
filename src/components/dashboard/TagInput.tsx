"use client";

import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

interface TagInputProps {
  label: string;
  tags: string[];
  setTags: (tags: string[]) => void;
  placeholder?: string;
}

export function TagInput({ label, tags, setTags, placeholder }: TagInputProps) {
  const [inputValue, setInputValue] = useState('');

  const addTag = () => {
    if (inputValue && !tags.includes(inputValue)) {
      setTags([...tags, inputValue]);
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="space-y-2">
      <label className="text-[12px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </label>
      <div className="flex flex-wrap gap-1.5 min-h-[32px] mb-2">
        {tags.map((tag) => (
          <Badge 
            key={tag} 
            variant="secondary" 
            className="bg-[#EFF6FF] text-primary-blue border-none px-2 py-0.5 flex items-center gap-1 group"
          >
            {tag}
            <button 
              onClick={() => removeTag(tag)}
              className="rounded-full hover:bg-blue-100 transition-colors"
            >
              <X size={12} />
            </button>
          </Badge>
        ))}
      </div>
      <div className="relative">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTag()}
          placeholder={placeholder || `Add ${label}...`}
          className="h-9 pr-8 text-sm border-slate-200 focus:border-primary-blue bg-white"
        />
        <button 
          onClick={addTag}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-blue transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
