import { useEffect, useRef, useState } from "react";
import Plyr from "plyr";
import "plyr/dist/plyr.css";

interface VideoPlayerProps {
  url: string;
  onComplete?: () => void;
}

export function Video({ url, onComplete }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!videoRef.current) return;

    const player = new Plyr(videoRef.current, {
      controls: [
        'play-large',
        'play',
        'progress',
        'current-time',
        'mute',
        'volume',
        'settings',
        'fullscreen',
      ],
    });

    const handleTimeUpdate = () => {
      if (!videoRef.current) return;
      const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(progress);

      // Mark as complete when 90% watched
      if (progress >= 90 && onComplete) {
        onComplete();
      }
    };

    player.on('timeupdate', handleTimeUpdate);

    return () => {
      player.destroy();
    };
  }, [onComplete]);

  return (
    <div className="relative aspect-video">
      <video
        ref={videoRef}
        className="w-full"
        crossOrigin="anonymous"
      >
        <source src={url} type="video/mp4" />
      </video>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200">
        <div 
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}