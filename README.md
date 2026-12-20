# Security audit: bee-san/Ciphey

Date: 2026-12-20 | Auditor: [mutsuumii](https://github.com/mutsuumii)

## Summary

Found 2 issue(s): 1 critical, 1 high.

## Findings

### 1. [HIGH] Path traversal via unsanitized input

**CWE-22** | `src/storage/ngrams/gen_quadgrams.py` line 183

File path built from user input. Attacker reads/writes arbitrary files using ../ sequences.

```
write_words(os.path.join(HERE, "english_words.txt"), words, args.min_word_count)
```

**Fix:** Use os.path.realpath() and verify result starts with the expected base directory.
---

### 2. [CRITICAL] Code injection via eval()

**CWE-95** | `benches/e2e/cyberchef.mjs` line 18

eval() with dynamic input runs arbitrary JavaScript.

```
//   {"op": "eval", "code": "..."}      (corpus.py --verify) String(eval(code))
```

**Fix:** Use JSON.parse() for data. Pass function references, not strings, to setTimeout.
---
