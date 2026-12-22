/**
 * Coach's tips and announcements, newest first.
 * Values in [square brackets] are placeholders. Tips marked `sample: true` are
 * general kabaddi advice written as examples: have the coach check, reword or
 * replace them, then set `sample: false`.
 */
export type Tip = { title: string; body: string; sample: boolean };

export type Announcement = { title: string; date: string; body: string };

export const tips: Tip[] = [
  {
    title: "Warm up before every session",
    body: "Spend 10–15 minutes on light jogging and dynamic stretches before training. Warm muscles move faster and are less likely to get injured.",
    sample: true,
  },
  {
    title: "Train your cant",
    body: "A raider must keep chanting “kabaddi” in one breath. Practise the chant while jogging so your breath lasts the whole raid.",
    sample: true,
  },
  {
    title: "Stay low in defence",
    body: "Bend your knees, keep your weight on the balls of your feet and move together with your chain partner. A low stance makes you quicker and harder to escape.",
    sample: true,
  },
  {
    title: "Drink water, beat the heat",
    body: "Jodhpur summers are hot. Drink water before, during and after training, and tell the coach if you feel dizzy.",
    sample: true,
  },
  {
    title: "Nails short, jewellery off",
    body: "Long nails and jewellery can hurt you and other players. Trim nails and remove rings, chains and watches before you step on the court.",
    sample: true,
  },
  {
    title: "Rest is part of training",
    body: "Sleep well and take your rest days seriously. Muscles get stronger while you recover, not only while you train.",
    sample: true,
  },
];

export const announcements: Announcement[] = [
  {
    title: "Online registration is coming soon",
    date: "",
    body: "The registration form on this website is not connected yet, so it cannot send your details. To join now, call or WhatsApp the academy, or visit the training ground.",
  },
  {
    title: "[Announcement title]",
    date: "[Date]",
    body: "[Announcement details, e.g. a new batch, holiday schedule or upcoming trials]",
  },
  {
    title: "[Announcement title]",
    date: "[Date]",
    body: "[Announcement details]",
  },
];
