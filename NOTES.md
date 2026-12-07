# Implementation Notes
- City alias lookup failed because it was case-sensitive; fixed using casefold().
- Experience parsing returned the last number instead of the minimum; fixed using min().
- Duplicate detection failed for different capitalization; normalized comparison keys.
- All three original pytest tests now pass without modifying the tests.
- Generated a clean fresher feed containing 164 jobs from 325 original records.
- Built a responsive frontend using HTML, CSS and vanilla JavaScript.
- Implemented live search, city filtering, result counts and filter reset.
- Skipped external frameworks and Apply buttons to keep the demo simple and avoid fictional links.
- Used ChatGPT for debugging guidance, code generation and implementation support.