import { existsSync } from "node:fs";
import path from "node:path";

/**
 * The academy photos built into the site. (Photos added in the admin panel are
 * stored in Supabase and appear on the Gallery page by themselves.)
 *
 * The files live in /public/images/academy. Only add photos that everyone shown,
 * or a parent for anyone under 18, has agreed to publish. A photo whose file is
 * missing is replaced by a pattern or simply left out.
 *
 * `alt` describes the photo for screen readers. Do not put players' names in it.
 */
export type SiteImage = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position that keeps faces in view when the frame crops the photo. */
  position?: string;
};

function academyPhoto(file: string, details: Omit<SiteImage, "src">): SiteImage {
  const exists = existsSync(path.join(/* turbopackIgnore: true */ process.cwd(), "public/images/academy", file));
  return { ...details, src: exists ? `/images/academy/${file}` : null };
}

const photos = {
  jackets: academyPhoto("academy-jackets.jpg", {
    alt: "Two players on the training mats point to the KVS Kabaddi badge on their jackets",
    width: 1366,
    height: 1600,
    position: "50% 62%",
  }),
  /** The part of the photo above that phones and tablets show, so they don't download the rest. */
  jacketsWide: academyPhoto("academy-jackets-wide.jpg", {
    alt: "Two players on the training mats point to the KVS Kabaddi badge on their jackets",
    width: 1366,
    height: 1025,
    position: "50% 62%",
  }),
  fortVisit: academyPhoto("fort-visit.jpg", {
    alt: "Three people from the academy sit on a stone wall with a hilltop fort behind them",
    width: 1200,
    height: 1600,
    position: "50% 8%",
  }),
  trophyMedal: academyPhoto("trophy-medal.jpg", {
    alt: "A player wearing a medal holds a large kabaddi trophy",
    width: 1200,
    height: 1600,
    position: "50% 0%",
  }),
  matchMoment: academyPhoto("match-moment.jpg", {
    alt: "A player in a blue KVS Kabaddi jersey on the mat during a match",
    width: 870,
    height: 1310,
    position: "50% 5%",
  }),
  trainingLaugh: academyPhoto("training-laugh.jpg", {
    alt: "A young player in a KVS Kabaddi kit laughs with an adult on the mat in the evening",
    width: 928,
    height: 1239,
    position: "50% 5%",
  }),
  trainingMats: academyPhoto("training-mats.jpg", {
    alt: "Two players in front of the red and blue training mats while others practise behind them",
    width: 1200,
    height: 1600,
    position: "50% 30%",
  }),
  teamTrophy: academyPhoto("team-trophy.jpg", {
    alt: "Young kabaddi players hold award plaques as a trophy is raised behind them",
    width: 1600,
    height: 1200,
    position: "50% 50%",
  }),
  twoPlayers: academyPhoto("two-players.jpg", {
    alt: "Two young players in kabaddi jerseys stand with their arms crossed",
    width: 1170,
    height: 1304,
    position: "50% 75%",
  }),
};

export const images = {
  hero: photos.jackets,
  heroSmall: photos.jacketsWide,
  aboutHeader: photos.fortVisit,
  aboutAcademy: photos.trainingLaugh,
  /** No photos yet: each shows "Photo coming soon". To add one, use academyPhoto() as above. */
  coaches: {
    surendraSingh: { src: null, alt: "Coach Surendra Singh", width: 1200, height: 1500 } as SiteImage,
    rajendraBhakar: { src: null, alt: "Coach Rajendra Bhakar", width: 1200, height: 1500 } as SiteImage,
  },
  batches: photos.trainingMats,
  batchesKit: photos.trainingLaugh,
  /** Shown wide: cropped at the top only, so everyone in the group stays in view. */
  batchesBanner: { ...photos.teamTrophy, position: "50% 88%" },
  gallery: photos.teamTrophy,
  updates: photos.matchMoment,
  register: photos.twoPlayers,
  galleryPhotos: [
    photos.teamTrophy,
    photos.trophyMedal,
    photos.trainingMats,
    photos.matchMoment,
    photos.trainingLaugh,
    photos.twoPlayers,
  ],
};
