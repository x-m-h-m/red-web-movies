// src/app/page.tsx
'use client';

import { useState } from "react";
import Image from "next/image";
import { AnimatedText } from "@/shared/ui/animated-text";
import { MiniTitle } from "@/shared/ui/mini-text";
import { home } from "@/styles/home/home";
import { SceneGrid } from "@/widgets/scene-grid";
import { AddSceneForm } from "@/features/add-scene"; // Наша новая форма

export default function Home() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const handleSceneAdded = () => {
        // Увеличиваем счетчик, триггер меняется -> SceneGrid делает повторный fetch автоматом!
        setRefreshTrigger(prev => prev + 1);
    };

    return (
        <div className="w-full min-h-screen bg-black text-gray-300 pb-20">
            {/* Баннер */}
            <div className={home.main}>
                <div className={home.imageBox}>
                    <AnimatedText />
                    <Image
                        src="/home.png"
                        alt="описание"
                        width={900}
                        height={200}
                        className="object-cover"
                    />
                    <MiniTitle />
                </div>
            </div>

            {/* Секция Админки (Форма) */}
            <section className="px-10 mt-6">
                <AddSceneForm onSceneAdded={handleSceneAdded} />
            </section>

            {/* Сетка клипов */}
            <section className="mt-12 px-10">
                <h2 className="text-2xl font-bold uppercase tracking-wider text-white mb-6 max-w-7xl mx-auto border-l-4 border-red-600 pl-3">
                    Latest Scene Packs
                </h2>
                <SceneGrid refreshTrigger={refreshTrigger} />
            </section>
        </div>
    );
}