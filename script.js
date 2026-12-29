const searchForm = document.getElementById("jobSearch");
const searchInput = document.getElementById("searchInput");
const locationPicker = document.getElementById("locationPicker");
const locationTrigger = document.getElementById("locationTrigger");
const selectedLocationText = document.getElementById("selectedLocationText");
const locationMenu = document.getElementById("locationMenu");
const locationSearch = document.getElementById("locationSearch");
const locationOptions = [...document.querySelectorAll("[data-location-choice]")];
const locationNoMatches = document.getElementById("locationNoMatches");
const locationStatus = document.getElementById("locationStatus");
const locationButton = document.getElementById("useMyLocation");
const locationButtonText = document.getElementById("locationButtonText");
const jobCardTemplate = document.getElementById("jobCardTemplate");
const jobsGrid = document.getElementById("jobsGrid");
const jobsLayout = document.querySelector(".jobs-layout");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const noResults = document.getElementById("noResults");
const resultCount = document.getElementById("resultCount");
const savedCount = document.getElementById("savedCount");
const loadMoreWrap = document.getElementById("loadMoreWrap");
const loadMoreStatus = document.getElementById("loadMoreStatus");
const loadMoreButton = document.getElementById("loadMoreButton");
const apiError = document.getElementById("apiError");
const apiErrorMessage = document.getElementById("apiErrorMessage");
const previewDialog = document.getElementById("previewDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogCopy = document.getElementById("dialogCopy");
const toast = document.getElementById("toast");
const headerActions = document.getElementById("headerActions");
const authForm = document.getElementById("authForm");
const authName = document.getElementById("authName");
const nameField = document.getElementById("nameField");
const authIdentity = document.getElementById("authIdentity");
const authPassword = document.getElementById("authPassword");
const authSubmit = document.getElementById("authSubmit");
const authSwitch = document.getElementById("authSwitch");
const authError = document.getElementById("authError");
const dialogEyebrow = document.getElementById("dialogEyebrow");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.getElementById("primaryNav");
const savedJobs = new Set();
const nearbyCities = [
  { id: "bengaluru", name: "Bengaluru", latitude: 12.9716, longitude: 77.5946 },
  { id: "chennai", name: "Chennai", latitude: 13.0827, longitude: 80.2707 },
  { id: "delhi", name: "Delhi", latitude: 28.6139, longitude: 77.209 },
  { id: "hyderabad", name: "Hyderabad", latitude: 17.385, longitude: 78.4867 },
  { id: "mumbai", name: "Mumbai", latitude: 19.076, longitude: 72.8777 },
  { id: "pune", name: "Pune", latitude: 18.5204, longitude: 73.8567 },
];
let selectedLocation = "all";
let activeFilter = "all";
let displayedJobs = [];
let currentPage = 0;
let totalJobs = 0;
let totalPages = 0;
let activeRequest;
let requestNumber = 0;
let searchTimeout;
let toastTimeout;
let authMode = "signin";
let currentUser = null;

function getPreviewUsers() {
  try {
    return JSON.parse(localStorage.getItem("workzone-preview-users") || "{}");
  } catch {
    return {};
  }
}

function savePreviewUsers(users) {
  localStorage.setItem("workzone-preview-users", JSON.stringify(users));
}

function setCurrentUser(user) {
  currentUser = user;
  if (user) {
    sessionStorage.setItem("workzone-session-user", JSON.stringify(user));
  } else {
    sessionStorage.removeItem("workzone-session-user");
  }
  renderAuthState();
}

function renderAuthState() {
  if (!headerActions) return;

  if (currentUser) {
    const firstName = currentUser.name.split(/\s+/)[0];
    headerActions.innerHTML =
      `<button class="text-button" type="button" id="accountButton">${firstName}</button>` +
      `<button class="button button-dark button-small" type="button" id="signoutButton">Sign out</button>`;
    document.getElementById("signoutButton").addEventListener("click", signOut);
  } else {
    headerActions.innerHTML =
      `<button class="text-button" type="button" data-preview="signin">Sign in</button>` +
      `<button class="button button-dark button-small" type="button" data-preview="signup">Sign up <span aria-hidden="true">↗</span></button>`;
    headerActions.querySelectorAll("[data-preview]").forEach((button) => {
      button.addEventListener("click", () => openPreviewDialog(button.dataset.preview));
    });
  }
}

async function signOut() {
  const token = sessionStorage.getItem("workzone-api-token");
  try {
    if (token) {
      await fetch("/api/v1/auth/signout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    }
  } catch {
    // Static hosting can sign out entirely through local browser state.
  }
  sessionStorage.removeItem("workzone-api-token");
  setCurrentUser(null);
  showToast("Signed out.");
}

function createJobCard(job) {
  const card = jobCardTemplate.content.firstElementChild.cloneNode(true);
  const saveButton = card.querySelector("[data-save-job]");
  const isSaved = savedJobs.has(job.id);

  card.dataset.category = job.category;
  card.dataset.location = job.location;
  card.dataset.jobId = job.id;

  const companyMark = card.querySelector(".company-mark");
  companyMark.classList.add(job.mark);
  companyMark.textContent = job.initial;
  card.querySelector(".company-name").textContent = job.company;
  card.querySelector("h3").textContent = job.title;
  card.querySelector(".job-kind").textContent = job.type;
  card.querySelector(".job-area").textContent = job.area;
  card.querySelector(".job-schedule").textContent = job.schedule;
  card.querySelector(".job-pay").textContent = job.pay;
  card.querySelector(".job-pay-unit").textContent = job.unit;
  card.querySelector("[data-apply-job]").dataset.applyJob = job.title;

  saveButton.dataset.saveJob = job.id;
  saveButton.setAttribute(
    "aria-label",
    isSaved ? `Remove ${job.title} from saved shifts` : `Save ${job.title}`,
  );
  saveButton.setAttribute("aria-pressed", String(isSaved));

  return card;
}

function renderJobs(jobs) {
  const fragment = document.createDocumentFragment();

  for (const job of jobs) {
    fragment.append(createJobCard(job));
  }

  jobsGrid.replaceChildren(fragment);
  filterJobs();
}

function updateLoadMore() {
  const hasMore = currentPage < totalPages && activeFilter !== "saved" && apiError.hidden;
  loadMoreWrap.hidden = !hasMore;
  loadMoreButton.disabled = false;
  loadMoreStatus.textContent = `Showing ${displayedJobs.length} of ${totalJobs} preview shifts`;
}

function filterJobs() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleJobs = 0;

  for (const card of jobsGrid.querySelectorAll(".job-card")) {
    const matchesText = card.textContent.toLocaleLowerCase().includes(query);
    const matchesCategory =
      activeFilter === "all" ||
      (activeFilter === "saved"
        ? savedJobs.has(card.dataset.jobId)
        : card.dataset.category === activeFilter);
    const isVisible = matchesText && matchesCategory;

    card.hidden = !isVisible;
    if (isVisible) visibleJobs += 1;
  }

  jobsLayout.hidden = visibleJobs === 0;
  noResults.hidden = visibleJobs !== 0;
  if (activeFilter === "saved") {
    resultCount.textContent = `${visibleJobs} saved ${visibleJobs === 1 ? "shift" : "shifts"}`;
  } else if (displayedJobs.length < totalJobs) {
    resultCount.textContent = `Showing ${visibleJobs} of ${totalJobs} shifts`;
  } else {
    resultCount.textContent = `${visibleJobs} ${visibleJobs === 1 ? "shift" : "shifts"}`;
  }
  savedCount.textContent = String(savedJobs.size);

  for (const button of filterButtons) {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }

  updateLoadMore();
}

async function readApiResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(
      "The Express API returned a web page instead of JSON. Run npm start in the Work-Zone folder, then open http://localhost:3000 instead of opening index.html directly.",
    );
  }

  return response.json();
}

function getStaticJobsPayload(location, category, search, page, limit) {
  if (!window.WorkZoneStaticData) return null;

  const searchText = search.trim().toLocaleLowerCase();
  const filteredJobs = window.WorkZoneStaticData.jobs.filter((job) => {
    const matchesLocation = location === "all" || job.location === location;
    const matchesCategory = !category || job.category === category;
    const matchesSearch =
      !searchText ||
      [job.title, job.company, job.area, job.schedule, job.category]
        .join(" ")
        .toLocaleLowerCase()
        .includes(searchText);

    return matchesLocation && matchesCategory && matchesSearch;
  });

  const start = (page - 1) * limit;
  const results = filteredJobs.slice(start, start + limit);
  return {
    data: results,
    count: results.length,
    total: filteredJobs.length,
    page,
    pages: Math.ceil(filteredJobs.length / limit),
  };
}

function showJobLoadError(message, keepCurrentResults) {
  apiErrorMessage.textContent = message;
  apiError.hidden = false;

  if (!keepCurrentResults) {
    displayedJobs = [];
    jobsGrid.replaceChildren();
    jobsLayout.hidden = true;
    noResults.hidden = true;
    resultCount.textContent = "";
  }

  updateLoadMore();
}

async function loadJobs(location = selectedLocation, { append = false } = {}) {
  activeRequest?.abort();
  const controller = new AbortController();
  const currentRequest = ++requestNumber;
  activeRequest = controller;
  jobsGrid.setAttribute("aria-busy", "true");
  apiError.hidden = true;
  loadMoreWrap.hidden = true;

  if (!append) {
    resultCount.textContent = "Finding matching shifts…";
  } else {
    loadMoreButton.disabled = true;
  }

  const requestedPage = append ? currentPage + 1 : 1;
  const query = new URLSearchParams({
    page: String(requestedPage),
    limit: location === "all" ? "50" : "6",
  });
  if (location !== "all") query.set("location", location);

  const search = searchInput.value.trim();
  if (search) query.set("q", search);
  if (activeFilter !== "all" && activeFilter !== "saved") {
    query.set("category", activeFilter);
  }

  let connectionFailure = false;

  try {
    let response;
    try {
      response = await fetch(`/api/v1/jobs?${query.toString()}`, {
        signal: controller.signal,
      });
    } catch (error) {
      if (error.name === "AbortError") return false;
      connectionFailure = true;
      throw error;
    }

    const payload = await readApiResponse(response);

    if (!response.ok) {
      throw new Error(payload.error || `The server returned ${response.status}.`);
    }

    if (
      !Array.isArray(payload.data) ||
      !Number.isInteger(payload.total) ||
      !Number.isInteger(payload.page) ||
      !Number.isInteger(payload.pages)
    ) {
      throw new Error("The jobs response was not in the expected format.");
    }

    displayedJobs = append ? displayedJobs.concat(payload.data) : payload.data;
    currentPage = payload.page;
    totalJobs = payload.total;
    totalPages = payload.pages;
    renderJobs(displayedJobs);
    return true;
  } catch (error) {
    if (error.name === "AbortError") return false;

    const category =
      activeFilter !== "all" && activeFilter !== "saved" ? activeFilter : undefined;
    const staticPayload = getStaticJobsPayload(
      location,
      category,
      searchInput.value,
      requestedPage,
      location === "all" ? 50 : 6,
    );

    if (staticPayload) {
      displayedJobs = append
        ? displayedJobs.concat(staticPayload.data)
        : staticPayload.data;
      currentPage = staticPayload.page;
      totalJobs = staticPayload.total;
      totalPages = staticPayload.pages;
      renderJobs(displayedJobs);
      return true;
    }

    const message = connectionFailure
      ? "WorkZone could not reach its API. Start the server with npm start, then try again."
      : `WorkZone could not load shifts: ${error.message}`;
    showJobLoadError(message, append);
    return false;
  } finally {
    if (currentRequest === requestNumber) {
      jobsGrid.setAttribute("aria-busy", "false");
      activeRequest = null;
      updateLoadMore();
    }
  }
}

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3600);
}

function openPreviewDialog(action) {
  if (action === "employer") {
    dialogTitle.textContent = "Good teams start here.";
    dialogCopy.textContent =
      "Employer tools are part of the next build. This frontend preview will not publish a job or collect your information.";
  } else {
    setAuthMode(action === "signup" ? "signup" : "signin");
  }

  previewDialog.showModal();
}

function setAuthMode(mode) {
  authMode = mode;
  authError.hidden = true;
  authError.textContent = "";
  authForm.reset();
  const isSignup = mode === "signup";
  nameField.hidden = !isSignup;
  authName.required = isSignup;
  authPassword.autocomplete = isSignup ? "new-password" : "current-password";
  dialogEyebrow.textContent = isSignup ? "Create your account" : "WorkZone account";
  dialogTitle.textContent = isSignup ? "Start your work search." : "Welcome back.";
  dialogCopy.textContent = isSignup
    ? "Create a preview account for this browser. A database will be connected later."
    : "Sign in to save shifts and keep your profile for this visit.";
  authSubmit.textContent = isSignup ? "Create account" : "Sign in";
  authSwitch.textContent = isSignup
    ? "Already have an account? Sign in"
    : "New to WorkZone? Create an account";
}

function distanceInKilometers(latitude, longitude, city) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const latitudeDifference = radians(city.latitude - latitude);
  const longitudeDifference = radians(city.longitude - longitude);
  const haversine =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(radians(latitude)) *
      Math.cos(radians(city.latitude)) *
      Math.sin(longitudeDifference / 2) ** 2;

  return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function findNearbyCity(position) {
  const { latitude, longitude } = position.coords;
  let nearestCity;
  let nearestDistance = Infinity;

  for (const city of nearbyCities) {
    const distance = distanceInKilometers(latitude, longitude, city);
    if (distance < nearestDistance) {
      nearestCity = city;
      nearestDistance = distance;
    }
  }

  return nearestDistance <= 100 ? nearestCity : null;
}

function setLocationStatus(message) {
  locationStatus.textContent = message;
  locationStatus.hidden = false;
}

async function loadLocationCounts() {
  try {
    const response = await fetch("/api/v1/jobs/summary");
    const payload = await readApiResponse(response);

    if (!response.ok || !payload.data || typeof payload.data !== "object") {
      throw new Error(payload.error || "The location summary was not available.");
    }

    const counts = locationOptions.map((option) => ({
      option,
      count: payload.data[option.dataset.locationChoice],
    }));

    if (counts.some(({ count }) => !Number.isInteger(count) || count < 0)) {
      throw new Error("The location summary did not contain valid counts.");
    }

    for (const { option, count } of counts) {
      option.querySelector("[data-location-count]").textContent = count.toLocaleString("en-IN");
      option.setAttribute(
        "aria-label",
        `${option.dataset.locationName}, ${count} sample shifts`,
      );
    }
  } catch (error) {
    if (!window.WorkZoneStaticData) {
      setLocationStatus(`WorkZone could not load location counts: ${error.message}`);
      return;
    }

    for (const option of locationOptions) {
      const location = option.dataset.locationChoice;
      const count = window.WorkZoneStaticData.locationCounts[location];
      if (Number.isInteger(count)) {
        option.querySelector("[data-location-count]").textContent =
          count.toLocaleString("en-IN");
        option.setAttribute(
          "aria-label",
          `${option.dataset.locationName}, ${count} sample shifts`,
        );
      }
    }
  }
}

function setLocationMenuOpen(isOpen) {
  locationMenu.hidden = !isOpen;
  locationTrigger.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) {
    locationSearch.value = "";
    filterLocationOptions();
    locationSearch.focus();
  }
}

function filterLocationOptions() {
  const query = locationSearch.value.trim().toLocaleLowerCase();
  let visibleOptions = 0;

  for (const option of locationOptions) {
    const matches = option.textContent.toLocaleLowerCase().includes(query);
    option.closest("li").hidden = !matches;
    if (matches) visibleOptions += 1;
  }

  locationNoMatches.hidden = visibleOptions !== 0;
}

function setSelectedLocation(location) {
  selectedLocation = location;
  const selectedOption = locationOptions.find((option) => option.dataset.locationChoice === location);
  if (!selectedOption) return;

  selectedLocationText.textContent = selectedOption.dataset.locationName;
  for (const option of locationOptions) {
    const isSelected = option === selectedOption;
    option.classList.toggle("is-selected", isSelected);
    option.setAttribute("aria-pressed", String(isSelected));
  }
}

function finishLocationLookup() {
  locationButton.disabled = false;
  locationTrigger.disabled = false;
  locationButtonText.textContent = "Use my location";
}

function useCurrentLocation() {
  if (!window.isSecureContext || !navigator.geolocation) {
    setLocationStatus("Location access needs a secure connection. Choose a city from the list instead.");
    return;
  }

  setLocationMenuOpen(false);
  locationButton.disabled = true;
  locationTrigger.disabled = true;
  locationButtonText.textContent = "Finding nearby work…";
  locationStatus.hidden = true;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      finishLocationLookup();
      const city = findNearbyCity(position);

      if (!city) {
        setLocationStatus(
          "We do not have sample shifts near your current area yet. Choose a listed city to browse local work.",
        );
        return;
      }

      setSelectedLocation(city.id);
      setLocationStatus(`Checking shifts in ${city.name}… Your precise location stays on this device.`);
      void loadJobs(city.id).then((loaded) => {
        if (loaded && selectedLocation === city.id) {
          setLocationStatus(
            `Showing ${resultCount.textContent} in ${city.name}. Your precise location stays on this device.`,
          );
        }
      });
    },
    (error) => {
      finishLocationLookup();
      const message =
        error.code === error.PERMISSION_DENIED
          ? "Location access was declined. Choose a city from the list instead."
          : "We could not determine your location. Choose a city from the list instead.";
      setLocationStatus(message);
    },
    { enableHighAccuracy: false, maximumAge: 300000, timeout: 10000 },
  );
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  void loadJobs(selectedLocation);
  document.getElementById("opportunities").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  filterJobs();
  window.clearTimeout(searchTimeout);
  searchTimeout = window.setTimeout(() => {
    void loadJobs(selectedLocation);
  }, 250);
});

locationTrigger.addEventListener("click", () => {
  setLocationMenuOpen(locationMenu.hidden);
});

locationSearch.addEventListener("input", filterLocationOptions);
locationSearch.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setLocationMenuOpen(false);
    locationTrigger.focus();
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    locationOptions.find((option) => !option.closest("li").hidden)?.focus();
  } else if (event.key === "Enter") {
    const firstOption = locationOptions.find((option) => !option.closest("li").hidden);
    if (firstOption) {
      event.preventDefault();
      firstOption.click();
    }
  }
});

locationPicker.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const option = event.target.closest("[data-location-choice]");
  if (!option) return;

  setSelectedLocation(option.dataset.locationChoice);
  setLocationMenuOpen(false);
  locationStatus.hidden = true;
  void loadJobs(selectedLocation);
});

document.addEventListener("click", (event) => {
  if (!locationPicker.contains(event.target) && !locationMenu.hidden) {
    setLocationMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !locationMenu.hidden) {
    setLocationMenuOpen(false);
    locationTrigger.focus();
  }
});

locationButton.addEventListener("click", useCurrentLocation);

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    if (activeFilter === "saved") {
      filterJobs();
    } else {
      void loadJobs(selectedLocation);
    }
  });
}

jobsGrid.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-save-job], [data-apply-job]");
  if (!button) return;

  if (button.hasAttribute("data-apply-job")) {
    showToast(`Applications for ${button.dataset.applyJob} will be available in the next build.`);
    return;
  }

  const jobId = button.dataset.saveJob;
  const isSaved = savedJobs.has(jobId);
  const jobTitle = button.closest(".job-card").querySelector("h3").textContent;

  if (isSaved) {
    savedJobs.delete(jobId);
  } else {
    savedJobs.add(jobId);
  }

  button.setAttribute("aria-pressed", String(!isSaved));
  button.setAttribute(
    "aria-label",
    isSaved ? `Save ${jobTitle}` : `Remove ${jobTitle} from saved shifts`,
  );
  filterJobs();
  showToast(isSaved ? "Removed from your saved shifts." : "Saved for later in this preview.");
});

loadMoreButton.addEventListener("click", () => {
  void loadJobs(selectedLocation, { append: true });
});

document.querySelectorAll("[data-preview]").forEach((button) => {
  button.addEventListener("click", () => openPreviewDialog(button.dataset.preview));
});

authSwitch.addEventListener("click", () => {
  setAuthMode(authMode === "signup" ? "signin" : "signup");
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = authName.value.trim();
  const identity = authIdentity.value.trim();
  const password = authPassword.value;

  if (authMode === "signup" && name.length < 2) {
    authError.textContent = "Enter your full name.";
    authError.hidden = false;
    return;
  }
  if (!identity) {
    authError.textContent = "Enter your email or phone number.";
    authError.hidden = false;
    return;
  }
  if (password.length < 6) {
    authError.textContent = "Password must be at least 6 characters.";
    authError.hidden = false;
    return;
  }

  authSubmit.disabled = true;
  authError.hidden = true;

  try {
    const response = await fetch(`/api/v1/auth/${authMode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, identity, password }),
    });
    const payload = await readApiResponse(response);
    if (!response.ok) throw new Error(payload.error || "Account access failed.");

    sessionStorage.setItem("workzone-api-token", payload.token);
    setCurrentUser(payload.user);
  } catch (error) {
    const users = getPreviewUsers();
    const key = identity.toLocaleLowerCase();

    if (authMode === "signup") {
      if (users[key]) {
        authError.textContent = "An account with these details already exists.";
        authError.hidden = false;
        authSubmit.disabled = false;
        return;
      }
      const user = { id: `preview-${Date.now()}`, name, identity: key };
      users[key] = { ...user, password };
      savePreviewUsers(users);
      setCurrentUser(user);
    } else {
      const user = users[key];
      if (!user || user.password !== password) {
        authError.textContent = "The email or password is incorrect.";
        authError.hidden = false;
        authSubmit.disabled = false;
        return;
      }
      setCurrentUser({ id: user.id, name: user.name, identity: user.identity });
    }
  } finally {
    authSubmit.disabled = false;
  }

  previewDialog.close();
  showToast(authMode === "signup" ? "Account created." : "Signed in.");
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => previewDialog.close());
});

document.getElementById("retryJobs").addEventListener("click", () => {
  void loadJobs(selectedLocation);
});

document.getElementById("clearFilters").addEventListener("click", () => {
  searchInput.value = "";
  setSelectedLocation("all");
  activeFilter = "all";
  locationStatus.hidden = true;
  void loadJobs("all");
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  });
});

document.getElementById("currentYear").textContent = String(new Date().getFullYear());
jobsGrid.replaceChildren();
try {
  const savedSessionUser = JSON.parse(sessionStorage.getItem("workzone-session-user") || "null");
  if (savedSessionUser) setCurrentUser(savedSessionUser);
  else renderAuthState();
} catch {
  renderAuthState();
}
void loadLocationCounts();
void loadJobs();
