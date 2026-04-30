import { useEffect, useRef } from 'react';

export default function CursorTrail() {
    const canvasRef = useRef(null);
    const particles = useRef([]);
    const mouse = useRef({ x: 0, y: 0 });
    const animationRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Very light, pastel tricolor palette
        const colors = ['#FFD6A5', '#E8E8E8', '#A8D8A8'];

        const handleMouseMove = (e) => {
            mouse.current = { x: e.clientX, y: e.clientY };
            // Spawn only 1-2 particles per move for a very gentle trail
            for (let i = 0; i < 1; i++) {
                particles.current.push({
                    x: e.clientX + (Math.random() - 0.5) * 6,
                    y: e.clientY + (Math.random() - 0.5) * 6,
                    size: Math.random() * 2.5 + 1,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    alpha: 0.5,
                    vx: (Math.random() - 0.5) * 0.4,
                    vy: (Math.random() - 0.5) * 0.4,
                    life: 1,
                    decay: Math.random() * 0.004 + 0.002, // Very slow decay
                });
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.current = particles.current.filter(p => p.life > 0);

            particles.current.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.life -= p.decay;
                p.alpha = p.life * 0.45; // Very soft fade
                p.size *= 0.999; // Very slow shrink

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                if (p.color === '#FFD6A5') {
                    ctx.fillStyle = `rgba(255, 214, 165, ${p.alpha})`;
                } else if (p.color === '#A8D8A8') {
                    ctx.fillStyle = `rgba(168, 216, 168, ${p.alpha})`;
                } else {
                    ctx.fillStyle = `rgba(232, 232, 232, ${p.alpha * 0.6})`;
                }
                ctx.fill();

                // Soft glow
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
                const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
                if (p.color === '#FFD6A5') {
                    gradient.addColorStop(0, `rgba(255, 214, 165, ${p.alpha * 0.15})`);
                } else if (p.color === '#A8D8A8') {
                    gradient.addColorStop(0, `rgba(168, 216, 168, ${p.alpha * 0.15})`);
                } else {
                    gradient.addColorStop(0, `rgba(220, 220, 220, ${p.alpha * 0.1})`);
                }
                gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = gradient;
                ctx.fill();
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationRef.current);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[9999]"
        />
    );
}
