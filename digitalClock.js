function digitalClock() {
  setInterval(() => {
    let now = new Date();
    let time = now.toLocaleTimeString();
    console.log(time);
  }, 1000);
}

// Example
digitalClock(); // Prints live time every second