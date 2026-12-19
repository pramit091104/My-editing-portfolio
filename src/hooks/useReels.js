import { useEffect, useState } from "react";
import { PORTFOLIO, REELS } from "@/constants/uiTexts";

// Google Sheet → File → Share → Publish to web → (sheet) → CSV. Paste that link here.
const SHEET_CSV_URL = import.meta.env.VITE_REELS_SHEET_CSV_URL;

export const FEATURED_KEY = "__featured";

// "Featured" comes first when any reel is marked; other tabs follow the order in the list.
function withCategories(reels) {
  const categories = [...new Set(reels.map((r) => r.category))].map((key) => ({ key, label: key }));
  if (reels.some((r) => r.featured)) categories.unshift({ key: FEATURED_KEY, label: PORTFOLIO.featuredLabel });
  return { reels, categories };
}

const FALLBACK = withCategories(REELS);

// Minimal CSV parser that handles quoted fields ("a, b"), escaped quotes ("") and CRLF.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

// Accepts a bare ID ("1107158436") or any Vimeo link ("https://vimeo.com/1107158436").
const extractVimeoId = (value) => (value.match(/\d{6,}/) || [])[0];

const isHidden = (value) => ["no", "false", "0", "hide", "hidden"].includes(value.toLowerCase());

const isYes = (value) => ["yes", "true", "1", "y"].includes(value.toLowerCase());

// Titles written as "Name:<line break>Description" are split, so the name stays short.
function splitTitle(value) {
  const [, name, summary] = value.match(/^([^\n]*?)\s*:\s*\n+([\s\S]+)$/) || [null, value, ""];
  return { title: name.trim(), summary: summary.trim() };
}

function rowsToReels(rows) {
  const [header, ...body] = rows;
  const col = Object.fromEntries(header.map((h, i) => [h.trim().toLowerCase(), i]));
  const get = (r, name) => (col[name] !== undefined ? (r[col[name]] || "").trim() : "");

  const reels = [];

  body.forEach((r, idx) => {
    const category = get(r, "category");
    const vimeoId = extractVimeoId(get(r, "vimeo"));
    if (!category || !vimeoId || isHidden(get(r, "show"))) return;

    const { title, summary } = splitTitle(get(r, "title"));
    reels.push({
      id: `sheet-${idx}`,
      category,
      vimeoId,
      title: title || category,
      summary,
      client: get(r, "client"),
      services: get(r, "services").split(/[,·|\n]/).map((v) => v.trim()).filter(Boolean),
      goal: get(r, "goal"),
      role: get(r, "role"),
      result: get(r, "result"),
      featured: isYes(get(r, "featured")),
    });
  });

  return withCategories(reels);
}

export function useReels() {
  const [data, setData] = useState(SHEET_CSV_URL ? null : FALLBACK);

  useEffect(() => {
    if (!SHEET_CSV_URL) return;
    let cancelled = false;

    fetch(SHEET_CSV_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Sheet request failed: ${res.status}`);
        return res.text();
      })
      .then((text) => {
        const result = rowsToReels(parseCsv(text));
        if (!result.reels.length) throw new Error("Sheet has no valid reel rows");
        if (!cancelled) setData(result);
      })
      .catch((err) => {
        console.warn("[useReels] Using built-in reel list:", err.message);
        if (!cancelled) setData(FALLBACK);
      });

    return () => { cancelled = true; };
  }, []);

  return { reels: data?.reels ?? [], categories: data?.categories ?? [], loading: !data };
}
