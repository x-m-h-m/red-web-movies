// src/features/add-scene/ui/AddSceneForm.tsx
'use client';

import { useState } from 'react';
import { API_URL } from '@/shared/api/base';

export default function AddSceneForm({ onSceneAdded }: { onSceneAdded: () => void }) {
    const [title, setTitle] = useState('');
    const [character, setCharacter] = useState('');
    const [quality, setQuality] = useState('4K 60FPS HDR');
    const [downloadUrl, setDownloadUrl] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !character || !downloadUrl) return;

        setLoading(false);
        setLoading(true);

        try {
            // FastAPI принимает параметры как Query, поэтому собираем URL строку

            const response = await fetch(`${API_URL}/scenes/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', // Говорим бэкенду, что отправляем JSON
                },
                body: JSON.stringify({
                    title,
                    character,
                    quality,
                    download_url: downloadUrl
                }), // Передаем данные скрыто внутри тела запроса
            });

            if (response.ok) {
                setTitle('');
                setCharacter('');
                setDownloadUrl('');
                onSceneAdded(); // Обновляем сетку на главной странице
                alert('Сцена успешно добавлена в базу! 🚀');
            }
        } catch (error) {
            console.error('Ошибка при добавлении сцены:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-neutral-900 border border-white/10 p-6 rounded-2xl max-w-xl mx-auto my-10 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider border-b border-red-600/30 pb-2">
                Добавить новый Scene Pack
            </h3>

            <div className="flex flex-col gap-4">
                <div>
                    <label className="text-xs uppercase text-neutral-400 font-semibold block mb-1">Название сцены</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Например: Смерть Гвен Стейси (Sad Edit)"
                        className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2 text-white focus:border-red-600 outline-none transition-colors"
                        required
                    />
                </div>

                <div>
                    <label className="text-xs uppercase text-neutral-400 font-semibold block mb-1">Персонаж / Теги</label>
                    <input
                        type="text"
                        value={character}
                        onChange={(e) => setCharacter(e.target.value)}
                        placeholder="Например: Spider-Man (Andrew Garfield)"
                        className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2 text-white focus:border-red-600 outline-none transition-colors"
                        required
                    />
                </div>

                <div>
                    <label className="text-xs uppercase text-neutral-400 font-semibold block mb-1">Качество</label>
                    <select
                        value={quality}
                        onChange={(e) => setQuality(e.target.value)}
                        className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2 text-white focus:border-red-600 outline-none transition-colors"
                    >
                        <option value="4K 60FPS HDR">4K 60FPS HDR</option>
                        <option value="4K UltraHD">4K UltraHD</option>
                        <option value="1080p 60FPS">1080p 60FPS</option>
                        <option value="Log / Raw Packs">Log / Raw Packs</option>
                    </select>
                </div>

                <div>
                    <label className="text-xs uppercase text-neutral-400 font-semibold block mb-1">Ссылка на скачивание</label>
                    <input
                        type="url"
                        value={downloadUrl}
                        onChange={(e) => setDownloadUrl(e.target.value)}
                        placeholder="https://mega.nz/... или ссылка на диск"
                        className="w-full bg-black border border-neutral-800 rounded-lg px-4 py-2 text-white focus:border-red-600 outline-none transition-colors"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg uppercase tracking-widest text-sm transition-colors shadow-lg shadow-red-600/20 disabled:opacity-50"
                >
                    {loading ? 'Сохранение...' : 'Опубликовать на сайт'}
                </button>
            </div>
        </form>
    );
}