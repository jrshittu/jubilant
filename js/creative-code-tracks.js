const p5PaintProjects = [
  {
    title: "First Shapes",
    concept: "Paint with basic shapes",
    brief: "Make a simple picture with circles, rectangles, and a triangle. Change sizes and positions to make it yours.",
    checklist: ["Set up a 600 × 400 canvas", "Draw at least three shapes", "Change a shape's position or size"],
    starter: `function setup() {
  createCanvas(600, 400);
}

function draw() {
  background("lightblue");
  // TODO: add a sun with circle()
  // TODO: add ground with rect()
  // TODO: add a tree with a rectangle and triangle
}`,
    questions: [
      ["Which function creates the drawing area?", "createCanvas()", "circle()", "text()", "createCanvas() sets the sketch area."],
      ["Which function draws a circle?", "circle()", "rect()", "line()", "circle() draws a circle."],
      ["What does background('lightblue') do?", "Colors the whole canvas", "Draws a house", "Writes a title", "background() paints the canvas background."],
      ["Which shape is made with rect()?", "A rectangle", "A circle", "A line of text", "rect() draws a rectangle."],
      ["What can you change to move a circle?", "Its x and y coordinates", "The function name only", "The browser address", "Coordinates control where the shape is drawn."],
    ],
  },
  {
    title: "Sunny Day Painting",
    concept: "Colors, fill, and outlines",
    brief: "Paint a sunny landscape with a bright sky, green ground, a yellow sun, and fluffy clouds.",
    checklist: ["Use fill() to color shapes", "Use stroke() and strokeWeight() for an outline", "Layer a ground, sun, and cloud"],
    starter: `function setup() {
  createCanvas(600, 400);
}

function draw() {
  background("lightblue");
  fill("yellow");
  stroke("orange");
  strokeWeight(3);
  circle(520, 65, 70);
  // TODO: draw a green ground and white clouds
}`,
    questions: [
      ["What does fill('yellow') change?", "The inside color of shapes", "The canvas size", "The browser text", "fill() sets the inside color."],
      ["What does stroke('orange') set?", "The outline color", "The ground height", "The canvas title", "stroke() sets the outline color."],
      ["What does strokeWeight(3) change?", "The outline thickness", "The circle's x position", "The sky color", "strokeWeight() changes line thickness."],
      ["How can a painting show green grass?", "Draw a green rectangle along the bottom", "Write the word grass only", "Make the canvas smaller", "A filled rectangle works well for a ground strip."],
      ["Why draw the sky before the sun and clouds?", "Later shapes appear on top", "The sky becomes a variable", "The canvas stops updating", "Drawing order controls which shapes appear in front."],
    ],
  },
  {
    title: "Build a Little House",
    concept: "Combine shapes into a picture",
    brief: "Create a house scene using a rectangle body, triangle roof, door, knob, and a person in the yard.",
    checklist: ["Build a house from at least four shapes", "Add a roof and door", "Add one small detail such as a knob or window"],
    starter: `function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(180, 220, 245);
  noStroke();
  fill("forestgreen");
  rect(0, 260, 600, 140);
  // TODO: add a house body with rect()
  // TODO: add a roof with triangle()
  // TODO: add a door and window`,
    questions: [
      ["Which two shapes can make a simple house?", "A rectangle and a triangle", "Two lines of text", "A circle and a point only", "A rectangle body and triangle roof are a useful start."],
      ["What does noStroke() do?", "Turns off shape outlines", "Changes the canvas size", "Moves the mouse", "noStroke() removes outlines from later shapes."],
      ["How do you make a door knob?", "Draw a small circle on the door", "Change the page title", "Use strokeWeight as a shape", "A small circle can be a door knob."],
      ["What does the order of drawing shapes affect?", "Which shapes appear in front", "The quiz score", "The file name", "Later shapes are drawn over earlier shapes."],
      ["What is a good way to make the house yours?", "Change the fictional colors and details", "Add a real home address", "Use a real person's private photo", "Creative edits are safe; keep personal details private."],
    ],
  },
  {
    title: "Paint a Cozy Room",
    concept: "More drawing tools and composition",
    brief: "Paint a room with a window, floor, rug, framed picture, and lamp using rectangles, ellipses, lines, and arcs.",
    checklist: ["Separate wall and floor with color", "Add three room objects", "Use line() or arc() for a detail"],
    starter: `function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(230, 220, 245);
  noStroke();
  fill(180, 130, 90);
  rect(0, 220, 600, 180);
  // TODO: add a window and oval rug
  // TODO: draw a lamp with line() and triangle()
}`,
    questions: [
      ["Which function can draw an oval rug?", "ellipse()", "text()", "background()", "ellipse() draws an oval."],
      ["Which function draws a straight line?", "line()", "circle()", "fill()", "line() connects two points."],
      ["What can arc() add to a room painting?", "A curved detail", "A new canvas", "A click event", "arc() draws part of a curved shape."],
      ["How can you show a frame around a picture?", "Use stroke() and a thicker strokeWeight()", "Use only background()", "Remove every shape", "A visible outline can look like a frame."],
      ["Why might you use noStroke() for the floor?", "To make a smooth solid color area", "To animate the rug", "To add a button", "Turning off outlines can make flat areas look cleaner."],
    ],
  },
  {
    title: "Words, Stars & Emojis",
    concept: "Add text and emoji art",
    brief: "Turn a night-sky painting into a cheerful poster with a title, moon, rocket, and star emojis.",
    checklist: ["Use textSize() to change text size", "Use text() to place words or emojis", "Add a title that is easy to read"],
    starter: `function setup() {
  createCanvas(600, 400);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(15, 10, 35);
  fill(255);
  // TODO: use textSize() and text() for a title
  // TODO: add a moon and rocket emoji
}`,
    questions: [
      ["Which function puts words on the canvas?", "text()", "rect()", "strokeWeight()", "text() draws text at a position."],
      ["What does textSize(40) change?", "The size of the text", "The canvas width", "The moon's speed", "textSize() sets the size of drawn text."],
      ["What does textAlign(CENTER, CENTER) do?", "Centers text around its position", "Makes text move", "Changes the background", "textAlign() controls alignment."],
      ["How can you add an emoji to a sketch?", "Pass the emoji as a string to text()", "Use createCanvas() as text", "Change strokeWeight()", "Emoji characters can be drawn with text()."],
      ["What helps a poster title stay readable?", "Use a clear size and a contrasting color", "Hide it behind every shape", "Make it tiny", "Contrast and size improve readability."],
    ],
  },
  {
    title: "Painting with Variables",
    concept: "Name colors and positions with variables",
    brief: "Give the sky color, sun position, or moon position a name so you can change your painting by editing one value.",
    checklist: ["Create two named variables", "Use a variable for a color or position", "Change a value and see what it changes"],
    starter: `let sunX = 520;
let skyColor = "lightblue";

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(skyColor);
  fill("yellow");
  circle(sunX, 65, 70);
  // TODO: change sunX and skyColor to remix the scene
}`,
    questions: [
      ["What is a variable?", "A named value you can use in your sketch", "A type of triangle", "A browser tab", "Variables give values useful names."],
      ["What does let sunX = 520; store?", "A number named sunX", "A whole picture", "A quiz question", "sunX is a variable with a number value."],
      ["What happens when circle(sunX, 65, 70) runs?", "The circle uses the value stored in sunX", "It creates a new variable", "It writes a paragraph", "The variable provides the horizontal coordinate."],
      ["Why use a variable for skyColor?", "One edit can change the sky color", "It makes shapes disappear", "It hides the sketch", "Named values are easy to reuse and change."],
      ["Which is a helpful variable name?", "moonY", "q", "something2", "A descriptive name helps explain what the value controls."],
    ],
  },
  {
    title: "Make Your Own Drawing Tools",
    concept: "Create reusable functions",
    brief: "Write a drawCloud() or drawHouse() function once, then call it wherever you want that part in your painting.",
    checklist: ["Create one function with a clear name", "Put at least two drawing commands inside", "Call the function from draw()"],
    starter: `function setup() {
  createCanvas(600, 400);
}

function drawCloud(x, y) {
  noStroke();
  fill(255);
  // TODO: add two circles and a small rectangle
}

function draw() {
  background("lightblue");
  drawCloud(120, 90);
  // TODO: call drawCloud() again in another place
}`,
    questions: [
      ["What is a function?", "A named group of instructions", "A color value", "A canvas coordinate", "Functions collect instructions under a name."],
      ["How do you run drawCloud()?", "Call it by writing drawCloud(...)", "Rename the canvas", "Use strokeWeight() only", "Calling the function runs its instructions."],
      ["Why make a drawCloud() function?", "Reuse the cloud drawing in different places", "Make a real cloud", "Skip drawing the background", "Functions help reuse a drawing recipe."],
      ["What are x and y in drawCloud(x, y)?", "Inputs that can set where the cloud is drawn", "Quiz scores", "Colors only", "Parameters let a function receive values."],
      ["What should a helpful function name do?", "Hint at the job it performs", "Hide its purpose", "Include private information", "Clear names make code easier to understand."],
    ],
  },
  {
    title: "Day or Night?",
    concept: "Use a condition to choose a scene",
    brief: "Make a painting switch between day and night when clicked, using a condition to choose the sky, sun, moon, and stars.",
    checklist: ["Create a day-or-night variable", "Use if / else to draw two scenes", "Toggle the scene with a mouse click"],
    starter: `let isNight = false;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  if (isNight) {
    background(15, 10, 35);
    // TODO: add moon and stars
  } else {
    background("lightblue");
    // TODO: add the sun
  }
}

function mousePressed() {
  // TODO: switch isNight between true and false
}`,
    questions: [
      ["What does if (isNight) do?", "Runs the night-scene code when isNight is true", "Draws every scene at once", "Changes the canvas size", "An if statement checks a condition."],
      ["What does else do in this sketch?", "Runs the day scene when the condition is false", "Moves the moon", "Creates a variable", "else provides the other choice."],
      ["What kind of value is true?", "A Boolean", "A shape", "A color name", "true and false are Boolean values."],
      ["When does mousePressed() run?", "When the mouse is pressed", "Every time text is drawn", "Only at night", "mousePressed() responds to a mouse click."],
      ["What makes the scene switch?", "Changing isNight between true and false", "Changing textSize()", "Drawing another rectangle", "The Boolean change selects the other scene."],
    ],
  },
  {
    title: "The Moon's Journey",
    concept: "Animate with variables and conditions",
    brief: "Move a moon across or up the night sky. When it leaves the canvas, use a condition to bring it back.",
    checklist: ["Store the moon's position in a variable", "Change its position in draw()", "Use an if statement to wrap it back on screen"],
    starter: `let moonY = 240;
let speed = 2;

function setup() {
  createCanvas(600, 400);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(15, 10, 35);
  textSize(90);
  text("🌕", 240, moonY);
  moonY -= speed;
  // TODO: if the moon goes off-screen, move it back down
}`,
    questions: [
      ["What makes the moon move in this sketch?", "Changing moonY a little each frame", "Changing the title", "Drawing the same fixed circle", "Updating a position variable creates movement."],
      ["What does speed control?", "How much the position changes", "The emoji color", "The canvas height", "Speed controls the movement step."],
      ["Why use if (moonY < -60)?", "To check whether the moon went above the canvas", "To create a cloud", "To choose a font", "The condition checks when the moon is off-screen."],
      ["What could happen when the moon goes off-screen?", "Reset its position so it appears again", "Delete the whole sketch", "Change a real clock", "Resetting the position makes a looped animation."],
      ["What causes draw() to animate the sketch?", "It runs repeatedly and updates the scene", "It runs only after a click", "It prints the code", "draw() repeats so changes appear as motion."],
    ],
  },
  {
    title: "Starry Sky Remix",
    concept: "Repeat details with a loop",
    brief: "Finish with a layered day-to-night painting: use a loop for stars, reusable drawing functions, and your own animation twist.",
    checklist: ["Use a for loop to add several stars", "Reuse at least one drawing function", "Add a creative day/night or motion detail"],
    starter: `function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(15, 10, 35);
  noStroke();
  fill("white");
  for (let x = 30; x < width; x += 55) {
    circle(x, 45, 4);
    // TODO: add another row or vary the star sizes
  }
  // TODO: add your moon, text, emojis, or moving feature
}`,
    questions: [
      ["What does a for loop do?", "Repeats drawing instructions", "Changes the browser mode", "Creates a certificate", "A loop repeats a set of instructions."],
      ["Why use a loop to draw many stars?", "One short recipe can make several stars", "It makes the stars private", "It changes the page title", "Loops reduce repeated drawing code."],
      ["What makes a loop move along the canvas?", "Updating its position each repeat", "Changing the certificate name", "Removing the condition", "A changing loop value can place each star somewhere new."],
      ["How can a function help a big painting?", "It reuses a drawing recipe", "It hides every shape", "It makes the canvas smaller", "Functions organize reusable drawing instructions."],
      ["Which is a good final-project goal?", "Combine learned tools and add an original detail", "Copy a private photo", "Ask for a real password", "A creative remix shows understanding while keeping details safe."],
    ],
  },
];

const p5PaintReviewQuestions = [
  ["Which function runs repeatedly to animate a sketch?", "draw()", "setup()", "createCanvas()", "draw() repeats while a sketch runs."],
  ["Which function prepares the sketch once?", "setup()", "draw()", "mousePressed()", "setup() runs once at the beginning."],
  ["What is an x coordinate?", "A horizontal position", "A sound volume", "A color name", "x measures horizontal position."],
  ["What is a y coordinate?", "A vertical position", "A line thickness", "A text string", "y measures vertical position."],
  ["What can fill() change?", "The inside color of shapes", "The canvas dimensions", "The animation speed by itself", "fill() sets the inside color."],
  ["What can stroke() change?", "The outline color", "A variable name", "A quiz answer", "stroke() sets outline color."],
  ["What can text() draw?", "Words and emoji characters", "Only rectangles", "Only mouse clicks", "text() draws text on the canvas."],
  ["What is a variable useful for?", "Naming a value you can reuse or change", "Making a shape without a function", "Saving a real address", "Variables store named values."],
  ["What does a function help you do?", "Reuse a named group of drawing instructions", "Change the computer keyboard", "Skip setup()", "Functions organize reusable code."],
  ["What does an if statement check?", "Whether a condition is true", "Whether a color is blue", "How many files are open", "if makes a decision based on a condition."],
  ["What does else provide?", "An alternative when the if condition is false", "A second canvas automatically", "A new variable type", "else gives another possible path."],
  ["What is a Boolean value?", "true or false", "A rectangle or circle", "A font size", "Booleans represent true/false choices."],
  ["What does mousePressed() respond to?", "A mouse click", "A frame count", "A color change by itself", "mousePressed() is an input event."],
  ["What makes a moving object animate?", "Update its position over time", "Give it a longer name", "Draw it once at a fixed point", "Changing position each frame creates motion."],
  ["What is a loop good for?", "Repeating a drawing task", "Changing a name on a certificate", "Choosing a font only", "Loops are useful for repeated patterns."],
];

const p5PaintConfig = {
  title: "p5.js Paint Master",
  color: "#ff71b8",
  certificateName: "p5.js Paint Master Certificate",
  projects: p5PaintProjects,
  review: p5PaintReviewQuestions,
};

function createTrackQuestion([prompt, correct, wrongOne, wrongTwo, explanation]) {
  return { prompt, choices: [correct, wrongOne, wrongTwo], answer: 0, explanation };
}

function escapeTrackXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function initializeP5PaintStudio() {
  const trackId = "p5Studio";
  const config = p5PaintConfig;
  const projectHost = document.getElementById(`${trackId}Projects`);
  const projectNav = document.getElementById(`${trackId}Nav`);
  const activityLabel = document.getElementById(`${trackId}ActivityLabel`);
  const previousButton = document.getElementById(`${trackId}Previous`);
  const nextButton = document.getElementById(`${trackId}Next`);
  const progress = document.getElementById(`${trackId}Progress`);
  const loadStatus = document.getElementById(`${trackId}LoadStatus`);
  const finalToggle = document.getElementById(`${trackId}FinalToggle`);
  const finalForm = document.getElementById(`${trackId}FinalQuiz`);
  const finalResult = document.getElementById(`${trackId}FinalResult`);
  const nameInput = document.getElementById(`${trackId}CertificateName`);
  const certificateStatus = document.getElementById(`${trackId}CertificateStatus`);
  const certificateInstructions = document.getElementById(`${trackId}CertificateInstructions`);
  const certificateRecipient = document.getElementById(`${trackId}CertificateRecipient`);
  const certificateDate = document.getElementById(`${trackId}CertificateDate`);
  const certificatePreview = document.getElementById(`${trackId}CertificatePreview`);
  const certificateDownload = document.getElementById(`${trackId}CertificateDownload`);
  const storageKey = "buildwithzayn-p5-paint-studio-v1";
  const completed = new Set();
  const passed = new Set();
  const projectCards = [];
  const projectButtons = [];
  let activeActivity = 0;
  let finalScore = 0;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    if (Array.isArray(saved.completed)) {
      saved.completed.forEach((index) => {
        if (Number.isInteger(index) && index >= 0 && index < config.projects.length) completed.add(index);
      });
    }
    if (Array.isArray(saved.passed)) {
      saved.passed.forEach((index) => {
        if (Number.isInteger(index) && index >= 0 && index < config.projects.length) passed.add(index);
      });
    }
    if (Number.isInteger(saved.finalScore) && saved.finalScore >= 16) finalScore = saved.finalScore;
  } catch (error) {
    console.error("Could not load p5.js Paint Studio progress.", error);
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        completed: [...completed],
        passed: [...passed],
        finalScore,
      }));
    } catch (error) {
      console.error("Could not save p5.js Paint Studio progress.", error);
    }
  }

  function allProjectWorkDone() {
    return completed.size === config.projects.length && passed.size === config.projects.length;
  }

  function renderStatus() {
    const readyForFinal = allProjectWorkDone();
    const unlocked = readyForFinal && finalScore >= 16;
    const learnerName = nameInput.value.trim();
    progress.textContent = `${completed.size} of ${config.projects.length} activities complete · ${passed.size} activity quizzes passed${finalScore ? ` · final check ${finalScore}/20` : ""}.`;
    finalToggle.disabled = !readyForFinal || finalScore >= 16;
    finalToggle.textContent = finalScore >= 16
      ? `Final check passed · ${finalScore}/20`
      : readyForFinal
        ? (finalForm.hidden ? "Take the 20-question final check" : "Hide final check")
        : "Complete all activities and quizzes to unlock";
    certificateRecipient.textContent = learnerName || "Your name";
    certificateDate.textContent = new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    certificatePreview.classList.toggle("is-unlocked", unlocked);
    certificatePreview.setAttribute("aria-label", `${unlocked ? "Unlocked" : "Locked"} ${config.certificateName} preview`);
    certificateInstructions.textContent = unlocked
      ? `Your ${config.certificateName} is ready. Enter a name to enable the download.`
      : `Finish all ${config.projects.length} activities, pass each activity quiz, and score at least 16/20 on the final check to unlock.`;
    certificateStatus.textContent = !readyForFinal
      ? `${completed.size} of ${config.projects.length} activities complete and ${passed.size} of ${config.projects.length} activity quizzes passed.`
      : finalScore < 16
        ? "All activity work is complete. Pass the final check with 16/20 or better."
        : learnerName
          ? `${config.certificateName} is ready to download.`
          : "Final check passed. Enter a name to enable the download.";
    certificateDownload.disabled = !unlocked || !learnerName;
    projectCards.forEach((card, index) => {
      card.hidden = index !== activeActivity;
    });
    projectButtons.forEach((button, index) => {
      const selected = index === activeActivity;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
      button.classList.toggle("is-done", completed.has(index) && passed.has(index));
    });
    activityLabel.textContent = `${String(activeActivity + 1).padStart(2, "0")} / ${config.projects.length} · ${config.projects[activeActivity].title}`;
    previousButton.disabled = activeActivity === 0;
    nextButton.disabled = activeActivity === config.projects.length - 1;
  }

  function selectActivity(index) {
    activeActivity = Math.max(0, Math.min(config.projects.length - 1, index));
    renderStatus();
    history.replaceState(null, "", `#p5-activity-${String(activeActivity + 1).padStart(2, "0")}`);
  }

  function makeQuestions(project, projectIndex) {
    if (projectIndex === -1) {
      return config.projects.flatMap((item) => item.questions.slice(0, 2)).map(createTrackQuestion);
    }
    const activityQuestions = project.questions.map(createTrackQuestion);
    const reviewQuestions = config.review.map(createTrackQuestion);
    return [...activityQuestions, ...reviewQuestions];
  }

  function addQuiz(form, questions, formKey, savedPass = false) {
    const submit = form.querySelector('button[type="submit"]');
    questions.forEach((question, questionIndex) => {
      const field = document.createElement("fieldset");
      field.className = "creative-track-question";
      const offset = (questionIndex * 2 + formKey.length) % question.choices.length;
      const choices = question.choices.map((choice, index) => ({
        text: choice,
        correct: index === question.answer,
      }));
      const arranged = choices.map((_, index) => choices[(index + offset) % choices.length]);
      field.dataset.answer = String(arranged.findIndex((choice) => choice.correct));
      field.dataset.explanation = question.explanation;
      const legend = document.createElement("legend");
      legend.textContent = `${questionIndex + 1}. ${question.prompt}`;
      field.append(legend);
      arranged.forEach((choice, choiceIndex) => {
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `${formKey}-q${questionIndex + 1}`;
        input.id = `${formKey}-q${questionIndex + 1}-c${choiceIndex + 1}`;
        input.value = String(choiceIndex);
        input.disabled = savedPass;
        const label = document.createElement("label");
        label.htmlFor = input.id;
        label.append(input, document.createTextNode(choice.text));
        field.append(label);
      });
      const feedback = document.createElement("p");
      feedback.className = "creative-track-feedback";
      field.append(feedback);
      form.insertBefore(field, submit);
    });
  }

  config.projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "creative-track-card";
    card.id = `${trackId}-project-panel-${index}`;
    card.setAttribute("role", "tabpanel");
    card.hidden = index !== 0;
    const heading = document.createElement("h3");
    heading.id = `${trackId}-project-heading-${index}`;
    card.setAttribute("aria-labelledby", heading.id);
    heading.textContent = `${String(index + 1).padStart(2, "0")} · ${project.title}`;
    if (index === 0 || index === 5 || index === 8) {
      const stageHeading = document.createElement("p");
      stageHeading.className = "creative-track-stage";
      stageHeading.textContent = index === 0
        ? "Part 1 · Paint with shapes, color, and words"
        : index === 5
          ? "Part 2 · Add variables and drawing functions"
          : "Part 3 · Use conditions, animation, and loops";
      card.append(stageHeading);
    }
    const concept = document.createElement("p");
    concept.className = "creative-track-concept";
    concept.textContent = `New concept: ${project.concept}`;
    const brief = document.createElement("p");
    brief.textContent = project.brief;
    const checklist = document.createElement("ul");
    project.checklist.forEach((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      checklist.append(item);
    });
    const starterDetails = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Starter sketch";
    const starter = document.createElement("pre");
    const starterCode = document.createElement("code");
    starterCode.textContent = project.starter;
    starter.append(starterCode);
    starterDetails.append(summary, starter);
    const doneButton = document.createElement("button");
    doneButton.type = "button";
    doneButton.className = "creative-track-done";
    const quizToggle = document.createElement("button");
    quizToggle.type = "button";
    quizToggle.className = "creative-track-quiz-toggle";
    quizToggle.setAttribute("aria-expanded", "false");
    const result = document.createElement("p");
    result.className = "creative-track-project-status";
    result.setAttribute("role", "status");
    result.setAttribute("aria-live", "polite");
    const form = document.createElement("form");
    form.className = "creative-track-quiz";
    form.hidden = true;
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.textContent = "Check answers";
    const quizResult = document.createElement("p");
    quizResult.className = "creative-track-quiz-result";
    quizResult.setAttribute("role", "status");
    quizResult.setAttribute("aria-live", "polite");
    form.append(submit, quizResult);
    card.append(heading, concept, brief, checklist, starterDetails, doneButton, quizToggle, result, form);
    projectHost.append(card);
    projectCards.push(card);

    const navButton = document.createElement("button");
    navButton.type = "button";
    navButton.textContent = String(index + 1).padStart(2, "0");
    navButton.setAttribute("role", "tab");
    navButton.setAttribute("aria-label", `Activity ${index + 1}: ${project.title}`);
    navButton.setAttribute("aria-controls", card.id);
    navButton.setAttribute("aria-selected", String(index === 0));
    navButton.tabIndex = index === 0 ? 0 : -1;
    navButton.addEventListener("click", () => selectActivity(index));
    navButton.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + config.projects.length) % config.projects.length;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % config.projects.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = config.projects.length - 1;
      selectActivity(nextIndex);
      projectButtons[nextIndex].focus();
    });
    projectNav.append(navButton);
    projectButtons.push(navButton);

    let quizBuilt = false;
    function buildProjectQuiz() {
      if (quizBuilt) return;
      addQuiz(form, makeQuestions(project, index), `p5Studio-project-${index}`, passed.has(index));
      if (passed.has(index)) {
        submit.disabled = true;
        quizResult.textContent = "Activity quiz passed and saved.";
      }
      quizBuilt = true;
    }
    function renderCardState() {
      doneButton.textContent = completed.has(index) ? "Activity complete · undo" : "Mark activity complete";
      doneButton.setAttribute("aria-pressed", String(completed.has(index)));
      quizToggle.textContent = passed.has(index) ? "Quiz passed · view answers" : "Take 20-question activity quiz";
      result.textContent = completed.has(index)
        ? (passed.has(index) ? "Activity and quiz complete." : "Activity complete. Pass its quiz too for the certificate.")
        : "Try the activity and checklist above, then mark it complete.";
    }
    renderCardState();
    doneButton.addEventListener("click", () => {
      if (completed.has(index)) completed.delete(index);
      else completed.add(index);
      save();
      renderCardState();
      renderStatus();
    });

    quizToggle.addEventListener("click", () => {
      buildProjectQuiz();
      form.hidden = !form.hidden;
      quizToggle.setAttribute("aria-expanded", String(!form.hidden));
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (passed.has(index)) return;
      const fields = Array.from(form.querySelectorAll(".creative-track-question"));
      const unanswered = fields.find((field) => !field.querySelector('input[type="radio"]:checked'));
      if (unanswered) {
        quizResult.textContent = "Answer all 20 questions before checking your score.";
        unanswered.querySelector('input[type="radio"]').focus();
        return;
      }
      let score = 0;
      fields.forEach((field) => {
        const selected = field.querySelector('input[type="radio"]:checked');
        const correct = selected.value === field.dataset.answer;
        if (correct) score += 1;
        field.classList.toggle("is-correct", correct);
        field.classList.toggle("is-incorrect", !correct);
        field.querySelector(".creative-track-feedback").textContent =
          `${correct ? "Correct." : "Try again."} ${field.dataset.explanation}`;
      });
      if (score >= 16) {
        passed.add(index);
        save();
        fields.forEach((field) => field.querySelectorAll("input").forEach((input) => { input.disabled = true; }));
        submit.disabled = true;
        quizToggle.textContent = "Quiz passed · view answers";
        quizResult.textContent = `Passed: ${score}/20.`;
        renderCardState();
        renderStatus();
      } else {
        quizResult.textContent = `You scored ${score}/20. You need 16/20; review the feedback and try again.`;
      }
    });
  });

  previousButton.addEventListener("click", () => selectActivity(activeActivity - 1));
  nextButton.addEventListener("click", () => selectActivity(activeActivity + 1));
  const activityHash = window.location.hash.match(/^#p5-activity-(\d{2})$/);
  if (activityHash) {
    const activityIndex = Number(activityHash[1]) - 1;
    if (activityIndex >= 0 && activityIndex < config.projects.length) activeActivity = activityIndex;
  }

  const finalSubmit = finalForm.querySelector('button[type="submit"]');
  let finalQuizBuilt = false;
  function buildFinalQuiz() {
    if (finalQuizBuilt) return;
    addQuiz(finalForm, makeQuestions(null, -1), "p5Studio-final");
    finalQuizBuilt = true;
  }
  if (finalScore >= 16) {
    finalSubmit.disabled = true;
    finalResult.textContent = `Saved passing score: ${finalScore}/20.`;
  }
  finalToggle.addEventListener("click", () => {
    if (!allProjectWorkDone() || finalScore >= 16) return;
    buildFinalQuiz();
    finalForm.hidden = !finalForm.hidden;
    finalToggle.setAttribute("aria-expanded", String(!finalForm.hidden));
  });
  finalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!allProjectWorkDone() || finalScore >= 16) return;
    const fields = Array.from(finalForm.querySelectorAll(".creative-track-question"));
    const unanswered = fields.find((field) => !field.querySelector('input[type="radio"]:checked'));
    if (unanswered) {
      finalResult.textContent = "Answer all 20 questions before checking your score.";
      unanswered.querySelector('input[type="radio"]').focus();
      return;
    }
    let score = 0;
    fields.forEach((field) => {
      const selected = field.querySelector('input[type="radio"]:checked');
      const correct = selected.value === field.dataset.answer;
      if (correct) score += 1;
      field.classList.toggle("is-correct", correct);
      field.classList.toggle("is-incorrect", !correct);
      field.querySelector(".creative-track-feedback").textContent =
        `${correct ? "Correct." : "Try again."} ${field.dataset.explanation}`;
    });
    if (score >= 16) {
      finalScore = score;
      save();
      fields.forEach((field) => field.querySelectorAll("input").forEach((input) => { input.disabled = true; }));
      finalSubmit.disabled = true;
      finalResult.textContent = `Passed: ${score}/20.`;
      renderStatus();
    } else {
      finalResult.textContent = `You scored ${score}/20. You need 16/20; review the feedback and try again.`;
    }
  });

  nameInput.addEventListener("input", renderStatus);
  certificateDownload.addEventListener("click", () => {
    const learnerName = nameInput.value.trim();
    if (!learnerName || !allProjectWorkDone() || finalScore < 16) return;
    const safeName = learnerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const awardDate = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-label="p5.js Paint Master Certificate">
  <defs>
    <linearGradient id="paintBackground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${config.color}"/>
      <stop offset="1" stop-color="#68e0cf"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="850" rx="72" fill="url(#paintBackground)"/>
  <rect x="28" y="28" width="1144" height="794" rx="48" fill="#fff9ed" stroke="#ffd166" stroke-width="12"/>
  <text x="600" y="100" text-anchor="middle" fill="#282342" font-family="Arial,sans-serif" font-size="26" font-weight="700" letter-spacing="3">BUILDWITHZAYN · p5.js PAINT STUDIO</text>
  <circle cx="600" cy="215" r="58" fill="#ff71b8" stroke="#ffd166" stroke-width="10"/>
  <text x="600" y="233" text-anchor="middle" fill="#fff9ed" font-family="Arial,sans-serif" font-size="48" font-weight="700">★</text>
  <text x="600" y="335" text-anchor="middle" fill="#a32d91" font-family="Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="4">CERTIFICATE OF ACHIEVEMENT</text>
  <text x="600" y="415" text-anchor="middle" fill="#353079" font-family="Arial,sans-serif" font-size="58" font-weight="800">PAINT MASTER</text>
  <text x="600" y="480" text-anchor="middle" fill="#55516f" font-family="Arial,sans-serif" font-size="23">AWARDED TO</text>
  <text x="600" y="548" text-anchor="middle" fill="#a32d91" font-family="Arial,sans-serif" font-size="46" font-weight="700">${escapeTrackXml(learnerName)}</text>
  <text x="600" y="635" text-anchor="middle" fill="#37334f" font-family="Arial,sans-serif" font-size="21">For creating colorful p5.js paintings, scenes, and animations.</text>
  <text x="600" y="675" text-anchor="middle" fill="#37334f" font-family="Arial,sans-serif" font-size="21">Awarded for completing all activities, quizzes, and the final check.</text>
  <text x="600" y="750" text-anchor="middle" fill="#55516f" font-family="Arial,sans-serif" font-size="21">${escapeTrackXml(awardDate)}</text>
</svg>`;
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `tinydevstudio-p5-paint-master-${safeName || "learner"}.svg`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  renderStatus();
  if (loadStatus) loadStatus.textContent = `${projectCards.length} p5.js activities loaded. Choose an activity number to begin.`;
}

try {
  initializeP5PaintStudio();
} catch (error) {
  console.error("Could not initialize p5.js Paint Studio.", error);
  const loadStatus = document.getElementById("p5StudioLoadStatus");
  if (loadStatus) {
    loadStatus.textContent = "The p5.js activities could not load. Refresh the page and check the browser console if the issue continues.";
  }
}
