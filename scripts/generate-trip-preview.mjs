import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const days = JSON.parse(await readFile("src/data/trip-preview.json", "utf8"));
const temp = await mkdtemp(join(tmpdir(), "maxxevo-video-"));
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const wrap = (value, limit) => {
  const lines = [""];
  for (const word of value.split(" ")) {
    const last = lines.length - 1;
    if (lines[last] && `${lines[last]} ${word}`.length > limit) lines.push(word);
    else lines[last] += `${lines[last] ? " " : ""}${word}`;
  }
  return lines;
};
const text = (value, x, y, size, color, family = "Arial") => `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" fill="${color}">${escape(value)}</text>`;
const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720">${body}</svg>`);

try {
  for (const [index, day] of days.entries()) {
    const photo = await sharp(`public${day.image}`).resize(630, 720, { fit: "cover" }).png().toBuffer();
    let copy = `<rect width="1280" height="720" fill="#efe5d6"/><path d="M42 45H608M42 675H608" stroke="#b9a58b"/>`;
    copy += text("MAXXEVO TOUR · РОССИЯ", 48, 80, 16, "#884528");
    copy += text(`${day.date.toUpperCase()} · ${day.weekday.toUpperCase()} · 2027`, 48, 166, 18, "#884528");
    day.titleLines.forEach((line, n) => { copy += text(line, 46, 238 + n * 52, 43, "#302116", "Georgia"); });
    let y = 365;
    for (const detail of day.details) {
      copy += `<circle cx="52" cy="${y - 7}" r="4" fill="#a84c2c"/>`;
      for (const line of wrap(detail, 34)) { copy += text(line, 68, y, 23, "#493a2b"); y += 30; }
      y += 17;
    }
    copy += text(`ПРОГРАММА ПОЕЗДКИ     ${index + 1} / ${days.length}`, 48, 650, 14, "#884528");
    const base = await sharp(svg(copy)).composite([{ input: photo, left: 650, top: 0 }]).png().toBuffer();
    const caption = svg(`<rect x="665" y="665" width="590" height="38" rx="8" fill="#201910" opacity=".75"/>${text(day.imageCaption, 681, 690, 18, "#fff8ea")}`);
    await sharp(base).composite([{ input: caption }]).png().toFile(join(temp, `day${index}.png`));
  }
  const credits = `<rect width="1280" height="720" fill="#efe5d6"/>` +
    text("MAXXEVO TOUR", 64, 86, 20, "#884528") + text("Источники фотографий", 64, 166, 44, "#302116", "Georgia") +
    days.map((day, i) => text(day.credit, 64, 245 + i * 58, 24, "#493a2b")).join("") +
    text("Кадрирование и монтаж · CC BY-SA 4.0", 64, 480, 22, "#884528") +
    text("Ссылки на источники указаны в описании видео.", 64, 530, 20, "#493a2b");
  await sharp(svg(credits)).png().toFile(join(temp, "credits.png"));
  const inputs = ["day0", "day1", "day2", "credits"].flatMap((name, i) => ["-loop", "1", "-t", i === 3 ? "5" : "8", "-i", join(temp, `${name}.png`)]);
  const filters = [0, 1, 2, 3].map((i) => `[${i}:v]fps=25,format=yuv420p,setsar=1[v${i}]`);
  filters.push("[v0][v1]xfade=transition=fade:duration=0.6:offset=7.4[a]", "[a][v2]xfade=transition=fade:duration=0.6:offset=14.8[b]", "[b][v3]xfade=transition=fade:duration=0.6:offset=22.2[out]");
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-filter_complex_threads", "1", ...inputs, "-filter_complex", filters.join(";"), "-map", "[out]", "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "21", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "public/video/january-2027-program.mp4"], { stdio: "inherit" });
  await writeFile("public/video/january-2027-credits.txt", "Видео программы MaxxEvo Tour. Кадрирование и монтаж. CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/\n\n" + days.map((day) => `${day.credit}\n${day.source}${day.license ? `\n${day.license}` : ""}`).join("\n\n"));
} finally {
  await rm(temp, { recursive: true, force: true });
}
