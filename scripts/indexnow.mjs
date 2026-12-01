// Pings IndexNow (Bing, Yandex, Seznam, Naver) with every URL in the sitemap after a production build on Vercel.
// Never fails the build.
import fs from "node:fs";
const KEY = "1ae98a2fc7c580861d97667c260da23d";
const HOST = "www.singhgunhousechd.com";
if (process.env.VERCEL_ENV !== "production") process.exit(0);
try {
  const xml = fs.readFileSync("out/sitemap.xml", "utf8");
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
} catch (e) {
  console.log("IndexNow skipped:", e.message);
}
