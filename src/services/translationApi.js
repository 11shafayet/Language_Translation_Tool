import { API_ENDPOINT } from "../constants/api";

export async function translateText({ text, from, to, signal }) {
  const url = new URL(API_ENDPOINT);
  url.searchParams.set("q", text);
  url.searchParams.set("langpair", `${from}|${to}`);

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Translation service returned ${response.status}.`);
  }

  const data = await response.json();
  const translated = data?.responseData?.translatedText;

  if (!translated) {
    throw new Error(data?.responseDetails || "No translated text was returned.");
  }

  return translated;
}
