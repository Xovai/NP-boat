function updateClock() {
  const timeEl = document.getElementById("Time");
  const dateEl = document.getElementById("date");

  if (!timeEl || !dateEl) return;

  const now = new Date();

  // Format time (HH:MM:SS)
  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  // Format date (e.g. Tue, 28 Oct 2025)
  const dateString = now.toLocaleDateString([], {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  timeEl.textContent = timeString;
  dateEl.textContent = dateString;
}

// Run immediately, then update every second
updateClock();
setInterval(updateClock, 1000);
