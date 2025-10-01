# 과제 제출

1.

```sh
https://github.com/HyeonjunKKang/mySite2
```

2.

```sh
https://hyeonjunkkang.github.io/mySite2/
```

3.

```html
<div class="clock-div">
      <h1 id="clock">00:00:00</h2>
      <script src="js/clock.js"></script>
    </div>
```

```js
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
```
