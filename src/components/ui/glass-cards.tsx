"use client";
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface GlassCardItem {
    id: number;
    title: string;
    description: string;
    color: string;
    issueDate?: string;
    imageSrc?: string;
}

interface CardProps extends GlassCardItem {
    index: number;
    totalCards: number;
}

const Card: React.FC<CardProps> = ({ title, description, index, totalCards, color, issueDate, imageSrc }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        const container = containerRef.current;
        if (!card || !container) return;

        const targetScale = 1 - (totalCards - 1 - index) * 0.05;

        // Set initial state
        gsap.set(card, {
            scale: 1,
            transformOrigin: "center top"
        });

        // Create scroll trigger for stacking effect
        ScrollTrigger.create({
            trigger: container,
            start: "top center",
            end: "bottom center",
            scrub: 1,
            onUpdate: (self) => {
                const progress = self.progress;
                const scale = gsap.utils.interpolate(1, targetScale, progress);

                gsap.set(card, {
                    scale: Math.max(scale, targetScale),
                    transformOrigin: "center top"
                });
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, [index, totalCards]);

    return (
        <div
            ref={containerRef}
            style={{
                height: '40vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'sticky',
                top: '15vh'
            }}
        >
            <div
                ref={cardRef}
                className="relative w-[90%] md:w-[70%] max-w-4xl"
                style={{
                    height: '450px',
                    borderRadius: '24px',
                    isolation: 'isolate',
                    top: `calc(-5vh + ${index * 40}px)`,
                    transformOrigin: 'top'
                }}
            >
                {/* Electric Border Effect */}
                <div
                    style={{
                        position: 'absolute',
                        inset: '-3px',
                        borderRadius: '27px',
                        padding: '3px',
                        background: `conic-gradient(
                            from 0deg,
                            transparent 0deg,
                            ${color} 60deg,
                            ${color.replace('0.8', '0.6')} 120deg,
                            transparent 180deg,
                            ${color.replace('0.8', '0.4')} 240deg,
                            transparent 360deg
                        )`,
                        zIndex: -1
                    }}
                />

                {/* Main Card Content */}
                <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    borderRadius: '24px',
                    background: `
                        linear-gradient(145deg, 
                            ${color.replace(/0\.\d+\)$/, '0.95)')}, 
                            ${color.replace(/0\.\d+\)$/, '0.7)')}
                        )
                    `,
                    backdropFilter: 'blur(25px) saturate(180%)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: `
                        0 8px 32px rgba(0, 0, 0, 0.5),
                        0 -5px 15px rgba(0, 0, 0, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2),
                        inset 0 -1px 0 rgba(255, 255, 255, 0.05)
                    `,
                    overflow: 'hidden'
                }}>
                    
                    {imageSrc && (
                        <img 
                            src={imageSrc} 
                            alt="" 
                            className="absolute inset-0 w-full h-full object-cover opacity-20 transition-opacity duration-500 pointer-events-none hover:opacity-100 mix-blend-overlay"
                        />
                    )}

                    <div className="relative z-20 p-8 md:p-12 h-full flex flex-col justify-center items-center text-center">
                        {issueDate && (
                            <span className="px-4 py-1.5 rounded-full bg-black/30 text-white text-sm font-bold tracking-wider uppercase mb-6 border border-white/20 shadow-md">
                                {issueDate}
                            </span>
                        )}
                        <h3 className="text-3xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
                            {title}
                        </h3>
                        <p className="text-neutral-300 text-base md:text-lg max-w-2xl font-medium leading-relaxed drop-shadow-md">
                            {description}
                        </p>
                    </div>

                    {/* Enhanced Glass reflection overlay */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '60%',
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 50%, transparent 100%)',
                        pointerEvents: 'none',
                        borderRadius: '24px 24px 0 0'
                    }} />

                    {/* Glass shine effect */}
                    <div style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        right: '10px',
                        height: '2px',
                        background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.2) 50%, transparent 100%)',
                        borderRadius: '1px',
                        pointerEvents: 'none'
                    }} />

                    {/* Side glass reflection */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '2px',
                        height: '100%',
                        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                        borderRadius: '24px 0 0 24px',
                        pointerEvents: 'none'
                    }} />

                    {/* Frosted glass texture */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: `
                            radial-gradient(circle at 20% 30%, rgba(255,255,255,0.03) 1px, transparent 2px),
                            radial-gradient(circle at 80% 70%, rgba(255,255,255,0.02) 1px, transparent 2px),
                            radial-gradient(circle at 40% 80%, rgba(255,255,255,0.015) 1px, transparent 2px)
                        `,
                        backgroundSize: '30px 30px, 25px 25px, 35px 35px',
                        pointerEvents: 'none',
                        borderRadius: '24px',
                        opacity: 0.8
                    }} />
                </div>
            </div>
        </div>
    );
};

export const StackedCards: React.FC<{ items: GlassCardItem[] }> = ({ items }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        gsap.fromTo(container,
            { opacity: 0 },
            {
                opacity: 1,
                duration: 1.2,
                ease: "power2.out"
            }
        );
    }, []);

    return (
        <div ref={containerRef} className="w-full pb-20 pt-10">
            {items.map((card, index) => (
                <Card
                    key={card.id}
                    id={card.id}
                    title={card.title}
                    description={card.description}
                    issueDate={card.issueDate}
                    imageSrc={card.imageSrc}
                    index={index}
                    totalCards={items.length}
                    color={card.color}
                />
            ))}
        </div>
    );
};
