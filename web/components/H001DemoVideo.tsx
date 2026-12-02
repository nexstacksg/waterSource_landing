"use client";

import { useId, useRef, useState, type RefObject } from "react";

const videoSource = "/assets/h001/hydrogen-concentration-test.mp4";
const videoPoster = "/assets/h001/hydrogen-concentration-test.jpg";

function VideoPlayer({
  videoRef,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  const [showPlay, setShowPlay] = useState(true);

  return (
    <div className="h001-video-frame">
      <video
        ref={videoRef}
        aria-label="WaterSource H001 hydrogen concentration test"
        controls={!showPlay}
        tabIndex={showPlay ? -1 : undefined}
        playsInline
        preload="none"
        poster={videoPoster}
        onPlay={() => setShowPlay(false)}
        onEnded={() => setShowPlay(true)}
      >
        <source src={videoSource} type="video/mp4" />
        <a href={videoSource}>Download the H001 demonstration video</a>
      </video>
      {showPlay && (
        <button
          className="h001-video-play"
          type="button"
          aria-label="Play H001 demonstration"
          onClick={() => {
            videoRef.current?.focus({ preventScroll: true });
            videoRef.current?.play().catch(() => setShowPlay(false));
          }}
        />
      )}
    </div>
  );
}

export default function H001DemoVideo() {
  const inlineVideo = useRef<HTMLVideoElement>(null);
  const expandedVideo = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  function expandVideo() {
    const inline = inlineVideo.current;
    const expanded = expandedVideo.current;
    if (!inline || !expanded || !dialog.current) return;

    inline.pause();
    expanded.currentTime = inline.currentTime;
    dialog.current.showModal();
  }

  function stopExpandedVideo() {
    const inline = inlineVideo.current;
    const expanded = expandedVideo.current;
    if (!inline || !expanded) return;

    expanded.pause();
    inline.currentTime = expanded.currentTime;
  }

  return (
    <>
      <figure className="h001-media">
        <div className="h001-video-stage">
          <VideoPlayer videoRef={inlineVideo} />
        </div>
        <figcaption className="h001-video-meta">
          <div>
            <span>H001 in action</span>
            <span className="h001-video-duration">0:42</span>
          </div>
          <button
            className="h001-video-expand"
            type="button"
            aria-haspopup="dialog"
            onClick={expandVideo}
          >
            <span aria-hidden="true">↗</span> Expand
          </button>
        </figcaption>
      </figure>

      <dialog
        className="h001-video-dialog"
        ref={dialog}
        aria-labelledby={titleId}
        onClose={stopExpandedVideo}
      >
        <div className="h001-video-dialog-header">
          <h4 id={titleId}>H001 in action</h4>
          <button
            className="h001-video-close"
            type="button"
            aria-label="Close expanded video"
            onClick={() => dialog.current?.close()}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <VideoPlayer videoRef={expandedVideo} />
      </dialog>
    </>
  );
}
