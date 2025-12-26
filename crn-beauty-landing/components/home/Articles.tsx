"use client";

import React, { useState } from 'react';
import { ArrowRight, BookOpen, Microscope, Clock } from 'lucide-react';
import { articles } from '@/data/articles';

import { ArticleModal } from './ArticleModal';

export const Articles = () => {
    const [visibleCount, setVisibleCount] = useState(6);
    const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);

    const showMore = () => {
        setVisibleCount(prev => Math.min(prev + 6, articles.length));
    }

    return (
        <section id="articles" className="py-24 bg-white/40">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <span className="flex items-center gap-2 text-pink-500 font-bold uppercase tracking-wider text-sm mb-2">
                            <Microscope size={16} />
                            Bilimsel Köşe
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">Güzelliğin Bilimi (Gen Z Edition)</h2>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.slice(0, visibleCount).map((article) => (
                        <article
                            key={article.id}
                            onClick={() => setSelectedArticle(article)}
                            className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 hover:border-pink-200 transition-all"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-pink-100 text-pink-600">
                                    {article.category}
                                </span>
                                <span className="flex items-center gap-1 text-xs text-gray-400">
                                    <Clock size={12} /> {article.readTime}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-pink-600 transition-colors">
                                {article.title}
                            </h3>
                            <p className="text-sm text-gray-500 line-clamp-2 md:line-clamp-3 mb-4 flex-1">
                                {article.desc}
                            </p>

                            <div className="mt-auto pt-4">
                                <button className="w-full py-3 bg-gray-50 group-hover:bg-pink-50 text-gray-700 group-hover:text-pink-600 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                                    <BookOpen size={16} />
                                    <span>Oku</span>
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                {visibleCount < articles.length && (
                    <div className="mt-12 text-center">
                        <button
                            onClick={showMore}
                            className="px-8 py-3 bg-white border border-gray-200 hover:border-pink-500 text-gray-600 hover:text-pink-500 font-bold rounded-full transition-all shadow-sm hover:shadow-lg"
                        >
                            Daha Fazla Göster ({articles.length - visibleCount})
                        </button>
                    </div>
                )}

                <ArticleModal
                    isOpen={!!selectedArticle}
                    onClose={() => setSelectedArticle(null)}
                    article={selectedArticle}
                />

            </div>
        </section>
    );
};
