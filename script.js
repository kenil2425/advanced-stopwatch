let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;

let timer = null;

let circle;
let radius;
let circumference;

window.onload = function () {
  circle = document.getElementById("progressCircle");

  radius = circle.r.baseVal.value;
  circumference = 2 * Math.PI * radius;

  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference; // Start empty
};
function updateDisplay() {
  const display = document.getElementById("display");

  display.innerText =
    (hr < 10 ? "0" + hr : hr) + " : " +
    (min < 10 ? "0" + min : min) + " : " +
    (sec < 10 ? "0" + sec : sec) + " : " +
    (ms < 10 ? "0" + ms : ms);

  // 🔥 Smooth circular progress
  let totalMs = sec * 100 + ms;      // 100 ms = 1 second
  let progress = totalMs / 6000;     // 60 sec = 6000 units
  let offset = circumference - progress * circumference;

  circle.style.strokeDashoffset = offset;
}

 
  // Add pop animation
  display.classList.add("animate");

  setTimeout(() => {
    display.classList.remove("animate");
  }, 100);


function startStopwatch() {
  if (timer !== null) return;

  document.getElementById("stopwatch").classList.add("running");

  timer = setInterval(() => {
    ms++;

    if (ms === 100) {
      ms = 0;
      sec++;
    }

    if (sec === 60) {
      sec = 0;
      min++;
    }

    if (min === 60) {
      min = 0;
      hr++;
    }

    updateDisplay();
  }, 10);
}

function stopStopwatch() {
  clearInterval(timer);
  timer = null;

  document.getElementById("stopwatch").classList.remove("running");
}

function resetStopwatch() {
  clearInterval(timer);
  timer = null;

  hr = 0;
  min = 0;
  sec = 0;
  ms = 0;

  document.getElementById("stopwatch").classList.remove("running");

  updateDisplay();
}
