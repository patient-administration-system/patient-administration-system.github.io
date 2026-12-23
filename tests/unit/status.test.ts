import { describe, expect, it } from "vitest";
import { parseStatus } from "../../scripts/parse-status.mjs";
import { measure } from "../../src/lib/status";

describe("parseStatus", () => {
  it("reads the measures between the markers, without the backticks", () => {
    const markdown = [
      "| Not this | 1 |",
      "<!-- status:begin -->",
      "| Measure | Count |",
      "|---|---|",
      "| of which `#[ignore]`d (need PostgreSQL) | 401 |",
      "| Migrations | 57 |",
      "<!-- status:end -->",
    ].join("\n");
    expect(parseStatus(markdown)).toEqual({ "of which #[ignore]d (need PostgreSQL)": 401, Migrations: 57 });
  });

  it("refuses a page with no block or no rows, so a changed format cannot publish an empty table", () => {
    expect(() => parseStatus("nothing here")).toThrow("no status block");
    expect(() => parseStatus("<!-- status:begin --><!-- status:end -->")).toThrow("no rows");
  });
});

describe("measure", () => {
  const measures = { "Rust test functions (server, domain)": 7, "Tasks open": 3 };

  it("finds a measure by its name, with or without what is in brackets", () => {
    expect(measure("Rust test functions", measures)).toBe(7);
    expect(measure("Rust test functions (server, domain)", measures)).toBe(7);
    expect(measure("Tasks open", measures)).toBe(3);
  });

  it("refuses a name that is not there, or that means two", () => {
    expect(() => measure("Tasks", measures)).toThrow("no measure");
    expect(() => measure("A", { "A (one)": 1, "A (two)": 2 })).toThrow("no measure");
  });
});
