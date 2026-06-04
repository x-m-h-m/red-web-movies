// src/widgets/scene-grid/ui/SceneGrid.tsx
'use client';

import { useEffect, useState } from 'react';
import { SceneCard, IScene } from '@/entities/scene';
import { API_URL } from '@/shared/api/base';

// Принимаем refreshTrigger как пропс, чтобы знать, когда форма добавила новую запись
export default function SceneGrid({ refreshTrigger }: { refreshTrigger: number }) {
    const [scenes, setScenes] = useState<IScene[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchScenes = async () => {
            try {
                const response = await fetch(`${API_URL}/scenes/`);
                const data = await response.json();
                setScenes(data);
            } catch (error) {
                console.error("Ошибка загрузки сцен:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchScenes();
    }, [refreshTrigger]); // Следим за триггером обновления!

    if (loading) return <div className="text-center text-neutral-500 py-10">Loading awesome scenes...</div>;
    if (scenes.length === 0) return <div className="text-center text-neutral-400 py-10 italic">No scenes uploaded yet.</div>;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 max-w-7xl mx-auto">
            {scenes.map((scene) => (
                <SceneCard
                    key={scene.id}
                    scene={scene}
                    downloadButton={
                        <a
                            href={scene.download_url}
                            target="_blank"
                            className="block w-full text-center bg-white hover:bg-red-600 hover:text-white text-black font-bold py-2 rounded-lg text-sm transition-colors duration-200"
                        >
                            Download Pack
                        </a>
                    }
                />
            ))}
        </div>
    );
}