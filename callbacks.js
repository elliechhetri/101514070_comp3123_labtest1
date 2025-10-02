function resolvedPromise() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("resolved promise after 500ms"), 500);
  });
}

function rejectedPromise() {
  return new Promise((_, reject) => {
    setTimeout(() => reject("rejected promise after 500ms"), 500);
  });
}

resolvedPromise()
  .then((msg) => console.log("Message:", msg))
  .catch((err) => console.error("Error:", err));

rejectedPromise()
  .then((msg) => console.log("Message:", msg))
  .catch((err) => console.error("Error:", err));
