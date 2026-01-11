function greetWorld() {
  const message = "Hello, World!";
  const timestamp = new Date().toLocaleString();

  console.log(message);
  console.log(`Program started at: ${timestamp}`);
}

greetWorld();
