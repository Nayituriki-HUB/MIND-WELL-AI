// In-memory cache for Audio objects to improve performance
const audioCache: { [key: string]: HTMLAudioElement } = {};

/**
 * Retrieves an HTMLAudioElement from the cache or creates a new one.
 * @param src The source URL of the audio file.
 * @returns The cached or newly created HTMLAudioElement.
 */
const getAudio = (src: string): HTMLAudioElement => {
    if (!audioCache[src]) {
        audioCache[src] = new Audio(src);
    }
    return audioCache[src];
};

/**
 * Plays a sound if the app is not muted.
 * @param src The source URL of the audio file.
 * @param isMuted A boolean indicating whether the sound should be muted.
 */
export const playSound = (src: string, isMuted: boolean) => {
    if (isMuted) return;
    try {
        const audio = getAudio(src);
        audio.currentTime = 0; // Rewind to the start to allow for rapid replays
        audio.play().catch(e => {
            // Autoplay errors are common, log them but don't crash
            if (e.name === 'NotAllowedError') {
                console.warn(`Audio playback was prevented for ${src}. User interaction might be required.`);
            } else {
                console.error(`Failed to play sound: ${src}`, e);
            }
        });
    } catch (e) {
        console.error(`Error with audio source: ${src}`, e);
    }
};
