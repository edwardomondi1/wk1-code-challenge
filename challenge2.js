const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter car speed (km/h): ", (input) => {
  const speed = parseInt(input);

  if (isNaN(speed) || speed < 0) {
    console.log("Invalid input! Please enter a valid speed.");
  } else {
    if (speed < 70) {
      console.log("Ok");
    } else {
      const points = Math.floor((speed - 70) / 5);
      if (points > 12) {
        console.log("License suspended");
      } else {
        console.log(`Points: ${points}`);
      }
    }
  }

  rl.close();
});
