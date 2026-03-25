/**
 * POMA React Hooks
 * 
 * Consumer-facing API for POMA animations in React components.
 */

import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { scheduleAnimation, cancelAnimation, getFidelityConfig } from './engine';
import { MotionIntents, STAGGER_DELAY } from './intents';

// ─── useReducedMotion ───────────────────────────────────────────

/**
 * Returns true when the user prefers reduced motion.
 * Reacts to runtime changes.
 */
export function useReducedMotion() {
    const [reduced, setReduced] = useState(() => {
        if (typeof window === 'undefined') return false;
        return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    });

    useEffect(() => {
        const mql = window.matchMedia?.('(prefers-reduced-motion: reduce)');
        if (!mql) return;
        const handler = (e) => setReduced(e.matches);
        mql.addEventListener('change', handler);
        return () => mql.removeEventListener('change', handler);
    }, []);

    return reduced;
}

// ─── usePOMA ────────────────────────────────────────────────────

/**
 * Core imperative animation hook.
 * 
 * @param {string} intentName - Key from MotionIntents ('REVEAL', 'DISMISS', etc.)
 * @param {object} [options] - Override keyframe axis, distance, delay, etc.
 * @returns {{ ref, animate, cancel }}
 * 
 * Usage:
 *   const { ref } = usePOMA('REVEAL', { autoPlay: true });
 *   <div ref={ref}>...</div>
 */
export function usePOMA(intentName, options = {}) {
    const ref = useRef(null);
    const reducedMotion = useReducedMotion();

    const {
        autoPlay = false,
        axis,
        distance,
        delay = 0,
        onComplete,
    } = options;

    const animate = useCallback((overrideKeyframes) => {
        const el = ref.current;
        if (!el) return Promise.resolve();

        if (reducedMotion) {
            // Instant state change — apply final frame
            el.style.opacity = '1';
            el.style.transform = 'none';
            onComplete?.();
            return Promise.resolve();
        }

        const intent = MotionIntents[intentName];
        if (!intent) {
            console.warn(`[POMA] Unknown intent: ${intentName}`);
            return Promise.resolve();
        }

        const keyframes = overrideKeyframes || intent.keyframes(axis, distance);
        const anim = scheduleAnimation(el, keyframes, {
            duration: intent.duration,
            easing: intent.easing,
            delay,
        });

        if (anim) {
            return anim.finished.then(() => onComplete?.()).catch(() => { });
        }
        return Promise.resolve();
    }, [intentName, reducedMotion, axis, distance, delay, onComplete]);

    const cancel = useCallback(() => {
        if (ref.current) cancelAnimation(ref.current);
    }, []);

    // Auto-play on mount
    useEffect(() => {
        if (autoPlay) {
            // Set initial invisible state before first paint
            const el = ref.current;
            if (el && !reducedMotion) {
                el.style.opacity = '0';
                // Small rAF delay to ensure DOM is ready
                requestAnimationFrame(() => {
                    animate();
                });
            } else if (el && reducedMotion) {
                el.style.opacity = '1';
                el.style.transform = 'none';
            }
        }
        return () => cancel();
    }, [autoPlay, animate, cancel, reducedMotion]);

    return { ref, animate, cancel };
}

// ─── usePOMAReveal ──────────────────────────────────────────────

/**
 * Scroll-triggered reveal using IntersectionObserver + POMA.
 * Elements animate in when they enter the viewport.
 * 
 * @param {object} [options]
 * @param {string} [options.intent='REVEAL'] - Motion intent name
 * @param {number} [options.threshold=0.15] - Intersection threshold
 * @param {string} [options.axis='Y'] - Translation axis
 * @param {number} [options.distance=12] - Translation distance in px
 * @param {boolean} [options.once=true] - Animate only first time
 * @returns {{ ref }}
 */
export function usePOMAReveal(options = {}) {
    const ref = useRef(null);
    const hasAnimated = useRef(false);
    const reducedMotion = useReducedMotion();

    const {
        intent = 'REVEAL',
        threshold = 0.15,
        axis = 'Y',
        distance = 12,
        once = true,
    } = options;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (reducedMotion) {
            el.style.opacity = '1';
            el.style.transform = 'none';
            return;
        }

        // Set initial hidden state
        el.style.opacity = '0';
        el.style.transform = `translate${axis}(${distance}px)`;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && (!once || !hasAnimated.current)) {
                        hasAnimated.current = true;

                        const intentConfig = MotionIntents[intent];
                        if (intentConfig) {
                            scheduleAnimation(
                                el,
                                intentConfig.keyframes(axis, distance),
                                { duration: intentConfig.duration, easing: intentConfig.easing }
                            );
                        }

                        if (once) observer.unobserve(el);
                    }
                });
            },
            { threshold }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [intent, threshold, axis, distance, once, reducedMotion]);

    return { ref };
}

// ─── usePOMAStagger ─────────────────────────────────────────────

/**
 * Returns an array of refs that animate with stagger timing.
 * Attach each ref to a child element.
 * 
 * @param {number} count - Number of items to stagger
 * @param {object} [options]
 * @param {string} [options.intent='REVEAL'] - Motion intent name
 * @param {number} [options.delay=0] - Initial delay before first item
 * @param {number} [options.staggerMs] - Delay between items (defaults to STAGGER_DELAY)
 * @param {boolean} [options.scrollTriggered=false] - Use IntersectionObserver
 * @param {string} [options.axis='Y'] - Translation axis
 * @param {number} [options.distance=12] - Translation distance
 * @returns {{ refs: Function }}
 */
export function usePOMAStagger(count, options = {}) {
    const refsArray = useRef([]);
    const hasAnimated = useRef(false);
    const reducedMotion = useReducedMotion();
    const fidelity = getFidelityConfig();

    const {
        intent = 'REVEAL',
        delay = 0,
        staggerMs = STAGGER_DELAY,
        scrollTriggered = false,
        axis = 'Y',
        distance = 12,
        threshold = 0.1,
    } = options;

    // Ref callback — allows dynamic list sizes
    const setRef = useCallback((index) => (el) => {
        refsArray.current[index] = el;
    }, []);

    const animateAll = useCallback(() => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        const intentConfig = MotionIntents[intent];
        if (!intentConfig) return;

        const elements = refsArray.current.filter(Boolean);
        const actualStagger = fidelity.enableStagger ? staggerMs : 0;

        elements.forEach((el, i) => {
            if (reducedMotion) {
                el.style.opacity = '1';
                el.style.transform = 'none';
                return;
            }

            scheduleAnimation(
                el,
                intentConfig.keyframes(axis, distance),
                {
                    duration: intentConfig.duration,
                    easing: intentConfig.easing,
                    delay: delay + (i * actualStagger),
                }
            );
        });
    }, [intent, delay, staggerMs, axis, distance, reducedMotion, fidelity]);

    useEffect(() => {
        const elements = refsArray.current.filter(Boolean);
        if (!elements.length) return;

        // Set initial hidden state
        if (!reducedMotion) {
            elements.forEach((el) => {
                el.style.opacity = '0';
                el.style.transform = `translate${axis}(${distance}px)`;
            });
        } else {
            elements.forEach((el) => {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
            return;
        }

        if (scrollTriggered) {
            // Use IntersectionObserver on first element as trigger
            const sentinel = elements[0];
            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0]?.isIntersecting) {
                        animateAll();
                        observer.disconnect();
                    }
                },
                { threshold }
            );
            observer.observe(sentinel);
            return () => observer.disconnect();
        } else {
            // Animate immediately on mount
            requestAnimationFrame(() => animateAll());
        }
    }, [count, animateAll, scrollTriggered, axis, distance, reducedMotion, threshold]);

    return { setRef };
}
