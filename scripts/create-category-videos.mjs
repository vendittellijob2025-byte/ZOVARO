import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const OUTPUT = process.argv[2] || "zovaro-social-videos";
const MODE = process.argv[3] || "job-luxury-only";
if (!["all", "job-luxury-only"].includes(MODE)) throw new Error("Unknown video mode: " + MODE);

const WIDTH = 1080, HEIGHT = 1920, DURATION = 40, FPS = 30;
const FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf";
const MUSIC_JOB = "assets/solo audio promo zovaro job.mp3";
const MUSIC_LUXURY = "assets/ZOVARO_LUXURY_PROMO_SOLOAUDIO.mp3";
const LOGO = "assets/zovaro-logo.png";

const jobs = JSON.parse(await fs.readFile("data/curated-jobs.json", "utf8"));
await fs.mkdir(OUTPUT, { recursive: true });
const temp = path.join(OUTPUT, ".temp");
await fs.mkdir(temp, { recursive: true });

const localDate = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const day = Math.floor(Date.parse(localDate + "T00:00:00-05:00") / 86400000);
const eligibleJobs = jobs.filter(job => {
  const verifiedTime = new Date(job.lastVerifiedAt || job.verifiedAt).getTime();
  const applicationUrl = String(job.applicationUrl || "");
  return job.status === "open" &&
    Boolean(job.title) &&
    Boolean(job.company) &&
    /^https:\/\//i.test(String(job.sourceUrl || "")) &&
    /^https:\/\//i.test(applicationUrl) &&
    applicationUrl.length <= 125 &&
    Array.isArray(job.requirements) &&
    job.requirements.length > 0 &&
    Number.isFinite(verifiedTime) &&
    verifiedTime <= Date.now() &&
    Date.now() - verifiedTime <= 7 * 86400000;
});
const selectedJobs = eligibleJobs.length
  ? [eligibleJobs[day % eligibleJobs.length]]
  : [];
if (!selectedJobs.length) {
  throw new Error("No current employer-verified open job with requirements and a direct HTTPS application link is available; JOBS video and the full daily Buffer schedule are blocked.");
}

function wrap(value, max = 30) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  return text.length > max ? text.slice(0, max - 1).trim() + "…" : text;
}
function filterPath(value) {
  return value.replace(/\\/g, "\\\\").replace(/:/g, "\\:").replace(/'/g, "\\'");
}
async function textFile(name, value) {
  const file = path.join(temp, name);
  await fs.writeFile(file, value, "utf8");
  return filterPath(file);
}
function draw(file, start, end, size, y) {
  return "drawtext=fontfile=" + FONT + ":textfile='" + file + "':fontcolor=0x00D9FF:fontsize=" + size +
    ":line_spacing=16:borderw=1:bordercolor=black@0.8:shadowcolor=black@0.9:shadowx=2:shadowy=2:x=(w-text_w)/2:y=" +
    y + ":enable='between(t," + start + "," + end + ")'";
}
async function makeVideo({ name, background, music, scenes, caption, hashtags, footer, tiktokCaption, instagramCaption }) {
  const audio = await fs.access(music).then(() => music).catch(() => {
    throw new Error("Approved audio file is missing: " + music);
  });
  const textInputs = [];
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    textInputs.push({
      title: await textFile(name + "-" + i + "-title.txt", wrap(scene.title, 40)),
      subtitle: await textFile(name + "-" + i + "-subtitle.txt", wrap(scene.subtitle, 55))
    });
  }
  const filters = [
    "scale=" + WIDTH + ":" + HEIGHT + ":force_original_aspect_ratio=increase,crop=" + WIDTH + ":" + HEIGHT + ",eq=brightness=-0.08:saturation=0.92",
    "drawbox=x=55:y=300:w=970:h=1260:color=black@0.82:t=fill",
    "drawbox=x=55:y=300:w=970:h=1260:color=0x00D9FF:t=6"
  ];
  scenes.forEach((scene, i) => {
    const start = i * 12, end = i === scenes.length - 1 ? 38 : (i + 1) * 12;
    filters.push(draw(textInputs[i].title, start, end, scene.titleSize || 50, scene.titleY || 540));
    filters.push(draw(textInputs[i].subtitle, start, end, scene.subtitleSize || 30, scene.subtitleY || 900));
  });
  filters.push(draw(await textFile(name + "-footer.txt", footer || "ZOVARO WORLDWIDE · DISCOVER BETTER."), 0, 40, 18, 1400));
  const filterComplex = "[0:v]" + filters.join(",") + "[base];[2:v]scale=360:-1[logo];[base][logo]overlay=(W-w)/2:85:format=auto,fade=t=in:st=0:d=1,fade=t=out:st=38:d=2,format=yuv420p[v]";
  const output = path.join(OUTPUT, name + ".mp4");
  await execFileAsync("ffmpeg", [
    "-y", "-hide_banner", "-loglevel", "error",
    "-loop", "1", "-framerate", String(FPS), "-t", String(DURATION), "-i", background,
    "-stream_loop", "-1", "-i", audio,
    "-i", LOGO,
    "-filter_complex", filterComplex,
    "-map", "[v]", "-map", "1:a",
    "-t", String(DURATION), "-r", String(FPS),
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", output
  ], { maxBuffer: 1024 * 1024 * 8 });
  const probe = await execFileAsync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", output]);
  const duration = Number(probe.stdout.trim());
  if (!Number.isFinite(duration) || duration < 38 || duration > 42) throw new Error(name + " video duration is invalid: " + duration);
  if (!tiktokCaption || tiktokCaption.length > 150) throw new Error(name + " TikTok caption is missing or exceeds 150 characters.");
  return { file: output, duration, music: audio, caption, hashtags, tiktokCaption, instagramCaption: instagramCaption || caption };
}

function jobLocation(job) {
  return job.location || job.region || job.country || "Location in employer details";
}
function jobCaption(job) {
  const requirements = job.requirements.slice(0, 4).map(item => "- " + item).join(" ");
  const verifiedDate = String(job.lastVerifiedAt || job.verifiedAt || "").slice(0, 10);
  return [
    job.title + " at " + job.company + ".",
    jobLocation(job) + ".",
    job.jobType || "See employer terms.",
    "Requirements: " + requirements,
    "Verified on " + verifiedDate + ". Apply through the employer's official page: " + job.applicationUrl,
    "Availability and eligibility can change; verify directly with the employer."
  ].join(" ");
}
function jobScenesFor(job) {
  const requirements = job.requirements.slice(0, 2).map(value => wrap(value, 22)).join(" · ");
  return [
    { title: "CURRENT VERIFIED OPENING", subtitle: wrap(job.company + " · " + (job.jobType || "See employer terms"), 55), titleSize: 40, subtitleSize: 28 },
    { title: wrap(job.title, 40), subtitle: wrap(jobLocation(job), 55), titleSize: 42, subtitleSize: 28 },
    { title: "REQUIREMENTS", subtitle: wrap(requirements, 55), titleSize: 38, subtitleSize: 27 }
  ];
}

// These five Luxury & Prestige branches have products in the current category audit.
// Empty taxonomy branches (aviation, yachts, real estate and rentals) are deliberately excluded.
const luxuryThemes = [
  { title: "LUXURY WATCHES & JEWELRY", subtitle: "Fine jewelry, high jewelry and exceptional timepieces" },
  { title: "LUXURY CARS & HYPERCARS", subtitle: "Performance, design and distinctive automotive engineering" },
  { title: "FINE ART & COLLECTIBLES", subtitle: "Original paintings, rare objects and collectible art" },
  { title: "CASTLES & HISTORIC ESTATES", subtitle: "Historic architecture and exceptional heritage properties" },
  { title: "PRIVATE ISLANDS", subtitle: "Exclusive island destinations and private retreats" }
];
const luxuryFirst = luxuryThemes[day % luxuryThemes.length];
const luxurySecond = luxuryThemes[(day + 1) % luxuryThemes.length];
const luxuryThird = luxuryThemes[(day + 2) % luxuryThemes.length];
const luxuryScenes = [
  { title: "DISCOVER THE EXTRAORDINARY", subtitle: "Explore Luxury & Prestige on ZOVARO." },
  { title: luxuryFirst.title, subtitle: luxuryFirst.subtitle },
  { title: luxurySecond.title, subtitle: luxuryThird.title + " · EXPLORE THE CATEGORY" }
];

const job = selectedJobs[0];
const jobInstagramCaption = jobCaption(job) + " #ZOVARO #Jobs #RemoteJobs #CareerOpportunities";
const jobTikTokCaption = "Apply: " + job.applicationUrl + " #ZOVARO #Jobs";
const luxuryInstagramCaption = "Discover the Luxury & Prestige section on ZOVARO Worldwide. Explore the category and confirm current availability, country, price and terms directly with each seller: https://zovaro.vercel.app/ #ZOVARO #LuxuryLifestyle #LuxuryAndPrestige #ExclusiveDiscoveries";
const luxuryTikTokCaption = "Explore Luxury & Prestige: https://zovaro.vercel.app/ #ZOVARO #Luxury";

const results = [];
results.push(await makeVideo({
  name: "ZOVARO-JOBS-DAILY",
  background: "assets/job-visual.png",
  music: MUSIC_JOB,
  scenes: jobScenesFor(job),
  caption: jobInstagramCaption,
  instagramCaption: jobInstagramCaption,
  tiktokCaption: jobTikTokCaption,
  hashtags: ["#ZOVARO", "#Jobs", "#RemoteJobs", "#CareerOpportunities"],
  footer: "APPLY VIA OFFICIAL EMPLOYER LINK"
}));
results.push(await makeVideo({
  name: "ZOVARO-LUXURY-DAILY",
  background: "assets/Offerte Esclusive di Lusso Dorato.png",
  music: MUSIC_LUXURY,
  scenes: luxuryScenes,
  caption: luxuryInstagramCaption,
  instagramCaption: luxuryInstagramCaption,
  tiktokCaption: luxuryTikTokCaption,
  hashtags: ["#ZOVARO", "#LuxuryLifestyle", "#LuxuryAndPrestige", "#ExclusiveDiscoveries"],
  footer: "EXPLORE LUXURY & PRESTIGE ON ZOVARO"
}));

await fs.rm(temp, { recursive: true, force: true });
await fs.writeFile(path.join(OUTPUT, "captions.json"), JSON.stringify({
  createdAt: new Date().toISOString(),
  videos: results.map(item => ({
    file: path.basename(item.file),
    duration: item.duration,
    musicSource: item.music,
    caption: item.caption,
    hashtags: item.hashtags,
    tiktokCaption: item.tiktokCaption,
    instagramCaption: item.instagramCaption
  }))
}, null, 2) + "\n", "utf8");
console.log("ZOVARO daily JOBS and LUXURY videos generated. The fixed advertiser creative is intentionally not regenerated or modified.");
for (const item of results) console.log(path.basename(item.file) + ": " + item.duration.toFixed(1) + "s; audio=" + item.music);
