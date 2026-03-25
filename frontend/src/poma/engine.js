/**
 * POMA Engine — Core Scheduler and Device Fidelity
 * 
 * Zero dependencies. Uses native Web Animations API, 
 * PerformanceObserver, and navigator hints.
 */

// ─── Device Fidelity ────────────────────────────────────────────

const FIDELITY_LEVELS = {
    high: { durationScale: 1.0, maxConcurrent: 8, enableStagger: true },
    medium: { durationScale: 0.75, maxConcurrent: 4, enableStagger: true },
    low: { durationScale: 0.5, maxConcurrent: 2, enableStagger: false },
    minimal: { durationScale: 0, maxConcurrent: 0, enableStagger: false },
};

let cachedFidelity = null;

export function getDeviceFidelity() {
    if (cachedFidelity) return cachedFidelity;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
        cachedFidelity = 'minimal';
        return cachedFidelity;
    }

    const cores = navigator.hardwareConcurrency || 2;
    const memory = navigator.deviceMemory || 4;
    const connection = navigator.connection;
    const saveData = connection?.saveData ?? false;
    const effectiveType = connection?.effectiveType ?? '4g';

    if (saveData) cachedFidelity = 'minimal';
    else if (cores <= 2 || memory <= 2 || effectiveType === '2g') cachedFidelity = 'low';
    else if (cores <= 4 || memory <= 4 || effectiveType === '3g') cachedFidelity = 'medium';
    else cachedFidelity = 'high';

    return cachedFidelity;
}

export function getFidelityConfig() {
    return FIDELITY_LEVELS[getDeviceFidelity()];
}

// Listen for changes to reduced-motion preference
if (typeof window !== 'undefined') {
    window.matchMedia?.('(prefers-reduced-motion: reduce)')
        .addEventListener?.('change', () => { cachedFidelity = null; });
}

// ─── Scheduler ──────────────────────────────────────────────────

const activeAnimations = new Map();

/**
 * Schedule a POMA animation on a DOM element.
 * Automatically cancels any existing animation on the same element.
 * 
 * @param {HTMLElement} target 
 * @param {Keyframe[]} keyframes 
 * @param {KeyframeAnimationOptions} options 
 * @returns {Animation|null}
 */
export function scheduleAnimation(target, keyframes, options = {}) {
    if (!target || !keyframes?.length) return null;

    const fidelity = getFidelityConfig();

    // Minimal fidelity: instant state change
    if (fidelity.durationScale === 0) {
        // Apply final keyframe state directly
        const finalFrame = keyframes[keyframes.length - 1];
        Object.assign(target.style, finalFrame);
        return null;
    }

    // Cancel conflicting animation on this target
    if (activeAnimations.has(target)) {
        activeAnimations.get(target).cancel();
        activeAnimations.delete(target);
    }

    // Check concurrent animation limit
    if (activeAnimations.size >= fidelity.maxConcurrent) {
        // Find the oldest animation and let it finish instantly
        const oldest = activeAnimations.entries().next().value;
        if (oldest) {
            oldest[1].finish();
            activeAnimations.delete(oldest[0]);
        }
    }

    // Scale duration by fidelity
    const scaledDuration = Math.round((options.duration || 350) * fidelity.durationScale);

    const animation = target.animate(keyframes, {
        duration: scaledDuration,
        easing: options.easing || 'ease-out',
        fill: 'forwards',
        delay: options.delay || 0,
        ...options,
        // Enforce fill: forwards for stable end state
        fill: 'forwards',
    });

    activeAnimations.set(target, animation);

    // Promote layer during animation
    target.setAttribute('data-poma-animate', '');
    target.removeAttribute('data-poma-idle');

    animation.finished.then(() => {
        activeAnimations.delete(target);
        // Demote layer after animation
        target.removeAttribute('data-poma-animate');
        target.setAttribute('data-poma-idle', '');
        // Commit the final styles and remove fill
        try {
            animation.commitStyles();
            animation.cancel();
        } catch {
            // commitStyles may fail if element is disconnected
        }
    }).catch(() => {
        // Animation was cancelled
        activeAnimations.delete(target);
    });

    return animation;
}

/**
 * Cancel all active animations on a given element.
 */
export function cancelAnimation(target) {
    if (activeAnimations.has(target)) {
        activeAnimations.get(target).cancel();
        activeAnimations.delete(target);
    }
}

// ─── Performance Metrics ────────────────────────────────────────

export const metrics = {
    animationStarts: 0,
    totalLatencyMs: 0,
    degradeCount: 0,
};

if (typeof window !== 'undefined' && typeof PerformanceObserver !== 'undefined') {
    try {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.duration > 50) {
                    metrics.degradeCount++;
                    // Temporarily degrade fidelity
                    cachedFidelity = null;
                }
            }
        });
        observer.observe({ entryTypes: ['longtask'] });
    } catch {
        // longtask not supported in all browsers
    }
}
