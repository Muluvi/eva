
'use client';

import { useState } from 'react';
import { artistData } from '@/lib/data';
import { SingleVideoSection } from './video-section';

type Video = typeof artistData.videos[0];

export function VideoSectionManager({ videos }: { videos: Video[] }) {
  const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState<string | null>(null);

  return (
    <>
      {videos.map((video, index) => (
        <SingleVideoSection
          key={video.id}
          video={video}
          isPlaying={currentlyPlayingVideo === video.id}
          onPlay={() => setCurrentlyPlayingVideo(video.id)}
          isPriority={index === 0}
        />
      ))}
    </>
  );
}
