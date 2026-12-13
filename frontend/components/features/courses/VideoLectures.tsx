"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { VIDEO_SUBJECTS } from "@/config/courses";
import { videosApi, type VideoLecture } from "@/lib/api";
import { useList } from "@/lib/useList";
import { VideoPlayer } from "./VideoPlayer";
import { VideoRail } from "./VideoRail";

export function VideoLectures() {
  const { items, error, reload } = useList(videosApi.list);
  const [playing, setPlaying] = useState<VideoLecture | null>(null);

  if (!items) {
    return error ? (
      <p role="alert" className="border border-line bg-surface-1 p-5 text-small text-fg-muted">
        The lectures could not be loaded. <button type="button" onClick={reload} className="underline">Try again</button>
      </p>
    ) : (
      <p role="status" className="text-small text-fg-muted">Loading…</p>
    );
  }

  const subjects = [...new Set([...VIDEO_SUBJECTS, ...items.map((video) => video.subject)])];

  return (
    <div className="space-y-4">
      {subjects.map((subject) => {
        const videos = items.filter((v) => v.subject === subject);
        const count = videos.length === 0 ? "No lectures yet" : `${videos.length} lecture${videos.length > 1 ? "s" : ""}`;
        return (
          <Accordion key={subject} title={subject} meta={count}>
            <VideoRail subject={subject} videos={videos} onPlay={setPlaying} />
          </Accordion>
        );
      })}
      {playing && <VideoPlayer video={playing} onClose={() => setPlaying(null)} />}
    </div>
  );
}
