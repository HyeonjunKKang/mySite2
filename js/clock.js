const clock = document.querySelector("h1#clock");

function setTime() {
  const date = new Date();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  const ms = String(Math.floor(date.getMilliseconds() / 100));
  clock.innerText = `${hours}:${minutes}:${seconds}.${ms}`;
}

setInterval(() => {
  setTime();
}, 100);
