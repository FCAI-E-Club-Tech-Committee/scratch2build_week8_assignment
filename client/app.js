import { apiService } from "./services/apiService.js";

const RESOURCE = "activities";

const formEl = document.getElementById("activity-form");
const formHeading = document.getElementById("form-heading");
const editIdInput = document.getElementById("edit-id");
const titleInput = document.getElementById("title-input");
const categoryInput = document.getElementById("category-input");
const seatsInput = document.getElementById("seats-input");
const cancelBtn = document.getElementById("cancel-btn");
const statusBanner = document.getElementById("status-banner");
const gridEl = document.getElementById("activities-grid");
const toastEl = document.getElementById("toast");

let activities = [];

function setStatus(msg, type = "") {
  statusBanner.textContent = msg;
  statusBanner.className = `banner ${type}`.trim();
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 3500);
}

function resetForm() {
  formEl.reset();
  editIdInput.value = "";
  formHeading.textContent = "Add New Activity";
  cancelBtn.classList.add("hidden");
}

function renderActivities() {
  if (activities.length === 0) {
    gridEl.innerHTML = `<div class="card"><p>No activities found.</p></div>`;
    return;
  }

  gridEl.innerHTML = activities
    .map(
      (item) => `
      <article class="card">
        <h3 class="${item.status === "completed" ? "completed" : ""}">
          #${item.id} — ${item.title}
        </h3>
        <p class="meta">${item.category} &bull; ${item.seats} seats &bull; ${item.status}</p>
        <div class="actions">
          <button class="secondary" data-action="edit" data-id="${item.id}">Edit</button>
          <button class="secondary" data-action="toggle" data-id="${item.id}">
            ${item.status === "open" ? "Complete" : "Reopen"}
          </button>
          <button class="danger" data-action="delete" data-id="${item.id}">Delete</button>
        </div>
      </article>`
    )
    .join("");
}

async function fetchActivities() {
  setStatus("Loading activities from http://localhost:5000...");
  try {
    activities = await apiService.getAll(RESOURCE);
    renderActivities();
    setStatus(`Loaded ${activities.length} activities (200 OK).`, "success");
  } catch (err) {
    setStatus(`Failed to load activities: ${err.message}`, "error");
  }
}

export async function deleteOptimistic(id, state, renderFn, onToast = showToast) {
  const targetId = Number(id);
  const snapshot = [...state];
  const nextState = state.filter((item) => Number(item.id) !== targetId);

  renderFn(nextState);

  try {
    const res = await fetch(`http://localhost:5000/api/activities/${targetId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    return nextState;
  } catch (err) {
    onToast(`Delete failed (${err.message}). Item restored.`);
    renderFn(snapshot);
    return snapshot;
  }
}

cancelBtn.addEventListener("click", resetForm);

formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = editIdInput.value;
  const payload = {
    title: titleInput.value.trim(),
    category: categoryInput.value,
    seats: Number(seatsInput.value),
  };

  try {
    if (id) {
      const updated = await apiService.update(RESOURCE, id, payload);
      activities = activities.map((a) => (a.id === Number(id) ? updated : a));
      setStatus(`Updated activity #${id} (200 OK).`, "success");
    } else {
      const created = await apiService.create(RESOURCE, payload);
      activities.push(created);
      setStatus(`Created activity #${created.id} (201 Created).`, "success");
    }
    resetForm();
    renderActivities();
  } catch (err) {
    setStatus(`Save failed: ${err.message}`, "error");
    showToast(`Save failed: ${err.message}`);
  }
});

gridEl.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;
  const item = activities.find((a) => a.id === id);
  if (!item) return;

  if (action === "edit") {
    editIdInput.value = item.id;
    titleInput.value = item.title;
    categoryInput.value = item.category;
    seatsInput.value = item.seats;
    formHeading.textContent = `Edit Activity #${item.id}`;
    cancelBtn.classList.remove("hidden");
  }

  if (action === "toggle") {
    const nextStatus = item.status === "open" ? "completed" : "open";
    try {
      const updated = await apiService.update(RESOURCE, id, { status: nextStatus });
      activities = activities.map((a) => (a.id === id ? updated : a));
      renderActivities();
      setStatus(`Activity #${id} marked ${updated.status}.`, "success");
    } catch (err) {
      setStatus(`Update failed: ${err.message}`, "error");
      showToast(`Update failed: ${err.message}`);
    }
  }

  if (action === "delete") {
    setStatus(`Deleting activity #${id}...`);
    const prevCount = activities.length;

    activities = await deleteOptimistic(id, activities, (nextList) => {
      activities = nextList;
      renderActivities();
    });

    if (activities.length < prevCount) {
      setStatus(`Activity #${id} deleted (200 OK).`, "success");
    } else {
      setStatus(`Delete failed — item restored.`, "error");
    }
  }
});

fetchActivities();