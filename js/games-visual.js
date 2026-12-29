document.querySelectorAll(".learning-stage").forEach((stage, stageIndex) => {
  const grid = stage.querySelector(".project-grid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".project-card"));
  const browser = document.createElement("div");
  browser.className = "project-browser";

  const list = document.createElement("ol");
  list.className = "project-list";
  list.setAttribute("aria-label", grid.getAttribute("aria-label"));

  const detail = document.createElement("div");
  detail.className = "project-detail";
  detail.id = `project-detail-${stageIndex + 1}`;
  detail.setAttribute("role", "region");
  detail.setAttribute("aria-label", "Selected Scratch project");
  detail.hidden = true;

  const backButton = document.createElement("button");
  backButton.className = "project-detail-back";
  backButton.type = "button";
  backButton.textContent = "← Back to project list";
  detail.append(backButton);

  let activeChoice = null;
  let activeCard = null;

  cards.forEach((card) => {
    const heading = card.querySelector("h3");
    const projectType = card.querySelector(".project-type");
    const projectIndex = card.querySelector(".project-index");
    const item = document.createElement("li");
    const choice = document.createElement("button");
    choice.className = "project-choice";
    choice.type = "button";
    choice.setAttribute("aria-controls", detail.id);
    choice.setAttribute("aria-expanded", "false");

    const indexLabel = document.createElement("span");
    indexLabel.className = "project-choice-index";
    indexLabel.textContent = projectIndex.textContent;

    const titleLabel = document.createElement("strong");
    titleLabel.className = "project-choice-title";
    titleLabel.textContent = heading.textContent;

    const typeLabel = document.createElement("span");
    typeLabel.className = "project-choice-type";
    typeLabel.textContent = projectType.textContent;

    choice.append(indexLabel, titleLabel, typeLabel);
    item.append(choice);
    list.append(item);

    card.hidden = true;
    detail.append(card);

    choice.addEventListener("click", () => {
      if (activeCard) activeCard.hidden = true;
      if (activeChoice) activeChoice.setAttribute("aria-expanded", "false");

      activeCard = card;
      activeChoice = choice;
      card.hidden = false;
      choice.setAttribute("aria-expanded", "true");
      detail.hidden = false;

      const frame = card.querySelector("iframe[data-src]");
      if (frame && !frame.hasAttribute("src")) {
        frame.src = frame.dataset.src;
      }

      heading.tabIndex = -1;
      heading.focus();
    });
  });

  backButton.addEventListener("click", () => {
    if (activeCard) activeCard.hidden = true;
    detail.hidden = true;
    if (activeChoice) {
      activeChoice.setAttribute("aria-expanded", "false");
      activeChoice.focus();
    }
    activeCard = null;
    activeChoice = null;
  });

  browser.append(list, detail);
  grid.replaceWith(browser);
});

document.querySelectorAll("[data-quiz-toggle]").forEach((button, index) => {
  const form = document.getElementById(button.getAttribute("aria-controls"));
  const step = index + 1;

  button.addEventListener("click", () => {
    form.hidden = !form.hidden;
    button.setAttribute("aria-expanded", String(!form.hidden));
    button.textContent = form.hidden
      ? `Take Step ${step} quiz`
      : `Hide Step ${step} quiz`;

    if (!form.hidden) {
      const heading = form.querySelector(".quiz-heading h3");
      heading.tabIndex = -1;
      heading.focus();
    }
  });
});

const scratchJrQuestions = [
  {
    prompt: "What is a sequence in a ScratchJr project?",
    choices: ["Instructions arranged in order", "A random collection of pictures", "A character's costume"],
    answer: 0,
    explanation: "A sequence is a set of instructions arranged in the order they should happen.",
  },
  {
    prompt: "What do motion blocks help a character do?",
    choices: ["Change the background", "Move or turn", "Choose a new project name"],
    answer: 1,
    explanation: "Motion blocks control a character's movement and direction.",
  },
  {
    prompt: "Why does the order of connected blocks matter?",
    choices: ["It changes the project title", "It chooses the page color", "The instructions run in that order"],
    answer: 2,
    explanation: "ScratchJr runs connected instructions in sequence, so their order changes what happens.",
  },
  {
    prompt: "What does a tap-triggered script do?",
    choices: ["Starts when its character is tapped", "Always changes the background", "Deletes the character"],
    answer: 0,
    explanation: "A tap trigger starts the script when the learner taps that character.",
  },
  {
    prompt: "What can a green-flag trigger do?",
    choices: ["Make a character disappear", "Start a script when the project begins", "Save a picture to the device"],
    answer: 1,
    explanation: "A green-flag trigger starts its script when the project is started.",
  },
  {
    prompt: "What is a character in ScratchJr?",
    choices: ["The project file name", "A sound effect only", "An on-screen object that can run scripts"],
    answer: 2,
    explanation: "Characters appear in a scene and can follow their own scripts.",
  },
  {
    prompt: "What does a background represent?",
    choices: ["The setting behind the characters", "The order of the blocks", "The quiz score"],
    answer: 0,
    explanation: "A background sets the scene behind the characters.",
  },
  {
    prompt: "What will a Move Right block do?",
    choices: ["Turn the character into a new character", "Move the character to the right", "Start a different page"],
    answer: 1,
    explanation: "Move Right changes the character's position toward the right.",
  },
  {
    prompt: "What is the purpose of a repeat block?",
    choices: ["Rename a character", "Choose a background", "Run actions more than once"],
    answer: 2,
    explanation: "A repeat block runs the actions inside it again.",
  },
  {
    prompt: "What is a good way to test a change to your blocks?",
    choices: ["Run the project and watch what happens", "Add unrelated characters", "Close the project without testing"],
    answer: 0,
    explanation: "Running the project helps you check whether the change works as expected.",
  },
  {
    prompt: "A character moves in the wrong direction. What should you check first?",
    choices: ["The project title", "The direction and order of its motion blocks", "The color of the device"],
    answer: 1,
    explanation: "Check the motion direction and sequence to find the cause.",
  },
  {
    prompt: "How can you show a different setting in a story?",
    choices: ["Change the quiz answer", "Delete every script", "Choose a different page or background"],
    answer: 2,
    explanation: "A different page or background can show a new scene.",
  },
  {
    prompt: "If two characters need different actions, what is a useful approach?",
    choices: ["Give each character its own script", "Put every block on one character", "Remove one character"],
    answer: 0,
    explanation: "Each character can have a script for the actions it should perform.",
  },
  {
    prompt: "What is a trigger in a project?",
    choices: ["A picture behind the characters", "An event that starts a script", "A type of project title"],
    answer: 1,
    explanation: "Triggers such as tapping a character or starting the project begin scripts.",
  },
  {
    prompt: "A script does not start. What should you check?",
    choices: ["The device wallpaper", "The project title spelling", "The trigger block and the blocks connected to it"],
    answer: 2,
    explanation: "A missing or incorrect trigger can prevent a script from starting.",
  },
  {
    prompt: "A story says “tap the crab to begin.” What should the learner do?",
    choices: ["Tap the crab character", "Change the project background", "Move every block to another character"],
    answer: 0,
    explanation: "Tapping the crab starts its tap-triggered script.",
  },
  {
    prompt: "Why can it help to split a long sequence into smaller parts?",
    choices: ["It makes the project impossible to test", "It is easier to understand and check", "It removes the need for triggers"],
    answer: 1,
    explanation: "Smaller sequences are easier to read, test, and fix.",
  },
  {
    prompt: "What should you use to control which way a character travels?",
    choices: ["The project title", "The background color", "The direction and motion blocks"],
    answer: 2,
    explanation: "Direction and motion blocks determine the character's travel.",
  },
  {
    prompt: "What does an end or stop block do?",
    choices: ["Ends the current script", "Adds a new character", "Changes the project name"],
    answer: 0,
    explanation: "An end or stop block stops that script from continuing.",
  },
  {
    prompt: "Which order makes sense for a tap-to-move action?",
    choices: ["Move blocks, then choose a character, then start the project", "Tap trigger, motion blocks, then end the script", "Background, title, then tap trigger"],
    answer: 1,
    explanation: "The tap trigger starts the script, then the motion blocks move the character.",
  },
];

const canvaQuestions = [
  {
    prompt: "What helps the main title stand out on a poster?",
    choices: ["Make it larger or bolder than supporting text", "Hide it near the edge", "Use the same size for every word"],
    answer: 0,
    explanation: "A clear title gives the viewer an easy place to start.",
  },
  {
    prompt: "Why should text and its background have strong contrast?",
    choices: ["It adds more decorations", "It makes the text easier to read", "It makes every image brighter"],
    answer: 1,
    explanation: "Strong contrast helps people distinguish text from its background.",
  },
  {
    prompt: "What is useful whitespace in a design?",
    choices: ["A mistake that must be filled", "A place to put every extra sticker", "Open space that helps elements breathe"],
    answer: 2,
    explanation: "Whitespace separates content and keeps a layout from feeling crowded.",
  },
  {
    prompt: "What makes a useful pair of fonts?",
    choices: ["Two clear styles that are easy to read together", "Five decorative fonts on one page", "A font that is too small to read"],
    answer: 0,
    explanation: "A small number of readable, distinct fonts creates a clear visual hierarchy.",
  },
  {
    prompt: "Which details belong on an event invitation?",
    choices: ["Only a large picture", "The event, date, time, and place", "A long unrelated story"],
    answer: 1,
    explanation: "Guests need the key event details to know when and where to go.",
  },
  {
    prompt: "What does visual hierarchy help a viewer understand?",
    choices: ["Which image file is largest", "How many colors are available", "What to notice first, next, and last"],
    answer: 2,
    explanation: "Size, placement, and contrast can guide the viewer through information.",
  },
  {
    prompt: "Why align objects in a design?",
    choices: ["To make the page harder to scan", "To make the layout feel organized", "To hide the page title"],
    answer: 1,
    explanation: "Consistent alignment helps people follow and compare content.",
  },
  {
    prompt: "What should the picture on a storybook cover do?",
    choices: ["Give a clue about the story", "Cover the title completely", "Show something unrelated"],
    answer: 0,
    explanation: "Relevant imagery helps communicate the book's subject or mood.",
  },
  {
    prompt: "How should facts in an infographic usually be written?",
    choices: ["As one long paragraph", "In tiny text around the edges", "Briefly, with one clear idea at a time"],
    answer: 2,
    explanation: "Short, focused facts are easier to scan and remember.",
  },
  {
    prompt: "What is a good way to choose a color palette?",
    choices: ["Use every color available", "Pick a few colors that work well together", "Change every color on each slide"],
    answer: 1,
    explanation: "A limited, consistent palette helps a design feel unified.",
  },
  {
    prompt: "How can three presentation slides feel like one set?",
    choices: ["Repeat a few colors and heading styles", "Use unrelated layouts on every slide", "Change the topic on every slide"],
    answer: 0,
    explanation: "Repeating visual choices makes slides feel connected.",
  },
  {
    prompt: "Text is difficult to read over a photo. What is a good fix?",
    choices: ["Make the text even smaller", "Add more text on top", "Increase contrast or move it to a clearer area"],
    answer: 2,
    explanation: "Moving text or improving contrast keeps it readable over imagery.",
  },
  {
    prompt: "A design feels crowded with words. What should you try?",
    choices: ["Shrink every word", "Shorten the copy and keep the key message", "Add another paragraph"],
    answer: 1,
    explanation: "Concise wording makes the main message easier to find.",
  },
  {
    prompt: "How can related items be shown as a group?",
    choices: ["Place them near each other", "Scatter them randomly", "Give each one a different page"],
    answer: 0,
    explanation: "Proximity helps viewers recognize which items belong together.",
  },
  {
    prompt: "What is a thoughtful way to use a design template?",
    choices: ["Leave every detail unchanged, even if it does not fit", "Add as many decorations as possible", "Adapt it to the message and audience"],
    answer: 2,
    explanation: "A template is a starting point; adjust it to suit your purpose.",
  },
  {
    prompt: "What helps people understand an image when they cannot see it?",
    choices: ["A smaller title", "A clear text description or alt text when available", "More decorative shapes"],
    answer: 1,
    explanation: "Image descriptions can make visual content more accessible.",
  },
  {
    prompt: "Which format is commonly suited to a design prepared for printing?",
    choices: ["PDF Print", "A plain text file", "An audio file"],
    answer: 0,
    explanation: "PDF Print is designed for sharing print-ready layouts.",
  },
  {
    prompt: "What does balance mean in a layout?",
    choices: ["Every object must be the same size", "All content must be centered", "The elements feel visually well-distributed"],
    answer: 2,
    explanation: "Balanced placement keeps one area from feeling unexpectedly heavy.",
  },
  {
    prompt: "What should you do before sharing a finished design?",
    choices: ["Add extra text without checking it", "Proofread the words and check the layout", "Remove the title"],
    answer: 1,
    explanation: "Proofreading catches mistakes and a final layout check spots spacing issues.",
  },
  {
    prompt: "Which image is best for a project?",
    choices: ["One that fits the message and you have permission to use", "Any image, even if it does not fit", "A blurry image with no connection to the topic"],
    answer: 0,
    explanation: "Relevant images support the message, and permission matters when using others' work.",
  },
];

const googleSitesQuestions = [
  {
    prompt: "What should a website home page make clear?",
    choices: ["The site's purpose and where to go next", "Every detail from every page", "Only the creator's personal information"],
    answer: 0,
    explanation: "A useful home page introduces the site and helps visitors find important content.",
  },
  {
    prompt: "What makes a navigation link easy to understand?",
    choices: ["A vague label such as “click here”", "A short label that describes its destination", "A different name each time it appears"],
    answer: 1,
    explanation: "Descriptive labels help visitors predict where a link will take them.",
  },
  {
    prompt: "How should a large site organize its pages?",
    choices: ["Put every topic on one crowded page", "Hide pages without navigation", "Group related information into clearly named pages"],
    answer: 2,
    explanation: "Grouping related topics into pages makes a site easier to browse.",
  },
  {
    prompt: "What is useful to include in a student portfolio?",
    choices: ["Selected projects and a note about what you did or learned", "Private account passwords", "Every draft without explanation"],
    answer: 0,
    explanation: "A portfolio helps visitors see your work and understand your learning.",
  },
  {
    prompt: "What should a pretend product page show?",
    choices: ["Only decorative backgrounds", "The product, its features, and a clear next step", "A form asking for real payment details"],
    answer: 1,
    explanation: "A product page should explain what is being shown and what visitors can do next; a practice shop should not collect real payments.",
  },
  {
    prompt: "What is a safe choice when making a student website public?",
    choices: ["Post a home address so visitors can find you", "Include your daily schedule", "Avoid sharing private personal details"],
    answer: 2,
    explanation: "Keep private details such as your address, personal contact information, and routine off a public site.",
  },
  {
    prompt: "What can make a picture more understandable to someone using a screen reader?",
    choices: ["A useful text description or alt text", "A longer file name only", "A brighter background"],
    answer: 0,
    explanation: "Alternative text can describe an image's useful meaning to people who cannot see it.",
  },
  {
    prompt: "Why preview a website on a phone-sized screen?",
    choices: ["To check if the desktop is working", "To see whether pages and content still fit and read well", "To remove the navigation menu"],
    answer: 1,
    explanation: "A mobile preview helps catch layouts or text that are difficult to use on smaller screens.",
  },
  {
    prompt: "How can you help text stand out from its background?",
    choices: ["Use a very similar text and background color", "Put text over a busy image without checking it", "Choose colors with enough contrast"],
    answer: 2,
    explanation: "Good contrast improves readability for more visitors.",
  },
  {
    prompt: "What does a consistent site theme help with?",
    choices: ["Making pages feel like parts of the same website", "Making each page look unrelated", "Hiding the site title"],
    answer: 0,
    explanation: "Repeating colors and styles helps visitors recognize that pages belong together.",
  },
  {
    prompt: "Which details are important on an event website?",
    choices: ["A list of unrelated hobbies", "When and where the event takes place", "The visitor's private information"],
    answer: 1,
    explanation: "Visitors need practical event details, such as the date, time, and location.",
  },
  {
    prompt: "What is a good way to prepare large images for a website?",
    choices: ["Add many huge images to every page", "Use blurry images so they load faster", "Resize images appropriately and use clear versions"],
    answer: 2,
    explanation: "Right-sized images help pages load smoothly while remaining clear.",
  },
  {
    prompt: "Before sharing a site, what should you check about its access settings?",
    choices: ["Who can view or edit it", "Whether every visitor can edit it", "Whether the settings are hidden from you"],
    answer: 0,
    explanation: "Reviewing sharing permissions helps ensure the site is available to the intended audience without granting unnecessary editing access.",
  },
  {
    prompt: "What should you do when using facts from another source?",
    choices: ["Change the numbers and leave out the source", "Check that the source is trustworthy and give credit", "Copy it without reading it"],
    answer: 1,
    explanation: "Reliable sources and clear credit help visitors check information and recognize its creator.",
  },
  {
    prompt: "How do headings help on a long page?",
    choices: ["They add decoration but no structure", "They replace every paragraph", "They break information into sections that are easier to scan"],
    answer: 2,
    explanation: "Useful headings show what each section is about and help visitors find information.",
  },
  {
    prompt: "Which link text is most helpful?",
    choices: ["“Read the club meeting guide”", "“Click here” repeated on every page", "A bare, unexplained URL"],
    answer: 0,
    explanation: "Specific link text gives visitors a clearer idea of the destination.",
  },
  {
    prompt: "What should you check before embedding or linking a shared file?",
    choices: ["That nobody can open it", "That its sharing permissions match the intended audience", "That it asks visitors for a password"],
    answer: 1,
    explanation: "A file's access settings should let the intended audience view it without exposing it more widely than intended.",
  },
  {
    prompt: "Why give each page a clear title?",
    choices: ["To make it harder to find", "To replace its content", "To help visitors understand the page and navigate the site"],
    answer: 2,
    explanation: "Clear page titles help visitors know where they are and what a page contains.",
  },
  {
    prompt: "Which information should a student avoid putting on a public portfolio?",
    choices: ["A project description", "A home address or private contact details", "A reflection on a skill they practiced"],
    answer: 1,
    explanation: "Keep personal details private; focus a public portfolio on projects and learning.",
  },
  {
    prompt: "What is a good final check before publishing a website?",
    choices: ["Test navigation and links, then proofread the pages", "Assume every link works without testing", "Remove all page headings"],
    answer: 0,
    explanation: "Testing links and proofreading helps catch issues before visitors use the site.",
  },
];

const koduQuestions = [
  {
    prompt: "What is the basic structure of a Kodu rule?",
    choices: ["A page and a heading", "A WHEN condition and a DO action", "A score and a file name"],
    answer: 1,
    explanation: "Kodu rules connect a condition (WHEN) with the action or actions that happen (DO).",
  },
  {
    prompt: "What does a WHEN block describe?",
    choices: ["A condition that may be true", "A character's final score", "The name of the world"],
    answer: 0,
    explanation: "A WHEN block describes the situation or event that can activate a rule.",
  },
  {
    prompt: "What does a DO block describe?",
    choices: ["The world terrain", "The action Kodu should perform", "The quiz answer"],
    answer: 1,
    explanation: "A DO block contains the action that runs when the WHEN condition is true.",
  },
  {
    prompt: "Which rule could collect a treasure?",
    choices: ["WHEN bumped by treasure DO move", "WHEN sees player DO end game", "WHEN bumped treasure DO score points"],
    answer: 2,
    explanation: "A bump condition can detect treasure and a score action can add points.",
  },
  {
    prompt: "What is a score used for?",
    choices: ["Keeping track of progress or points", "Changing the terrain colour", "Renaming the character"],
    answer: 0,
    explanation: "Scores let a game record points earned through player actions.",
  },
  {
    prompt: "What should a win condition clearly do?",
    choices: ["Hide every character", "Tell the player the goal has been reached", "Delete the world"],
    answer: 1,
    explanation: "A win condition ends or changes the game when the player has met the goal.",
  },
  {
    prompt: "Which Kodu tool shape changes the world?",
    choices: ["The terrain and paint tools", "The score display", "The quiz menu"],
    answer: 0,
    explanation: "Terrain and paint tools create and change the playable world.",
  },
  {
    prompt: "What is a checkpoint in a maze or race?",
    choices: ["A safe place or progress marker", "A random camera effect", "A type of score text"],
    answer: 0,
    explanation: "Checkpoints mark progress or reset points in courses and mazes.",
  },
  {
    prompt: "Why add obstacles to a game?",
    choices: ["To create a challenge", "To remove player choices", "To hide the finish line"],
    answer: 0,
    explanation: "Obstacles add decisions and challenge while keeping the goal clear.",
  },
  {
    prompt: "What makes a game rule easier to test?",
    choices: ["Making several rules change the same thing", "Starting with a single clear rule", "Deleting every WHEN block"],
    answer: 1,
    explanation: "A single, simple rule is easier to observe and debug before adding complexity.",
  },
  {
    prompt: "A character does not move. What should you check first?",
    choices: ["The character's WHEN/DO movement rule", "The certificate name", "The page background"],
    answer: 0,
    explanation: "Movement problems usually start with the character's movement rule or control condition.",
  },
  {
    prompt: "What can a timer help control?",
    choices: ["Race duration or a limited challenge", "Character names", "Terrain colours"],
    answer: 0,
    explanation: "Timers can limit rounds, races, or the time available for a challenge.",
  },
  {
    prompt: "What is fair play in a platform or obstacle game?",
    choices: ["An impossible last jump", "A challenging route with a reachable solution", "Obstacles with no warning"],
    answer: 1,
    explanation: "Fair challenges are difficult enough to be interesting but remain possible to complete.",
  },
  {
    prompt: "How can you help a player know where to go?",
    choices: ["Remove every sign", "Use colour, signs, or clear landmarks", "Hide the start and goal"],
    answer: 1,
    explanation: "Clear visual guidance helps players understand the route and objective.",
  },
  {
    prompt: "In a team capture-the-flag game, what needs to be programmed?",
    choices: ["Only the flag's colour", "Team areas, flag pickup, and return rules", "The certificate layout"],
    answer: 1,
    explanation: "Capture-the-flag requires rules for teams, carrying flags, and returning them safely.",
  },
  {
    prompt: "Why play-test a new level?",
    choices: ["To check that goals and challenges work", "To make the world larger automatically", "To remove the score"],
    answer: 0,
    explanation: "Play-testing reveals confusing routes, unreachable goals, and overly difficult sections.",
  },
  {
    prompt: "What should happen after a player reaches the goal?",
    choices: ["A clear win message or level change", "A random sound with no explanation", "The character always disappears"],
    answer: 0,
    explanation: "A clear result tells the player that the goal was completed.",
  },
  {
    prompt: "How can hazards be made safer in a cartoon game?",
    choices: ["Use non-graphic effects and clear visual warnings", "Use realistic injuries", "Hide the hazard completely"],
    answer: 0,
    explanation: "Cartoon effects and visible warnings communicate danger without graphic imagery.",
  },
  {
    prompt: "What is useful after a failed play-test?",
    choices: ["Change one or two rules and test again", "Ignore the result", "Delete the win condition"],
    answer: 0,
    explanation: "Small changes make problems easier to identify and verify in the next test.",
  },
  {
    prompt: "What makes a complete Kodu project?",
    choices: ["A clear goal, working rules, and a tested world", "A large number of unused objects", "No way to play or win"],
    answer: 0,
    explanation: "A complete project gives players a goal and uses tested rules and a playable world.",
  },
];

const scratchJrProjectCards = Array.from(
  document.querySelectorAll(".scratchjr-project[data-scratchjr-project]")
);
const scratchJrProjectNav = document.getElementById("scratchJrProjectNav");
const scratchJrProjectTabs = [];

function selectScratchJrProject(index, focusTab = false) {
  scratchJrProjectCards.forEach((project, projectIndex) => {
    const selected = projectIndex === index;
    const tab = scratchJrProjectTabs[projectIndex];
    project.hidden = !selected;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });

  if (focusTab) scratchJrProjectTabs[index].focus();
}

scratchJrProjectCards.forEach((project, index) => {
  const projectId = Number(project.dataset.scratchjrProject);
  const heading = project.querySelector("h3");
  const tab = document.createElement("button");
  tab.className = "scratchjr-project-tab";
  tab.type = "button";
  tab.id = `scratchjr-project-tab-${projectId}`;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", `scratchjr-project-panel-${projectId}`);
  tab.setAttribute("aria-selected", "false");
  tab.tabIndex = -1;
  tab.textContent = `${String(projectId).padStart(2, "0")} · ${heading.textContent}`;
  tab.addEventListener("click", () => selectScratchJrProject(index));
  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % scratchJrProjectTabs.length;
    else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + scratchJrProjectTabs.length) % scratchJrProjectTabs.length;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = scratchJrProjectTabs.length - 1;
    else return;

    event.preventDefault();
    selectScratchJrProject(nextIndex, true);
  });

  project.id = `scratchjr-project-panel-${projectId}`;
  project.setAttribute("role", "tabpanel");
  project.setAttribute("aria-labelledby", tab.id);
  project.tabIndex = -1;
  scratchJrProjectTabs.push(tab);
  scratchJrProjectNav.append(tab);
});
selectScratchJrProject(0);

const creativeToolTabs = Array.from(
  document.querySelectorAll("#creativeToolNav [role='tab']")
);
const creativeToolPanels = Array.from(
  document.querySelectorAll("[data-creative-tool-panel]")
);

function selectCreativeTool(toolId, focusTab = false) {
  creativeToolPanels.forEach((panel) => {
    const selected = panel.dataset.creativeToolPanel === toolId;
    panel.hidden = !selected;
  });

  creativeToolTabs.forEach((tab) => {
    const selected = tab.dataset.toolId === toolId;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focusTab) tab.focus();
  });
}

function selectCreativeToolFromHash() {
  const anchor = document.getElementById(location.hash.slice(1));
  const toolPanel = anchor && anchor.closest("[data-creative-tool-panel]");
  if (toolPanel) selectCreativeTool(toolPanel.dataset.creativeToolPanel);
}

creativeToolTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectCreativeTool(tab.dataset.toolId));
  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % creativeToolTabs.length;
    else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + creativeToolTabs.length) % creativeToolTabs.length;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = creativeToolTabs.length - 1;
    else return;

    event.preventDefault();
    selectCreativeTool(creativeToolTabs[nextIndex].dataset.toolId, true);
  });
});
selectCreativeTool("scratchjr");
selectCreativeToolFromHash();
window.addEventListener("hashchange", selectCreativeToolFromHash);

const scratchJrProjectProgress = document.getElementById("scratchJrProjectProgress");
const scratchJrQuizStatus = document.getElementById("scratchJrQuizStatus");
const scratchJrQuizToggle = document.getElementById("scratchJrQuizToggle");
const scratchJrQuizForm = document.getElementById("scratchJrQuiz");
const scratchJrQuizSubmit = scratchJrQuizForm.querySelector('button[type="submit"]');
const scratchJrQuizResult = scratchJrQuizForm.querySelector("[data-quiz-result]");
const scratchJrBadgeInstructions = document.getElementById("scratchJrBadgeInstructions");
const scratchJrBadgeName = document.getElementById("scratchJrBadgeName");
const scratchJrBadgeRecipient = document.getElementById("scratchJrBadgeRecipient");
const scratchJrBadgeDate = document.getElementById("scratchJrBadgeDate");
const scratchJrBadgeStatus = document.getElementById("scratchJrBadgeStatus");
const scratchJrBadgePreview = document.getElementById("scratchJrBadgePreview");
const downloadScratchJrBadge = document.getElementById("downloadScratchJrBadge");
const scratchJrProjectStorageKey = "buildwithzayn-scratchjr-projects-v1";
const scratchJrQuizScoreStorageKey = "buildwithzayn-scratchjr-quiz-score-v1";
const completedScratchJrProjects = new Set();
let scratchJrQuizScore = 0;
let scratchJrQuizPassed = false;

try {
  const savedProjects = JSON.parse(localStorage.getItem(scratchJrProjectStorageKey) || "[]");
  if (Array.isArray(savedProjects)) {
    savedProjects.forEach((projectId) => {
      if (Number.isInteger(projectId) && projectId >= 1 && projectId <= scratchJrProjectCards.length) {
        completedScratchJrProjects.add(projectId);
      }
    });
  } else {
    console.error("Saved ScratchJr project progress has an invalid format.");
  }
} catch (error) {
  console.error("Could not read saved ScratchJr project progress.", error);
}

try {
  const savedScore = Number(localStorage.getItem(scratchJrQuizScoreStorageKey));
  if (Number.isInteger(savedScore) && savedScore >= 16 && savedScore <= scratchJrQuestions.length) {
    scratchJrQuizScore = savedScore;
    scratchJrQuizPassed = true;
  } else if (localStorage.getItem(scratchJrQuizScoreStorageKey) !== null) {
    console.error("Saved ScratchJr quiz score is invalid.");
  }
} catch (error) {
  console.error("Could not read saved ScratchJr quiz progress.", error);
}

function buildQuizQuestions(form, submitButton, questions, idPrefix) {
  questions.forEach((question, questionIndex) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "quiz-question";
    fieldset.dataset.answer = String(question.answer);
    fieldset.dataset.explanation = question.explanation;

    const legend = document.createElement("legend");
    legend.textContent = `${questionIndex + 1}. ${question.prompt}`;
    fieldset.append(legend);

    question.choices.forEach((choice, choiceIndex) => {
      const input = document.createElement("input");
      const inputId = `${idPrefix}-question-${questionIndex + 1}-choice-${choiceIndex + 1}`;
      input.type = "radio";
      input.name = `${idPrefix}-question-${questionIndex + 1}`;
      input.id = inputId;
      input.value = String(choiceIndex);

      const label = document.createElement("label");
      label.htmlFor = inputId;
      label.append(input, document.createTextNode(choice));
      fieldset.append(label);
    });

    const feedback = document.createElement("p");
    feedback.className = "question-feedback";
    feedback.setAttribute("aria-live", "polite");
    fieldset.append(feedback);
    form.insertBefore(fieldset, submitButton);
  });
}

buildQuizQuestions(scratchJrQuizForm, scratchJrQuizSubmit, scratchJrQuestions, "scratchjr");

scratchJrProjectCards.forEach((project) => {
  const projectId = Number(project.dataset.scratchjrProject);
  const doneButton = project.querySelector("[data-scratchjr-done]");

  doneButton.addEventListener("click", () => {
    if (completedScratchJrProjects.has(projectId)) {
      completedScratchJrProjects.delete(projectId);
    } else {
      completedScratchJrProjects.add(projectId);
    }

    try {
      localStorage.setItem(
        scratchJrProjectStorageKey,
        JSON.stringify([...completedScratchJrProjects].sort((a, b) => a - b))
      );
    } catch (error) {
      console.error("Could not save ScratchJr project progress.", error);
    }

    renderScratchJrProgress();
  });
});

function renderScratchJrProgress() {
  const completedCount = completedScratchJrProjects.size;
  const allProjectsDone = completedCount === scratchJrProjectCards.length;
  const badgeUnlocked = allProjectsDone && scratchJrQuizPassed;
  const learnerName = scratchJrBadgeName.value.trim();
  scratchJrBadgePreview.dataset.awardActivity = "scratchjr";
  scratchJrBadgePreview.dataset.awardTier = badgeUnlocked
    ? "master"
    : completedCount >= 5
      ? "gold"
      : completedCount >= 3
        ? "silver"
        : "bronze";

  scratchJrProjectProgress.textContent =
    `${completedCount} of ${scratchJrProjectCards.length} projects marked done.`;
  scratchJrProjectCards.forEach((project) => {
    const projectId = Number(project.dataset.scratchjrProject);
    const done = completedScratchJrProjects.has(projectId);
    const button = project.querySelector("[data-scratchjr-done]");
    button.setAttribute("aria-pressed", String(done));
    button.textContent = done ? "Marked done · undo" : "Mark as done";
  });

  scratchJrQuizToggle.disabled = !allProjectsDone || scratchJrQuizPassed;
  scratchJrQuizToggle.textContent = scratchJrQuizPassed
    ? `Quiz passed · ${scratchJrQuizScore}/20`
    : allProjectsDone
      ? scratchJrQuizForm.hidden
        ? "Take ScratchJr quiz"
        : "Hide ScratchJr quiz"
      : "Mark all 6 projects as done to unlock the quiz";
  scratchJrQuizStatus.textContent = scratchJrQuizPassed
    ? `Quiz passed with ${scratchJrQuizScore}/20. The ScratchJr Story Creator Badge is ${badgeUnlocked ? "unlocked" : "ready when all projects are marked done"}.`
    : allProjectsDone
      ? "All six projects are done. Score at least 16/20 to pass the quiz."
      : `Mark ${scratchJrProjectCards.length - completedCount} more project${scratchJrProjectCards.length - completedCount === 1 ? "" : "s"} done to unlock the quiz.`;

  scratchJrBadgeInstructions.textContent = badgeUnlocked
    ? "Your ScratchJr Story Creator Badge is unlocked. Add your name to download it."
    : "Mark all six projects done and score at least 16/20 on the mastery quiz to unlock your badge.";
  scratchJrBadgeRecipient.textContent = learnerName || "Your name";
  scratchJrBadgeDate.textContent = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  scratchJrBadgePreview.setAttribute(
    "aria-label",
    badgeUnlocked ? "ScratchJr Story Creator Badge preview" : "Locked ScratchJr Story Creator Badge preview"
  );
  downloadScratchJrBadge.disabled = !badgeUnlocked || !learnerName;
  scratchJrBadgeStatus.textContent = !allProjectsDone
    ? `${completedCount} of 6 projects done. Mark all six done and pass the quiz to unlock the badge.`
    : !scratchJrQuizPassed
      ? "All six projects are done. Score at least 16/20 on the quiz to unlock the badge."
      : learnerName
        ? "Your personalized ScratchJr Story Creator Badge is ready to download."
        : "Quiz passed! Enter your name to enable the download.";
}

scratchJrQuizToggle.addEventListener("click", () => {
  scratchJrQuizForm.hidden = !scratchJrQuizForm.hidden;
  scratchJrQuizToggle.setAttribute("aria-expanded", String(!scratchJrQuizForm.hidden));
  renderScratchJrProgress();

  if (!scratchJrQuizForm.hidden) {
    const heading = scratchJrQuizForm.querySelector(".quiz-heading");
    heading.tabIndex = -1;
    heading.focus();
  }
});

scratchJrQuizForm.addEventListener("change", (event) => {
  const question = event.target.closest(".quiz-question");
  if (!question || scratchJrQuizPassed) return;

  question.classList.remove("is-unanswered", "is-correct", "is-incorrect");
  question.removeAttribute("aria-invalid");
  question.querySelector(".question-feedback").textContent = "";
});

scratchJrQuizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (scratchJrQuizPassed) return;

  const questions = Array.from(scratchJrQuizForm.querySelectorAll(".quiz-question"));
  const unanswered = questions.filter(
    (question) => !question.querySelector('input[type="radio"]:checked')
  );
  questions.forEach((question) => {
    question.classList.remove("is-correct", "is-incorrect", "is-unanswered");
    question.removeAttribute("aria-invalid");
    question.querySelector(".question-feedback").textContent = "";
  });

  if (unanswered.length > 0) {
    unanswered.forEach((question) => {
      question.classList.add("is-unanswered");
      question.setAttribute("aria-invalid", "true");
      question.querySelector(".question-feedback").textContent =
        "Choose an answer before checking the quiz.";
    });
    scratchJrQuizResult.textContent = "Answer all 20 questions before checking your score.";
    unanswered[0].querySelector('input[type="radio"]').focus();
    return;
  }

  let score = 0;
  questions.forEach((question) => {
    const selected = question.querySelector('input[type="radio"]:checked');
    const isCorrect = selected.value === question.dataset.answer;
    if (isCorrect) score += 1;

    question.classList.add(isCorrect ? "is-correct" : "is-incorrect");
    question.querySelector(".question-feedback").textContent =
      `${isCorrect ? "Correct." : "Not quite."} ${question.dataset.explanation}`;
  });

  if (score >= 16) {
    scratchJrQuizPassed = true;
    scratchJrQuizScore = score;
    questions.forEach((question) => {
      question.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
      });
    });
    scratchJrQuizSubmit.disabled = true;
    try {
      localStorage.setItem(scratchJrQuizScoreStorageKey, String(score));
    } catch (error) {
      console.error("Could not save ScratchJr quiz progress.", error);
    }
    scratchJrQuizResult.textContent =
      `You passed with ${score}/20. Your ScratchJr Story Creator Badge is unlocked below.`;
  } else {
    scratchJrQuizResult.textContent =
      `You scored ${score}/20. You need at least 16/20 to pass; review the feedback and try again.`;
  }

  renderScratchJrProgress();
});

if (scratchJrQuizPassed) {
  scratchJrQuizForm.dataset.passed = "true";
  scratchJrQuizResult.textContent = `Saved passing score: ${scratchJrQuizScore}/20.`;
  scratchJrQuizForm.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.disabled = true;
  });
  scratchJrQuizSubmit.disabled = true;
}

scratchJrBadgeName.addEventListener("input", renderScratchJrProgress);
downloadScratchJrBadge.addEventListener("click", () => {
  const learnerName = scratchJrBadgeName.value.trim();
  const badgeUnlocked =
    completedScratchJrProjects.size === scratchJrProjectCards.length && scratchJrQuizPassed;
  if (!learnerName || !badgeUnlocked) {
    scratchJrBadgeName.focus();
    return;
  }

  const awardDate = scratchJrBadgeDate.textContent;
  const badge = new Blob([createScratchJrBadgeSvg(learnerName, awardDate)], {
    type: "image/svg+xml;charset=utf-8",
  });
  const downloadUrl = URL.createObjectURL(badge);
  const link = document.createElement("a");
  const safeName = learnerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.href = downloadUrl;
  link.download = `tinydevstudio-scratchjr-story-creator-${safeName || "learner"}.svg`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  scratchJrBadgeStatus.textContent = "Badge downloaded! Celebrate your ScratchJr projects and quiz success.";
});

function createScratchJrBadgeSvg(learnerName, awardDate) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000" role="img" aria-labelledby="badgeTitle badgeDescription">
  <title id="badgeTitle">ScratchJr Story Creator Badge for ${escapeXml(learnerName)}</title>
  <desc id="badgeDescription">Awarded for learning to create interactive stories using sequences, motion, and triggers.</desc>
  <defs>
    <linearGradient id="masterBackground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff4d9d" />
      <stop offset="0.52" stop-color="#7787ff" />
      <stop offset="1" stop-color="#48dce1" />
    </linearGradient>
    <linearGradient id="masterMedal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff4d9d" />
      <stop offset="0.55" stop-color="#8b4dff" />
      <stop offset="1" stop-color="#35cbd4" />
    </linearGradient>
  </defs>
  <rect width="1000" height="1000" rx="90" fill="url(#masterBackground)" />
  <rect x="34" y="34" width="932" height="932" rx="64" fill="#fff9ed" stroke="#ffd166" stroke-width="14" />
  <text x="500" y="125" text-anchor="middle" fill="#282342" font-family="Arial, sans-serif" font-size="32" font-weight="700" letter-spacing="4">BUILDWITHZAYN · SCRATCHJR</text>
  <path d="M390 295 L330 490 L440 455 L500 610 L560 455 L670 490 L610 295 Z" fill="#d94568" />
  <path d="M610 295 L670 490 L560 455 L500 610 L500 295 Z" fill="#3483c0" />
  <circle cx="500" cy="315" r="118" fill="url(#masterMedal)" stroke="#ffd166" stroke-width="18" />
  <circle cx="500" cy="315" r="98" fill="none" stroke="#ffffff" stroke-opacity="0.58" stroke-width="5" />
  <path d="M500 236 L520 286 L574 289 L532 323 L546 376 L500 346 L454 376 L468 323 L426 289 L480 286 Z" fill="#ffe797" />
  <text x="500" y="500" text-anchor="middle" fill="#a33c8a" font-family="Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="5">CREATIVE CODER AWARD</text>
  <text x="500" y="575" text-anchor="middle" fill="#353079" font-family="Arial, sans-serif" font-size="60" font-weight="800">STORY CREATOR</text>
  <text x="500" y="660" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="28">AWARDED TO</text>
  <text x="500" y="735" text-anchor="middle" fill="#a32d91" font-family="Arial, sans-serif" font-size="58" font-weight="700">${escapeXml(learnerName)}</text>
  <text x="500" y="810" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="24">For learning to create interactive stories</text>
  <text x="500" y="848" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="24">using sequences, motion, and triggers.</text>
  <text x="500" y="920" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="23">${escapeXml(awardDate)}</text>
</svg>`;
}

renderScratchJrProgress();

const canvaProjectCards = Array.from(
  document.querySelectorAll(".canva-project[data-canva-project]")
);
const canvaProjectProgress = document.getElementById("canvaProjectProgress");
const canvaQuizStatus = document.getElementById("canvaQuizStatus");
const canvaQuizToggle = document.getElementById("canvaQuizToggle");
const canvaQuizForm = document.getElementById("canvaQuiz");
const canvaQuizSubmit = canvaQuizForm.querySelector('button[type="submit"]');
const canvaQuizResult = canvaQuizForm.querySelector("[data-quiz-result]");
const canvaBadgeInstructions = document.getElementById("canvaBadgeInstructions");
const canvaBadgeName = document.getElementById("canvaBadgeName");
const canvaBadgeRecipient = document.getElementById("canvaBadgeRecipient");
const canvaBadgeDate = document.getElementById("canvaBadgeDate");
const canvaBadgeStatus = document.getElementById("canvaBadgeStatus");
const canvaBadgePreview = document.getElementById("canvaBadgePreview");
const downloadCanvaBadge = document.getElementById("downloadCanvaBadge");
const canvaProjectStorageKey = "buildwithzayn-canva-projects-v1";
const canvaQuizScoreStorageKey = "buildwithzayn-canva-quiz-score-v1";
const completedCanvaProjects = new Set();
let canvaQuizScore = 0;
let canvaQuizPassed = false;

try {
  const savedProjects = JSON.parse(localStorage.getItem(canvaProjectStorageKey) || "[]");
  if (Array.isArray(savedProjects)) {
    savedProjects.forEach((projectId) => {
      if (Number.isInteger(projectId) && projectId >= 1 && projectId <= canvaProjectCards.length) {
        completedCanvaProjects.add(projectId);
      }
    });
  } else {
    console.error("Saved Canva project progress has an invalid format.");
  }
} catch (error) {
  console.error("Could not read saved Canva project progress.", error);
}

try {
  const savedScore = Number(localStorage.getItem(canvaQuizScoreStorageKey));
  if (Number.isInteger(savedScore) && savedScore >= 16 && savedScore <= canvaQuestions.length) {
    canvaQuizScore = savedScore;
    canvaQuizPassed = true;
  } else if (localStorage.getItem(canvaQuizScoreStorageKey) !== null) {
    console.error("Saved Canva quiz score is invalid.");
  }
} catch (error) {
  console.error("Could not read saved Canva quiz progress.", error);
}

buildQuizQuestions(canvaQuizForm, canvaQuizSubmit, canvaQuestions, "canva");

canvaProjectCards.forEach((project) => {
  const projectId = Number(project.dataset.canvaProject);
  const doneButton = project.querySelector("[data-canva-done]");

  doneButton.addEventListener("click", () => {
    if (completedCanvaProjects.has(projectId)) {
      completedCanvaProjects.delete(projectId);
    } else {
      completedCanvaProjects.add(projectId);
    }

    try {
      localStorage.setItem(
        canvaProjectStorageKey,
        JSON.stringify([...completedCanvaProjects].sort((a, b) => a - b))
      );
    } catch (error) {
      console.error("Could not save Canva project progress.", error);
    }

    renderCanvaProgress();
  });
});

function renderCanvaProgress() {
  const completedCount = completedCanvaProjects.size;
  const allProjectsDone = completedCount === canvaProjectCards.length;
  const badgeUnlocked = allProjectsDone && canvaQuizPassed;
  const learnerName = canvaBadgeName.value.trim();
  canvaBadgePreview.dataset.awardActivity = "canva";
  canvaBadgePreview.dataset.awardTier = badgeUnlocked
    ? "master"
    : completedCount >= 5
      ? "gold"
      : completedCount >= 3
        ? "silver"
        : "bronze";

  canvaProjectProgress.textContent =
    `${completedCount} of ${canvaProjectCards.length} projects marked done.`;
  canvaProjectCards.forEach((project) => {
    const projectId = Number(project.dataset.canvaProject);
    const done = completedCanvaProjects.has(projectId);
    const button = project.querySelector("[data-canva-done]");
    button.setAttribute("aria-pressed", String(done));
    button.textContent = done ? "Marked done · undo" : "Mark as done";
  });

  canvaQuizToggle.disabled = !allProjectsDone || canvaQuizPassed;
  canvaQuizToggle.textContent = canvaQuizPassed
    ? `Quiz passed · ${canvaQuizScore}/20`
    : allProjectsDone
      ? canvaQuizForm.hidden
        ? "Take Canva quiz"
        : "Hide Canva quiz"
      : "Mark all 7 projects done to unlock the quiz";
  canvaQuizStatus.textContent = canvaQuizPassed
    ? `Quiz passed with ${canvaQuizScore}/20. Your Super Creator Badge is unlocked.`
    : allProjectsDone
      ? "All seven projects are done. Score at least 16/20 to pass the quiz."
      : `Mark ${canvaProjectCards.length - completedCount} more project${canvaProjectCards.length - completedCount === 1 ? "" : "s"} done to unlock the quiz.`;

  canvaBadgeInstructions.textContent = badgeUnlocked
    ? "Your Super Creator Badge is unlocked. Add your name to download it."
    : "Mark all seven projects done and score at least 16/20 on the quiz to unlock your badge.";
  canvaBadgeRecipient.textContent = learnerName || "Your name";
  canvaBadgeDate.textContent = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  canvaBadgePreview.setAttribute(
    "aria-label",
    badgeUnlocked ? "Super Creator Badge preview" : "Locked Super Creator Badge preview"
  );
  downloadCanvaBadge.disabled = !badgeUnlocked || !learnerName;
  canvaBadgeStatus.textContent = !allProjectsDone
    ? `${completedCount} of 7 projects done. Mark all seven done and pass the quiz to unlock the badge.`
    : !canvaQuizPassed
      ? "All seven projects are done. Score at least 16/20 on the quiz to unlock the badge."
      : learnerName
        ? "Your personalized Super Creator Badge is ready to download."
        : "Quiz passed! Enter your name to enable the download.";
}

canvaQuizToggle.addEventListener("click", () => {
  canvaQuizForm.hidden = !canvaQuizForm.hidden;
  canvaQuizToggle.setAttribute("aria-expanded", String(!canvaQuizForm.hidden));
  renderCanvaProgress();

  if (!canvaQuizForm.hidden) {
    const heading = canvaQuizForm.querySelector(".quiz-heading");
    heading.tabIndex = -1;
    heading.focus();
  }
});

canvaQuizForm.addEventListener("change", (event) => {
  const question = event.target.closest(".quiz-question");
  if (!question || canvaQuizPassed) return;

  question.classList.remove("is-unanswered", "is-correct", "is-incorrect");
  question.removeAttribute("aria-invalid");
  question.querySelector(".question-feedback").textContent = "";
});

canvaQuizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (canvaQuizPassed) return;

  const questions = Array.from(canvaQuizForm.querySelectorAll(".quiz-question"));
  const unanswered = questions.filter(
    (question) => !question.querySelector('input[type="radio"]:checked')
  );
  questions.forEach((question) => {
    question.classList.remove("is-correct", "is-incorrect", "is-unanswered");
    question.removeAttribute("aria-invalid");
    question.querySelector(".question-feedback").textContent = "";
  });

  if (unanswered.length > 0) {
    unanswered.forEach((question) => {
      question.classList.add("is-unanswered");
      question.setAttribute("aria-invalid", "true");
      question.querySelector(".question-feedback").textContent =
        "Choose an answer before checking the quiz.";
    });
    canvaQuizResult.textContent = "Answer all 20 questions before checking your score.";
    unanswered[0].querySelector('input[type="radio"]').focus();
    return;
  }

  let score = 0;
  questions.forEach((question) => {
    const selected = question.querySelector('input[type="radio"]:checked');
    const isCorrect = selected.value === question.dataset.answer;
    if (isCorrect) score += 1;

    question.classList.add(isCorrect ? "is-correct" : "is-incorrect");
    question.querySelector(".question-feedback").textContent =
      `${isCorrect ? "Correct." : "Not quite."} ${question.dataset.explanation}`;
  });

  if (score >= 16) {
    canvaQuizPassed = true;
    canvaQuizScore = score;
    questions.forEach((question) => {
      question.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
      });
    });
    canvaQuizSubmit.disabled = true;
    try {
      localStorage.setItem(canvaQuizScoreStorageKey, String(score));
    } catch (error) {
      console.error("Could not save Canva quiz progress.", error);
    }
    canvaQuizResult.textContent =
      `You passed with ${score}/20. Your Super Creator Badge is unlocked below.`;
  } else {
    canvaQuizResult.textContent =
      `You scored ${score}/20. You need at least 16/20 to pass; review the feedback and try again.`;
  }

  renderCanvaProgress();
});

if (canvaQuizPassed) {
  canvaQuizForm.dataset.passed = "true";
  canvaQuizResult.textContent = `Saved passing score: ${canvaQuizScore}/20.`;
  canvaQuizForm.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.disabled = true;
  });
  canvaQuizSubmit.disabled = true;
}

canvaBadgeName.addEventListener("input", renderCanvaProgress);
downloadCanvaBadge.addEventListener("click", () => {
  const learnerName = canvaBadgeName.value.trim();
  const badgeUnlocked =
    completedCanvaProjects.size === canvaProjectCards.length && canvaQuizPassed;
  if (!learnerName || !badgeUnlocked) {
    canvaBadgeName.focus();
    return;
  }

  const badge = new Blob([createCanvaBadgeSvg(learnerName, canvaBadgeDate.textContent)], {
    type: "image/svg+xml;charset=utf-8",
  });
  const downloadUrl = URL.createObjectURL(badge);
  const link = document.createElement("a");
  const safeName = learnerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.href = downloadUrl;
  link.download = `tinydevstudio-super-creator-${safeName || "learner"}.svg`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  canvaBadgeStatus.textContent = "Badge downloaded! Celebrate your Canva designs and quiz success.";
});

function createCanvaBadgeSvg(learnerName, awardDate) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000" role="img" aria-labelledby="badgeTitle badgeDescription">
  <title id="badgeTitle">Super Creator Badge for ${escapeXml(learnerName)}</title>
  <desc id="badgeDescription">Awarded for learning to communicate ideas through color, contrast, layout, and typography.</desc>
  <defs>
    <linearGradient id="canvaBadgeBackground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#48dce1" />
      <stop offset="0.52" stop-color="#7787ff" />
      <stop offset="1" stop-color="#ff4d9d" />
    </linearGradient>
  </defs>
  <rect width="1000" height="1000" rx="90" fill="url(#canvaBadgeBackground)" />
  <rect x="34" y="34" width="932" height="932" rx="64" fill="#fff9ed" stroke="#ffd166" stroke-width="14" />
  <text x="500" y="125" text-anchor="middle" fill="#282342" font-family="Arial, sans-serif" font-size="32" font-weight="700" letter-spacing="4">BUILDWITHZAYN · CANVA</text>
  <circle cx="500" cy="320" r="118" fill="#8b4dff" stroke="#ffd166" stroke-width="18" />
  <circle cx="500" cy="320" r="98" fill="none" stroke="#ffffff" stroke-opacity="0.58" stroke-width="5" />
  <path d="M500 236 L520 286 L574 289 L532 323 L546 376 L500 346 L454 376 L468 323 L426 289 L480 286 Z" fill="#ffe797" />
  <text x="500" y="510" text-anchor="middle" fill="#a33c8a" font-family="Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="5">CREATIVE DESIGN AWARD</text>
  <text x="500" y="585" text-anchor="middle" fill="#353079" font-family="Arial, sans-serif" font-size="66" font-weight="800">SUPER CREATOR</text>
  <text x="500" y="670" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="28">AWARDED TO</text>
  <text x="500" y="745" text-anchor="middle" fill="#a32d91" font-family="Arial, sans-serif" font-size="58" font-weight="700">${escapeXml(learnerName)}</text>
  <text x="500" y="820" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="24">For learning to communicate ideas through</text>
  <text x="500" y="858" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="24">color, contrast, layout, and typography.</text>
  <text x="500" y="930" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="23">${escapeXml(awardDate)}</text>
</svg>`;
}

renderCanvaProgress();

const googleSitesProjectCards = Array.from(
  document.querySelectorAll(".google-sites-project[data-google-sites-project]")
);
const googleSitesProjectProgress = document.getElementById("googleSitesProjectProgress");
const googleSitesQuizStatus = document.getElementById("googleSitesQuizStatus");
const googleSitesQuizToggle = document.getElementById("googleSitesQuizToggle");
const googleSitesQuizForm = document.getElementById("googleSitesQuiz");
const googleSitesQuizSubmit = googleSitesQuizForm.querySelector('button[type="submit"]');
const googleSitesQuizResult = googleSitesQuizForm.querySelector("[data-quiz-result]");
const googleSitesCertificateInstructions = document.getElementById("googleSitesCertificateInstructions");
const googleSitesCertificateName = document.getElementById("googleSitesCertificateName");
const googleSitesCertificateRecipient = document.getElementById("googleSitesCertificateRecipient");
const googleSitesCertificateDate = document.getElementById("googleSitesCertificateDate");
const googleSitesCertificateStatus = document.getElementById("googleSitesCertificateStatus");
const googleSitesCertificatePreview = document.getElementById("googleSitesCertificatePreview");
const downloadGoogleSitesCertificate = document.getElementById("downloadGoogleSitesCertificate");
const googleSitesProjectStorageKey = "buildwithzayn-google-sites-projects-v1";
const googleSitesQuizScoreStorageKey = "buildwithzayn-google-sites-quiz-score-v1";
const completedGoogleSitesProjects = new Set();
let googleSitesQuizScore = 0;
let googleSitesQuizPassed = false;

try {
  const savedProjects = JSON.parse(localStorage.getItem(googleSitesProjectStorageKey) || "[]");
  if (Array.isArray(savedProjects)) {
    savedProjects.forEach((projectId) => {
      if (Number.isInteger(projectId) && projectId >= 1 && projectId <= googleSitesProjectCards.length) {
        completedGoogleSitesProjects.add(projectId);
      }
    });
  } else {
    console.error("Saved Google Sites project progress has an invalid format.");
  }
} catch (error) {
  console.error("Could not read saved Google Sites project progress.", error);
}

try {
  const savedScore = Number(localStorage.getItem(googleSitesQuizScoreStorageKey));
  if (Number.isInteger(savedScore) && savedScore >= 16 && savedScore <= googleSitesQuestions.length) {
    googleSitesQuizScore = savedScore;
    googleSitesQuizPassed = true;
  } else if (localStorage.getItem(googleSitesQuizScoreStorageKey) !== null) {
    console.error("Saved Google Sites quiz score is invalid.");
  }
} catch (error) {
  console.error("Could not read saved Google Sites quiz progress.", error);
}

buildQuizQuestions(googleSitesQuizForm, googleSitesQuizSubmit, googleSitesQuestions, "google-sites");

googleSitesProjectCards.forEach((project) => {
  const projectId = Number(project.dataset.googleSitesProject);
  const doneButton = project.querySelector("[data-google-sites-done]");

  doneButton.addEventListener("click", () => {
    if (completedGoogleSitesProjects.has(projectId)) {
      completedGoogleSitesProjects.delete(projectId);
    } else {
      completedGoogleSitesProjects.add(projectId);
    }

    try {
      localStorage.setItem(
        googleSitesProjectStorageKey,
        JSON.stringify([...completedGoogleSitesProjects].sort((a, b) => a - b))
      );
    } catch (error) {
      console.error("Could not save Google Sites project progress.", error);
    }

    renderGoogleSitesProgress();
  });
});

function renderGoogleSitesProgress() {
  const completedCount = completedGoogleSitesProjects.size;
  const allProjectsDone = completedCount === googleSitesProjectCards.length;
  const certificateUnlocked = allProjectsDone && googleSitesQuizPassed;
  const learnerName = googleSitesCertificateName.value.trim();
  googleSitesCertificatePreview.dataset.awardActivity = "google-sites";
  googleSitesCertificatePreview.dataset.awardTier = certificateUnlocked
    ? "master"
    : completedCount >= 8
      ? "gold"
      : completedCount >= 5
        ? "silver"
        : "bronze";

  googleSitesProjectProgress.textContent =
    `${completedCount} of ${googleSitesProjectCards.length} sites marked done.`;
  googleSitesProjectCards.forEach((project) => {
    const projectId = Number(project.dataset.googleSitesProject);
    const done = completedGoogleSitesProjects.has(projectId);
    const button = project.querySelector("[data-google-sites-done]");
    button.setAttribute("aria-pressed", String(done));
    button.textContent = done ? "Marked done · undo" : "Mark as done";
  });

  googleSitesQuizToggle.disabled = !allProjectsDone || googleSitesQuizPassed;
  googleSitesQuizToggle.textContent = googleSitesQuizPassed
    ? `Quiz passed · ${googleSitesQuizScore}/20`
    : allProjectsDone
      ? googleSitesQuizForm.hidden
        ? "Take Google Sites quiz"
        : "Hide Google Sites quiz"
      : "Mark all 10 sites done to unlock the quiz";
  googleSitesQuizStatus.textContent = googleSitesQuizPassed
    ? `Quiz passed with ${googleSitesQuizScore}/20. Your Web Master Certificate is unlocked.`
    : allProjectsDone
      ? "All ten sites are done. Score at least 16/20 to pass the quiz."
      : `Mark ${googleSitesProjectCards.length - completedCount} more site${googleSitesProjectCards.length - completedCount === 1 ? "" : "s"} done to unlock the quiz.`;

  googleSitesCertificateInstructions.textContent = certificateUnlocked
    ? "Your Web Master Certificate is unlocked. Add your name to download it."
    : "Mark all ten sites done and score at least 16/20 on the quiz to unlock your certificate.";
  googleSitesCertificateRecipient.textContent = learnerName || "Your name";
  googleSitesCertificateDate.textContent = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  googleSitesCertificatePreview.setAttribute(
    "aria-label",
    certificateUnlocked
      ? "Web Master Certificate preview"
      : "Locked Web Master Certificate preview"
  );
  downloadGoogleSitesCertificate.disabled = !certificateUnlocked || !learnerName;
  googleSitesCertificateStatus.textContent = !allProjectsDone
    ? `${completedCount} of 10 sites done. Complete all ten sites and pass the quiz to unlock your certificate.`
    : !googleSitesQuizPassed
      ? "All ten sites are done. Score at least 16/20 on the quiz to unlock the certificate."
      : learnerName
        ? "Your personalized Web Master Certificate is ready to download."
        : "Quiz passed! Enter your name to enable the download.";
}

googleSitesQuizToggle.addEventListener("click", () => {
  googleSitesQuizForm.hidden = !googleSitesQuizForm.hidden;
  googleSitesQuizToggle.setAttribute("aria-expanded", String(!googleSitesQuizForm.hidden));
  renderGoogleSitesProgress();

  if (!googleSitesQuizForm.hidden) {
    const heading = googleSitesQuizForm.querySelector(".quiz-heading");
    heading.tabIndex = -1;
    heading.focus();
  }
});

googleSitesQuizForm.addEventListener("change", (event) => {
  const question = event.target.closest(".quiz-question");
  if (!question || googleSitesQuizPassed) return;

  question.classList.remove("is-unanswered", "is-correct", "is-incorrect");
  question.removeAttribute("aria-invalid");
  question.querySelector(".question-feedback").textContent = "";
});

googleSitesQuizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (googleSitesQuizPassed) return;

  const questions = Array.from(googleSitesQuizForm.querySelectorAll(".quiz-question"));
  const unanswered = questions.filter(
    (question) => !question.querySelector('input[type="radio"]:checked')
  );
  questions.forEach((question) => {
    question.classList.remove("is-correct", "is-incorrect", "is-unanswered");
    question.removeAttribute("aria-invalid");
    question.querySelector(".question-feedback").textContent = "";
  });

  if (unanswered.length > 0) {
    unanswered.forEach((question) => {
      question.classList.add("is-unanswered");
      question.setAttribute("aria-invalid", "true");
      question.querySelector(".question-feedback").textContent =
        "Choose an answer before checking the quiz.";
    });
    googleSitesQuizResult.textContent = "Answer all 20 questions before checking your score.";
    unanswered[0].querySelector('input[type="radio"]').focus();
    return;
  }

  let score = 0;
  questions.forEach((question) => {
    const selected = question.querySelector('input[type="radio"]:checked');
    const isCorrect = selected.value === question.dataset.answer;
    if (isCorrect) score += 1;

    question.classList.add(isCorrect ? "is-correct" : "is-incorrect");
    question.querySelector(".question-feedback").textContent =
      `${isCorrect ? "Correct." : "Not quite."} ${question.dataset.explanation}`;
  });

  if (score >= 16) {
    googleSitesQuizPassed = true;
    googleSitesQuizScore = score;
    questions.forEach((question) => {
      question.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
      });
    });
    googleSitesQuizSubmit.disabled = true;
    try {
      localStorage.setItem(googleSitesQuizScoreStorageKey, String(score));
    } catch (error) {
      console.error("Could not save Google Sites quiz progress.", error);
    }
    googleSitesQuizResult.textContent =
      `You passed with ${score}/20. Your Web Master Certificate is unlocked below.`;
  } else {
    googleSitesQuizResult.textContent =
      `You scored ${score}/20. You need at least 16/20 to pass; review the feedback and try again.`;
  }

  renderGoogleSitesProgress();
});

if (googleSitesQuizPassed) {
  googleSitesQuizForm.dataset.passed = "true";
  googleSitesQuizResult.textContent = `Saved passing score: ${googleSitesQuizScore}/20.`;
  googleSitesQuizForm.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.disabled = true;
  });
  googleSitesQuizSubmit.disabled = true;
}

googleSitesCertificateName.addEventListener("input", renderGoogleSitesProgress);
downloadGoogleSitesCertificate.addEventListener("click", () => {
  const learnerName = googleSitesCertificateName.value.trim();
  const certificateUnlocked =
    completedGoogleSitesProjects.size === googleSitesProjectCards.length && googleSitesQuizPassed;
  if (!learnerName || !certificateUnlocked) {
    googleSitesCertificateName.focus();
    return;
  }

  const certificate = new Blob(
    [createGoogleSitesCertificateSvg(learnerName, googleSitesCertificateDate.textContent)],
    { type: "image/svg+xml;charset=utf-8" }
  );
  const downloadUrl = URL.createObjectURL(certificate);
  const link = document.createElement("a");
  const safeName = learnerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.href = downloadUrl;
  link.download = `tinydevstudio-web-master-${safeName || "learner"}.svg`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  googleSitesCertificateStatus.textContent =
    "Certificate downloaded! Celebrate your websites and quiz success.";
});

function createGoogleSitesCertificateSvg(learnerName, awardDate) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-labelledby="certificateTitle certificateDescription">
  <title id="certificateTitle">Web Master Certificate for ${escapeXml(learnerName)}</title>
  <desc id="certificateDescription">Awarded for learning to plan accessible websites with clear navigation, organized content, and responsible sharing.</desc>
  <defs>
    <linearGradient id="sitesCertificateBackground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#48dce1" />
      <stop offset="0.52" stop-color="#7787ff" />
      <stop offset="1" stop-color="#ff4d9d" />
    </linearGradient>
  </defs>
  <rect width="1200" height="850" rx="72" fill="url(#sitesCertificateBackground)" />
  <rect x="28" y="28" width="1144" height="794" rx="48" fill="#fff9ed" stroke="#ffd166" stroke-width="12" />
  <text x="600" y="105" text-anchor="middle" fill="#282342" font-family="Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="4">BUILDWITHZAYN · GOOGLE SITES</text>
  <circle cx="600" cy="235" r="72" fill="#8b4dff" stroke="#ffd166" stroke-width="12" />
  <path d="M600 187 L613 220 L648 222 L621 244 L630 279 L600 259 L570 279 L579 244 L552 222 L587 220 Z" fill="#ffe797" />
  <text x="600" y="365" text-anchor="middle" fill="#a33c8a" font-family="Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="5">CERTIFICATE OF ACHIEVEMENT</text>
  <text x="600" y="430" text-anchor="middle" fill="#353079" font-family="Arial, sans-serif" font-size="58" font-weight="800">WEB MASTER</text>
  <text x="600" y="485" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="24">AWARDED TO</text>
  <text x="600" y="550" text-anchor="middle" fill="#a32d91" font-family="Arial, sans-serif" font-size="48" font-weight="700">${escapeXml(learnerName)}</text>
  <text x="600" y="625" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="22">For learning to plan accessible websites with</text>
  <text x="600" y="660" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="22">clear navigation and organized content.</text>
  <text x="600" y="750" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="22">${escapeXml(awardDate)}</text>
</svg>`;
}

renderGoogleSitesProgress();

const koduGameCards = Array.from(
  document.querySelectorAll(".kodu-game[data-kodu-game]")
);
const koduGameProgress = document.getElementById("koduGameProgress");
const koduQuizStatus = document.getElementById("koduQuizStatus");
const koduQuizToggle = document.getElementById("koduQuizToggle");
const koduQuizForm = document.getElementById("koduQuiz");
const koduQuizSubmit = koduQuizForm.querySelector('button[type="submit"]');
const koduQuizResult = koduQuizForm.querySelector("[data-quiz-result]");
const koduCertificateInstructions = document.getElementById("koduCertificateInstructions");
const koduCertificateName = document.getElementById("koduCertificateName");
const koduCertificateRecipient = document.getElementById("koduCertificateRecipient");
const koduCertificateDate = document.getElementById("koduCertificateDate");
const koduCertificateStatus = document.getElementById("koduCertificateStatus");
const koduCertificatePreview = document.getElementById("koduCertificatePreview");
const downloadKoduCertificate = document.getElementById("downloadKoduCertificate");
const koduGameStorageKey = "buildwithzayn-kodu-games-v1";
const koduQuizScoreStorageKey = "buildwithzayn-kodu-quiz-score-v1";
const completedKoduGames = new Set();
let koduQuizScore = 0;
let koduQuizPassed = false;

try {
  const savedGames = JSON.parse(localStorage.getItem(koduGameStorageKey) || "[]");
  if (Array.isArray(savedGames)) {
    savedGames.forEach((gameId) => {
      if (Number.isInteger(gameId) && gameId >= 1 && gameId <= koduGameCards.length) {
        completedKoduGames.add(gameId);
      }
    });
  } else {
    console.error("Saved Kodu game progress has an invalid format.");
  }
} catch (error) {
  console.error("Could not read saved Kodu game progress.", error);
}

try {
  const savedScore = Number(localStorage.getItem(koduQuizScoreStorageKey));
  if (Number.isInteger(savedScore) && savedScore >= 16 && savedScore <= koduQuestions.length) {
    koduQuizScore = savedScore;
    koduQuizPassed = true;
  } else if (localStorage.getItem(koduQuizScoreStorageKey) !== null) {
    console.error("Saved Kodu quiz score is invalid.");
  }
} catch (error) {
  console.error("Could not read saved Kodu quiz progress.", error);
}

buildQuizQuestions(koduQuizForm, koduQuizSubmit, koduQuestions, "kodu");

koduGameCards.forEach((game) => {
  const gameId = Number(game.dataset.koduGame);
  const doneButton = game.querySelector("[data-kodu-done]");

  doneButton.addEventListener("click", () => {
    if (completedKoduGames.has(gameId)) {
      completedKoduGames.delete(gameId);
    } else {
      completedKoduGames.add(gameId);
    }

    try {
      localStorage.setItem(
        koduGameStorageKey,
        JSON.stringify([...completedKoduGames].sort((a, b) => a - b))
      );
    } catch (error) {
      console.error("Could not save Kodu game progress.", error);
    }

    renderKoduProgress();
  });
});

function renderKoduProgress() {
  const completedCount = completedKoduGames.size;
  const allGamesDone = completedCount === koduGameCards.length;
  const certificateUnlocked = allGamesDone && koduQuizPassed;
  const learnerName = koduCertificateName.value.trim();
  koduCertificatePreview.dataset.awardActivity = "kodu";
  koduCertificatePreview.dataset.awardTier = certificateUnlocked
    ? "master"
    : completedCount >= 8
      ? "gold"
      : completedCount >= 5
        ? "silver"
        : "bronze";

  koduGameProgress.textContent =
    `${completedCount} of ${koduGameCards.length} games marked done.`;
  koduGameCards.forEach((game) => {
    const gameId = Number(game.dataset.koduGame);
    const done = completedKoduGames.has(gameId);
    const button = game.querySelector("[data-kodu-done]");
    button.setAttribute("aria-pressed", String(done));
    button.textContent = done ? "Marked done · undo" : "Mark as done";
  });

  koduQuizToggle.disabled = !allGamesDone || koduQuizPassed;
  koduQuizToggle.textContent = koduQuizPassed
    ? `Quiz passed · ${koduQuizScore}/20`
    : allGamesDone
      ? koduQuizForm.hidden
        ? "Take Kodu quiz"
        : "Hide Kodu quiz"
      : "Mark all 10 games done to unlock the quiz";
  koduQuizStatus.textContent = koduQuizPassed
    ? `Quiz passed with ${koduQuizScore}/20. Your Game Master Certificate is unlocked.`
    : allGamesDone
      ? "All ten games are done. Score at least 16/20 to pass the quiz."
      : `Mark ${koduGameCards.length - completedCount} more game${koduGameCards.length - completedCount === 1 ? "" : "s"} done to unlock the quiz.`;

  koduCertificateInstructions.textContent = certificateUnlocked
    ? "Your Game Master Certificate is unlocked. Add your name to download it."
    : "Complete all ten games and score at least 16/20 on the quiz to unlock your certificate.";
  koduCertificateRecipient.textContent = learnerName || "Your name";
  koduCertificateDate.textContent = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  koduCertificatePreview.setAttribute(
    "aria-label",
    certificateUnlocked
      ? "Game Master Certificate preview"
      : "Locked Game Master Certificate preview"
  );
  downloadKoduCertificate.disabled = !certificateUnlocked || !learnerName;
  koduCertificateStatus.textContent = !allGamesDone
    ? `${completedCount} of 10 games done. Complete all ten games and pass the quiz to unlock your certificate.`
    : !koduQuizPassed
      ? "All ten games are done. Score at least 16/20 on the quiz to unlock the certificate."
      : learnerName
        ? "Your personalized Game Master Certificate is ready to download."
        : "Quiz passed! Enter your name to enable the download.";
}

koduQuizToggle.addEventListener("click", () => {
  koduQuizForm.hidden = !koduQuizForm.hidden;
  koduQuizToggle.setAttribute("aria-expanded", String(!koduQuizForm.hidden));
  renderKoduProgress();

  if (!koduQuizForm.hidden) {
    const heading = koduQuizForm.querySelector(".quiz-heading");
    heading.tabIndex = -1;
    heading.focus();
  }
});

koduQuizForm.addEventListener("change", (event) => {
  const question = event.target.closest(".quiz-question");
  if (!question || koduQuizPassed) return;

  question.classList.remove("is-unanswered", "is-correct", "is-incorrect");
  question.removeAttribute("aria-invalid");
  question.querySelector(".question-feedback").textContent = "";
});

koduQuizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (koduQuizPassed) return;

  const questions = Array.from(koduQuizForm.querySelectorAll(".quiz-question"));
  const unanswered = questions.filter(
    (question) => !question.querySelector('input[type="radio"]:checked')
  );
  questions.forEach((question) => {
    question.classList.remove("is-correct", "is-incorrect", "is-unanswered");
    question.removeAttribute("aria-invalid");
    question.querySelector(".question-feedback").textContent = "";
  });

  if (unanswered.length > 0) {
    unanswered.forEach((question) => {
      question.classList.add("is-unanswered");
      question.setAttribute("aria-invalid", "true");
      question.querySelector(".question-feedback").textContent =
        "Choose an answer before checking the quiz.";
    });
    koduQuizResult.textContent = "Answer all 20 questions before checking your score.";
    unanswered[0].querySelector('input[type="radio"]').focus();
    return;
  }

  let score = 0;
  questions.forEach((question) => {
    const selected = question.querySelector('input[type="radio"]:checked');
    const isCorrect = selected.value === question.dataset.answer;
    if (isCorrect) score += 1;

    question.classList.add(isCorrect ? "is-correct" : "is-incorrect");
    question.querySelector(".question-feedback").textContent =
      `${isCorrect ? "Correct." : "Not quite."} ${question.dataset.explanation}`;
  });

  if (score >= 16) {
    koduQuizPassed = true;
    koduQuizScore = score;
    questions.forEach((question) => {
      question.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
      });
    });
    koduQuizSubmit.disabled = true;
    try {
      localStorage.setItem(koduQuizScoreStorageKey, String(score));
    } catch (error) {
      console.error("Could not save Kodu quiz progress.", error);
    }
    koduQuizResult.textContent =
      `You passed with ${score}/20. Your Game Master Certificate is unlocked below.`;
  } else {
    koduQuizResult.textContent =
      `You scored ${score}/20. You need at least 16/20 to pass; review the feedback and try again.`;
  }

  renderKoduProgress();
});

if (koduQuizPassed) {
  koduQuizForm.dataset.passed = "true";
  koduQuizResult.textContent = `Saved passing score: ${koduQuizScore}/20.`;
  koduQuizForm.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.disabled = true;
  });
  koduQuizSubmit.disabled = true;
}

koduCertificateName.addEventListener("input", renderKoduProgress);
downloadKoduCertificate.addEventListener("click", () => {
  const learnerName = koduCertificateName.value.trim();
  const certificateUnlocked =
    completedKoduGames.size === koduGameCards.length && koduQuizPassed;
  if (!learnerName || !certificateUnlocked) {
    koduCertificateName.focus();
    return;
  }

  const certificate = new Blob(
    [createKoduCertificateSvg(learnerName, koduCertificateDate.textContent)],
    { type: "image/svg+xml;charset=utf-8" }
  );
  const downloadUrl = URL.createObjectURL(certificate);
  const link = document.createElement("a");
  const safeName = learnerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.href = downloadUrl;
  link.download = `tinydevstudio-game-master-${safeName || "learner"}.svg`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  koduCertificateStatus.textContent =
    "Certificate downloaded! Celebrate your game design skills and quiz success.";
});

function createKoduCertificateSvg(learnerName, awardDate) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-labelledby="certificateTitle certificateDescription">
  <title id="certificateTitle">Game Master Certificate for ${escapeXml(learnerName)}</title>
  <desc id="certificateDescription">Awarded for learning to design clear game rules and goals, balance challenges, and test gameplay.</desc>
  <defs>
    <linearGradient id="gameMasterCertificateBackground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#48dce1" />
      <stop offset="0.52" stop-color="#7787ff" />
      <stop offset="1" stop-color="#ff4d9d" />
    </linearGradient>
  </defs>
  <rect width="1200" height="850" rx="72" fill="url(#gameMasterCertificateBackground)" />
  <rect x="28" y="28" width="1144" height="794" rx="48" fill="#fff9ed" stroke="#ffd166" stroke-width="12" />
  <text x="600" y="105" text-anchor="middle" fill="#282342" font-family="Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="4">BUILDWITHZAYN</text>
  <circle cx="600" cy="235" r="72" fill="#8b4dff" stroke="#ffd166" stroke-width="12" />
  <path d="M600 187 L613 220 L648 222 L621 244 L630 279 L600 259 L570 279 L579 244 L552 222 L587 220 Z" fill="#ffe797" />
  <text x="600" y="365" text-anchor="middle" fill="#a33c8a" font-family="Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="5">CERTIFICATE OF ACHIEVEMENT</text>
  <text x="600" y="430" text-anchor="middle" fill="#353079" font-family="Arial, sans-serif" font-size="58" font-weight="800">GAME MASTER</text>
  <text x="600" y="485" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="24">AWARDED TO</text>
  <text x="600" y="550" text-anchor="middle" fill="#a32d91" font-family="Arial, sans-serif" font-size="48" font-weight="700">${escapeXml(learnerName)}</text>
  <text x="600" y="625" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="22">For learning to design clear game rules,</text>
  <text x="600" y="660" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="22">balance goals, and test fair gameplay.</text>
  <text x="600" y="750" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="22">${escapeXml(awardDate)}</text>
</svg>`;
}

renderKoduProgress();

const scratchBadgeProgress = document.getElementById("scratchBadgeProgress");
const scratchBadgeHeading = document.getElementById("scratchBadgeHeading");
const scratchBadgeInstructions = document.getElementById("scratchBadgeInstructions");
const scratchBadgeName = document.getElementById("scratchBadgeName");
const scratchBadgeRecipient = document.getElementById("scratchBadgeRecipient");
const scratchBadgeDate = document.getElementById("scratchBadgeDate");
const scratchBadgeStatus = document.getElementById("scratchBadgeStatus");
const scratchBadgeLockNote = document.getElementById("scratchBadgeLockNote");
const scratchBadgePreview = document.querySelector(".junior-coder-badge");
const downloadScratchBadge = document.getElementById("downloadScratchBadge");
const scratchQuizProgressKey = "buildwithzayn-scratch-step-quizzes-v1";
let completedScratchSteps = [];

try {
  const savedSteps = JSON.parse(localStorage.getItem(scratchQuizProgressKey) || "[]");
  if (Array.isArray(savedSteps)) {
    completedScratchSteps = [...new Set(
      savedSteps.filter((step) => Number.isInteger(step) && step >= 1 && step <= 4)
    )];
  }
} catch (error) {
  console.error("Could not read saved Scratch quiz progress.", error);
}

function renderScratchBadge() {
  const completedCount = completedScratchSteps.length;
  const badgeUnlocked = completedCount === 4;
  const learnerName = scratchBadgeName.value.trim();
  scratchBadgePreview.dataset.awardActivity = "scratch";
  scratchBadgePreview.dataset.awardTier = completedCount === 4
    ? "master"
    : completedCount === 3
      ? "gold"
      : completedCount === 2
        ? "silver"
        : "bronze";
  scratchBadgeProgress.textContent = badgeUnlocked
    ? "All four Scratch steps complete"
    : `Badge locked · ${completedCount} of 4 steps complete`;
  scratchBadgeHeading.textContent = badgeUnlocked
    ? "Your Scratch badge is unlocked!"
    : "Unlock your Scratch Champion badge";
  scratchBadgeInstructions.textContent = badgeUnlocked
    ? "Add your name and download your badge to celebrate your coding skills."
    : "Complete all four step quizzes to unlock the download. You can add your name now and see your badge preview.";
  scratchBadgeRecipient.textContent = learnerName || "Your name";
  scratchBadgeDate.textContent = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  scratchBadgeLockNote.hidden = badgeUnlocked;
  scratchBadgePreview.setAttribute(
    "aria-label",
    badgeUnlocked
      ? "Scratch Champion and Junior Coder badge"
      : "Locked Scratch Champion and Junior Coder badge preview"
  );
  downloadScratchBadge.disabled = !badgeUnlocked || !learnerName;
  scratchBadgeStatus.textContent = badgeUnlocked
    ? learnerName
      ? "Your personalized badge is ready to download."
      : "Enter your name to enable the download."
    : `${completedCount} of 4 step quizzes complete. Complete ${4 - completedCount} more to unlock the download.`;
}

function escapeXml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&apos;",
  })[character]);
}

function createScratchBadgeSvg(learnerName, awardDate) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000" role="img" aria-labelledby="badgeTitle badgeDescription">
  <title id="badgeTitle">Scratch Champion badge for ${escapeXml(learnerName)}</title>
  <desc id="badgeDescription">Junior Coder Award for learning to use events, variables, and reusable blocks to make interactive projects.</desc>
  <defs>
    <linearGradient id="badgeBackground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff4d9d" />
      <stop offset="0.52" stop-color="#7787ff" />
      <stop offset="1" stop-color="#48dce1" />
    </linearGradient>
    <linearGradient id="badgeMedal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff4d9d" />
      <stop offset="0.55" stop-color="#8b4dff" />
      <stop offset="1" stop-color="#35cbd4" />
    </linearGradient>
  </defs>
  <rect width="1000" height="1000" rx="90" fill="url(#badgeBackground)" />
  <rect x="34" y="34" width="932" height="932" rx="64" fill="#fff9ed" stroke="#ffd166" stroke-width="14" />
  <text x="500" y="125" text-anchor="middle" fill="#282342" font-family="Arial, sans-serif" font-size="32" font-weight="700" letter-spacing="4">BUILDWITHZAYN</text>
  <path d="M390 295 L330 490 L440 455 L500 610 L560 455 L670 490 L610 295 Z" fill="#d94568" />
  <path d="M610 295 L670 490 L560 455 L500 610 L500 295 Z" fill="#3483c0" />
  <circle cx="500" cy="315" r="118" fill="url(#badgeMedal)" stroke="#ffd166" stroke-width="18" />
  <circle cx="500" cy="315" r="98" fill="none" stroke="#ffffff" stroke-opacity="0.58" stroke-width="5" />
  <path d="M500 236 L520 286 L574 289 L532 323 L546 376 L500 346 L454 376 L468 323 L426 289 L480 286 Z" fill="#ffe797" />
  <text x="500" y="500" text-anchor="middle" fill="#a33c8a" font-family="Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="5">JUNIOR CODER AWARD</text>
  <text x="500" y="575" text-anchor="middle" fill="#353079" font-family="Arial, sans-serif" font-size="62" font-weight="800">SCRATCH CHAMPION!</text>
  <text x="500" y="660" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="28">AWARDED TO</text>
  <text x="500" y="735" text-anchor="middle" fill="#a32d91" font-family="Arial, sans-serif" font-size="58" font-weight="700">${escapeXml(learnerName)}</text>
  <text x="500" y="810" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="22">For learning to build interactive projects</text>
  <text x="500" y="845" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="22">with events, variables, and reusable blocks.</text>
  <text x="500" y="915" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="23">${escapeXml(awardDate)}</text>
</svg>`;
}

scratchBadgeName.addEventListener("input", renderScratchBadge);
downloadScratchBadge.addEventListener("click", () => {
  const learnerName = scratchBadgeName.value.trim();
  if (!learnerName || completedScratchSteps.length !== 4) {
    scratchBadgeName.focus();
    return;
  }

  const awardDate = scratchBadgeDate.textContent;
  const badge = new Blob([createScratchBadgeSvg(learnerName, awardDate)], {
    type: "image/svg+xml;charset=utf-8",
  });
  const downloadUrl = URL.createObjectURL(badge);
  const link = document.createElement("a");
  const safeName = learnerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.href = downloadUrl;
  link.download = `tinydevstudio-scratch-champion-${safeName || "junior-coder"}.svg`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  scratchBadgeStatus.textContent = "Badge downloaded! Share your Scratch Champion award.";
});

renderScratchBadge();

document.querySelectorAll("[data-stage-quiz]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (form.dataset.completed === "true") return;

    const questions = Array.from(form.querySelectorAll(".quiz-question"));
    const unanswered = questions.filter(
      (question) => !question.querySelector('input[type="radio"]:checked')
    );
    const result = form.querySelector("[data-quiz-result]");

    if (unanswered.length > 0) {
      unanswered.forEach((question) => {
        question.classList.add("is-unanswered");
        question.setAttribute("aria-invalid", "true");
        question.querySelector(".question-feedback").textContent =
          "Choose an answer before checking the quiz.";
      });
      result.textContent = "Answer every question to see your score.";
      unanswered[0].querySelector('input[type="radio"]').focus();
      return;
    }

    let score = 0;
    questions.forEach((question) => {
      const selected = question.querySelector('input[type="radio"]:checked');
      const isCorrect = selected.value === question.dataset.answer;
      if (isCorrect) score += 1;

      question.classList.remove("is-unanswered");
      question.classList.add(isCorrect ? "is-correct" : "is-incorrect");
      question.removeAttribute("aria-invalid");
      question.querySelector(".question-feedback").textContent =
        `${isCorrect ? "Correct." : "Not quite."} ${question.dataset.explanation}`;
      question.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
      });
    });

    form.dataset.completed = "true";
    form.querySelector('button[type="submit"]').disabled = true;
    result.textContent =
      `You got ${score} out of ${questions.length}. Review the explanations above; this quiz is complete.`;

    const completedStep = Number(form.id.replace("quiz-step-", ""));
    if (Number.isInteger(completedStep) && !completedScratchSteps.includes(completedStep)) {
      completedScratchSteps.push(completedStep);
      try {
        localStorage.setItem(scratchQuizProgressKey, JSON.stringify(completedScratchSteps));
      } catch (error) {
        console.error("Could not save Scratch quiz progress.", error);
      }
    }
    renderScratchBadge();
    if (completedScratchSteps.length === 4) {
      result.textContent += " Your Scratch Champion badge is unlocked below.";
    }
  });
});
