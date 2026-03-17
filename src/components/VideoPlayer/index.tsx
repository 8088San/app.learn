"use client";

import React, { useEffect, useRef } from "react";

interface VideoPlayerProps {
  videoId: string;
  onEnded: () => void;
}

export default function VideoPlayer({ videoId, onEnded }: VideoPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // We would ideally use the YouTube IFrame API here to accurately track when the video ends.
    // For this mockup, we'll simulate completion after a short demo duration if needed, 
    // or just provide a button to mark complete in the parent component.
  }, [videoId]);

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-gray-800">
      <iframe
        ref={iframeRef}
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute top-0 left-0 w-full h-full"
      />
    </div>
  );
}
