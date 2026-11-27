// Short clips shown in the "Clips" rows (home + Radio). Files live in /public/media/video.
// Every clip was checked frame by frame; segments with other brands' names were cut out.

export type Clip = { src: string; poster: string; width: number; height: number };

export const clips: Clip[] = [
  { src: "/media/video/clip-01.mp4", poster: "/media/video/clip-01.jpg", width: 1280, height: 720 },
  { src: "/media/video/clip-03.mp4", poster: "/media/video/clip-03.jpg", width: 720, height: 1282 },
  { src: "/media/video/clip-02.mp4", poster: "/media/video/clip-02.jpg", width: 1280, height: 720 },
  { src: "/media/video/clip-04.mp4", poster: "/media/video/clip-04.jpg", width: 720, height: 1280 },
  { src: "/media/video/clip-05.mp4", poster: "/media/video/clip-05.jpg", width: 720, height: 824 },
];
