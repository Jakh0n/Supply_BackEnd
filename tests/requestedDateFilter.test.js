const test = require("node:test");
const assert = require("node:assert/strict");
const { buildRequestedDateFilter } = require("../utils/requestedDateFilter");

test("single date matches exactly one day", () => {
  const filter = buildRequestedDateFilter({ date: "2026-11-23" });
  assert.equal(filter.$gte.toISOString(), "2026-11-23T00:00:00.000Z");
  assert.equal(filter.$lt.toISOString(), "2026-11-24T00:00:00.000Z");
});

test("date range includes both the first and last day", () => {
  const filter = buildRequestedDateFilter({
    dateFrom: "2026-11-23",
    dateTo: "2026-11-29",
  });
  assert.equal(filter.$gte.toISOString(), "2026-11-23T00:00:00.000Z");
  assert.equal(filter.$lt.toISOString(), "2026-11-30T00:00:00.000Z");
});

test("single date takes precedence over a range", () => {
  const filter = buildRequestedDateFilter({
    date: "2026-11-25",
    dateFrom: "2026-11-23",
    dateTo: "2026-11-29",
  });
  assert.equal(filter.$gte.toISOString(), "2026-11-25T00:00:00.000Z");
  assert.equal(filter.$lt.toISOString(), "2026-11-26T00:00:00.000Z");
});

test("incomplete or malformed ranges are ignored", () => {
  assert.equal(buildRequestedDateFilter({ dateFrom: "2026-11-23" }), null);
  assert.equal(
    buildRequestedDateFilter({ dateFrom: "2026-11-23", dateTo: "next week" }),
    null,
  );
  assert.equal(buildRequestedDateFilter({}), null);
  assert.equal(buildRequestedDateFilter(), null);
});
