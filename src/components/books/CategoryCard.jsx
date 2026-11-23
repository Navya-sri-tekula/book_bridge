import React from 'react';
import { Cpu, Stethoscope, GraduationCap, Trophy, BookOpen, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const iconMap = {
  Cpu: Cpu,
  Stethoscope: Stethoscope,
  GraduationCap: GraduationCap,
  Trophy: Trophy,
  BookOpen: BookOpen,
};

export default function CategoryCard({ category }) {
  const { navigateTo, selectedCategory } = useApp();
  const Icon = iconMap[category.icon] || BookOpen;
  const isSelected = selectedCategory === category.name;

  return (
    <div
      onClick={() => navigateTo('search', { category: category.name })}
      className={`group relative p-5 bg-white rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
        isSelected
          ? 'border-blue-600 ring-2 ring-blue-500/20 shadow-lg'
          : 'border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-200'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white bg-gradient-to-br ${category.color} shadow-md group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
          {category.count}+ Available
        </span>
      </div>

      <h3 className="text-base font-bold text-slate-800 group-hover:text-blue-600 transition-colors mb-1">
        {category.name}
      </h3>
      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
        {category.description}
      </p>

      <div className="flex items-center text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
        <span>Browse Books</span>
        <ChevronRight className="w-4 h-4 ml-0.5" />
      </div>
    </div>
  );
}
