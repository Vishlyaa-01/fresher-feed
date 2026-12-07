import json
from jobfeed.feed import load, fresher_feed

# Load original job listings
jobs = load("data/jobs.json")

# Clean and filter fresher jobs
cleaned_jobs = fresher_feed(jobs)

# Sort jobs by newest first
cleaned_jobs.sort(
    key=lambda job: job["posted_on"],
    reverse=True
)

# Save the cleaned data for the frontend
with open("data/fresher_jobs.json", "w", encoding="utf-8") as file:
    json.dump(cleaned_jobs, file, indent=2, ensure_ascii=False)

print(f"Original jobs: {len(jobs)}")
print(f"Fresher jobs: {len(cleaned_jobs)}")
print("Fresher feed generated successfully!")