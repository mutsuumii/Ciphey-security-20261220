# Code injection via eval()
# CWE-95 | Severity: CRITICAL
# File: benches/e2e/cyberchef.mjs line 18

**Risk:** eval() with dynamic input runs arbitrary JavaScript.

**Fix:** Use JSON.parse() for data. Pass function references, not strings, to setTimeout.
