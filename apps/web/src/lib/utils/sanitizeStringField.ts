const BLOCKED_CHARS = /[{}"\\`$]/g;
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g; // null, tab, newline, carriage return, etc.

export function sanitizeStringField(value: string): string {
  return value
    .trim()
    .replace(BLOCKED_CHARS, '') // remove { } " \ ` $
    .replace(CONTROL_CHARS, '') // remove null bytes, newlines, etc
    .replace(/\.\./g, '') // prevent path traversal patterns
    .replace(/\s+/g, ' '); // normalize whitespace
}
