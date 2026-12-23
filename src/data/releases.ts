// Single source of truth for release data, consumed by Player.astro,
// Releases.astro (cards) and Layout.astro (MusicAlbum JSON-LD).
// Tracklists and durations match Spotify / Apple Music.
import type { ImageMetadata } from "astro";
import overflownCover from "../assets/covers/overflown.jpg";
import monogrowlCover from "../assets/covers/monogrowl.jpg";

export interface Track {
  no: string; // "01"
  name: string; // "Overflown"
  len: string; // "4:44" (display)
  seconds: number;
  iso: string; // "PT4M44S" (schema.org duration)
}

export interface Release {
  title: string;
  cat: string; // "2024 · Single · Self-released"
  date: string; // ISO release date
  type: "SingleRelease" | "EPRelease"; // schema.org MusicAlbumReleaseType
  image: ImageMetadata;
  spotifyUrl: string;
  appleUrl: string;
  tracks: Track[];
}

const track = (no: string, name: string, min: number, sec: number): Track => ({
  no,
  name,
  len: `${min}:${String(sec).padStart(2, "0")}`,
  seconds: min * 60 + sec,
  iso: `PT${min}M${sec}S`,
});

export const RELEASES: Release[] = [
  {
    title: "Overflown",
    cat: "2024 · Single · Self-released",
    date: "2024-08-07",
    type: "SingleRelease",
    image: overflownCover,
    spotifyUrl: "https://open.spotify.com/album/2vgmjUCApm3U96bzqMrLVg",
    appleUrl: "https://music.apple.com/gb/album/overflown-single/1761736992",
    tracks: [track("01", "Overflown", 4, 44)],
  },
  {
    title: "Monogrowl",
    cat: "2018 · EP · Debut",
    date: "2018-10-23",
    type: "EPRelease",
    image: monogrowlCover,
    spotifyUrl: "https://open.spotify.com/album/4I14AwWBSp4KhHPtqqOmKR",
    appleUrl: "https://music.apple.com/gb/album/monogrowl-ep/1439326236",
    tracks: [
      track("01", "Address", 7, 52),
      track("02", "Reset", 4, 35),
      track("03", "Resume", 6, 15),
      track("04", "Suspend", 4, 20),
    ],
  },
];
