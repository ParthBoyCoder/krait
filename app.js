(() => {
  const stations = {
    make: {
      number: "01", title: "Make a first piece.",
      description: "From a practical part to a quick prototype, start with the thing you can touch.",
      link: "#capabilities", label: "Explore Make capabilities"
    },
    robotics: {
      number: "02", title: "Give it a little motion.",
      description: "Explore robot builds, useful components and experiments that help ideas move.",
      link: "#capabilities", label: "Explore robotics capabilities"
    },
    software: {
      number: "03", title: "Make the repetitive disappear.",
      description: "Small scripts, thoughtful apps and automation that make work feel lighter.",
      link: "#capabilities", label: "Explore software capabilities"
    },
    design: {
      number: "04", title: "Start with a better sketch.",
      description: "Shape a rough thought into a CAD model, a design file or a testable plan.",
      link: "#capabilities", label: "Explore design capabilities"
    }
  };

  const serviceOffers = {
    handsOff: {
      label: "hands-off services",
      kicker: "HANDS-OFF / MACHINES DO THE WORK",
      title: "You choose. We make.",
      description: "Send the requirements; KRAIT handles the production. Ideal for useful objects, printed materials and ready-to-use design files.",
      category: "3d-printing",
      enquiry: "I’m interested in a hands-off print job. Here’s what I need:",
      items: [
        ["3D printing", "Custom parts, prototypes, phone stands, gears, name plates and desk organizers."],
        ["2D printing", "Stickers, labels, posters, cards and printed handouts."],
        ["Fusion 360 design files", "Ready-made models for makers to use and sell."]
      ]
    },
    light: {
      label: "light services",
      kicker: "LIGHT / A FEW FOCUSED HOURS",
      title: "Bring a sketch. Leave with a tool.",
      description: "Focused help for jobs that need a few expert hours: model the part, automate a task or get a small robot moving.",
      category: "multiple",
      enquiry: "I have a focused design, Python, AI or robotics task. Here’s what I need:",
      items: [
        ["Fusion 360 client design", "Turn a sketch or idea into a printable model."],
        ["Python scripts", "Automation tools, data handling and small utilities."],
        ["AI tools", "Chatbots, image or text classifiers and simple model setups for students and small businesses."],
        ["Robotics", "Parts and small robot builds based on existing designs."]
      ]
    },
    heavy: {
      label: "fixed-price projects",
      kicker: "HEAVY / FIXED-PRICE PROJECTS",
      title: "A complete build, scoped properly.",
      description: "For work that needs planning, iteration and delivery. KRAIT quotes a fixed price and takes on only a few projects each month.",
      category: "multiple",
      enquiry: "I’m looking for a fixed-price website, app, R&D or teaching project. Here’s the brief:",
      items: [
        ["Websites", "Landing pages, portfolios and small-business sites."],
        ["Apps", "Simple mobile or web applications."],
        ["Research & development", "Prototype testing, feasibility studies and custom robotics builds."],
        ["Teaching", "Robotics, Python and concept explainers; recorded content first, live sessions later."]
      ]
    },
    digital: {
      label: "digital products",
      kicker: "MAKE ONCE / SELL MANY",
      title: "Digital products, built for reuse.",
      description: "Downloadable resources for makers and learners. Product pages and real checkout will arrive when the first items are ready.",
      category: "digital-products",
      enquiry: "I’m interested in KRAIT’s digital products. The resource I’m looking for is:",
      items: [
        ["Robotics starter guides", "Practical guides and PDFs for planning a first build."],
        ["Python-for-robotics notes", "Focused notes for learning through robotics."],
        ["Fusion 360 project files", "Beginner-friendly files to open, edit and learn from."],
        ["Recorded short courses", "Short courses for students, makers and fellow engineers."]
      ]
    }
  };

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    navigation.classList.toggle("is-open", !expanded);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });

  const stationTitle = document.querySelector("#station-title");
  const stationDescription = document.querySelector("#station-description");
  const stationLink = document.querySelector("#station-link");
  const readoutIndex = document.querySelector(".readout-index");
  document.querySelectorAll(".hotspot").forEach((button) => {
    button.addEventListener("click", () => {
      const station = stations[button.dataset.station];
      document.querySelectorAll(".hotspot").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      readoutIndex.textContent = station.number;
      stationTitle.textContent = station.title;
      stationDescription.textContent = station.description;
      stationLink.href = station.link;
      stationLink.setAttribute("aria-label", station.label);
    });
  });

  const serviceTabs = [...document.querySelectorAll(".service-tab")];
  const servicePanel = document.querySelector("#service-panel");
  const serviceElements = {
    kicker: document.querySelector("#service-kicker"),
    number: document.querySelector("#service-number"),
    title: document.querySelector("#service-title"),
    description: document.querySelector("#service-description"),
    list: document.querySelector("#service-list"),
    link: document.querySelector("#service-cta")
  };
  serviceTabs.forEach((button, index) => {
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener("click", () => selectService(button));
    button.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const currentIndex = serviceTabs.indexOf(button);
      const nextIndex = event.key === "Home" ? 0
        : event.key === "End" ? serviceTabs.length - 1
          : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + serviceTabs.length) % serviceTabs.length;
      const next = serviceTabs[nextIndex];
      selectService(next);
      next.focus();
    });
  });
  function selectService(button) {
    const selected = serviceOffers[button.dataset.service];
    serviceTabs.forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("is-selected", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    servicePanel.setAttribute("aria-labelledby", button.id);
    serviceElements.kicker.textContent = selected.kicker;
    serviceElements.number.textContent = `${String(serviceTabs.indexOf(button) + 1).padStart(2, "0")} / 04`;
    serviceElements.title.textContent = selected.title;
    serviceElements.description.textContent = selected.description;
    serviceElements.list.setAttribute("aria-label", selected.label);
    serviceElements.list.replaceChildren(...selected.items.map(([name, description]) => {
      const item = document.createElement("li");
      const heading = document.createElement("strong");
      const detail = document.createElement("span");
      heading.textContent = name;
      detail.textContent = description;
      item.append(heading, detail);
      return item;
    }));
    serviceElements.link.dataset.enquiryCategory = selected.category;
    serviceElements.link.dataset.enquiryText = selected.enquiry;
    serviceElements.link.textContent = `Ask about ${selected.label}`;
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    serviceElements.link.append(arrow);
  }

  const buildOptions = [...document.querySelectorAll(".build-option")];
  const buildScenes = [...document.querySelectorAll(".build-scene")];
  const buildElements = {
    label: document.querySelector("#build-art-label"),
    index: document.querySelector("#build-art-index"),
    visualTitle: document.querySelector("#build-visual-title"),
    kicker: document.querySelector("#build-kicker"),
    title: document.querySelector("#build-title"),
    description: document.querySelector("#build-description"),
    tags: document.querySelector("#build-tags"),
    cta: document.querySelector("#build-cta")
  };
  const buildRoutes = {
    print: {
      label: "THE OUTPUT / 3D PRINT",
      title: "Print something useful.",
      kicker: "HANDS-OFF / MAKE TO ORDER",
      description: "From one custom part to a short run of prototypes, KRAIT handles the making. Start with a sketch, a reference or a practical problem.",
      tags: ["3D printing", "2D printing", "Custom parts"],
      visualTitle: "A 3D printer making a custom part"
    },
    cad: {
      label: "THE OUTPUT / CAD DESIGN",
      title: "Turn a sketch into a model.",
      kicker: "LIGHT / FOCUSED DESIGN",
      description: "Get a Fusion 360 model designed from your sketch or idea, ready to print, test or refine into a production file.",
      tags: ["Fusion 360", "CAD", "Printable models"],
      visualTitle: "A CAD model taking shape from geometry"
    },
    automation: {
      label: "THE OUTPUT / PYTHON + AI",
      title: "Make the repetitive easier.",
      kicker: "LIGHT / SCRIPTS + SIMPLE AI",
      description: "Small Python utilities, data handling, chatbots and simple classifiers for students or small businesses.",
      tags: ["Python", "Automation", "AI tools"],
      visualTitle: "A laptop showing an automation workflow"
    },
    website: {
      label: "THE OUTPUT / DIGITAL BUILD",
      title: "Get your website or app built.",
      kicker: "HEAVY / FIXED-PRICE PROJECT",
      description: "Landing pages, portfolios, small-business websites and simple web or mobile apps, scoped as a complete project.",
      tags: ["Websites", "Mobile apps", "Fixed-price quote"],
      visualTitle: "A website layout shown in a browser window"
    },
    robotics: {
      label: "THE OUTPUT / ROBOTICS",
      title: "Prototype a robot that does a job.",
      kicker: "HEAVY / ROBOTICS + R&D",
      description: "Build from existing designs or scope a custom robotics project with prototype testing and feasibility work.",
      tags: ["Robot builds", "Prototype testing", "R&D"],
      visualTitle: "A robotic arm ready to prototype a task"
    }
  };
  buildOptions.forEach((button, index) => {
    button.addEventListener("click", () => {
      const route = buildRoutes[button.dataset.build];
      buildOptions.forEach((option) => {
        const selected = option === button;
        option.classList.toggle("is-selected", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
      buildElements.label.textContent = route.label;
      buildElements.index.textContent = `${String(index + 1).padStart(2, "0")} — 05`;
      buildElements.visualTitle.textContent = route.visualTitle;
      buildElements.kicker.textContent = route.kicker;
      buildElements.title.textContent = route.title;
      buildElements.description.textContent = route.description;
      buildElements.tags.replaceChildren(...route.tags.map((tag) => {
        const item = document.createElement("span");
        item.textContent = tag;
        return item;
      }));
      buildScenes.forEach((scene) => { scene.hidden = scene.dataset.scene !== button.dataset.build; });
      buildElements.cta.dataset.enquiryCategory = button.dataset.enquiryCategory;
      buildElements.cta.dataset.enquiryText = button.dataset.enquiryText;
    });
  });

  const testBench = document.querySelector(".test-bench");
  const testTrack = document.querySelector("#test-track");
  const testRobot = document.querySelector("#test-robot");
  const robotSteps = document.querySelector("#robot-steps");
  const robotStatus = document.querySelector("#robot-status");
  const testComplete = document.querySelector("#test-complete");
  const trackObstacles = new Set(["3,4", "3,3", "5,2", "6,2"]);
  const robotState = { column: 1, row: 4, moves: 0, complete: false };
  const directions = {
    up: { column: 0, row: -1 },
    right: { column: 1, row: 0 },
    down: { column: 0, row: 1 },
    left: { column: -1, row: 0 }
  };
  const keyDirections = {
    ArrowUp: "up", ArrowRight: "right", ArrowDown: "down", ArrowLeft: "left",
    w: "up", d: "right", s: "down", a: "left"
  };

  for (let row = 1; row <= 4; row += 1) {
    for (let column = 1; column <= 7; column += 1) {
      const cell = document.createElement("span");
      cell.className = "track-cell";
      cell.style.gridColumnStart = String(column);
      cell.style.gridRowStart = String(row);
      cell.setAttribute("aria-hidden", "true");
      testTrack.insertBefore(cell, testTrack.firstChild);
    }
  }

  function moveRobot(direction) {
    if (robotState.complete) return;
    const delta = directions[direction];
    const column = robotState.column + delta.column;
    const row = robotState.row + delta.row;
    if (column < 1 || column > 7 || row < 1 || row > 4) {
      robotStatus.textContent = "Edge of the test bench. Find another route.";
      return;
    }
    if (trackObstacles.has(`${column},${row}`)) {
      robotStatus.textContent = "Obstacle ahead. Reroute — that blocked move costs no step.";
      return;
    }

    robotState.column = column;
    robotState.row = row;
    robotState.moves += 1;
    testRobot.style.gridColumnStart = String(column);
    testRobot.style.gridRowStart = String(row);
    testRobot.dataset.facing = direction;
    robotSteps.textContent = String(robotState.moves).padStart(2, "0");

    if (column === 7 && row === 1) {
      robotState.complete = true;
      testTrack.classList.add("is-complete");
      testComplete.hidden = false;
      robotStatus.textContent = `Target reached in ${robotState.moves} moves. Test passed.`;
      return;
    }
    robotStatus.textContent = `${robotState.moves} ${robotState.moves === 1 ? "move" : "moves"} logged. Keep navigating to the blue target.`;
  }

  testBench.querySelectorAll("[data-move]").forEach((button) => {
    button.addEventListener("click", () => moveRobot(button.dataset.move));
  });
  testBench.addEventListener("keydown", (event) => {
    if (!event.target.matches("#test-track, [data-move]")) return;
    const direction = keyDirections[event.key] || keyDirections[event.key.toLowerCase()];
    if (!direction) return;
    event.preventDefault();
    moveRobot(direction);
  });
  testBench.querySelector("[data-reset]").addEventListener("click", () => {
    robotState.column = 1;
    robotState.row = 4;
    robotState.moves = 0;
    robotState.complete = false;
    testRobot.style.gridColumnStart = "1";
    testRobot.style.gridRowStart = "4";
    testRobot.dataset.facing = "right";
    robotSteps.textContent = "00";
    robotStatus.textContent = "Robot reset. Find a new route to the target.";
    testTrack.classList.remove("is-complete");
    testComplete.hidden = true;
  });

  document.querySelectorAll("a[data-enquiry-category][data-enquiry-text]").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelector("#idea-category").value = link.dataset.enquiryCategory;
      document.querySelector("#idea-description").value = link.dataset.enquiryText;
    });
  });

  const form = document.querySelector("#idea-form");
  const formStatus = document.querySelector("#form-status");
  const submitButton = form.querySelector('button[type="submit"]');
  if (window.KRAIT_CONFIG && window.KRAIT_CONFIG.ideaEndpoint) {
    submitButton.innerHTML = 'Send the enquiry <span aria-hidden="true">↗</span>';
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.classList.remove("form-error", "form-success");
    if (!form.reportValidity()) return;
    const endpoint = window.KRAIT_CONFIG && window.KRAIT_CONFIG.ideaEndpoint;
    if (endpoint) {
      submitButton.disabled = true;
      submitButton.setAttribute("aria-busy", "true");
      submitButton.textContent = "Sending…";
      formStatus.textContent = "Sending your idea…";
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form)))
        });
        if (!response.ok) throw new Error(`Idea endpoint returned ${response.status}`);
        form.reset();
        formStatus.textContent = "Idea sent. Thanks for sharing the rough version — we’ll be in touch.";
        formStatus.classList.add("form-success");
      } catch (error) {
        console.error("Could not submit the Idea Lab form.", error);
        formStatus.textContent = "We couldn’t send that just now. Please try again later.";
        formStatus.classList.add("form-error");
      } finally {
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        submitButton.innerHTML = 'Send the enquiry <span aria-hidden="true">↗</span>';
      }
      return;
    }

    const contactEmail = window.KRAIT_CONFIG && window.KRAIT_CONFIG.contactEmail;
    if (!contactEmail) {
      formStatus.textContent = "The Idea Lab has no destination configured yet. Add contactEmail in site-config.js.";
      formStatus.classList.add("form-error");
      return;
    }

    const submission = Object.fromEntries(new FormData(form));
    const subject = `KRAIT Idea Lab — ${submission.category}`;
    const body = `Idea:\n${submission.idea}\n\nCategory: ${submission.category}\nReply to: ${submission.email}`;
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const emailLink = document.createElement("a");
    emailLink.href = mailto;
    emailLink.tabIndex = -1;
    emailLink.setAttribute("aria-hidden", "true");
    document.body.append(emailLink);
    emailLink.click();
    emailLink.remove();
    formStatus.textContent = `Your email app should open with a draft. Review and send it, or email ${contactEmail} directly.`;
  });
})();
