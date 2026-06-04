import Image from "next/image";
import {AnimatedText} from "@/shared/ui/animated-text";
import {MiniTitle} from "@/shared/ui/mini-text";
import {home} from "@/styles/home/home";

export default function Home() {
    return (
        <div className={home.main}>

            <div className={home.imageBox}>
                <AnimatedText />

                {/* IMAGE */}
                <Image
                    src="/home.png"
                    alt="описание"
                    width={900}
                    height={200}
                    className="object-cover"
                />

                {/* OVERLAY (внутренний div сверху) */}
                <MiniTitle />

            </div>

        </div>
    )
}