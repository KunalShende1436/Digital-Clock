function updateClock() {
  const now = new Date();
  let hrs = now.getHours();
  const mins = String(now.getMinutes()).padStart(2, '0');
  const secs = String(now.getSeconds()).padStart(2, '0');
  const ampm = hrs >= 12 ? 'PM' : 'AM';

  hrs = hrs % 12;
  hrs = hrs ? hrs : 12; // '0' should be '12'
  const hrsStr = String(hrs).padStart(2, '0');

  document.getElementById("hours").textContent = hrsStr;
  document.getElementById("minutes").textContent = mins;
  document.getElementById("seconds").textContent = secs;
  document.getElementById("ampm").textContent = ampm;

  document.querySelector(".hour").setAttribute("data-value", hrsStr);
  document.querySelector(".minute").setAttribute("data-value", mins);
  document.querySelector(".second").setAttribute("data-value", secs);
  document.querySelector(".ampm").setAttribute("data-value", ampm);
}

setInterval(updateClock, 1000);
updateClock();
