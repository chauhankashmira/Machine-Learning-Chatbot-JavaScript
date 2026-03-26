const intents = {
  hours: [
    "opening hours",
    "when do you open",
    "are you open",
    "what time do you open"
  ],
  price: [
    "price",
    "cost",
    "how much",
    "pricing"
  ]
};

function detectIntent(input) {
  const text = input.toLowerCase();

  for (let intent in intents) {
    for (let phrase of intents[intent]) {
      if (text.includes(phrase)) {
        return intent;
      }
    }
  }

  return "unknown";
}

function getResponse(input) {
  const intent = detectIntent(input);

  switch (intent) {
    case "hours":
      return "We are open from 9am to 5pm.";
    case "price":
      return "Our prices start at £10.";
    default:
      return "Sorry, I don't understand.";
  }
}

// Testing commands
console.log(getResponse("When do you open?")); // pass
console.log(getResponse("How much is it?"));   // pass