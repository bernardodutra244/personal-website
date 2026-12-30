import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";
import { launch } from "chrome-launcher";

const url = process.argv[2] ?? "http://127.0.0.1:8787/";
const directory = "audit-results";
await mkdir(directory, { recursive: true });

for (const [mode, config] of [["mobile", undefined], ["desktop", desktopConfig]]) {
  const chrome = await launch({
    chromePath: chromium.executablePath(),
    chromeFlags: ["--headless=new"],
  });

  try {
    const result = await lighthouse(url, {
      port: chrome.port,
      output: "html",
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    }, config);
    if (result.lhr.runtimeError) throw new Error(result.lhr.runtimeError.message);

    const filename = `${directory}/${mode}.html`;
    await writeFile(filename, result.report);
    console.log(filename);
    for (const category of Object.values(result.lhr.categories)) {
      console.log(`  ${category.title} ${Math.round(category.score * 100)}`);
    }
  } finally {
    await chrome.kill();
  }
}
