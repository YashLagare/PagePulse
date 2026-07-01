import * as cheerio from "cheerio";
import { ScrapedData } from "@/types/analysis";

export async function scrapeLandingPage(url: string): Promise<ScrapedData> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Failed to fetch page. Status: ${response.status}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove script, style, and noscript tags before extracting text
    $("script, style, noscript, svg, img, video, iframe").remove();

    const title = $("title").text().trim() || "";
    
    const headings: string[] = [];
    $("h1, h2, h3").each((_, el) => {
      const text = $(el).text().replace(/\s+/g, " ").trim();
      if (text) headings.push(text);
    });

    const buttons: string[] = [];
    $("button, a.btn, a.button, input[type='submit']").each((_, el) => {
      const text = $(el).text().replace(/\s+/g, " ").trim() || $(el).attr("value")?.trim();
      if (text) buttons.push(text);
    });

    let mainContent = $("main").text().trim();
    if (!mainContent) mainContent = $("article").text().trim();
    if (!mainContent) mainContent = $("section").text().trim();
    if (!mainContent) mainContent = $("body").text().trim();

    const content = mainContent.replace(/\s+/g, " ").substring(0, 3000);

    return {
      title,
      headings,
      buttons,
      content,
    };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Scraping timeout: The landing page took too long to respond.");
    }
    throw new Error(`Scraping failed: ${error instanceof Error ? error.message : "Unknown error"}`);
  }
}
