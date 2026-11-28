const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isDateOnly(value) {
  return typeof value === "string" && DATE_ONLY_PATTERN.test(value);
}

/**
 * Builds the Mongo condition for `requestedDate` from request params.
 *
 * - `date` (single day) wins when present, matching existing behaviour.
 * - Otherwise `dateFrom` + `dateTo` (YYYY-MM-DD, both inclusive) give a range,
 *   e.g. "this week". Both must be valid or the range is ignored.
 *
 * Returns null when no date filter applies.
 */
function buildRequestedDateFilter({ date, dateFrom, dateTo } = {}) {
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    return { $gte: start, $lt: end };
  }

  if (isDateOnly(dateFrom) && isDateOnly(dateTo)) {
    const start = new Date(dateFrom);
    const end = new Date(dateTo);
    end.setDate(end.getDate() + 1);
    return { $gte: start, $lt: end };
  }

  return null;
}

module.exports = { buildRequestedDateFilter, isDateOnly };
