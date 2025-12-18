'use client';

import { useRef, useEffect, useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { motion, useInView } from 'framer-motion';

interface LottieAnimationProps {
    src: string;
    className?: string;
    loop?: boolean;
    autoplay?: boolean;
    playOnView?: boolean;
    speed?: number;
}

export default function LottieAnimation({
    src,
    className = '',
    loop = true,
    autoplay = true,
    playOnView = false,
    speed = 1,
}: LottieAnimationProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.3 });
    const [shouldPlay, setShouldPlay] = useState(!playOnView);

    useEffect(() => {
        if (playOnView && isInView) {
            setShouldPlay(true);
        }
    }, [isInView, playOnView]);

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className={className}
        >
            {shouldPlay && (
                <DotLottieReact
                    src={src}
                    loop={loop}
                    autoplay={autoplay}
                    speed={speed}
                    style={{ width: '100%', height: '100%' }}
                />
            )}
        </motion.div>
    );
}
