#!/usr/bin/env node
/**
 * Submits every URL from the live sitemap to IndexNow (Bing, Yandex, Seznam,
 * Naver), which makes search engines recrawl new or changed pages within
 * hours instead of weeks.
 *
 * The key must already be deployed: public/<key>.txt is served at the site
 * root and search engines fetch it to verify the submission.
 *
 * Usage:
 *   node scripts/indexnow.mjs            # submit
 *   node scripts/indexnow.mjs --dry-run  # only list the URLs
 */
const SITE_URL = (process.env.APP_URL ?? "https://track-your-amaal.vercel.app").replace(/\/$/, "");
const KEY = "462562837c47a5b9df19caf54116beb9";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const dryRun = process.argv.includes("--dry-run");

const host = new URL(SITE_URL).host;
const keyLocation = `${SITE_URL}/${KEY}.txt`;

async function main() {
  const sitemapRes = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!sitemapRes.ok) {
    throw new Error(`sitemap fetch failed: ${sitemapRes.status} ${sitemapRes.statusText}`);
  }

  const xml = await sitemapRes.text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());

  if (urlList.length === 0) {
    throw new Error("sitemap contained no <loc> URLs");
  }

  console.log(`${urlList.length} URLs from ${SITE_URL}/sitemap.xml`);
  for (const url of urlList) console.log(`  ${url}`);

  if (dryRun) {
    console.log("\nDry run: nothing submitted.");
    return;
  }

  const keyRes = await fetch(keyLocation);
  if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
    throw new Error(
      `key file not live at ${keyLocation} (status ${keyRes.status}). Deploy it first, then resubmit.`,
    );
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation, urlList }),
  });

  // IndexNow answers 200 (accepted) or 202 (accepted, key pending validation).
  const body = await res.text();
  console.log(`\nIndexNow ${ENDPOINT} -> ${res.status} ${res.statusText}`);
  if (body.trim()) console.log(body.slice(0, 500));

  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(`IndexNow submission failed: ${error.message}`);
  process.exitCode = 1;
});
