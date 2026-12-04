const lessons = [
  {
    title: "The page skeleton", label: "THE BASICS", description: "Start with the pieces every HTML page is built from.", concepts: ["html", "head", "body", "doctype"], note: "The doctype tells the browser to use modern HTML. The head holds page information; the body holds what people can see.", code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, web.</h1>
    <p>I made this page!</p>
  </body>
</html>`
  },
  {
    title: "Headings & paragraphs", label: "TEXT & CONTENT", description: "Give your ideas a clear, readable structure.", concepts: ["h1–h6", "p", "strong", "em", "br"], note: "Headings describe the outline of a page, like a table of contents. Use one main h1, then nest smaller headings by topic.", code: `<h1>A field guide to the night sky</h1>
<p>The sky is full of <strong>faraway worlds</strong>.
Look up on a clear night and you'll find them waiting.</p>

<h2>Start with the Moon</h2>
<p>It is our closest neighbor, and it changes a little
each night. <em>Keep watching.</em></p>`
  },
  {
    title: "Links & attributes", label: "CONNECT THE WEB", description: "Make a link, then give it useful extra information.", concepts: ["a", "href", "target", "title"], note: "href is an attribute: it adds information to an opening tag. The tag says what something is; attributes configure it.", code: `<h1>Keep exploring</h1>
<p>My favorite place to learn about space is
  <a href="https://science.nasa.gov/solar-system/"
     title="Explore NASA's solar system guide">
    NASA's solar system guide
  </a>.
</p>
<p><a href="#top">Jump to the top</a></p>`
  },
  {
    title: "Images & descriptions", label: "MEDIA & ACCESSIBILITY", description: "Add an image and describe it for everyone.", concepts: ["img", "src", "alt", "width"], note: 'img is a void element, so it has no closing tag. Helpful alt text describes what the image communicates; decorative images can use alt="".', code: `<h1>Postcards from the coast</h1>
<figure>
  <img
    src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900&auto=format&fit=crop&q=80"
    alt="Soft turquoise waves rolling onto a sandy beach"
    width="520"
    style="max-width: 100%; height: auto; border-radius: 12px;"
  >
  <figcaption>A quiet afternoon by the sea.</figcaption>
</figure>`
  },
  {
    title: "Lists that make sense", label: "TEXT & CONTENT", description: "Group related items into readable lists.", concepts: ["ul", "ol", "li"], note: "Use ul when order does not matter and ol when it does. Each list item belongs inside its parent list.", code: `<h1>Pack for a day hike</h1>
<h2>Bring along</h2>
<ul>
  <li>A bottle of water</li>
  <li>A snack for the trail</li>
  <li>A paper map</li>
</ul>

<h2>Before you leave</h2>
<ol>
  <li>Check the weather</li>
  <li>Tell a friend your plan</li>
  <li>Tie your boots</li>
</ol>`
  },
  {
    title: "Buttons & forms", label: "INTERACTIVE INPUT", description: "Build a small form that invites a response.", concepts: ["form", "label", "input", "button"], note: "A label linked with for and id makes a field easier to use with a mouse or screen reader. type and required help the browser understand the input.", code: `<form>
  <h1>Join the book club</h1>
  <p>We send one thoughtful note each month.</p>

  <label for="email">Your email address</label>
  <input id="email" name="email" type="email"
         placeholder="you@example.com" required>
  <button type="submit">Count me in</button>
</form>`
  },
  {
    title: "A simple table", label: "ORGANIZE INFORMATION", description: "Show data with meaningful row and column headings.", concepts: ["table", "thead", "th", "td"], note: "Tables are for information that belongs in rows and columns. Use th for headings so assistive technology can announce each cell's context.", code: `<h1>Our tiny reading list</h1>
<table style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr>
      <th scope="col">Book</th>
      <th scope="col">Author</th>
      <th scope="col">Pages</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Kindred</td><td>Octavia Butler</td><td>264</td></tr>
    <tr><td>Beloved</td><td>Toni Morrison</td><td>324</td></tr>
  </tbody>
</table>`
  },
  {
    title: "Semantic page layout", label: "STRUCTURE & MEANING", description: "Give each region a job with meaningful HTML elements.", concepts: ["header", "nav", "main", "article", "footer"], note: "Semantic tags tell browsers and assistive technology what a region is for. They also make code easier for other people to understand.", code: `<header>
  <p><strong>Small wonders</strong></p>
  <nav aria-label="Main navigation">
    <a href="#story">Our story</a> ·
    <a href="#about">About</a>
  </nav>
</header>
<main id="story">
  <article>
    <h1>Look closer</h1>
    <p>A fallen leaf has a whole city of veins.
       Take a moment to notice the little things.</p>
  </article>
</main>
<footer id="about"><p>Made with curiosity.</p></footer>`
  }
];

const lessonList = document.querySelector("#lesson-list");
const editor = document.querySelector("#code-editor");
const preview = document.querySelector("#preview");
const numberGutter = document.querySelector("#line-numbers");
const toast = document.querySelector("#toast");
let activeLesson = 0;
let savedEdits = new Map();
let toastTimer;

function renderLessonList() {
  lessonList.className = "lesson-nav";
  lessonList.replaceChildren(...lessons.map((lesson, index) => {
    const button = document.createElement("button");
    button.className = `lesson-item${index === activeLesson ? " active" : ""}`;
    button.type = "button";
    button.setAttribute("aria-current", index === activeLesson ? "step" : "false");
    button.innerHTML = `<span class="nav-num">${String(index + 1).padStart(2, "0")}</span><span>${lesson.title}</span>`;
    button.addEventListener("click", () => selectLesson(index));
    return button;
  }));
}

function selectLesson(index) {
  if (index !== activeLesson) savedEdits.set(activeLesson, editor.value);
  activeLesson = index;
  const lesson = lessons[index];
  document.querySelector("#lesson-number").textContent = String(index + 1).padStart(2, "0");
  document.querySelector("#lesson-title").textContent = lesson.title;
  document.querySelector("#lesson-description").textContent = lesson.description;
  document.querySelector("#lesson-pill").textContent = lesson.label;
  document.querySelector("#lesson-note").textContent = lesson.note;
  document.querySelector("#concept-tags").replaceChildren(...lesson.concepts.map(concept => {
    const tag = document.createElement("span");
    tag.className = "concept-tag";
    tag.textContent = `<${concept}>`;
    return tag;
  }));
  editor.value = savedEdits.has(index) ? savedEdits.get(index) : lesson.code;
  document.querySelector("#next-button").innerHTML = index === lessons.length - 1 ? "Back to first lesson <span>↺</span>" : "Next lesson <span>→</span>";
  renderLessonList();
  updatePreview();
}

function updatePreview() {
  const lineCount = editor.value.split("\n").length;
  numberGutter.textContent = Array.from({ length: lineCount }, (_, i) => i + 1).join("\n");
  const source = editor.value;
  const isFullDocument = /<!doctype|<html[\s>]/i.test(source);
  const page = isFullDocument ? source : `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
    body{margin:0;padding:24px;color:#242620;font:15px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif;overflow-wrap:anywhere}
    h1,h2,h3{line-height:1.22;color:#273c2b}h1{font-size:1.65rem}h2{font-size:1.3rem}
    a{color:#426d49}img{display:block;max-width:100%;height:auto}figure{margin:1em 0}figcaption{font-size:.85em;color:#73776d;margin-top:.5em}
    li{margin:.3em 0}label{display:block;font-size:.9em;margin:1em 0 .35em}input,button{font:inherit;padding:.55em .7em;border:1px solid #c9ccc1;border-radius:4px}button{margin-left:.4em;background:#45694a;color:white;border-color:#45694a;cursor:pointer}table{border-collapse:collapse;text-align:left}th,td{padding:.55em;border:1px solid #d8d9d2}th{background:#f1f3ed}header,footer{padding:.65em 0}nav a{margin-right:.3em}
    </style></head><body>${source}</body></html>`;
  preview.srcdoc = page;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 1800);
}

editor.addEventListener("input", updatePreview);
editor.addEventListener("scroll", () => { numberGutter.scrollTop = editor.scrollTop; });
editor.addEventListener("keydown", event => {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.setRangeText("  ", start, end, "end");
    updatePreview();
  }
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    updatePreview();
    showToast("Preview refreshed");
  }
});
document.querySelector("#next-button").addEventListener("click", () => selectLesson((activeLesson + 1) % lessons.length));
document.querySelector("#reset-button").addEventListener("click", () => {
  editor.value = lessons[activeLesson].code;
  savedEdits.delete(activeLesson);
  updatePreview();
  showToast("Lesson code reset");
});
document.querySelector("#copy-button").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(editor.value);
    showToast("Code copied to clipboard");
  } catch {
    editor.focus();
    editor.select();
    showToast("Select the code and copy it");
  }
});

const workspace = document.querySelector(".split-workspace");
const editorTab = document.querySelector("#editor-tab");
const previewTab = document.querySelector("#preview-tab");
function showMobileView(view) {
  const showPreview = view === "preview";
  workspace.classList.toggle("show-preview", showPreview);
  editorTab.classList.toggle("active", !showPreview);
  previewTab.classList.toggle("active", showPreview);
  editorTab.setAttribute("aria-selected", String(!showPreview));
  previewTab.setAttribute("aria-selected", String(showPreview));
}
editorTab.addEventListener("click", () => showMobileView("editor"));
previewTab.addEventListener("click", () => showMobileView("preview"));
document.querySelectorAll(".mobile-shortcuts button").forEach(button => {
  button.addEventListener("click", () => {
    editor.focus();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const before = button.dataset.before || "";
    const after = button.dataset.after || "";
    const selected = editor.value.slice(start, end);
    editor.setRangeText(`${before}${selected}${after}`, start, end, "end");
    const cursor = button.dataset.cursor;
    if (cursor !== undefined) {
      const position = start + Number(cursor) + selected.length;
      editor.setSelectionRange(position, position);
    } else if (!selected) {
      const position = start + before.length;
      editor.setSelectionRange(position, position);
    }
    updatePreview();
  });
});

renderLessonList();
selectLesson(0);
