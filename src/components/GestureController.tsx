import React, { useEffect, useRef, useState } from 'react';
import { HandLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';

export const GestureController: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    // const [isLoaded, setIsLoaded] = useState(false);
    const [status, setStatus] = useState<'initializing' | 'active' | 'error'>('initializing');
    const requestRef = useRef<number>(0);

    useEffect(() => {
        let handLandmarker: HandLandmarker | null = null;

        const setupMediaPipe = async () => {
            try {
                const vision = await FilesetResolver.forVisionTasks(
                    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
                );

                handLandmarker = await HandLandmarker.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
                        delegate: "GPU"
                    },
                    runningMode: "VIDEO",
                    numHands: 1
                });

                // setIsLoaded(true);
                startWebcam(handLandmarker);
            } catch (error) {
                console.error("Error initializing MediaPipe:", error);
                setStatus('error');
            }
        };

        setupMediaPipe();

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            if (handLandmarker) handLandmarker.close();
        };
    }, []);

    const startWebcam = async (handLandmarker: HandLandmarker) => {
        if (!videoRef.current) {
            console.error("Video ref is null");
            return;
        }

        try {
            console.log("Requesting camera access...");
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: 640,
                    height: 480,
                    facingMode: 'user'
                }
            });
            console.log("Camera access granted");
            videoRef.current.srcObject = stream;
            videoRef.current.addEventListener('loadeddata', () => {
                console.log("Video data loaded, starting predictions");
                setStatus('active');
                predictWebcam(handLandmarker);
            });
        } catch (err) {
            console.error("Error accessing webcam:", err);
            setStatus('error');
            alert("Camera access denied or unavailable. Please check permissions.");
        }
    };

    const normalizedY = useRef<number>(0.5);

    const lerp = (start: number, end: number, factor: number) => {
        return start + (end - start) * factor;
    };

    const predictWebcam = (handLandmarker: HandLandmarker) => {
        // Keep requesting frames even if videoRef is missing temporarily
        requestRef.current = requestAnimationFrame(() => predictWebcam(handLandmarker));

        if (!videoRef.current || videoRef.current.readyState < 2) return;

        // Detect hands
        const startTimeMs = performance.now();
        try {
            const result = handLandmarker.detectForVideo(videoRef.current, startTimeMs);
            if (result.landmarks && result.landmarks.length > 0) {
                const landmarks = result.landmarks[0];
                const rawY = landmarks[9].y;

                // Smooth the Y coordinate
                // Factor 0.1 provides heavy smoothing, 0.5 is more responsive. 
                // 0.15 is a good balance for scrolling.
                normalizedY.current = lerp(normalizedY.current, rawY, 0.15);

                handleScroll(normalizedY.current);
            }
        } catch (e) {
            console.warn("MediaPipe detection error:", e);
        }
    };


    const handleScroll = (y: number) => {
        // MediaPipe Y: 0 (top) to 1 (bottom)
        // Map: Top (< 0.35) -> Scroll Up | Bottom (> 0.65) -> Scroll Down
        // Center zone broadened slightly for stability

        const thresholdTop = 0.35;
        const thresholdBottom = 0.65;
        const minSpeed = 5;
        const maxSpeed = 35; // increased max speed for dynamic range

        if (y < thresholdTop) {
            // Scroll Up
            // Intensity 0 to 1 based on how close to top
            const intensity = (thresholdTop - y) / thresholdTop;
            // Quintic easing for more control at low speeds and punch at high speeds
            const speed = minSpeed + (maxSpeed - minSpeed) * Math.pow(intensity, 1.5);
            window.scrollBy({ top: -speed, behavior: 'instant' });
        } else if (y > thresholdBottom) {
            // Scroll Down
            const intensity = (y - thresholdBottom) / (1 - thresholdBottom);
            const speed = minSpeed + (maxSpeed - minSpeed) * Math.pow(intensity, 1.5);
            window.scrollBy({ top: speed, behavior: 'instant' });
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 pointer-events-none">
            {/* Debug Video Feed - Visible for troubleshooting */}
            <div className="relative w-48 h-36 bg-black rounded-lg overflow-hidden border border-white/20 mb-2">
                <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover -scale-x-100" autoPlay playsInline muted />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-[10px] bg-black/50 text-white px-1 rounded">DEBUG VIEW</span>
                </div>
            </div>

            {/* Status Indicator */}
            <div className={`
        px-3 py-1.5 rounded-lg backdrop-blur-md border text-xs font-mono
        ${status === 'initializing' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' : ''}
        ${status === 'active' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : ''}
        ${status === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-400' : ''}
      `}>
                {status === 'initializing' && "Initializing Vision..."}
                {status === 'active' && <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" /> Gesture Control Active</span>}
                {status === 'error' && "Camera Unavailable"}
            </div>
        </div>
    );
};
