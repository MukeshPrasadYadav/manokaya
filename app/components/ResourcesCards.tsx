// app/components/ResourcesCards.tsx
import React from 'react';

interface ResourcesCardsProps {
  icon?: React.ReactNode;
  title: string;
  description: React.ReactNode;
  link: string;
  label?: string;
  linkText?: string;
}

export const ResourcesCards = ({
  icon,
  title,
  description,
  link,
  label = 'MANOKAAYA RESOURCE',
  linkText = 'OPEN LINK',
}: ResourcesCardsProps) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col justify-between bg-surface border border-border rounded-[var(--radius-2xl)] p-7 sm:p-8 shadow-sm transition-all duration-200 hover:shadow-md hover:border-border-dark"
    >
      <div>
        

        {/* Icon + Title */}
        <div className="flex items-center justify-center gap-3.5 mb-5">
          {icon && (
            <span className="text-text text-2xl flex items-center justify-center shrink-0">
              {icon}
            </span>
          )}
          <h3 className="text-card font-serif text-text tracking-tight">
            {title}
          </h3>
        </div>

        
      </div>

      
    </a>
  );
};
