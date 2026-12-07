# FresherFeed

A mobile-first job discovery website developed for the Beep Engineering hiring task.

## Features

- 164 cleaned fresher job listings from 325 fictional job posts.
- Real-time search by job title or company.
- City-wise filtering.
- Dynamic job counts and filter reset.
- Responsive mobile, tablet and desktop layouts.

## Technologies Used

- Python
- HTML5
- CSS3
- Vanilla JavaScript
- JSON
- Pytest

## Run Tests

```bash
python -m pip install pytest
python -m pytest -q
```

All three original tests pass without modifying the test cases.

## Generate Fresher Feed

```bash
python generate_feed.py
```

## Run Locally

Start the local HTTP server:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in your browser.

To stop the server, press Ctrl + C in the terminal.
Open http://localhost:8000 in your browser.

## Disclaimer

All job listings are fictional and are intended for demonstration purposes only.

## AI Assistance

ChatGPT was used for debugging guidance, implementation support and documentation.