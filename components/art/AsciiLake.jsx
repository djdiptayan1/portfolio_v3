import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

// Decorative ASCII mountain lake. Each layer moves by its own `depth` on scroll and pointer.
const PALETTE = {
    dark: { star: '#57534e', sun: '#d97757', far: '#57534e', mid: '#8a827c', near: '#e7e5e4', water: '#7c93a6' },
    light: { star: '#a8a29e', sun: '#a94f2f', far: '#a8a29e', mid: '#78716c', near: '#1c1917', water: '#4f6b80' },
};
const RIDGES = [
    { key: 'far', chars: '.', base: 0.46, height: 0.38, scale: 10, depth: 0.35, seed: 3, fill: 0.22 },
    { key: 'mid', chars: ':+', base: 0.6, height: 0.32, scale: 8, depth: 0.7, seed: 11, fill: 0.3 },
    { key: 'near', chars: '#%&', base: 0.72, height: 0.18, scale: 13, depth: 1.2, seed: 29, fill: 0.45 },
];
const HORIZON = 0.7;

const hash = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const noise = (x, seed) => {
    const i = Math.floor(x), f = x - i, t = f * f * (3 - 2 * f);
    return hash(i + seed) * (1 - t) + hash(i + 1 + seed) * t;
};
const pick = (chars, n) => chars[Math.floor(hash(n) * chars.length)];

// `scene` rows hold the sky and mountains; any rows past that only make the water deeper.
function draw(ctx, { cols, rows, scene, cw, lh, colors, time, shift }) {
    ctx.clearRect(0, 0, cols * cw, rows * lh);
    const horizon = Math.floor(scene * HORIZON);
    const water = rows - horizon;
    const tops = RIDGES.map((r) => Array.from({ length: cols }, (_, c) => {
        const x = (c + shift.x * r.depth) / r.scale;
        const h = noise(x, r.seed) * 0.75 + noise(x * 3, r.seed + 7) * 0.25;
        return Math.floor(scene * (r.base - h * r.height) + shift.y * r.depth);
    }));
    const sun = { c: cols * 0.72 + shift.x * 0.1, r: scene * 0.22 + shift.y * -1.5, size: scene * 0.17 };

    // What occupies a sky cell, nearest layer first.
    const sky = (c, r) => {
        for (let i = RIDGES.length - 1; i >= 0; i--) {
            const top = tops[i][c], under = r - top;
            if (under < 0) continue;
            const ridge = RIDGES[i];
            if (under === 0) {
                // The outline follows the slope to the next column.
                const next = tops[i][Math.min(cols - 1, c + 1)];
                return [ridge.key, next < top ? '/' : next > top ? '\\' : '_'];
            }
            // Shading thins out below the ridge, and the gaps still hide the layers behind.
            const n = hash(c * 31.7 + r * 17.3 + i);
            return n < ridge.fill / (1 + under * 0.35) ? [ridge.key, pick(ridge.chars, n * 977)] : null;
        }
        const d = Math.hypot((c - sun.c) * (cw / lh), r - sun.r);
        if (d < sun.size && !(r > sun.r && r % 2)) return ['sun', d < sun.size * 0.6 ? '@' : 'o'];
        const n = hash(c * 13.7 + r * 91.3);
        if (n > 0.975) return ['star', Math.sin(time * 1.4 + n * 900) > 0.6 ? '*' : '.'];
        return null;
    };

    for (let r = 0; r < rows; r++) {
        const lines = {};
        for (let c = 0; c < cols; c++) {
            let cell;
            if (r < horizon) {
                cell = sky(c, r);
            } else {
                const depth = r - horizon;
                const wave = Math.round(Math.sin(depth * 1.3 + time * 1.6 + c * 0.11) * (1 + depth * 0.12));
                const mirrored = sky(Math.min(cols - 1, Math.max(0, c + wave)), Math.max(0, horizon - 1 - Math.round((depth * horizon) / water)));
                // Broken, uneven dashes that fade with distance from the shore.
                const ripple = Math.sin(c * 0.23 - time * 1.1 + hash(depth) * 40) + Math.sin(c * 0.071 + time * 0.6 + depth * 4.3);
                const fade = hash(c * 7.1 + depth * 53.9) > (depth / water) * 0.55;
                if (mirrored && mirrored[0] !== 'star' && ripple > -0.2 && fade) {
                    cell = [mirrored[0] === 'sun' ? 'sun' : 'water', ripple > 0.9 ? '=' : '-'];
                } else if (ripple > 1.5) {
                    cell = ['water', '~'];
                }
            }
            if (!cell) continue;
            const line = lines[cell[0]] || (lines[cell[0]] = new Array(cols).fill(' '));
            line[c] = cell[1];
        }
        for (const key in lines) {
            ctx.fillStyle = colors[key];
            ctx.fillText(lines[key].join(''), 0, r * lh);
        }
    }
}

const AsciiLake = () => {
    const { darkMode } = useTheme();
    const ref = useRef(null);
    const [motionChanges, setMotionChanges] = useState(0);
    // A ref, so a theme change keeps the current frame instead of restarting the water.
    const timeRef = useRef(4);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas.getContext('2d');
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const still = motion.matches;
        const restart = () => setMotionChanges((n) => n + 1);
        motion.addEventListener('change', restart);
        const pointer = { x: 0 };
        let grid, frame = 0, last = 0, visible = true;

        const render = () => {
            const top = canvas.getBoundingClientRect().top;
            const progress = still ? 0 : (window.innerHeight * 0.5 - top) / window.innerHeight;
            const shift = { x: still ? 0 : progress * 14 + pointer.x * 4, y: progress * 2.5 };
            draw(ctx, { ...grid, colors: PALETTE[darkMode ? 'dark' : 'light'], time: timeRef.current, shift });
        };
        const resize = () => {
            const { width, height } = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            const size = width < 640 ? 9 : 13;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.font = `${size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
            ctx.textBaseline = 'top';
            const cw = ctx.measureText('M').width;
            const lh = size * 1.15;
            const rows = Math.ceil(height / lh);
            grid = { cols: Math.ceil(width / cw), rows, scene: Math.min(rows, Math.ceil((width < 640 ? 192 : 256) / lh)), cw, lh };
            render();
        };
        const tick = (now) => {
            frame = requestAnimationFrame(tick);
            if (!visible || now - last < 50) return; // 20 fps is enough for text
            timeRef.current += 0.05;
            last = now;
            render();
        };
        const move = (e) => { pointer.x = e.clientX / window.innerWidth - 0.5; };

        const sizer = new ResizeObserver(resize);
        sizer.observe(canvas);
        const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
        seen.observe(canvas);
        if (!still) {
            window.addEventListener('pointermove', move, { passive: true });
            frame = requestAnimationFrame(tick);
        }
        return () => {
            cancelAnimationFrame(frame);
            motion.removeEventListener('change', restart);
            sizer.disconnect();
            seen.disconnect();
            window.removeEventListener('pointermove', move);
        };
    }, [darkMode, motionChanges]);

    return (
        <div className="relative left-1/2 min-h-48 w-screen flex-1 -translate-x-1/2 md:min-h-64">
            <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        </div>
    );
};

export default AsciiLake;
