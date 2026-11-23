import React from 'react';

export default function Badge({ text, variant = 'primary' }) {
  let style = 'bg-blue-100 text-blue-700 border-blue-200';

  if (variant === 'green' || text === 'Like New') {
    style = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  } else if (variant === 'amber' || text === 'Very Good') {
    style = 'bg-amber-50 text-amber-700 border-amber-200';
  } else if (variant === 'purple' || text === 'Good') {
    style = 'bg-purple-50 text-purple-700 border-purple-200';
  } else if (variant === 'gray' || text === 'Sold' || text === 'Acceptable') {
    style = 'bg-slate-100 text-slate-600 border-slate-200';
  } else if (variant === 'active') {
    style = 'bg-blue-50 text-blue-600 border-blue-200';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style}`}>
      {text}
    </span>
  );
}
