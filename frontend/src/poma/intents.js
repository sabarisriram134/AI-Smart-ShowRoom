/**
 * POMA Motion Intent Profiles
 * 
 * Every animation in the system maps to one of these semantic intents.
 * Durations and easings are tuned to human perceptual thresholds.
 */

export const MotionIntents = {
    REVEAL: {
        easing: 'cubic-bezier(0, 0, 0.2, 1)',        // Decelerate — elements arriving
        duration: 350,
        keyframes: (axis = 'Y', distance = 8) => [
            { opacity: 0, transform: `translate${axis}(${distance}px) scale(0.98)` },
            { opacity: 1, transform: `translate${axis}(0) scale(1)` },
        ],
    },

    DISMISS: {
        easing: 'cubic-bezier(0.55, 0, 1, 0.45)',    // Accelerate — elements leaving
        duration: 250,
        keyframes: (axis = 'Y', distance = -4) => [
            { opacity: 1, transform: `translate${axis}(0) scale(1)` },
            { opacity: 0, transform: `translate${axis}(${distance}px) scale(0.98)` },
        ],
    },

    NAVIGATE: {
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',    // Overshoot — directional motion
        duration: 400,
        keyframes: (axis = 'X', distance = -24) => [
            { opacity: 0, transform: `translate${axis}(${distance}px)` },
            { opacity: 1, transform: `translate${axis}(0)` },
        ],
    },

    ALERT: {
        easing: 'cubic-bezier(0.36, 0.07, 0.19, 0.97)', // Bounce — attention grab
        duration: 200,
        keyframes: () => [
            { opacity: 0, transform: 'translateY(-10px)' },
            { opacity: 1, transform: 'translateY(0)' },
        ],
    },

    SCALE_IN: {
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Spring — pop in
        duration: 300,
        keyframes: () => [
            { opacity: 0, transform: 'scale(0.85)' },
            { opacity: 1, transform: 'scale(1)' },
        ],
    },

    MICRO: {
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',      // Standard — subtle feedback
        duration: 150,
        keyframes: () => [
            { transform: 'scale(1)' },
            { transform: 'scale(1.02)' },
            { transform: 'scale(1)' },
        ],
    },

    SHAKE: {
        easing: 'cubic-bezier(0.36, 0.07, 0.19, 0.97)',
        duration: 300,
        keyframes: () => [
            { transform: 'translateX(0)' },
            { transform: 'translateX(-6px)' },
            { transform: 'translateX(5px)' },
            { transform: 'translateX(-3px)' },
            { transform: 'translateX(0)' },
        ],
    },
};

/** Base stagger delay between items (ms) */
export const STAGGER_DELAY = 80;

/** Maximum animation duration — anything above needs review */
export const MAX_DURATION = 700;
