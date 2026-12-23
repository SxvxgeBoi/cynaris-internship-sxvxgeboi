
// WEEK 2 - DAY 3: JavaScript ES6+ Fundamentals

// 1. Arrow function with a default parameter
const greet = (name = "Learner") => {
  return `Hello, ${name}!`;
};

// 2. Arrow function with a default parameter
const calculateDiscount = (price, discount = 10) => {
  return price - (price * discount) / 100;
};

// 3. Rest parameter: accepts multiple arguments
const sumAll = (...numbers) => {
  return numbers.reduce((total, number) => total + number, 0);
};

// 4. Array map(): doubles every number
const doubleNumbers = (numbers) => {
  return numbers.map((number) => number * 2);
};

// 5. Array filter(): returns scores above the pass mark
const getPassingScores = (scores, passMark = 40) => {
  return scores.filter((score) => score >= passMark);
};

// 6. Object destructuring
const getUserSummary = ({ name, role = "student" }) => {
  return `${name} is a ${role}.`;
};

// 7. Spread operator: merges two objects
const mergeSettings = (defaultSettings, userSettings) => {
  return {
    ...defaultSettings,
    ...userSettings,
  };
};

// 8. Spread operator: combines two arrays
const combineLists = (firstList, secondList) => {
  return [...firstList, ...secondList];
};

// 9. Array reduce(): calculates shopping cart total
const calculateCartTotal = (items) => {
  return items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};

// 10. Template literals and object destructuring
const formatPost = ({ id, title, body }) => {
  return `Post #${id}: ${title}\n${body}`;
};


// Display results on the webpage
const showResult = (heading, content) => {
  const output = document.querySelector("#output");

  const section = document.createElement("section");
  const title = document.createElement("h3");
  const result = document.createElement("pre");

  title.textContent = heading;

  result.textContent =
    typeof content === "string"
      ? content
      : JSON.stringify(content, null, 2);

  section.append(title, result);
  output.append(section);
};


// PROMISE: .then() and .catch()
const loadPostsWithPromises = () => {
  fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return response.json();
    })
    .then((posts) => {
      showResult(
        "Posts loaded using Promises",
        posts.map(({ id, title }) => ({ id, title }))
      );
    })
    .catch((error) => {
      showResult("Promise Error", error.message);
    });
};


// ASYNC/AWAIT: with try/catch
const loadPostsWithAsyncAwait = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=5"
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const posts = await response.json();

    showResult(
      "Posts loaded using Async/Await",
      posts.map(({ id, title }) => ({ id, title }))
    );

  } catch (error) {
    showResult("Async/Await Error", error.message);
  }
};


// TEST THE 10 FUNCTIONS

showResult("1. greet()", greet("Cynaris"));

showResult(
  "2. calculateDiscount()",
  calculateDiscount(1000, 15)
);

showResult(
  "3. sumAll()",
  sumAll(10, 20, 30, 40)
);

showResult(
  "4. doubleNumbers()",
  doubleNumbers([1, 2, 3, 4])
);

showResult(
  "5. getPassingScores()",
  getPassingScores([25, 45, 68, 32, 90])
);

showResult(
  "6. getUserSummary()",
  getUserSummary({
    name: "Alex",
    role: "Developer"
  })
);

showResult(
  "7. mergeSettings()",
  mergeSettings(
    { theme: "light", notifications: true },
    { theme: "dark" }
  )
);

showResult(
  "8. combineLists()",
  combineLists(
    ["HTML", "CSS"],
    ["JavaScript", "Git"]
  )
);

showResult(
  "9. calculateCartTotal()",
  calculateCartTotal([
    { price: 100, quantity: 2 },
    { price: 50, quantity: 3 }
  ])
);

showResult(
  "10. formatPost()",
  formatPost({
    id: 1,
    title: "Learning JavaScript",
    body: "Arrow functions make function expressions concise."
  })
);


// RUN BOTH ASYNC EXAMPLES
loadPostsWithPromises();
loadPostsWithAsyncAwait();
