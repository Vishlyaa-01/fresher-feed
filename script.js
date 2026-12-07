let jobs = [];

const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const jobList = document.getElementById("jobList");
const jobCount = document.getElementById("jobCount");
const resetBtn = document.getElementById("resetBtn");
const statusMessage = document.getElementById("statusMessage");

// Load the cleaned fresher job data
async function loadJobs() {
    try {
        const response = await fetch("data/fresher_jobs.json");

        if (!response.ok) {
            throw new Error("Unable to load job data");
        }

        jobs = await response.json();

        populateCities();
        renderJobs(jobs);

    } catch (error) {
        console.error(error);
        statusMessage.hidden = false;
        statusMessage.textContent =
            "Unable to load jobs. Please refresh the page.";
    }
}

// Generate city options dynamically
function populateCities() {
    const cities = [...new Set(
        jobs.map(job => job.city)
    )].sort();

    cities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        cityFilter.appendChild(option);
    });
}

// Create an HTML element safely
function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

// Create and display job cards
function renderJobs(filteredJobs) {
    jobList.replaceChildren();

    jobCount.textContent =
        `${filteredJobs.length} opportunities found`;

    statusMessage.hidden = filteredJobs.length > 0;

    if (filteredJobs.length === 0) {
        statusMessage.textContent =
            "No matching jobs found. Try different filters.";
        return;
    }

    const fragment = document.createDocumentFragment();

    filteredJobs.forEach(job => {
        const card = createElement("article", "job-card");

        const header = createElement("div", "card-header");

        const initials = job.company
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word[0].toUpperCase())
            .join("");

        const icon = createElement(
            "div", "company-icon", initials
        );

        icon.setAttribute("aria-hidden", "true");

        const heading = document.createElement("div");

        const title = createElement(
            "h3", "job-title", job.title
        );

        const company = createElement(
            "p", "company-name", job.company
        );

        heading.append(title, company);
        header.append(icon, heading);

        const details = createElement("div", "job-details");

        const city = createElement(
            "span", "job-detail", job.city
        );

        const experience = createElement(
            "span", "job-detail experience", job.experience
        );

        details.append(city, experience);

        const postedDate = new Date(
            job.posted_on + "T00:00:00Z"
        ).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC"
        });

        const footer = createElement(
            "div", "card-footer", `Posted: ${postedDate}`
        );

        card.append(header, details, footer);
        fragment.appendChild(card);
    });

    jobList.appendChild(fragment);
}

// Apply search and city filters together
function filterJobs() {
    const search = searchInput.value.trim().toLowerCase();
    const selectedCity = cityFilter.value;

    const filtered = jobs.filter(job => {
        const matchesSearch =
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search);

        const matchesCity =
            selectedCity === "" || job.city === selectedCity;

        return matchesSearch && matchesCity;
    });

    renderJobs(filtered);
}

// Reset both filters
function resetFilters() {
    searchInput.value = "";
    cityFilter.value = "";
    filterJobs();
}

// Event listeners
searchInput.addEventListener("input", filterJobs);
cityFilter.addEventListener("change", filterJobs);
resetBtn.addEventListener("click", resetFilters);

// Initialize the website
loadJobs();