"use client";

import { useEffect, useRef, useState } from "react";
import { sampleCall } from "@/content/home";
import call from "@/content/sample-call.json";
import styles from "./SampleCall.module.css";

type Segment = [who: string, start: number, end: number];
const segments = call.segments as Segment[];
const { duration, peaks } = call;

const barTime = (index: number) => ((index + 0.5) / peaks.length) * duration;
const isAgent = (time: number) => segments.some(([who, start, end]) => who === "agent" && time >= start - 0.1 && time <= end + 0.1);

/** A recorded sample call. The waveform is drawn from the audio file, and the words light up as they are spoken. */
export function SampleCall() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  // null until someone presses play or moves along the waveform: everything is readable at rest.
  const [time, setTime] = useState<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    let frame = requestAnimationFrame(function tick() {
      setTime(audio.current?.currentTime ?? 0);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const toggle = () => {
    const player = audio.current;
    if (!player) return;
    if (player.paused) void player.play().catch(() => setPlaying(false));
    else player.pause();
  };

  const seek = (value: number) => {
    if (audio.current) audio.current.currentTime = value;
    setTime(value);
  };

  return (
    <section className="field" aria-labelledby="sample-call">
      <div className={`page ${styles.call}`}>
        <div className={styles.top}>
          <button type="button" className={`button ${styles.play}`} onClick={toggle} aria-label={playing ? "Pause the sample call" : "Play the sample call"}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="currentColor">
              <path d={playing ? "M4 2h5v18H4zM13 2h5v18h-5z" : "M4 1.5v19l16-9.5z"} />
            </svg>
          </button>
          <div>
            <h2 id="sample-call" className={styles.heading}>
              {sampleCall.title}
            </h2>
            <p className={styles.note}>{sampleCall.note}</p>
          </div>
        </div>

        <div className={styles.track}>
          <svg aria-hidden="true" viewBox={`0 0 ${peaks.length * 4} 100`} preserveAspectRatio="none">
            {peaks.map((peak, index) => {
              const height = Math.max(1.5, peak * 100);
              const heard = time === null || barTime(index) <= time;
              return (
                <rect
                  key={index}
                  x={index * 4}
                  y={50 - height / 2}
                  width="2.2"
                  height={height}
                  fill={isAgent(barTime(index)) ? "var(--mint)" : "#fff"}
                  opacity={heard ? 1 : 0.32}
                />
              );
            })}
          </svg>
          <input
            type="range"
            aria-label="Position in the call"
            aria-valuetext={`${Math.round(time ?? 0)} of ${Math.round(duration)} seconds`}
            min={0}
            max={duration}
            step={0.1}
            value={time ?? 0}
            onChange={(event) => seek(Number(event.target.value))}
          />
        </div>

        <ol className={styles.lines}>
          {sampleCall.lines.map(({ who, text, did }, index) => {
            const [, start, end] = segments[index];
            const words = text.split(" ");
            return (
              <li key={text} className={who === "Agent" ? styles.agent : undefined}>
                <p className={styles.who}>{who}</p>
                <p className={styles.text}>
                  {words.map((word, position) => {
                    const at = start + ((end - start) * position) / words.length;
                    return (
                      <span key={position} className={time !== null && at > time ? styles.ahead : undefined}>
                        {word}{" "}
                      </span>
                    );
                  })}
                </p>
                {did && <p className={`${styles.did} ${time !== null && end > time ? styles.ahead : ""}`}>{did}</p>}
              </li>
            );
          })}
        </ol>
        <audio
          ref={audio}
          src="/audio/sample-call.mp3"
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setTime(null);
          }}
        />
      </div>
    </section>
  );
}
