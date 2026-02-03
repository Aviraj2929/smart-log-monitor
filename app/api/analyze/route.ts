// app/api/analyze/route.ts

import { NextResponse } from "next/server";
import { Trie } from "@/app/lib/trie";

// Initialize Trie and keywords (runs once)
const trie = new Trie();
const KEYWORDS = ["ERROR", "WARNING", "FAILED", "TIMEOUT", "CRITICAL"];

KEYWORDS.forEach(word => trie.insert(word));

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const logText: string = body.logs;

    // Frequency map
    const freq: Record<string, number> = {};

    // Initialize counts
    KEYWORDS.forEach(k => (freq[k] = 0));

    // Split logs into words
    const words = logText
      .toUpperCase()
      .split(/[^A-Z]+/); // split by non-letters

    for (const word of words) {
      if (trie.search(word)) {
        freq[word]++;
      }
    }

    return NextResponse.json({
      success: true,
      totalKeywordsDetected: Object.values(freq).reduce((a, b) => a + b, 0),
      stats: freq,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Invalid input" },
      { status: 400 }
    );
  }
}
