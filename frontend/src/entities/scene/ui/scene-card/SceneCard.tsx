// src/entities/scene/ui/scene-card/SceneCard.tsx
import { IScene } from "@/entities/scene";

interface SceneCardProps {
    scene: IScene;
    // Кнопку скачивания сделаем через специальный пропс (slot),
    // так как само действие скачивания в FSD — это фича (feature), а не сущность
    downloadButton?: React.ReactNode;
}

export default function SceneCard({ scene, downloadButton }: SceneCardProps) {
    return (
        <div className="bg-neutral-900 border border-white/5 rounded-xl p-5 hover:border-red-500/30 transition-all duration-300 shadow-xl group">
            {/* Заглушка под превью или иконка фильма */}
            <div className="w-full h-40 bg-neutral-800 rounded-lg flex items-center justify-center mb-4 overflow-hidden relative border border-white/5">
                <span className="text-xs uppercase tracking-widest text-neutral-500 group-hover:text-red-500 transition-colors">
                    {scene.character}
                </span>
                {/* Качество видео в углу */}
                <span className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider shadow-md">
                    {scene.quality}
                </span>
            </div>

            {/* Инфо */}
            <h3 className="text-lg font-bold text-white line-clamp-1 mb-1 group-hover:text-red-400 transition-colors">
                {scene.title}
            </h3>
            <p className="text-xs text-neutral-400 mb-4">Character: {scene.character}</p>

            {/* Место для фичи скачивания */}
            {downloadButton && <div className="mt-auto">{downloadButton}</div>}
        </div>
    );
}