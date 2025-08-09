// Control whether the stats are active
let activeStats = false;

// Initial values (you can change these)
let students = 0;
let courses = 0;
let growth = 0;

// DOM elements
const studentsEl = document.querySelector("#students .stat-value");
const coursesEl = document.querySelector("#courses .stat-value");
const growthEl = document.querySelector("#growth .stat-value");

// Function to simulate stat updates
function updateStats() {
  if (!activeStats) return;

  // Update the values (you can use real data later)
  students += Math.floor(Math.random() * 100 + 5); // +5 to +15
  courses += Math.floor(Math.random() * 200 + 1);   // +1 to +3
  growth += Math.floor(Math.random() * 500);        // +0 to +1%

  // Display updated values
  studentsEl.textContent = students;
  coursesEl.textContent = courses;
  growthEl.textContent = growth + "%";
}

// Activate the stat updates
function activateStats() {
  activeStats = true;
  updateStats(); // Initial run
  setInterval(updateStats, 2000); // Every 60 seconds
}

activateStats(); // Call function to start
