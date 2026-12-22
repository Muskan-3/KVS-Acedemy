/**
 * Every image on the site is listed here.
 *
 * To use a real academy photo: put the file in /public/images, change `src`,
 * `width`, `height` and `alt`, and delete `credit` (your own photos need none).
 * Set `src: null` to show the built-in "photo coming soon" placeholder.
 *
 * The current photos are free-licensed stock photos from Wikimedia Commons,
 * not photos of KVS Kabaddi Academy. Their licences require the credit shown
 * on the site (see /credits); keep `credit` while a stock photo is in use.
 */

export type ImageCredit = {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  title: string;
};

export type SiteImage = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  credit?: ImageCredit;
};

const stock = {
  heroRaid: {
    // Bottom strip cropped off: the original has a visibly retouched patch there.
    src: "/images/stock/hero-raid-cropped.jpg",
    alt: "A raider in a red jersey is tackled by defenders on a sand kabaddi court",
    width: 1417,
    height: 810,
    credit: {
      title: "Kabaddi Game play (2273574)",
      author: "Avinashsatamraju",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kabaddi_Game_play(2273574).jpg",
    },
  },
  matchCrowd: {
    src: "/images/stock/match-crowd.jpg",
    alt: "A raider dives across a dirt court as spectators watch from the stands",
    width: 1920,
    height: 1323,
    credit: {
      title: "The Thrill of Traditional Kabaddi in Rural Bengal",
      author: "Aptogo",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:The_Thrill_of_Traditional_Kabaddi_in_Rural_Bengal.jpg",
    },
  },
  teamLine: {
    src: "/images/stock/team-line.jpg",
    alt: "Defenders in numbered jerseys hold their positions during a kabaddi match",
    width: 1920,
    height: 1280,
    credit: {
      title: "Tradiitonal Game Kabadi 321",
      author: "Frameofashik",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tradiitonal_Game_Kabadi_321.jpg",
    },
  },
  tackle: {
    src: "/images/stock/tackle.jpg",
    alt: "Defenders bring a raider down while a referee watches closely",
    width: 1920,
    height: 1280,
    credit: {
      title: "Tradiitonal Game Kabadi 408",
      author: "Frameofashik",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tradiitonal_Game_Kabadi_408.jpg",
    },
  },
  indoorCourt: {
    src: "/images/stock/indoor-court.jpg",
    alt: "An indoor kabaddi match on a blue and pink mat inside a sports hall",
    width: 1024,
    height: 768,
    credit: {
      title: "A Kabaddi match at 2006 Asian Games",
      author: "Doha 2006",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:A_Kabaddi_match_at_2006_Asian_Games.jpg",
    },
  },
  villageKids: {
    src: "/images/stock/village-kids.jpg",
    alt: "Children play kabaddi on an open ground while their village watches",
    width: 1920,
    height: 1440,
    credit: {
      title: "Kabaddi in villages",
      author: "Mikhail Esteves",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kabaddi_in_villages.jpg",
    },
  },
  fieldRaid: {
    src: "/images/stock/field-raid.jpg",
    alt: "Players in a circle-style kabaddi match on a grass field",
    width: 1920,
    height: 1083,
    credit: {
      title: "Kabaddi..",
      author: "Wasielgallery",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kabaddi..JPG",
    },
  },
  beach: {
    src: "/images/stock/beach.jpg",
    alt: "A group of young men play kabaddi on a sandy beach",
    width: 1280,
    height: 800,
    credit: {
      title: "Kabaddi on the beach",
      author: "Nagarjun Kandukuru",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Kabaddi_on_the_beach_(16062994543).jpg",
    },
  },
} satisfies Record<string, SiteImage>;

const placeholder = (alt: string): SiteImage => ({ src: null, alt, width: 1200, height: 900 });

export const images = {
  hero: stock.heroRaid,
  aboutHeader: stock.beach,
  aboutAcademy: stock.villageKids,
  coach: placeholder("Photo of the head coach"),
  batches: stock.teamLine,
  gallery: stock.matchCrowd,
  updates: stock.tackle,
  register: stock.fieldRaid,
  contact: stock.indoorCourt,
  galleryPhotos: [
    stock.matchCrowd,
    stock.heroRaid,
    stock.teamLine,
    stock.tackle,
    stock.indoorCourt,
    stock.villageKids,
    stock.fieldRaid,
    stock.beach,
  ],
} satisfies Record<string, SiteImage | SiteImage[]>;

/** Every distinct credited image, for the credits page. */
export function creditedImages(): SiteImage[] {
  const all = Object.values(images).flat();
  const seen = new Set<string>();
  return all.filter((img) => {
    if (!img.credit || !img.src || seen.has(img.src)) return false;
    seen.add(img.src);
    return true;
  });
}
