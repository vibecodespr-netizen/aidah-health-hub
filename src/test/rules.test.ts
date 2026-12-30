import { describe, expect, it } from "vitest";
import { checkEvidence, checkSpam, MIN_FILL_MS } from "@/lib/submit";
import { questionSchema, reportSchema } from "@/lib/schemas";

describe("spam protection", () => {
  it("drops submissions where the hidden field was filled", () => {
    expect(checkSpam("http://spam", 0, 60_000)).toBe("bot");
  });
  it("rejects forms sent faster than a person can fill them", () => {
    expect(checkSpam("", 1000, 1000 + MIN_FILL_MS - 1)).toBe("too_fast");
    expect(checkSpam("", 1000, 1000 + MIN_FILL_MS)).toBe("ok");
  });
});

describe("evidence uploads", () => {
  it("accepts screenshots and PDFs up to 5 MB only", () => {
    expect(checkEvidence({ type: "image/png", size: 1024 })).toBeNull();
    expect(checkEvidence({ type: "application/x-msdownload", size: 1024 })).not.toBeNull();
    expect(checkEvidence({ type: "image/png", size: 5 * 1024 * 1024 + 1 })).not.toBeNull();
  });
});

describe("community questions", () => {
  it("may be anonymous but always need consent", () => {
    const ok = questionSchema.safeParse({ topic: "Mental Health", question: "How do I start?", email: "", consent: "on" });
    expect(ok.success && ok.data.email).toBeNull();
    expect(questionSchema.safeParse({ topic: "Mental Health", question: "How do I start?", email: "" }).success).toBe(false);
  });
});

describe("scam reports", () => {
  it("do not require reporter contact details", () => {
    const res = reportSchema.safeParse({ platform: "TikTok", account: "@fake", description: "Selling pills in her name", reporter_name: "", reporter_contact: "", consent: "on" });
    expect(res.success).toBe(true);
  });
});
