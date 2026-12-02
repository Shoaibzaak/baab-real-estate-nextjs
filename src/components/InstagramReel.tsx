"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

let embedScriptPromise: Promise<void> | null = null;

function loadInstagramEmbedScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.instgrm) return Promise.resolve();
  if (!embedScriptPromise) {
    embedScriptPromise = new Promise<void>((resolve) => {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => resolve();
      document.body.appendChild(script);
    });
  }
  return embedScriptPromise;
}

/**
 * Official Instagram embed for a Reel.
 *
 * Why this and not a downloaded thumbnail: Instagram's oEmbed endpoint
 * returns no thumbnail_url for these Reels, and Instagram's pages block
 * direct fetching, so no real thumbnail URL can be obtained from here.
 * The official embed is served by Instagram itself and shows the Reel's
 * real cover thumbnail, caption and play button — nothing is downloaded
 * or copied by our site. Without JavaScript it degrades to a plain link
 * to the Reel.
 */
export default function InstagramReel({ url, title }: { url: string; title: string }) {
  useEffect(() => {
    loadInstagramEmbedScript().then(() => {
      window.instgrm?.Embeds.process();
    });
  }, [url]);

  return (
    <blockquote
      className="instagram-media"
      data-instgrm-permalink={url}
      data-instgrm-version="14"
      style={{
        background: "#FFF",
        border: "0",
        borderRadius: "12px",
        margin: "0 auto",
        maxWidth: "540px",
        minWidth: "326px",
        padding: "0",
        width: "100%",
      }}
    >
      <a href={url} target="_blank" rel="noopener noreferrer">
        {title} — watch on Instagram
      </a>
    </blockquote>
  );
}
