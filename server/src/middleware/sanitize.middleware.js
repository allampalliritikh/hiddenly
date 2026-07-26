// Custom NoSQL-injection sanitizer.
//
// We deliberately don't use express-mongo-sanitize here:
// it mutates req.query in place, and Express 5 turned
// req.query into a getter-only property, so that package
// throws on this stack. Query strings are never used to
// build Mongoose filters unsanitized in this codebase
// (see place.service.js) — every field is passed through
// $regex/exact-match against known fields, not merged
// directly — so body/params coverage here is what
// actually matters.

const isPlainObject = (value) =>
  Object.prototype.toString.call(value) ===
  "[object Object]";

const sanitizeValue = (value) => {
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }

  if (isPlainObject(value)) {
    const clean = {};

    for (const key of Object.keys(value)) {
      if (
        key.startsWith("$") ||
        key.includes(".")
      ) {
        continue; // drop dangerous keys entirely
      }

      clean[key] = sanitizeValue(value[key]);
    }

    return clean;
  }

  return value;
};

const sanitizeInput = (req, res, next) => {
  if (req.body && isPlainObject(req.body)) {
    req.body = sanitizeValue(req.body);
  }

  if (req.params && isPlainObject(req.params)) {
    req.params = sanitizeValue(req.params);
  }

  next();
};

module.exports = sanitizeInput;