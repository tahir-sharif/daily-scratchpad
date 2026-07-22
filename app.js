const ids = ["now", "queue", "parking", "blocked", "links"];

const STORAGE_KEY = "daily-standup-board";

const clearedAtEl = document.getElementById("clearedAt");
const clockEl = document.getElementById("clock");
const statusEl = document.getElementById("statusMsg");
const board = document.getElementById("board");

function fmtTime(d) {
  return d.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function tickClock() {
  clockEl.textContent = fmtTime(new Date());
}
tickClock();
setInterval(tickClock, 1000 * 30);

/* ---------- LocalStorage ---------- */

function saveBoard() {
  const data = {
    fields: {},
    clearedAt: clearedAtEl.textContent,
  };

  ids.forEach((id) => {
    data.fields[id] = document.getElementById(id).value;
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadBoard() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;

  try {
    const data = JSON.parse(saved);

    ids.forEach((id) => {
      document.getElementById(id).value = data.fields?.[id] || "";
    });

    if (data.clearedAt) {
      clearedAtEl.textContent = data.clearedAt;
    }
  } catch (err) {
    console.error("Failed to restore board:", err);
  }
}

loadBoard();

/* ------------------------------ */

document.getElementById("wipe").addEventListener("click", () => {
  const anyContent = ids.some(
    (id) => document.getElementById(id).value.trim().length > 0,
  );

  if (anyContent && !confirm("Wipe the board clean? This can't be undone."))
    return;

  board.classList.add("wiping");

  setTimeout(() => {
    ids.forEach((id) => (document.getElementById(id).value = ""));
    board.classList.remove("wiping");

    clearedAtEl.textContent = "last wiped " + fmtTime(new Date());
    statusEl.textContent = "clean slate — nothing carried over";

    saveBoard();
  }, 250);
});

ids.forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    statusEl.textContent = "jotting...";
    saveBoard();
  });
});
