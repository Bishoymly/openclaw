import { describe, expect, it } from "vitest";
import { formatToolUiHeadline, formatToolUiHeadlineList } from "./tool-display.ts";

describe("formatToolUiHeadline", () => {
  it("combines label and detail when args resolve", () => {
    const h = formatToolUiHeadline({
      name: "read",
      args: { path: "~/project/README.md" },
    });
    expect(h).toContain("Read");
    expect(h).toContain("README");
  });

  it("falls back to humanized tool name when there is no detail", () => {
    expect(formatToolUiHeadline({ name: "unknown_custom_tool" })).toBe("Unknown Custom Tool");
  });
});

describe("formatToolUiHeadlineList", () => {
  it("joins distinct headlines and truncates long lists", () => {
    const short = formatToolUiHeadlineList([
      { name: "read", args: { path: "a.ts" } },
      { name: "write", args: { path: "b.ts" } },
    ]);
    expect(short).toContain(",");

    const many = formatToolUiHeadlineList([
      { name: "read", args: { path: "1" } },
      { name: "read", args: { path: "2" } },
      { name: "read", args: { path: "3" } },
      { name: "read", args: { path: "4" } },
    ]);
    expect(many).toContain("+");
  });
});
