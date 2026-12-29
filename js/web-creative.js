const projectCards = Array.from(document.querySelectorAll("[data-web-project]"));
const projectNav = document.getElementById("webProjectNav");
const projectProgress = document.getElementById("webProjectProgress");

const webToolNav = document.querySelector(".web-tool-nav");
const webToolPanels = {
  "web-tool-html-css": document.getElementById("web-html-css"),
  "web-tool-p5-paint": document.getElementById("web-p5-paint"),
  "web-tool-git-github": document.getElementById("web-git-github"),
};

if (webToolNav) {
  webToolNav.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => selectWebTool(button.id));
    button.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const buttons = Array.from(webToolNav.querySelectorAll("button"));
      const current = buttons.indexOf(button);
      let next = current;
      if (event.key === "ArrowLeft") next = (current - 1 + buttons.length) % buttons.length;
      if (event.key === "ArrowRight") next = (current + 1) % buttons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      selectWebTool(buttons[next].id);
      buttons[next].focus();
    });
  });
}

function selectWebTool(buttonId) {
  webToolNav.querySelectorAll("button").forEach((button) => {
    const selected = button.id === buttonId;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  Object.entries(webToolPanels).forEach(([id, panel]) => {
    panel.hidden = id !== buttonId;
  });
  const hashes = {
    "web-tool-html-css": "#html-css",
    "web-tool-p5-paint": "#p5-paint",
    "web-tool-git-github": "#git-github",
  };
  const isP5ActivityLink = buttonId === "web-tool-p5-paint"
    && /^#p5-activity-\d{2}$/.test(window.location.hash);
  history.replaceState(null, "", isP5ActivityLink ? window.location.hash : (hashes[buttonId] || "#html-css"));
}

const initialToolHash = window.location.hash;
if (initialToolHash === "#git-github") selectWebTool("web-tool-git-github");
else if (initialToolHash === "#html-css") selectWebTool("web-tool-html-css");
else if (initialToolHash === "#p5-paint" || /^#p5-activity-\d{2}$/.test(initialToolHash)) {
  selectWebTool("web-tool-p5-paint");
  webToolPanels["web-tool-p5-paint"].scrollIntoView();
}
else if (initialToolHash === "#p5-paint" || /^#p5-activity-\d{2}$/.test(initialToolHash)) {
  document.getElementById("web-p5-paint").scrollIntoView();
}

const gitActivities = [
    {
      title: "Create Hello World",
      label: "HELLO WORLD",
      goal: "Create a repository with a README, branch from main, make one edit, open a Pull Request, merge it, and delete the branch.",
      steps: ["Create hello-world with a README.", "Create readme-edits from main.", "Commit Add intro to README.", "Open and merge the Pull Request.", "Delete readme-edits and verify main."],
      check: "Look for green added lines, no accidental deletions, and a clear commit message.",
    },
    {
      title: "Safe Sandbox Branch",
      label: "BRANCH FIRST",
      goal: "Practice adding a single safe line on practice-note without changing main.",
      steps: ["Create practice-note.", "Add one fictional hobby line.", "Commit Add favorite hobby to README.", "Open a PR and review it.", "Merge and delete the branch."],
      check: "The diff should add one small line. main should remain unchanged until merge.",
    },
    {
      title: "Make Commit Messages",
      label: "CLEAR COMMITS",
      goal: "Use readable verb-plus-change messages for separate small edits.",
      steps: ["Edit alt text and commit Add cat photo alt text.", "Style a badge and commit Style reward badge border.", "Fix a title and commit Fix typo in title.", "Open one PR.", "Merge after reviewing the three commits."],
      check: "Avoid update or stuff. Every commit should describe one understandable change.",
    },
    {
      title: "Review a Diff",
      label: "SPOT THE DIFF",
      goal: "Find an accidental closing-tag deletion and leave a friendly review.",
      steps: ["Open the practice Pull Request.", "Open Files changed.", "Find the red closing-tag deletion.", "Leave a friendly comment.", "Approve only after the fix appears."],
      check: "Green lines add work; red lines should not remove needed HTML closing tags.",
    },
    {
      title: "Resolve a Merge Conflict",
      label: "SAFE CONFLICT",
      goal: "Resolve one harmless status.md conflict while keeping both ideas.",
      steps: ["Put ready to code on main.", "Change it to pizza break on mood-a.", "Change it to debugging on mood-b.", "Merge mood-a, then open mood-b PR.", "Resolve markers and keep both ideas."],
      check: "Remove <<<<<<<, =======, and >>>>>>> before the resolution commit.",
    },
    {
      title: "Link an Issue to a PR",
      label: "ISSUE TO PR",
      goal: "Complete a small Project 00 Issue and close it from a Pull Request.",
      steps: ["Open Issue 1 with three checkboxes.", "Create a project branch.", "Complete the three edits.", "Add Closes #1 to the PR.", "Merge and verify the Issue closes."],
      check: "The PR description must contain the real Issue number and intended files only.",
    },
    {
      title: "Use a Starter Repository",
      label: "PR TEMPLATE",
      goal: "Use web-projects-template and the checklist from the supplied layout.",
      steps: ["Add README.md and index.html.", "Add projects 00–10 folders.", "Add .github/PULL_REQUEST_TEMPLATE.md.", "Complete privacy and diff checkboxes.", "Link project pages from the hub."],
      check: "No private details or accidental deletions should appear in the starter repo.",
    },
    {
      title: "Publish HTML/CSS",
      label: "GITHUB PAGES",
      goal: "Deploy an HTML/CSS project and test the live page.",
      steps: ["Name the main page index.html.", "Use relative styles.css and image paths.", "Open Settings → Pages.", "Choose main and / (root).", "Save, wait, open the URL, and test links."],
      check: "The live page needs to load CSS, images, and every link before sharing.",
    },
    {
      title: "Use the Every-Time Flow",
      label: "FLOW CHECKLIST",
      goal: "Repeat the complete browser-first flow while checking safety at every step.",
      steps: ["Confirm you are on a named branch.", "Use fictional information and safe images.", "Write a clear commit message.", "Inspect the green/red diff.", "Link an Issue, merge, verify main, and delete the branch."],
      check: "Stop before merging if private data or an accidental deletion is present.",
    },
    {
      title: "Contribute to the Class Gallery",
      label: "CLASS GALLERY",
      goal: "Fork the shared repository and open one small cross-repository Pull Request.",
      steps: ["Fork the class gallery.", "Create a branch in your fork.", "Add students/<nickname>.md only.", "Open a PR to the class main repository.", "Answer one review comment kindly."],
      check: "The cross-repo diff should contain one public-safe Markdown file only.",
    },
];

const gitPracticeTasks = [
  { kind: "repo", prompt: "Create a repository called hello-world and add a README before doing any commits." },
  { kind: "branch", prompt: "Create a branch called practice-note before making a change to the published main branch." },
  { prompt: "Choose the clearest commit message for adding cat image alt text.", options: ["Add cat image alt text", "update", "stuff"], answer: 0 },
  { prompt: "The diff removed a needed </p> tag. What should you do?", options: ["Request a fix before approving", "Approve immediately", "Hide the red line"], answer: 0 },
  { prompt: "What should a resolved conflict file contain?", options: ["Both ideas and no conflict markers", "<<<<<<< and ======= markers", "Only one idea without checking"], answer: 0 },
  { prompt: "Which PR description links the work to Issue 1?", options: ["Closes #1", "maybe issue", "Issue later"], answer: 0 },
  { prompt: "Where does a Pull Request template belong?", options: [".github/PULL_REQUEST_TEMPLATE.md", "images/template.png", "main/README.css"], answer: 0 },
  { kind: "publish", prompt: "Choose a project, confirm each publishing check, then publish its website in the Pages tab." },
  { prompt: "What should you do before merging?", options: ["Review the diff and privacy checklist", "Skip the diff", "Add private information"], answer: 0 },
  { prompt: "What belongs in a class gallery contribution?", options: ["One isolated file with a nickname", "A real address and schedule", "Every student's private data"], answer: 0 },
];

  const gitCompletedStorageKey = "buildwithzayn-integrated-git-activities-v2";
  const gitPublishedStorageKey = "buildwithzayn-integrated-git-published-v1";
  const gitIntegratedCompleted = new Set();
  const gitSimulationPassedSet = new Set();
  const gitLevelQuizPassedSet = new Set();
  const gitPublishedProjects = new Set();
  const availablePublishedProjects = new Set(
    Array.from(document.querySelectorAll("#gitProjectPublishSelect option"), (option) => option.value),
  );
  let activeGitActivity = 0;
  let gitIntegratedQuizPassed = false;
  let gitIntegratedQuizScore = 0;

  try {
    const savedActivities = JSON.parse(localStorage.getItem(gitCompletedStorageKey) || "[]");
    const savedSimulation = JSON.parse(localStorage.getItem("buildwithzayn-git-simulation-tasks-v1") || "[]");
    const savedPublished = JSON.parse(localStorage.getItem(gitPublishedStorageKey) || "[]");
    if (Array.isArray(savedActivities)) {
      savedActivities.forEach((id) => {
        if (Number.isInteger(id) && id >= 0 && id < gitActivities.length) gitIntegratedCompleted.add(id);
      });
    }
    if (Array.isArray(savedPublished)) {
      savedPublished.forEach((projectId) => {
        if (availablePublishedProjects.has(projectId)) gitPublishedProjects.add(projectId);
      });
    }
    if (Array.isArray(savedSimulation)) {
      savedSimulation.forEach((id) => {
        if (Number.isInteger(id) && id >= 0 && id < gitPracticeTasks.length) gitSimulationPassedSet.add(id);
      });
    }
  } catch (error) {
    console.error("Could not load integrated Git & GitHub progress.", error);
  }

  const gitActivityNav = document.getElementById("gitActivityNav");
  const gitLearningProgress = document.getElementById("gitLearningProgress");
  const gitActivityIndex = document.getElementById("gitActivityIndex");
  const gitSimulatorTitle = document.getElementById("gitSimulatorTitle");
  const gitActivityGoal = document.getElementById("gitActivityGoal");
  const gitActivitySteps = document.getElementById("gitActivitySteps");
  const gitActivityCheck = document.getElementById("gitActivityCheck");
  const gitPreviousActivity = document.getElementById("gitPreviousActivity");
  const gitNextActivity = document.getElementById("gitNextActivity");
  const gitActivityDone = document.getElementById("gitActivityDone");
  const gitPracticeTaskPrompt = document.getElementById("gitPracticeTaskPrompt");
  const gitPracticeTaskChoice = document.getElementById("gitPracticeTaskChoice");
  const gitPracticeTaskCheck = document.getElementById("gitPracticeTaskCheck");
  const gitPracticeTaskStatus = document.getElementById("gitPracticeTaskStatus");
  const gitPracticeTaskTitle = document.getElementById("gitPracticeTaskTitle");

  function renderGitActivities() {
    if (!gitActivityNav) return;
    gitActivityNav.replaceChildren();
    gitActivities.forEach((activity, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.classList.toggle("is-active", index === activeGitActivity);
      button.classList.toggle("is-done", gitIntegratedCompleted.has(index));
      button.disabled = index > 0 && !gitIntegratedCompleted.has(index - 1);
      button.innerHTML = `<span>${gitIntegratedCompleted.has(index) ? "✓" : String(index + 1).padStart(2, "0")}</span><b>${activity.title}</b>`;
      button.addEventListener("click", () => selectGitActivity(index));
      gitActivityNav.append(button);
    });
    const finishedLevels = gitIntegratedCompleted.size;
    gitLearningProgress.textContent = `${finishedLevels} of ${gitActivities.length} levels complete · ${gitSimulationPassedSet.size} simulation tasks · ${gitLevelQuizPassedSet.size} quizzes passed`;
    document.getElementById("gitLearningProgressBar").value = finishedLevels;
    renderIntegratedCertificateStatus();
  }

  function activateGitView(viewName) {
    document.querySelectorAll("[data-git-view]").forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.gitView === viewName);
    });
    document.querySelectorAll(".git-sim-view").forEach((view) => { view.hidden = true; });
    const viewId = viewName === "repo"
      ? "gitRepoView"
      : viewName === "branch"
        ? "gitBranchView"
        : viewName === "diff"
          ? "gitDiffView"
          : "gitPagesView";
    const view = document.getElementById(viewId);
    if (view) view.hidden = false;
  }

  function renderGitPracticeTask(index) {
    const task = gitPracticeTasks[index];
    gitPracticeTaskPrompt.textContent = task.prompt;
    gitPracticeTaskStatus.textContent = gitSimulationPassedSet.has(index)
      ? "Simulation step complete."
      : task.kind === "repo"
        ? "Create hello-world with a README in the Repository tab."
        : task.kind === "branch"
          ? "Create practice-note in the Branch & commit tab."
        : task.kind === "publish"
          ? "Publish a website in the Pages tab to complete this step."
          : "Choose the best action and check your answer.";
    gitPracticeTaskChoice.replaceChildren();
    gitPracticeTaskChoice.hidden = !task.options;
    gitPracticeTaskCheck.hidden = !task.options;
    gitPracticeTaskChoice.disabled = gitSimulationPassedSet.has(index);
    gitPracticeTaskCheck.disabled = gitSimulationPassedSet.has(index);
    if (task.options) {
      task.options.forEach((option, optionIndex) => {
        const element = document.createElement("option");
        element.value = String(optionIndex);
        element.textContent = option;
        gitPracticeTaskChoice.append(element);
      });
    }
    if (task.kind === "repo") activateGitView("repo");
    else if (task.kind === "publish") activateGitView("pages");
    else activateGitView("branch");
  }

  function saveGitSimulationProgress() {
    try {
      localStorage.setItem("buildwithzayn-git-simulation-tasks-v1", JSON.stringify([...gitSimulationPassedSet].sort((a, b) => a - b)));
    } catch (error) {
      console.error("Could not save Git simulation progress.", error);
    }
  }

  const gitLevelQuizTitles = [
    ["Hello World repository", "README", "readme-edits", "Pull Request", "main"],
    ["Safe sandbox branch", "practice-note", "fictional line", "small diff", "delete branch"],
    ["Clear commit messages", "verb", "one change", "specific commit", "three commits"],
    ["Review a diff", "green line", "red line", "closing tag", "review comment"],
    ["Merge conflict", "status.md", "mood-a", "mood-b", "conflict markers"],
    ["Issue to PR", "Issue", "Closes", "checkboxes", "merged PR"],
    ["Starter repository", "README.md", "projects 00–10", "PR template", "relative paths"],
    ["GitHub Pages", "index.html", "main", "root folder", "live URL"],
    ["Every-time flow", "named branch", "safety check", "diff", "delete branch"],
    ["Class gallery", "fork", "nickname file", "cross-repo PR", "review response"],
  ];

  const gitLevelQuizToggle = document.getElementById("gitLevelQuizToggle");
  const gitLevelQuizForm = document.getElementById("gitLevelQuizForm");
  const gitLevelQuizSubmit = document.getElementById("gitLevelQuizSubmit");
  const gitLevelQuizResult = document.getElementById("gitLevelQuizResult");
  const gitLevelQuizTitle = document.getElementById("gitLevelQuizTitle");
  let builtGitLevelQuizIndex = -1;

  function buildGitLevelQuiz(index) {
    if (builtGitLevelQuizIndex === index) return;
    builtGitLevelQuizIndex = index;
    const [topic, term2, term3, term4, term5] = gitLevelQuizTitles[index];
    const firstFive = [
      [`What is the first goal of ${topic}?`, [gitLevelQuizTitles[index][0], "Delete private files", "Edit no files"], 0, `The lesson begins with ${topic}.`],
      [`Which term belongs with ${topic}: ${term2}?`, [term2, "A real password", "A payment field"], 0, `${term2} is the safe concept used in this level.`],
      [`Which choice is part of ${topic}?`, [term3, "Publishing a private address", "Using the terminal only"], 0, `${term3} is the correct browser-first step.`],
      [`What should you verify in ${topic}?`, [term4, "A private school schedule", "An API secret"], 0, `${term4} is a verifiable part of the activity.`],
      [`Which final check fits ${topic}?`, [term5, "A real address", "An unknown API key"], 0, `${term5} is the safe review or completion check.`],
    ];
    const extras = [
      ["What should happen before a public repository is shared?", ["Review privacy", "Add a real address", "Add an API secret"], 0, "Public sharing requires a privacy review."],
      ["Which commit message is clearest?", ["Add hobby paragraph to README", "update", "stuff"], 0, "A verb plus a changed item explains the commit."],
      ["Why should the diff be checked?", ["To see intended additions and deletions", "To hide private data", "To skip testing"], 0, "A diff makes changes visible before merging."],
      ["What should a child never put in a public repo?", ["A phone number or secret", "A fictional pet name", "A small README heading"], 0, "Private contact details and secrets stay off public repos."],
      ["What is main best used for?", ["Published, reviewed work", "Every unfinished experiment", "Private passwords"], 0, "main is the published branch."],
      ["When should a branch be created?", ["Before a separate edit", "After a merge conflict appears", "Only after deleting main"], 0, "Create a branch before making the edit."],
      ["What does a small diff help with?", ["Spotting mistakes quickly", "Hiding changes", "Adding private details"], 0, "Small diffs are easier to review."],
      ["What makes a Pull Request useful?", ["It proposes and explains a merge", "It deletes every branch", "It hides review comments"], 0, "A Pull Request gives others a place to review changes."],
      ["What should a review comment contain?", ["A clear, friendly fix", "A private routine", "An insult"], 0, "Kind, specific review comments help the author."],
      ["Which merge action is safest?", ["Resolve and verify all changes", "Delete the README", "Keep conflict markers"], 0, "Resolve conflicts completely and verify the result."],
      ["Which Pages file should be lowercase?", ["index.html", "Index.HTML", "home.txt"], 0, "Use the lowercase index.html name."],
      ["Which asset link is relative?", ["styles.css", "/styles.css", "C:\\project\\styles.css"], 0, "Relative paths keep repository projects portable."],
      ["What should be tested after publishing?", ["CSS, images, and links", "Private account data", "The API secret"], 0, "Test all public website resources after publishing."],
      ["What should close an Issue from a PR?", ["A Closes keyword with the Issue number", "A private email", "A vague commit"], 0, "Use Closes #number to link merge work to the Issue."],
      ["How should a cross-repository contribution be organized?", ["One small isolated file", "Every private detail", "Several unrelated folders"], 0, "Small, isolated contributions are easier to review."],
    ];
    const questions = [...firstFive, ...extras];

    gitLevelQuizTitle.textContent = `${topic} · 20-question quiz`;
    gitLevelQuizResult.textContent = "";
    gitLevelQuizForm.hidden = true;
    gitLevelQuizToggle.setAttribute("aria-expanded", "false");
    gitLevelQuizToggle.textContent = gitLevelQuizPassedSet.has(index)
      ? "Quiz passed · view answers"
      : "Take level quiz";
    gitLevelQuizForm.querySelectorAll("fieldset").forEach((field) => field.remove());

    questions.forEach((question, questionIndex) => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "quiz-question";
      fieldset.dataset.answer = String(question[2]);
      fieldset.dataset.explanation = question[3];
      const legend = document.createElement("legend");
      legend.textContent = `${questionIndex + 1}. ${question[0]}`;
      fieldset.append(legend);
      question[1].forEach((choice, choiceIndex) => {
        const input = document.createElement("input");
        const inputId = `git-level-${index}-q-${questionIndex + 1}-c-${choiceIndex + 1}`;
        input.type = "radio";
        input.name = `git-level-${index}-q-${questionIndex + 1}`;
        input.id = inputId;
        input.value = String(choiceIndex);
        if (gitLevelQuizPassedSet.has(index)) input.disabled = true;
        const label = document.createElement("label");
        label.htmlFor = inputId;
        label.append(input, document.createTextNode(choice));
        fieldset.append(label);
      });
      const feedback = document.createElement("p");
      feedback.className = "question-feedback";
      fieldset.append(feedback);
      gitLevelQuizForm.insertBefore(fieldset, gitLevelQuizSubmit);
    });

    gitLevelQuizSubmit.disabled = gitLevelQuizPassedSet.has(index);
  }

  gitLevelQuizToggle.addEventListener("click", () => {
    gitLevelQuizForm.hidden = !gitLevelQuizForm.hidden;
    gitLevelQuizToggle.setAttribute("aria-expanded", String(!gitLevelQuizForm.hidden));
  });

  gitLevelQuizForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (gitLevelQuizPassedSet.has(activeGitActivity)) return;
    const fields = Array.from(gitLevelQuizForm.querySelectorAll(".quiz-question"));
    const unanswered = fields.filter((field) => !field.querySelector('input[type="radio"]:checked'));
    if (unanswered.length) {
      gitLevelQuizResult.textContent = "Answer all 20 questions before checking your score.";
      unanswered[0].querySelector('input[type="radio"]').focus();
      return;
    }
    let score = 0;
    fields.forEach((field) => {
      const selected = field.querySelector('input[type="radio"]:checked');
      const correct = selected.value === field.dataset.answer;
      if (correct) score += 1;
      field.classList.add(correct ? "is-correct" : "is-incorrect");
      field.querySelector(".question-feedback").textContent =
        `${correct ? "Correct." : "Not quite."} ${field.dataset.explanation}`;
    });
    if (score >= 16) {
      gitLevelQuizPassedSet.add(activeGitActivity);
      try {
        localStorage.setItem(gitLevelQuizStorageKey, JSON.stringify([...gitLevelQuizPassedSet]));
      } catch (error) {
        console.error("Could not save Git level quiz progress.", error);
      }
      fields.forEach((field) => field.querySelectorAll("input").forEach((input) => { input.disabled = true; }));
      gitLevelQuizSubmit.disabled = true;
      gitLevelQuizToggle.textContent = "Quiz passed · view answers";
      gitLevelQuizResult.textContent = `Quiz passed: ${score}/20. Complete the simulation step too, then mark the activity done.`;
      gitActivityCheck.textContent = "Quiz passed. Complete the simulation check, then mark the activity done.";
      selectGitActivity(activeGitActivity);
    } else {
      gitLevelQuizResult.textContent = `You scored ${score}/20. You need at least 16/20 to pass.`;
    }
  });

  function selectGitActivity(index) {
    if (index > 0 && !gitIntegratedCompleted.has(index - 1)) return;
    activeGitActivity = index;
    const activity = gitActivities[index];
    gitActivityIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${activity.label}`;
    gitSimulatorTitle.textContent = activity.title;
    gitActivityGoal.textContent = activity.goal;
    gitActivitySteps.replaceChildren();
    activity.steps.forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      gitActivitySteps.append(item);
    });
    gitActivityCheck.textContent = activity.check;
    gitActivityDone.setAttribute("aria-pressed", String(gitIntegratedCompleted.has(index)));
    gitActivityDone.textContent = gitIntegratedCompleted.has(index) ? "Activity done · undo" : "Mark activity done";
    gitActivityDone.disabled = gitIntegratedCompleted.has(index)
      ? false
      : !gitSimulationPassedSet.has(index) || !gitLevelQuizPassedSet.has(index);
    gitPreviousActivity.disabled = index === 0;
    gitNextActivity.disabled = index === gitActivities.length - 1;
    buildGitLevelQuiz(index);
    renderGitPracticeTask(index);
    renderGitActivities();
  }

    gitActivityDone.addEventListener("click", () => {
      if (gitIntegratedCompleted.has(activeGitActivity)) {
        gitIntegratedCompleted.delete(activeGitActivity);
        for (let index = activeGitActivity + 1; index < gitActivities.length; index += 1) {
          gitIntegratedCompleted.delete(index);
        }
      } else if (!gitSimulationPassedSet.has(activeGitActivity)) {
        gitPracticeTaskStatus.textContent = "Finish this level's simulation task first.";
        const taskKind = gitPracticeTasks[activeGitActivity].kind;
        if (taskKind === "repo") {
          activateGitView("repo");
          gitRepoName.focus();
        } else if (taskKind === "branch") {
          activateGitView("branch");
          document.getElementById("gitCreateBranchButton").focus();
        } else if (taskKind === "publish") {
          activateGitView("pages");
          document.getElementById("gitProjectPublishSelect").focus();
        } else {
          gitPracticeTaskCheck.focus();
        }
        return;
      } else if (!gitLevelQuizPassedSet.has(activeGitActivity)) {
        gitLevelQuizToggle.scrollIntoView({ block: "center", behavior: "smooth" });
        gitLevelQuizToggle.focus();
        gitActivityCheck.textContent = "Pass this level's quiz before marking it complete.";
        return;
      } else {
        gitIntegratedCompleted.add(activeGitActivity);
      }
      try {
        localStorage.setItem(gitCompletedStorageKey, JSON.stringify([...gitIntegratedCompleted].sort((a, b) => a - b)));
      } catch (error) {
        console.error("Could not save integrated Git & GitHub activity progress.", error);
      }
      selectGitActivity(activeGitActivity);
    });

    gitPreviousActivity.addEventListener("click", () => selectGitActivity(Math.max(0, activeGitActivity - 1)));
    gitNextActivity.addEventListener("click", () => {
      if (!gitIntegratedCompleted.has(activeGitActivity)) {
        gitActivityDone.focus();
        return;
      }
      selectGitActivity(Math.min(gitActivities.length - 1, activeGitActivity + 1));
    });

    document.querySelectorAll("[data-git-view]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-git-view]").forEach((tab) => tab.classList.toggle("is-active", tab === button));
        document.querySelectorAll(".git-sim-view").forEach((view) => { view.hidden = true; });
        const viewId = button.dataset.gitView === "repo"
          ? "gitRepoView"
          : button.dataset.gitView === "branch"
            ? "gitBranchView"
            : button.dataset.gitView === "diff"
              ? "gitDiffView"
              : "gitPagesView";
        document.getElementById(viewId).hidden = false;
      });
    });

    const gitBranchSelect = document.getElementById("gitBranchSelect");
    const gitBranchBadge = document.getElementById("gitBranchBadge");
    const gitCommitMessage = document.getElementById("gitCommitMessage");
    const gitCommitLine = document.getElementById("gitCommitLine");
    const gitCommitStatus = document.getElementById("gitCommitStatus");

    const gitRepoName = document.getElementById("gitRepoName");
    const gitAddReadme = document.getElementById("gitAddReadme");
    const gitPrivateDetailsCheck = document.getElementById("gitPrivateDetailsCheck");
    const gitCreateRepoButton = document.getElementById("gitCreateRepoButton");
    const gitRepoStatus = document.getElementById("gitRepoStatus");
    const gitBranchStatus = document.getElementById("gitBranchStatus");
    const helloWorldRepoStorageKey = "buildwithzayn-hello-world-repo-v1";
    const gitLevelQuizStorageKey = "buildwithzayn-git-level-quizzes-v1";
    const gitCreatedBranches = new Set();
    const gitCreatedBranchesStorageKey = "buildwithzayn-git-created-branches-v1";
    let helloWorldRepoCreated = false;

    try {
      const savedLevelQuizzes = JSON.parse(localStorage.getItem(gitLevelQuizStorageKey) || "[]");
      if (Array.isArray(savedLevelQuizzes)) {
        savedLevelQuizzes.forEach((id) => {
          if (Number.isInteger(id) && id >= 0 && id < gitActivities.length) gitLevelQuizPassedSet.add(id);
        });
      }
    } catch (error) {
      console.error("Could not load Git activity quiz progress.", error);
    }

    try {
      helloWorldRepoCreated = localStorage.getItem(helloWorldRepoStorageKey) !== null;
    } catch (error) {
      console.error("Could not load Hello World repository progress.", error);
    }

    try {
      const savedBranches = JSON.parse(localStorage.getItem(gitCreatedBranchesStorageKey) || "[]");
      if (Array.isArray(savedBranches)) savedBranches.forEach((branch) => gitCreatedBranches.add(branch));
    } catch (error) {
      console.error("Could not load Git branch progress.", error);
    }

    for (let index = 0; index < gitActivities.length; index += 1) {
      if (!gitSimulationPassedSet.has(index) || !gitLevelQuizPassedSet.has(index)) {
        gitIntegratedCompleted.delete(index);
      }
      if (index > 0 && !gitIntegratedCompleted.has(index - 1)) {
        gitIntegratedCompleted.delete(index);
      }
    }

    function completeGitSimulationTask(index, message) {
      gitSimulationPassedSet.add(index);
      saveGitSimulationProgress();
      gitPracticeTaskStatus.textContent = message;
      gitActivityDone.disabled = !gitLevelQuizPassedSet.has(index);
      gitPracticeTaskChoice.disabled = true;
      gitPracticeTaskCheck.disabled = true;
      renderGitActivities();
    }

    gitPracticeTaskCheck.addEventListener("click", () => {
      const task = gitPracticeTasks[activeGitActivity];
      if (!task.options) return;
      if (Number(gitPracticeTaskChoice.value) !== task.answer) {
        gitPracticeTaskStatus.textContent = "Not quite. Review the lesson hint and try again.";
        return;
      }
      completeGitSimulationTask(activeGitActivity, "Correct. Simulation step complete.");
    });

    gitCreateRepoButton.addEventListener("click", () => {
      const repoName = gitRepoName.value.trim();
      if (!repoName) {
        gitRepoStatus.textContent = "Give the repository a short, clear name.";
        gitRepoName.focus();
        return;
      }
      if (repoName !== "hello-world") {
        gitRepoStatus.textContent = "For this lesson, name the repository exactly hello-world.";
        gitRepoName.focus();
        return;
      }
      if (!gitAddReadme.checked) {
        gitRepoStatus.textContent = "Add a README file so the repository has a starting page.";
        gitAddReadme.focus();
        return;
      }
      if (!gitPrivateDetailsCheck.checked) {
        gitRepoStatus.textContent = "Confirm the repository uses fictional, public-safe information.";
        gitPrivateDetailsCheck.focus();
        return;
      }
      gitRepoStatus.textContent = `Repository "${repoName}" created with a README. Next: create a branch.`;
      helloWorldRepoCreated = true;
      completeGitSimulationTask(0, "Simulation step complete: hello-world repository created with a README.");
      try {
        localStorage.setItem(helloWorldRepoStorageKey, JSON.stringify({ name: repoName, readme: true }));
      } catch (error) {
        console.error("Could not save the Hello World repository simulation.", error);
      }
    });

    gitBranchSelect.addEventListener("change", () => {
      gitBranchBadge.textContent = gitBranchSelect.value;
    });

    document.getElementById("gitCreateBranchButton").addEventListener("click", () => {
      if (!helloWorldRepoCreated) {
        gitBranchStatus.textContent = "Create hello-world first in the Repository tab.";
        activateGitView("repo");
        gitRepoName.focus();
        return;
      }
      const branch = gitBranchSelect.value;
      if (branch === "main") {
        gitBranchStatus.textContent = "Choose a new branch name; main is the published shelf.";
        gitBranchSelect.focus();
        return;
      }
      gitCreatedBranches.add(branch);
      gitBranchStatus.textContent = `Branch "${branch}" created from main.`;
      if (activeGitActivity === 1 && branch === "practice-note") {
        completeGitSimulationTask(1, "Simulation step complete: practice-note is ready for an edit.");
      }
      try {
        localStorage.setItem(gitCreatedBranchesStorageKey, JSON.stringify([...gitCreatedBranches]));
      } catch (error) {
        console.error("Could not save created branch progress.", error);
      }
    });

    document.getElementById("gitCommitButton").addEventListener("click", () => {
      const branch = gitBranchSelect.value;
      const message = gitCommitMessage.value.trim();
      const line = gitCommitLine.value.trim();
      if (branch === "main") {
        gitCommitStatus.textContent = "Not quite: create a named branch before changing main.";
        gitBranchSelect.focus();
        return;
      }
      if (!gitCreatedBranches.has(branch)) {
        gitCommitStatus.textContent = "Create this branch before committing to it.";
        document.getElementById("gitCreateBranchButton").focus();
        return;
      }
      if (!message || !line) {
        gitCommitStatus.textContent = "Add a clear commit message and a README line.";
        return;
      }
      gitCommitStatus.textContent = `Committed "${message}" to ${branch} with one safe README line.`;
    });

    document.getElementById("gitOpenPrButton").addEventListener("click", () => {
      const diffSafe = document.getElementById("gitDiffSafe");
      if (!diffSafe.checked) {
        document.getElementById("gitCommitStatus").textContent = "Check the diff before opening the Pull Request.";
        diffSafe.focus();
        return;
      }
      gitCommitStatus.textContent = "Pull Request opened. Ready to review, merge, and delete the branch.";
    });

    const publishSteps = Array.from(document.querySelectorAll("[data-publish-step]"));
    const publishSelect = document.getElementById("gitProjectPublishSelect");
    const publishButton = document.getElementById("gitPublishButton");
    const publishStatus = document.getElementById("gitPublishStatus");

    function renderPublishButton() {
      publishButton.disabled = !publishSteps.every((step) => step.checked)
        || gitPublishedProjects.has(publishSelect.value);
    }

    publishSteps.forEach((step) => step.addEventListener("change", renderPublishButton));
    publishSelect.addEventListener("change", () => {
      publishSteps.forEach((step) => { step.checked = false; });
      renderPublishButton();
      const alreadyPublished = gitPublishedProjects.has(publishSelect.value);
      publishStatus.textContent = alreadyPublished
        ? `${publishSelect.options[publishSelect.selectedIndex].text} is already published. Choose another project.`
        : "Complete all four checks before publishing this project.";
    });

    publishButton.addEventListener("click", () => {
      if (!publishSteps.every((step) => step.checked) || gitPublishedProjects.has(publishSelect.value)) return;
      gitPublishedProjects.add(publishSelect.value);
      try {
        localStorage.setItem(gitPublishedStorageKey, JSON.stringify([...gitPublishedProjects]));
      } catch (error) {
        console.error("Could not save published project progress.", error);
      }
      publishStatus.textContent = `${publishSelect.options[publishSelect.selectedIndex].text} published. ${gitPublishedProjects.size} of 11 project websites complete.`;
      publishSteps.forEach((step) => { step.checked = false; });
      renderPublishButton();
      if (activeGitActivity === 7) {
        completeGitSimulationTask(7, "Website published. This level's simulation step is complete.");
      }
      renderIntegratedCertificateStatus();
    });

    renderPublishButton();

  const integratedGitName = document.getElementById("gitIntegratedName");
  const integratedGitStatus = document.getElementById("gitIntegratedStatus");
  const integratedGitDownload = document.getElementById("downloadIntegratedGitCertificate");
  const integratedGitPreview = document.getElementById("gitIntegratedCertificatePreview");
  const integratedGitRecipient = document.getElementById("gitIntegratedRecipient");
  const integratedGitDate = document.getElementById("gitIntegratedDate");

  function renderIntegratedCertificateStatus() {
    if (!integratedGitStatus) return;
    const learnerName = integratedGitName ? integratedGitName.value.trim() : "";
    const unlocked = gitIntegratedCompleted.size === gitActivities.length
      && gitPublishedProjects.size === 11
      && gitIntegratedQuizPassed;
    if (gitIntegratedQuizToggle) {
      gitIntegratedQuizToggle.disabled = gitIntegratedCompleted.size !== gitActivities.length || gitIntegratedQuizPassed;
      gitIntegratedQuizToggle.textContent = gitIntegratedQuizPassed
        ? `Quiz passed · ${gitIntegratedQuizScore}/20`
        : gitIntegratedCompleted.size === gitActivities.length
          ? "Take the Git & GitHub quiz"
          : "Complete all 10 activities to unlock the quiz";
    }
    integratedGitStatus.textContent =
      `${gitIntegratedCompleted.size} of ${gitActivities.length} activities done · ${gitPublishedProjects.size} of 11 projects published · ${gitIntegratedQuizPassed ? "quiz passed" : "quiz not passed yet"}.${unlocked ? (learnerName ? " Certificate ready." : " Enter your name to download.") : ""}`;
    if (integratedGitDownload) integratedGitDownload.disabled = !unlocked || !learnerName;
    if (integratedGitRecipient) integratedGitRecipient.textContent = learnerName || "Your name";
    if (integratedGitDate) {
      integratedGitDate.textContent = new Date().toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
    if (integratedGitPreview) {
      integratedGitPreview.classList.toggle("is-unlocked", unlocked);
      integratedGitPreview.dataset.awardActivity = "git";
      integratedGitPreview.dataset.awardTier = unlocked
        ? "master"
        : gitIntegratedCompleted.size >= 8
          ? "gold"
          : gitIntegratedCompleted.size >= 5
            ? "silver"
            : "bronze";
      integratedGitPreview.setAttribute(
        "aria-label",
        `${unlocked ? "Unlocked" : "Locked"} Git Master Certificate preview`
      );
    }
  }

  if (integratedGitName) {
    integratedGitName.addEventListener("input", renderIntegratedCertificateStatus);
  }

  if (integratedGitDownload) {
    integratedGitDownload.addEventListener("click", () => {
      const learnerName = integratedGitName.value.trim();
      const unlocked = gitIntegratedCompleted.size === gitActivities.length
        && gitPublishedProjects.size === 11
        && gitIntegratedQuizPassed;
      if (!learnerName || !unlocked) return;
      const date = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
      const safeName = learnerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const svg = `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-label="Git Master Certificate">
    <defs>
      <linearGradient id="gitCertificateBackground" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#48dce1"/>
        <stop offset="0.55" stop-color="#7787ff"/>
        <stop offset="1" stop-color="#ff4d9d"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="850" rx="72" fill="url(#gitCertificateBackground)"/>
    <rect x="28" y="28" width="1144" height="794" rx="48" fill="#fff9ed" stroke="#ffd166" stroke-width="12"/>
    <text x="600" y="100" text-anchor="middle" fill="#282342" font-family="Arial,sans-serif" font-size="26" font-weight="700" letter-spacing="3">BUILDWITHZAYN · GIT &amp; GITHUB</text>
    <circle cx="600" cy="215" r="58" fill="#48dce1" stroke="#ffd166" stroke-width="10"/>
    <text x="600" y="232" text-anchor="middle" fill="#353079" font-family="Arial,sans-serif" font-size="45" font-weight="700">&lt;/&gt;</text>
    <text x="600" y="335" text-anchor="middle" fill="#a32d91" font-family="Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="4">CERTIFICATE OF ACHIEVEMENT</text>
    <text x="600" y="415" text-anchor="middle" fill="#353079" font-family="Arial,sans-serif" font-size="58" font-weight="800">GIT MASTER</text>
    <text x="600" y="480" text-anchor="middle" fill="#55516f" font-family="Arial,sans-serif" font-size="23">AWARDED TO</text>
    <text x="600" y="548" text-anchor="middle" fill="#a32d91" font-family="Arial,sans-serif" font-size="46" font-weight="700">${learnerName.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</text>
    <text x="600" y="635" text-anchor="middle" fill="#37334f" font-family="Arial,sans-serif" font-size="21">For completing all 10 Git &amp; GitHub activities</text>
    <text x="600" y="675" text-anchor="middle" fill="#37334f" font-family="Arial,sans-serif" font-size="21">and publishing 11 HTML/CSS websites.</text>
    <text x="600" y="750" text-anchor="middle" fill="#55516f" font-family="Arial,sans-serif" font-size="21">${date}</text>
  </svg>`;
      const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `tinydevstudio-git-master-${safeName || "learner"}.svg`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  const gitIntegratedQuizToggle = document.getElementById("gitIntegratedQuizToggle");
  const gitIntegratedQuiz = document.getElementById("gitIntegratedQuiz");
  const gitIntegratedQuizSubmit = gitIntegratedQuiz ? gitIntegratedQuiz.querySelector('button[type="submit"]') : null;
  const gitIntegratedQuizResult = document.getElementById("gitIntegratedQuizResult");
  const gitIntegratedQuizStorageKey = "buildwithzayn-integrated-git-quiz-score-v1";

  try {
    const saved = Number(localStorage.getItem(gitIntegratedQuizStorageKey));
    if (saved >= 16) {
      gitIntegratedQuizPassed = true;
      gitIntegratedQuizScore = saved;
    }
  } catch (error) {
    console.error("Could not load integrated Git & GitHub quiz progress.", error);
  }

  const gitIntegratedQuizQuestions = [
    ["Which branch is the published shelf?", ["main", "practice-note", "readme-edits"], 0, "main represents the published branch."],
    ["What should you create before editing?", ["A named branch", "A private password", "A payment form"], 0, "A named branch isolates each change."],
    ["Which commit message is clearest?", ["Add hobby paragraph to README", "update", "stuff"], 0, "Verb plus changed item gives a clear commit purpose."],
    ["What does Files changed show?", ["Green additions and red deletions", "Private account passwords", "A live URL only"], 0, "The diff shows exactly what a Pull Request changes."],
    ["Why use fictional contact details?", ["To protect privacy", "To make a link work", "To rename main"], 0, "Public repositories should not contain real private contact details."],
    ["What is a Pull Request?", ["A reviewable proposal to merge", "A deleted branch", "A website password"], 0, "A Pull Request proposes and reviews a merge."],
    ["When should a merged branch be deleted?", ["After the merge is confirmed", "Before it is reviewed", "Before merging"], 0, "Delete a merged branch after confirming it on main."],
    ["What do conflict markers show?", ["Git found different edits to combine", "The project has no README", "The site has published"], 0, "Markers surround alternate versions of the same content."],
    ["Which markers must be removed?", ["<<<<<<, =======, and >>>>>>>", "<h1>, </h1>, and <p>", "main, branch, and fork"], 0, "No conflict markers remain in the resolved file."],
    ["What is a safe conflict practice file?", ["status.md with a harmless line", "A password file", "A school schedule"], 0, "Sandbox content should be harmless and fictional."],
    ["What does Closes #1 do?", ["Closes Issue 1 after merge", "Deletes the Issue now", "Creates a branch"], 0, "A closing keyword links and closes an Issue after merge."],
    ["What should the PR checklist confirm?", ["Fictional details and no accidental deletions", "Real phone numbers", "Private API keys"], 0, "The checklist protects privacy and catches unintended changes."],
    ["Which HTML file is used for GitHub Pages?", ["index.html", "Index.HTML", "home.txt"], 0, "index.html is the main lowercase page name."],
    ["Which CSS link is safest in a repository?", ["styles.css", "/styles.css", "C:\\project\\styles.css"], 0, "Relative paths work inside the repository."],
    ["Where do you configure GitHub Pages?", ["Settings → Pages", "Issue title", "Commit message"], 0, "Repository Settings includes the Pages deployment controls."],
    ["Which Pages source is best here?", ["main and / (root)", "A private API folder", "A Pull Request only"], 0, "Deploy from main at the repository root."],
    ["What should you do after publishing?", ["Open the live URL and test links", "Delete index.html", "Add private keys"], 0, "Test CSS, images, and links after deployment."],
    ["What should a forked class-gallery PR contain?", ["One isolated public-safe file", "Every student's address", "API secrets"], 0, "Keep cross-repository contributions small and safe."],
    ["Which response is good after a review comment?", ["Make the fix and reply clearly", "Ignore it", "Delete the comment"], 0, "A clear response and fix keep review collaborative."],
    ["What should happen before merging?", ["Review the diff and safety checklist", "Hide every red line", "Publish private data"], 0, "A final review checks the changes and public-safety details."],
  ];

  if (gitIntegratedQuiz && gitIntegratedQuizSubmit) {
    gitIntegratedQuizQuestions.forEach((question, index) => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "quiz-question";
      fieldset.dataset.answer = String(question[2]);
      fieldset.dataset.explanation = question[3];
      const legend = document.createElement("legend");
      legend.textContent = `${index + 1}. ${question[0]}`;
      fieldset.append(legend);
      question[1].forEach((choice, choiceIndex) => {
        const input = document.createElement("input");
        const inputId = `integrated-git-question-${index + 1}-choice-${choiceIndex + 1}`;
        input.type = "radio";
        input.name = `integrated-git-question-${index + 1}`;
        input.id = inputId;
        input.value = String(choiceIndex);
        if (gitIntegratedQuizPassed) input.disabled = true;
        const label = document.createElement("label");
        label.htmlFor = inputId;
        label.append(input, document.createTextNode(choice));
        fieldset.append(label);
      });
      const feedback = document.createElement("p");
      feedback.className = "question-feedback";
      feedback.setAttribute("aria-live", "polite");
      fieldset.append(feedback);
      gitIntegratedQuiz.insertBefore(fieldset, gitIntegratedQuizSubmit);
    });

    gitIntegratedQuizToggle.addEventListener("click", () => {
      gitIntegratedQuiz.hidden = !gitIntegratedQuiz.hidden;
      gitIntegratedQuizToggle.setAttribute("aria-expanded", String(!gitIntegratedQuiz.hidden));
    });

    gitIntegratedQuiz.addEventListener("submit", (event) => {
      event.preventDefault();
      if (gitIntegratedQuizPassed) return;
      const fields = Array.from(gitIntegratedQuiz.querySelectorAll(".quiz-question"));
      const unanswered = fields.filter((field) => !field.querySelector('input[type="radio"]:checked'));
      if (unanswered.length) {
        gitIntegratedQuizResult.textContent = "Answer all 20 questions before checking your score.";
        unanswered[0].querySelector('input[type="radio"]').focus();
        return;
      }
      let score = 0;
      fields.forEach((field) => {
        const selected = field.querySelector('input[type="radio"]:checked');
        const correct = selected.value === field.dataset.answer;
        if (correct) score += 1;
        field.classList.add(correct ? "is-correct" : "is-incorrect");
        field.querySelector(".question-feedback").textContent =
          `${correct ? "Correct." : "Not quite."} ${field.dataset.explanation}`;
      });
      if (score >= 16) {
        gitIntegratedQuizPassed = true;
        gitIntegratedQuizScore = score;
        fields.forEach((field) => field.querySelectorAll("input").forEach((input) => { input.disabled = true; }));
        gitIntegratedQuizSubmit.disabled = true;
        localStorage.setItem(gitIntegratedQuizStorageKey, String(score));
        gitIntegratedQuizResult.textContent = `Quiz passed: ${score}/20.`;
        gitIntegratedQuizToggle.textContent = `Quiz passed · ${score}/20`;
      } else {
        gitIntegratedQuizResult.textContent = `You scored ${score}/20. You need at least 16/20 to pass.`;
      }
      renderIntegratedCertificateStatus();
    });

    if (gitIntegratedQuizPassed) {
      gitIntegratedQuizSubmit.disabled = true;
      gitIntegratedQuizResult.textContent = `Saved passing score: ${gitIntegratedQuizScore}/20.`;
    }
    renderIntegratedCertificateStatus();
  }
  renderGitActivities();
  selectGitActivity(activeGitActivity);
const completedStorageKey = "buildwithzayn-web-creative-projects-v1";
const quizStorageKey = "buildwithzayn-web-creative-quiz-score-v1";
const completedProjects = new Set();

let quizScore = 0;
let quizPassed = false;

try {
  const saved = JSON.parse(localStorage.getItem(completedStorageKey) || "[]");
  if (Array.isArray(saved)) {
    saved.forEach((projectId) => {
      if (Number.isInteger(projectId) && projectId >= 0 && projectId < projectCards.length) {
        completedProjects.add(projectId);
      }
    });
  }
} catch (error) {
  console.error("Could not load Web & Creative Code project progress.", error);
}

try {
  const savedScore = Number(localStorage.getItem(quizStorageKey));
  if (savedScore >= 16) {
    quizScore = savedScore;
    quizPassed = true;
  } else if (localStorage.getItem(quizStorageKey) !== null) {
    console.error("Saved Web & Creative Code quiz score is invalid.");
  }
} catch (error) {
  console.error("Could not load Web & Creative Code quiz progress.", error);
}

const projectTitles = [
  "Lost Cat Poster",
  "My Portfolio",
  "Sell Me Something",
  "School Club Hub",
  "Event Website",
  "Local Travel Guide",
  "Café Menu Site",
  "How-To Learning Hub",
  "Local History Trail",
  "Wildlife Conservation",
  "Class Newsletter",
];

const projectQuizzes = [
  [
    ["Which tag gives the poster its main heading?", ["h1", "img", "p"], 0, "h1 is the main page or poster heading."],
    ["What does padding change?", ["Space inside a border", "The page address", "Image alt text"], 0, "Padding adds space inside an element's border."],
    ["What gives a box a frame?", ["A border", "A margin", "A heading"], 0, "The border property creates a frame around a box."],
    ["What should the cat poster use for the pet's description?", ["A fictional name and fictional contact details", "A real address", "A private school name"], 0, "Use fictional details and never publish private information."],
    ["Why does img need alt text?", ["To describe the image meaning", "To add a border", "To hide the image"], 0, "Alt text describes useful image meaning for people who cannot see it."],
  ],
  [
    ["Which tag is a main page landmark?", ["main", "div", "span"], 0, "main identifies the main content area."],
    ["Which class shares styles across cards?", ["A dot selector such as .card", "A hash selector such as #card", "An img tag"], 0, "The dot selector targets elements with a class."],
    ["Which tag belongs at the end of the page?", ["footer", "header", "h1"], 0, "footer is used for the end or closing information."],
    ["What makes a portfolio public-safe?", ["Only comfortable, public information", "Every private detail", "Real passwords"], 0, "Public pages should include only information the learner approves."],
    ["What should each project card contain?", ["A clear title and brief description", "A home address", "A payment field"], 0, "Cards should explain each project clearly."],
  ],
  [
    ["What is a CTA?", ["A styled link that asks the visitor to act", "A table heading", "A CSS color"], 0, "A CTA is a call-to-action link or button."],
    ["Which HTML tag can be styled like a button?", ["a", "img", "ul"], 0, "An a link can be styled to look like a button."],
    ["Which selector changes a link while a pointer is over it?", [":hover", ":root", "#hover"], 0, ":hover applies styles while a pointer is over an element."],
    ["What should a pretend shop never collect?", ["Real payment details", "A fictional price", "An imaginary product name"], 0, "Practice shops must not collect real payment or private details."],
    ["How should a CTA be placed?", ["Near the product information", "Only as a hidden link", "In a payment form"], 0, "Place the CTA near the information that supports the action."],
  ],
  [
    ["What is an id used for?", ["Creating a named section", "Changing a font", "Uploading an image"], 0, "An id gives an element a unique name."],
    ["Which href goes to id=\"meetings\"?", ["href=\"#meetings\"", "href=\"meetings\"", "href=\".meetings\""], 0, "Use a hash before the section id."],
    ["What should club navigation contain?", ["Links to useful sections", "Real private addresses", "Password fields"], 0, "Navigation should help visitors reach useful sections."],
    ["Where should member safety information appear?", ["In a clear, public-safe section", "Only in private account settings", "As a real home address"], 0, "Share only approved fictional or public information."],
    ["What helps a section feel part of the club page?", ["Consistent headings and colors", "A different style on every block", "No heading"], 0, "A consistent theme makes sections feel related."],
  ],
  [
    ["Which tag is used for a table row?", ["tr", "td", "th"], 0, "tr creates a table row."],
    ["Which tag labels a table column?", ["th", "td", "tr"], 0, "th creates a header cell."],
    ["What can a definition list show?", ["Paired terms and descriptions", "A full image gallery", "A CSS variable"], 0, "dl, dt, and dd show paired information."],
    ["What should an event schedule include?", ["A time and an activity", "A private routine", "A password"], 0, "A schedule should explain what happens and when."],
    ["Which location details are safe?", ["Fictional or clearly public details", "Real home addresses", "Private daily routines"], 0, "Use fictional places or public event locations."],
  ],
  [
    ["Which Flexbox property allows cards onto more rows?", ["flex-wrap", "text-align", "border"], 0, "flex-wrap moves cards to a new row when needed."],
    ["What is gap used for?", ["Space between cards", "Image alt text", "A heading level"], 0, "Gap creates space between Flexbox items."],
    ["What should a travel card describe?", ["A place and why it is interesting", "A private home", "A payment account"], 0, "Travel cards explain places in a helpful, public way."],
    ["Which map choice is safest?", ["A public map link or fictional map", "A real home address", "A daily location feed"], 0, "Use public locations or clearly fictional map details."],
    ["How can cards adapt on a small screen?", ["Allow flex items to wrap", "Remove all headings", "Hide every image"], 0, "Flex wrapping lets cards move to fit smaller screens."],
  ],
  [
    ["Which file is the usual café home page?", ["index.html", "menu.css", "visit.js"], 0, "index.html is commonly used as the home page."],
    ["Which links navigate between local HTML pages?", ["menu.html and visit.html", "color and font", "padding and margin"], 0, "Relative page links open other HTML files."],
    ["What should remain consistent across pages?", ["Header and navigation", "Every word and image", "Private contact data"], 0, "A shared header and nav help pages feel connected."],
    ["Which menu details should be fictional?", ["Menu names and café details", "Source links", "CSS variables"], 0, "Practice café information can use fictional names and locations."],
    ["What should never be added to a menu practice site?", ["A real payment form", "A menu category", "A page heading"], 0, "Do not collect real payments or private details."],
  ],
  [
    ["Which tag makes a numbered instruction list?", ["ol", "ul", "div"], 0, "ol creates an ordered list."],
    ["What is a callout box used for?", ["Highlighting a helpful or safety tip", "Creating a table", "Replacing headings"], 0, "Callouts draw attention to important advice."],
    ["Which tag holds an image and caption together?", ["figure", "nav", "footer"], 0, "figure groups a visual with supporting content."],
    ["Which tag writes the caption?", ["figcaption", "caption", "legend"], 0, "figcaption labels or explains a figure."],
    ["What makes each instruction easy to follow?", ["One clear action per step", "A new topic in every sentence", "No verbs"], 0, "A clear action helps a reader follow one step at a time."],
  ],
  [
    ["Where can reusable CSS colors be declared?", [":root", "A figcaption", "An ol"], 0, ":root is a common place for CSS variables."],
    ["How is a CSS variable used?", ["var(--variable-name)", "root.variable", "#variable"], 0, "var() retrieves a CSS variable."],
    ["What does row-reverse do in an alternating story?", ["Changes the direction of the row", "Deletes the image", "Creates a table"], 0, "row-reverse swaps the main-axis direction."],
    ["Why include sources?", ["To let visitors verify and credit facts", "To hide uncertain facts", "To increase private data"], 0, "Sources help people verify information and credit creators."],
    ["What location facts are best for a public trail?", ["Public, reliable facts", "Private visitor routines", "Unverified guesses"], 0, "Use trustworthy public facts and clearly mark invented stories."],
  ],
  [
    ["What makes text easy to read?", ["Strong contrast with its background", "The smallest possible font", "Matching text and background"], 0, "Strong contrast improves readability."],
    ["Which alt text is useful?", ["A description of the image's meaning", "A copy of the file name", "No description"], 0, "Useful alt text explains the meaningful image content."],
    ["Why credit external sources?", ["To show where facts and images came from", "To hide permission details", "To remove context"], 0, "Credits help visitors check and attribute information."],
    ["What should a campaign action be?", ["Clear and safe", "A secret task", "A payment request"], 0, "Actions should be clear, practical, and safe."],
    ["What should a learner do before sharing a fact?", ["Check a reliable source", "Copy the first result", "Remove its context"], 0, "Reliable sources help the learner share accurate facts."],
  ],
  [
    ["What makes newsletter layout consistent?", ["Reusable header, footer, and section styles", "A different layout on every line", "No headings"], 0, "Shared styles create a consistent newsletter system."],
    ["What should student updates use?", ["Fictional names and approved facts", "Real addresses", "Private passwords"], 0, "Use fictional names and only approved public facts."],
    ["What is a reusable CSS class useful for?", ["Applying one style to many elements", "Creating a private link", "Changing HTML tags"], 0, "Classes let one style rule apply to many elements."],
    ["How can a newsletter be easy to scan?", ["Clear headings and short sections", "Tiny text throughout", "One crowded paragraph"], 0, "Headings and short sections help readers find information."],
    ["What makes a newsletter suitable for public sharing?", ["It excludes private information", "It includes addresses", "It publishes passwords"], 0, "Public newsletters should never reveal private details."],
  ],
];

const projectQuizConcepts = [
  "box model and image alt text",
  "semantic tags and class cards",
  "call-to-action links and hover states",
  "section navigation and anchor links",
  "tables or definition lists",
  "Flex cards and public map links",
  "multiple HTML pages and clear navigation",
  "ordered steps, callouts, and figure captions",
  "CSS variables and alternating story rows",
  "color contrast, alt text, and external sources",
  "shared newsletter layout and reusable styles",
];

function generateProjectQuizExtras(projectId) {
  const concept = projectQuizConcepts[projectId];
  const title = projectTitles[projectId];
  return [
    [`For ${title}, which check most directly tests ${concept}?`, ["Use the feature in a real browser", "Delete the project title", "Rename the file without saving"], 0, "Test the feature in the browser before marking the project done."],
    [`Which choice is clearest when reviewing ${title}?`, ["A short, accurate description", "An unrelated paragraph", "Private account details"], 0, "Clear project descriptions help visitors understand the page."],
    [`Which public-safety choice fits ${title}?`, ["Use fictional or public information only", "Use a real home address", "Share a private email"], 0, "Keep private contact and location details off public projects."],
    [`What should you check after changing ${concept}?`, ["The layout and text in a browser", "Only the file name", "Only the date"], 0, "Preview the page and check that the changed feature works."],
    [`What makes a ${title} page easier to maintain?`, ["Consistent names and reusable styles", "Unrelated heading styles", "Copied private data"], 0, "Consistent naming and reuse keep projects easier to update."],
    [`What should an image used in ${title} support?`, ["The project topic", "An unrelated advertisement", "A private password"], 0, "Images should support the page topic clearly."],
    [`Before sharing ${title}, what should you review?`, ["Text, links, and public-safety details", "Only the HTML filename", "Only the browser color"], 0, "A final review catches broken content and privacy mistakes."],
    [`Which heading is useful for a section in ${title}?`, ["A short heading that describes the content", "A heading with no relation", "An empty heading"], 0, "Useful headings preview what each section contains."],
    [`How should ${title} handle information from another source?`, ["Check it and credit the source", "Copy it without context", "Change facts without explanation"], 0, "Reliable sources and clear credit improve public work."],
    [`What helps visitors with ${title} on a small screen?`, ["Readable, flexible layout", "Tiny text", "Fixed, overflowing content"], 0, "A flexible layout helps content remain readable on smaller screens."],
    [`Which choice demonstrates the new idea in ${title}: ${concept}?`, ["A clear visible example", "A hidden, unnamed change", "A payment form"], 0, "The new concept should be visible and understandable in the project."],
    [`How can you test ${concept} most effectively?`, ["Make one change and preview it", "Change every line at once", "Skip the browser"], 0, "Small changes make it easier to identify what works or breaks."],
    [`What should a finished ${title} contain for another person?`, ["Enough context to understand it", "A private routine", "A real checkout"], 0, "Finished projects should give visitors useful context."],
    [`Which action improves ${title} without changing its purpose?`, ["Improve spacing and clarity", "Add unrelated pages", "Expose private details"], 0, "Focused polish improves readability without losing the project's purpose."],
    [`What is the best final check for ${title}?`, ["Confirm requirements, accessibility, and safety", "Confirm only the file size", "Confirm only the font name"], 0, "A complete final check includes requirements, readability, accessibility, and safety."],
  ];
}

projectCards.forEach((card, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = String(index).padStart(2, "0");
  button.setAttribute("role", "tab");
  button.setAttribute("aria-controls", `web-project-panel-${index}`);
  button.setAttribute("aria-selected", String(index === 0));
  button.tabIndex = index === 0 ? 0 : -1;
  card.id = `web-project-panel-${index}`;

  button.addEventListener("click", () => selectProject(index));
  button.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + projectCards.length) % projectCards.length;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % projectCards.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = projectCards.length - 1;
    selectProject(nextIndex);
    projectNav.querySelectorAll("button")[nextIndex].focus();
  });

  projectNav.append(button);
});

function selectProject(index) {
  projectCards.forEach((card, cardIndex) => {
    card.hidden = cardIndex !== index;
  });
  projectNav.querySelectorAll("button").forEach((button, buttonIndex) => {
    const selected = buttonIndex === index;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  history.replaceState(null, "", `#project-${String(index).padStart(2, "0")}`);
}

const hashMatch = window.location.hash.match(/^#project-(\d{2})$/);
if (hashMatch) {
  const hashIndex = Number(hashMatch[1]);
  if (hashIndex >= 0 && hashIndex < projectCards.length) selectProject(hashIndex);
}

projectCards.forEach((card) => {
  const projectId = Number(card.dataset.webProject);
  const button = card.querySelector("[data-web-done]");
  button.addEventListener("click", () => {
    if (completedProjects.has(projectId)) completedProjects.delete(projectId);
    else completedProjects.add(projectId);

    try {
      localStorage.setItem(completedStorageKey, JSON.stringify([...completedProjects].sort((a, b) => a - b)));
    } catch (error) {
      console.error("Could not save Web & Creative Code project progress.", error);
    }
    renderProgress();
  });

  buildProjectQuiz(card, projectId);
});

function buildProjectQuiz(card, projectId) {
  const quizStorageKey = `buildwithzayn-web-project-${projectId}-quiz-v1`;
  let passed = false;

  try {
    const savedScore = Number(localStorage.getItem(quizStorageKey));
    passed = savedScore >= 16;
  } catch (error) {
    console.error(`Could not load quiz progress for project ${projectId}.`, error);
  }

  const wrapper = document.createElement("section");
  wrapper.className = "project-quiz";
  wrapper.setAttribute("aria-labelledby", `project-${projectId}-quiz-heading`);

  const heading = document.createElement("h3");
  heading.id = `project-${projectId}-quiz-heading`;
  heading.textContent = `${projectTitles[projectId]} quiz`;

  const intro = document.createElement("p");
  intro.className = "project-quiz-intro";
  intro.textContent = "Quick check · 20 questions · score 16/20 or better";

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "project-quiz-toggle";
  toggle.setAttribute("aria-expanded", "false");

  const form = document.createElement("form");
  form.className = "project-quiz-form";
  form.hidden = true;

  const submit = document.createElement("button");
  submit.type = "submit";
  submit.className = "project-quiz-submit";
  submit.textContent = "Check quiz";

  const result = document.createElement("p");
  result.className = "project-quiz-result";
  result.setAttribute("role", "status");
  result.setAttribute("aria-live", "polite");

  const quizQuestions = [
    ...projectQuizzes[projectId],
    ...generateProjectQuizExtras(projectId),
  ];

  form.append(submit, result);
  let questionsBuilt = false;

  function buildQuestions() {
    if (questionsBuilt) return;
    quizQuestions.forEach((question, questionIndex) => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "project-quiz-question";
      fieldset.dataset.answer = String(question[2]);
      fieldset.dataset.explanation = question[3];

      const legend = document.createElement("legend");
      legend.textContent = `${questionIndex + 1}. ${question[0]}`;
      fieldset.append(legend);

      question[1].forEach((choice, choiceIndex) => {
        const input = document.createElement("input");
        const inputId = `web-project-${projectId}-question-${questionIndex + 1}-choice-${choiceIndex + 1}`;
        input.type = "radio";
        input.name = `web-project-${projectId}-question-${questionIndex + 1}`;
        input.id = inputId;
        input.value = String(choiceIndex);
        if (passed) input.disabled = true;

        const label = document.createElement("label");
        label.htmlFor = inputId;
        label.append(input, document.createTextNode(choice));
        fieldset.append(label);
      });

      const feedback = document.createElement("p");
      feedback.className = "project-quiz-feedback";
      feedback.setAttribute("aria-live", "polite");
      fieldset.append(feedback);
      form.insertBefore(fieldset, submit);
    });
    questionsBuilt = true;
  }

  function render() {
    toggle.textContent = passed
      ? "Quiz passed · view quiz"
      : form.hidden
        ? "Take project quiz"
        : "Hide project quiz";
  }

  toggle.addEventListener("click", () => {
    buildQuestions();
    form.hidden = !form.hidden;
    toggle.setAttribute("aria-expanded", String(!form.hidden));
    render();
  });

  form.addEventListener("change", (event) => {
    const fieldset = event.target.closest(".project-quiz-question");
    if (!fieldset || passed) return;
    fieldset.classList.remove("is-unanswered", "is-correct", "is-incorrect");
    fieldset.removeAttribute("aria-invalid");
    fieldset.querySelector(".project-quiz-feedback").textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (passed) return;

    const fieldsets = Array.from(form.querySelectorAll(".project-quiz-question"));
    const unanswered = fieldsets.filter((fieldset) => !fieldset.querySelector('input[type="radio"]:checked'));
    fieldsets.forEach((fieldset) => {
      fieldset.classList.remove("is-correct", "is-incorrect", "is-unanswered");
      fieldset.removeAttribute("aria-invalid");
      fieldset.querySelector(".project-quiz-feedback").textContent = "";
    });

    if (unanswered.length) {
      unanswered.forEach((fieldset) => {
        fieldset.classList.add("is-unanswered");
        fieldset.setAttribute("aria-invalid", "true");
        fieldset.querySelector(".project-quiz-feedback").textContent = "Choose an answer.";
      });
      result.textContent = "Answer all 20 questions before checking your score.";
      unanswered[0].querySelector('input[type="radio"]').focus();
      return;
    }

    let score = 0;
    fieldsets.forEach((fieldset) => {
      const selected = fieldset.querySelector('input[type="radio"]:checked');
      const correct = selected.value === fieldset.dataset.answer;
      if (correct) score += 1;
      fieldset.classList.add(correct ? "is-correct" : "is-incorrect");
      fieldset.querySelector(".project-quiz-feedback").textContent =
        `${correct ? "Correct." : "Not quite."} ${fieldset.dataset.explanation}`;
    });

    if (score >= 16) {
      passed = true;
      try {
        localStorage.setItem(quizStorageKey, String(score));
      } catch (error) {
        console.error(`Could not save quiz progress for project ${projectId}.`, error);
      }
      fieldsets.forEach((fieldset) => {
        fieldset.querySelectorAll('input[type="radio"]').forEach((input) => { input.disabled = true; });
      });
      submit.disabled = true;
      result.textContent = `Quiz passed: ${score}/20.`;
    } else {
      result.textContent = `You scored ${score}/20. You need 16/20 to pass; review the feedback and try again.`;
    }
    render();
  });

  if (passed) {
    submit.disabled = true;
    result.textContent = "Saved passing quiz score.";
  }

  wrapper.append(heading, intro, toggle, form);
  card.append(wrapper);
  render();
}

const quizToggle = document.getElementById("webQuizToggle");
const quizForm = document.getElementById("webQuiz");
const quizSubmit = quizForm.querySelector('button[type="submit"]');
const quizResult = quizForm.querySelector("[data-quiz-result]");
const quizStatus = document.getElementById("webQuizStatus");

const certificateName = document.getElementById("webCertificateName");
const certificateRecipient = document.getElementById("webCertificateRecipient");
const certificateDate = document.getElementById("webCertificateDate");
const certificateStatus = document.getElementById("webCertificateStatus");
const certificateInstructions = document.getElementById("webCertificateInstructions");
const certificatePreview = document.getElementById("webCertificatePreview");
const downloadCertificate = document.getElementById("downloadWebCertificate");

const questions = [
  ["Which HTML tag gives the main heading of a page?", ["h1", "main", "div"], 0, "h1 represents the highest-level page heading."],
  ["What does alt text describe?", ["A page title", "The meaningful content of an image", "A CSS color"], 1, "Alt text describes an image's useful meaning for people who cannot see it."],
  ["Which tag creates an unordered list?", ["ol", "ul", "li"], 1, "ul creates a bulleted list, while li creates each list item."],
  ["Which CSS selector targets every element with class=\"card\"?", [".card", "#card", "card"], 0, "A dot selects a class."],
  ["Which CSS selector targets an element with id=\"meetings\"?", ["#meetings", ".meetings", "meetings"], 0, "A hash selects an id."],
  ["Which property adds space inside an element's border?", ["margin", "padding", "font-size"], 1, "Padding creates space inside the border."],
  ["Which property adds space outside an element's border?", ["margin", "padding", "border"], 0, "Margin creates space outside the border."],
  ["How do you arrange items in a row?", ["display: flex;", "display: grid;", "position: fixed;"], 0, "display: flex creates a flexible row or column layout."],
  ["What does gap add in a Flexbox layout?", ["Space between items", "A border to every item", "Text to an item"], 0, "Gap controls space between Flexbox items."],
  ["What does justify-content control?", ["Main-axis alignment", "Text spelling", "Image quality"], 0, "justify-content aligns flex items along the main axis."],
  ["What does align-items control?", ["Cross-axis alignment", "Link destinations", "The document title"], 0, "align-items aligns flex items across the cross axis."],
  ["Which link text goes to a section with id=\"meetings\"?", ["href=\"meetings\"", "href=\"#meetings\"", "href=\".meetings\""], 1, "A hash followed by the id creates an anchor link."],
  ["Which tag is used for ordered steps?", ["ol", "ul", "dl"], 0, "ol creates a numbered list."],
  ["Which pair connects an image to its caption?", ["figure and figcaption", "div and span", "table and th"], 0, "figure holds media and figcaption names or explains it."],
  ["What does :hover describe?", ["An element under a pointer", "An element on every device", "An image file"], 0, "The :hover state applies while a pointer is over an element."],
  ["Where should repeated colors be stored?", [":root with CSS variables", "Only in <script>", "In every h1 tag"], 0, "CSS variables in :root can be reused throughout a stylesheet."],
  ["How should text and background colors be selected?", ["For strong contrast", "To match exactly", "From the smallest palette"], 0, "Strong contrast makes text easier to read."],
  ["Which information should stay off a public student site?", ["A project description", "A real home address", "A fictional pet name"], 1, "Private contact and location details should not be public."],
  ["What makes a link easy to understand?", ["Descriptive destination text", "“Click here” everywhere", "A random bare URL"], 0, "Descriptive link text tells visitors where the link goes."],
  ["Why should an external fact include a source?", ["To help visitors check and credit it", "To hide the fact", "To make the page longer automatically"], 0, "A source makes information transparent and easier to verify."],
];

function buildQuiz() {
  questions.forEach((question, index) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "quiz-question";
    fieldset.dataset.answer = String(question[2]);
    fieldset.dataset.explanation = question[3];
    const legend = document.createElement("legend");
    legend.textContent = `${index + 1}. ${question[0]}`;
    fieldset.append(legend);
    question[1].forEach((choice, choiceIndex) => {
      const input = document.createElement("input");
      const inputId = `web-question-${index + 1}-choice-${choiceIndex + 1}`;
      input.type = "radio";
      input.name = `web-question-${index + 1}`;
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
    quizForm.insertBefore(fieldset, quizSubmit);
  });
}

buildQuiz();

function renderProgress() {
  const completedCount = completedProjects.size;
  const allDone = completedCount === projectCards.length;
  const certificateUnlocked = allDone && quizPassed;
  const learnerName = certificateName.value.trim();

  projectProgress.textContent = `${completedCount} of ${projectCards.length} projects marked done.`;

  projectCards.forEach((card) => {
    const projectId = Number(card.dataset.webProject);
    const done = completedProjects.has(projectId);
    const button = card.querySelector("[data-web-done]");
    button.setAttribute("aria-pressed", String(done));
    button.textContent = done ? "Marked done · undo" : "Mark as done";
  });

  projectNav.querySelectorAll("button").forEach((button, index) => {
    button.classList.toggle("is-done", completedProjects.has(index));
  });

  quizToggle.disabled = !allDone || quizPassed;
  quizToggle.textContent = quizPassed
    ? `Quiz passed · ${quizScore}/20`
    : allDone
      ? quizForm.hidden
        ? "Take HTML & CSS quiz"
        : "Hide HTML & CSS quiz"
      : "Mark all 11 projects as done to unlock the quiz";

  quizStatus.textContent = quizPassed
    ? `Quiz passed with ${quizScore}/20. The Web Builder Certificate is ${certificateUnlocked ? "unlocked" : "ready when all projects are marked done"}.`
    : allDone
      ? "All 11 projects are done. Score at least 16/20 to pass the quiz."
      : `Mark ${projectCards.length - completedCount} more project${projectCards.length - completedCount === 1 ? "" : "s"} done to unlock the quiz.`;

  certificateInstructions.textContent = certificateUnlocked
    ? "Your Web Builder Certificate is unlocked. Add your name to download it."
    : "Mark all 11 projects done and score at least 16/20 on the quiz to unlock your certificate.";
  certificateRecipient.textContent = learnerName || "Your name";
  certificateDate.textContent = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  certificatePreview.classList.toggle("is-unlocked", certificateUnlocked);
  certificatePreview.dataset.awardActivity = "web";
  certificatePreview.dataset.awardTier = certificateUnlocked
    ? "master"
    : completedCount >= 9
      ? "gold"
      : completedCount >= 6
        ? "silver"
        : "bronze";
  certificatePreview.setAttribute(
    "aria-label",
    certificateUnlocked ? "Web Builder Certificate preview" : "Locked Web Builder Certificate preview"
  );
  downloadCertificate.disabled = !certificateUnlocked || !learnerName;
  certificateStatus.textContent = !allDone
    ? `${completedCount} of 11 projects done. Complete all projects and pass the quiz to unlock your certificate.`
    : !quizPassed
      ? "All 11 projects are done. Score at least 16/20 on the quiz to unlock the certificate."
      : learnerName
        ? "Your personalized Web Builder Certificate is ready to download."
        : "Quiz passed! Enter your name to enable the download.";
}

quizToggle.addEventListener("click", () => {
  quizForm.hidden = !quizForm.hidden;
  quizToggle.setAttribute("aria-expanded", String(!quizForm.hidden));
  renderProgress();
  if (!quizForm.hidden) {
    const heading = quizForm.querySelector(".quiz-heading");
    heading.tabIndex = -1;
    heading.focus();
  }
});

quizForm.addEventListener("change", (event) => {
  const question = event.target.closest(".quiz-question");
  if (!question || quizPassed) return;
  question.classList.remove("is-unanswered", "is-correct", "is-incorrect");
  question.removeAttribute("aria-invalid");
  question.querySelector(".question-feedback").textContent = "";
});

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (quizPassed) return;

  const questionsShown = Array.from(quizForm.querySelectorAll(".quiz-question"));
  const unanswered = questionsShown.filter((question) => !question.querySelector('input[type="radio"]:checked'));

  questionsShown.forEach((question) => {
    question.classList.remove("is-correct", "is-incorrect", "is-unanswered");
    question.removeAttribute("aria-invalid");
    question.querySelector(".question-feedback").textContent = "";
  });

  if (unanswered.length) {
    unanswered.forEach((question) => {
      question.classList.add("is-unanswered");
      question.setAttribute("aria-invalid", "true");
      question.querySelector(".question-feedback").textContent = "Choose an answer before checking the quiz.";
    });
    quizResult.textContent = "Answer all 20 questions before checking your score.";
    unanswered[0].querySelector('input[type="radio"]').focus();
    return;
  }

  let score = 0;
  questionsShown.forEach((question) => {
    const selected = question.querySelector('input[type="radio"]:checked');
    const correct = selected.value === question.dataset.answer;
    if (correct) score += 1;
    question.classList.add(correct ? "is-correct" : "is-incorrect");
    question.querySelector(".question-feedback").textContent =
      `${correct ? "Correct." : "Not quite."} ${question.dataset.explanation}`;
  });

  if (score >= 16) {
    quizPassed = true;
    quizScore = score;
    questionsShown.forEach((question) => {
      question.querySelectorAll('input[type="radio"]').forEach((input) => { input.disabled = true; });
    });
    quizSubmit.disabled = true;
    try {
      localStorage.setItem(quizStorageKey, String(score));
    } catch (error) {
      console.error("Could not save Web & Creative Code quiz progress.", error);
    }
    quizResult.textContent = `You passed with ${score}/20. Your Web Builder Certificate is unlocked below.`;
  } else {
    quizResult.textContent = `You scored ${score}/20. You need at least 16/20 to pass; review the feedback and try again.`;
  }
  renderProgress();
});

certificateName.addEventListener("input", renderProgress);

downloadCertificate.addEventListener("click", () => {
  const learnerName = certificateName.value.trim();
  const unlocked = completedProjects.size === projectCards.length && quizPassed;
  if (!learnerName || !unlocked) return;

  const certificate = new Blob([createCertificateSvg(learnerName, certificateDate.textContent)], {
    type: "image/svg+xml;charset=utf-8",
  });
  const downloadUrl = URL.createObjectURL(certificate);
  const link = document.createElement("a");
  const safeName = learnerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  link.href = downloadUrl;
  link.download = `tinydevstudio-web-builder-${safeName || "learner"}.svg`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  certificateStatus.textContent = "Certificate downloaded! Celebrate your HTML and CSS projects.";
});

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function createCertificateSvg(learnerName, awardDate) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" role="img" aria-labelledby="certificateTitle certificateDescription">
  <title id="certificateTitle">Web Builder Certificate for ${escapeXml(learnerName)}</title>
  <desc id="certificateDescription">Awarded for completing 11 creative HTML and CSS projects and passing the Web Builder quiz.</desc>
  <defs>
    <linearGradient id="webBackground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#48dce1" />
      <stop offset="0.52" stop-color="#7787ff" />
      <stop offset="1" stop-color="#ff4d9d" />
    </linearGradient>
  </defs>
  <rect width="1200" height="850" rx="72" fill="url(#webBackground)" />
  <rect x="28" y="28" width="1144" height="794" rx="48" fill="#fff9ed" stroke="#ffd166" stroke-width="12" />
  <text x="600" y="105" text-anchor="middle" fill="#282342" font-family="Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="4">BUILDWITHZAYN · WEB &amp; CREATIVE CODE</text>
  <circle cx="600" cy="235" r="72" fill="#8b4dff" stroke="#ffd166" stroke-width="12" />
  <text x="600" y="252" text-anchor="middle" fill="#ffe797" font-family="Arial, sans-serif" font-size="46" font-weight="800">&lt;/&gt;</text>
  <text x="600" y="365" text-anchor="middle" fill="#a33c8a" font-family="Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="5">CERTIFICATE OF ACHIEVEMENT</text>
  <text x="600" y="430" text-anchor="middle" fill="#353079" font-family="Arial, sans-serif" font-size="58" font-weight="800">WEB BUILDER</text>
  <text x="600" y="485" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="24">AWARDED TO</text>
  <text x="600" y="550" text-anchor="middle" fill="#a32d91" font-family="Arial, sans-serif" font-size="48" font-weight="700">${escapeXml(learnerName)}</text>
  <text x="600" y="625" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="22">For creating 11 creative, accessible HTML and CSS projects</text>
  <text x="600" y="660" text-anchor="middle" fill="#37334f" font-family="Arial, sans-serif" font-size="22">and passing the Web Builder mastery quiz.</text>
  <text x="600" y="750" text-anchor="middle" fill="#55516f" font-family="Arial, sans-serif" font-size="22">${escapeXml(awardDate)}</text>
</svg>`;
}

if (quizPassed) {
  quizForm.dataset.passed = "true";
  quizResult.textContent = `Saved passing score: ${quizScore}/20.`;
  quizForm.querySelectorAll('input[type="radio"]').forEach((input) => { input.disabled = true; });
  quizSubmit.disabled = true;
}

renderProgress();
