import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

function HlsPlayer({ src, poster, className = '' }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls;

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native Safari support
      video.src = src;
    } else if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      poster={poster}
      className={className}
      autoPlay
      loop
      muted
      playsInline
    />
  );
}

export default HlsPlayer;
