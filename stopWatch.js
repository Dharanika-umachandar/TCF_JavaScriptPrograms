function stopWatch(duration) {
  let seconds = 0;
  let interval = setInterval(() => {
    seconds++;
    console.log(seconds);
    if (seconds >= duration) {
      clearInterval(interval);
      console.log("Stopwatch stopped!");
    }
  }, 1000);
}

// Example
stopWatch(5); // counts from 1 to 5