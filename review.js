"use strict";

const choices = { open: "Open", keep: "Keep MM1", test: "Test proposal", defer: "Defer" };
const marks = { open: "", keep: "K", test: "T", defer: "D" };
const storageKey = "mm.version-review.v1";
const byId = id => document.getElementById(id);
const groupFor = item => groups[item.id[0]];
const choiceOf = id => reviews[id]?.choice ?? "open";

function selectTopics(category, filter, search) {
  const terms = search.toLowerCase().trim().split(/\s+/);
  return comparisons.filter(item => {
    if (category !== "all" && item.id[0] !== category) return false;
    if (filter !== "all" && choiceOf(item.id) !== filter) return false;
    const text = [groupFor(item), item.id, item.kind, item.title, item.mm1, item.mmr,
      item.proposal, item.check, reviews[item.id]?.note].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
}

function citation(key) {
  const [label, href] = sources[key];
  const manual = key.startsWith("n");
  const publisher = manual ? "Nintendo VC" : "METAL MAniaX";
  const edition = key === "diff" ? "Both" : key[manual ? 1 : 0] === "f" ? "MM1" : "MMR";
  return { label, href, publisher, edition };
}

function makeReport() {
  const lines = ["# Metal Max review", "", "These are local review choices. Testing a proposal does not approve it for release.", ""];
  for (const [key, label] of Object.entries(choices)) {
    lines.push("- " + label + " — " + comparisons.filter(item => choiceOf(item.id) === key).length);
  }
  for (const item of comparisons) {
    const choice = choiceOf(item.id);
    const note = reviews[item.id]?.note.trim();
    lines.push("", "## " + item.id + " · " + item.title + " — " + choices[choice]);
    if (choice !== "open" || note) {
      lines.push("", "**Proposal** " + item.proposal, "", "**Check** " + item.check);
      if (note) lines.push("", ...note.split(/\r?\n/).map(line => "    " + line));
      lines.push("", item.refs.map(key => {
        const ref = citation(key);
        return "[" + ref.edition + " · " + ref.label + "](" + ref.href + ")";
      }).join(" · "));
    }
  }
  return lines.join("\n") + "\n";
}

// Compare eligibility only. The manuals do not give a success formula.
function fieldCheck(role, repair, damage) {
  const specialist = role === "Mechanic";
  const ordinary = specialist || repair >= 50;
  const severe = damage === "Wrecked";
  return {
    fc: severe ? "Shop required" : ordinary ? "Kit eligible" : "Cannot use kit",
    sfc: (severe ? specialist && repair >= 50 : ordinary) ? "Kit eligible" : "Cannot use kit"
  };
}

function showEligibility() {
  const result = fieldCheck(byId("role").value, Number(byId("rating").value), byId("damage").value);
  byId("fc-result").textContent = result.fc;
  byId("sfc-result").textContent = result.sfc;
}

// Published MMR samples without repair coaching. Rows follow Hunter, Mechanic, Soldier.
const samples = {
  10: [[8, 19, 7], [7, 9, 18], [16, 9, 7]],
  20: [[19, 37, 17], [16, 20, 37], [34, 20, 17]],
  25: [[25, 48, 22], [21, 26, 48], [44, 26, 22]],
  26: [[26, 50, 23], [22, 27, 50], [46, 27, 23]],
  30: [[31, 56, 27], [26, 32, 57], [53, 32, 27]]
};

function showSample() {
  const rows = samples[byId("level").value];
  byId("ratings").innerHTML = rows.map((row, index) => {
    const role = ["Hunter", "Mechanic", "Soldier"][index];
    const cells = row.map(value => value === Math.max(...row) ? `<td><b>${value}</b></td>` : `<td>${value}</td>`);
    return `<tr><th scope="row">${role}</th>${cells.join("")}</tr>`;
  }).join("");
}

function showExhibit(id) {
  const box = byId("exhibit");
  box.hidden = false;
  if (id === "P01") {
    box.innerHTML = `<div class="row">
      <label>Role <select id="role"><option>Hunter</option><option selected>Mechanic</option><option>Soldier</option></select></label>
      <label>Repair <select id="rating"><option>49</option><option selected>50</option><option>99</option></select></label>
      <label>Part <select id="damage"><option>Damaged</option><option selected>Wrecked</option></select></label>
    </div><div class="result" aria-live="polite">
      <div class="fc"><strong>MM1</strong><span id="fc-result"></span></div>
      <div class="sfc"><strong>MMR</strong><span id="sfc-result"></span></div>
    </div><small>Guide thresholds with a kit in hand. Eligibility allows an attempt. Success can vary.</small>`;
    box.onchange = showEligibility;
    showEligibility();
  } else if (id === "P02") {
    box.innerHTML = `<div class="row"><b>MMR · Sample ratings</b>
      <label>Level <select id="level">${Object.keys(samples).map(n => `<option>${n}</option>`).join("")}</select></label>
    </div><table aria-label="MMR character ratings">
      <thead><tr><th>Role</th><th>Combat</th><th>Driving</th><th>Repair</th></tr></thead>
      <tbody id="ratings"></tbody></table><small>Without repair coaching. Bold marks each role’s highest rating.</small>`;
    byId("level").value = "20";
    box.onchange = showSample;
    showSample();
  } else if (id === "V01") {
    box.innerHTML = `<b>Owned chassis that change</b><table>
      <thead><tr><th>Slot</th><th>Location</th><th>MM1</th><th>MMR</th></tr></thead>
      <tbody><tr><td>05</td><td>Coastal cave</td><td>Panther</td><td>Tiger</td></tr>
      <tr><td>06</td><td>Port Slum</td><td>Tiger</td><td>Abrams</td></tr>
      <tr><td>08</td><td>Ghost Base</td><td>K-Tiger</td><td>White Tiger</td></tr></tbody></table>`;
  } else if (id === "M03") {
    box.innerHTML = `<b>Two approaches to Sol</b>
      <div class="result"><div class="fc"><strong>Surface · Both</strong><p>Freeza → Corona → Il Migra → Yuge → Ferry → Sol</p></div>
      <div class="sfc"><strong>East–west · MMR</strong><p>Freeza → Park at the train → Walk through → Sol</p></div></div>
      <small>Schematic only. The line also branches to Devil’s Tower and continues toward the Hell Gate region.</small>`;
  } else {
    box.hidden = true;
    box.onchange = null;
    box.replaceChildren();
  }
}

let reviews = {};
let category = "all";
let current = "";
let visible = [];

function loadReview() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    for (const { id } of comparisons) {
      const row = saved?.[id];
      if (row && Object.hasOwn(choices, row.choice) && typeof row.note === "string") {
        reviews[id] = { choice: row.choice, note: row.note };
      }
    }
    byId("save").textContent = "Local review";
  } catch {
    byId("save").textContent = "Storage unavailable · Export to keep changes";
  }
}

function saveReview(choice) {
  reviews[current] = { choice, note: byId("note").value };
  try {
    localStorage.setItem(storageKey, JSON.stringify(reviews));
    byId("save").textContent = "Saved locally";
  } catch {
    byId("save").textContent = "Session only · Export to keep changes";
  }
}

function showTopic(item) {
  for (const key of ["title", "kind", "mm1", "mmr", "proposal", "check"]) byId(key).textContent = item[key];
  byId("number").textContent = item.id + " / " + groupFor(item);
  byId("note").value = reviews[item.id]?.note ?? "";
  byId("source-count").textContent = `${item.refs.length} sources · Japanese`;
  byId("links").innerHTML = item.refs.map(key => {
    const { label, href, publisher, edition } = citation(key);
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">
      <span>${publisher} / ${edition}</span>${label} ↗</a>`;
  }).join("");
  byId("citations").open = false;
  showExhibit(item.id);
}

function showIndex() {
  const list = byId("index");
  const offset = list.scrollTop;
  list.innerHTML = visible.map(item => {
    const choice = choiceOf(item.id);
    return `<button type="button" data-id="${item.id}" aria-current="${item.id === current}">
      <small>${item.id}</small><span>${item.title}</span>
      <span title="${choices[choice]}" class="mark ${choice}" aria-hidden="true">${marks[choice]}</span>
      <span class="sr-only">${choices[choice]}</span></button>`;
  }).join("");
  list.scrollTop = offset;
  const selected = list.querySelector('[aria-current="true"]');
  if (selected) {
    const box = selected.getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    if (box.top < bounds.top) list.scrollTop += box.top - bounds.top;
    if (box.bottom > bounds.bottom) list.scrollTop += box.bottom - bounds.bottom;
  }
  byId("picker").innerHTML = visible.map(item =>
    `<option value="${item.id}">${item.id} · ${item.title} / ${choices[choiceOf(item.id)]}</option>`
  ).join("");
  byId("picker").value = current;
  byId("picker").disabled = !visible.length;
  byId("count").textContent = visible.length + (visible.length === 1 ? " topic" : " topics");
}

function render(preferred = current) {
  visible = selectTopics(category, byId("filter").value, byId("search").value);
  const item = visible.find(row => row.id === preferred) || visible[0];
  const changed = current !== item?.id;
  current = item?.id ?? "";
  const reviewed = comparisons.filter(row => choiceOf(row.id) !== "open").length;
  byId("counter").textContent = `${reviewed} / ${comparisons.length} reviewed`;
  byId("meter").value = reviewed;
  for (const button of byId("categories").children) {
    button.setAttribute("aria-pressed", button.dataset.group === category);
  }
  byId("empty").hidden = Boolean(item);
  byId("detail").hidden = !item;
  showIndex();
  if (!item) return;
  if (changed) {
    showTopic(item);
    if (location.hash !== "#" + current) location.replace("#" + current);
  }
  const i = visible.indexOf(item);
  byId("prev").disabled = i === 0;
  byId("next").disabled = i === visible.length - 1;
  for (const button of byId("choices").children) {
    button.setAttribute("aria-pressed", button.dataset.choice === choiceOf(current));
  }
}

function resetFilters() {
  category = "all";
  byId("search").value = "";
  byId("filter").value = "all";
}

function jump(id) {
  render(id);
  if (byId("detail").getBoundingClientRect().top < 0) byId("detail").scrollIntoView();
}

function init() {
  loadReview();
  byId("meter").max = comparisons.length;
  const categories = { all: "All topics", ...groups };
  byId("categories").innerHTML = Object.entries(categories).map(([key, label]) => {
    const count = comparisons.filter(row => key === "all" || row.id.startsWith(key)).length;
    return `<button type="button" data-group="${key}">${label}<small>${count}</small></button>`;
  }).join("");
  for (const [value, label] of Object.entries(choices)) {
    byId("filter").add(new Option(label, value));
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.choice = value;
    button.onclick = () => {
      saveReview(value);
      render();
    };
    byId("choices").append(button);
  }
  byId("categories").onclick = event => {
    const tab = event.target.closest("button");
    if (!tab) return;
    category = tab.dataset.group;
    render();
  };
  byId("filter").onchange = byId("search").oninput = () => render();
  byId("clear").onclick = () => { resetFilters(); render(); };
  byId("index").onclick = event => {
    const button = event.target.closest("button");
    if (!button) return;
    jump(button.dataset.id);
    byId("index").querySelector('[aria-current="true"]').focus({ preventScroll: true });
  };
  byId("picker").onchange = event => jump(event.target.value);
  byId("prev").onclick = () => jump(visible[visible.findIndex(row => row.id === current) - 1].id);
  byId("next").onclick = () => jump(visible[visible.findIndex(row => row.id === current) + 1].id);
  byId("note").oninput = () => saveReview(choiceOf(current));
  byId("export").onclick = () => {
    const link = document.createElement("a");
    const url = URL.createObjectURL(new Blob([makeReport()], { type: "text/markdown;charset=utf-8" }));
    link.href = url;
    link.download = "mm-review.md";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  window.onhashchange = () => {
    const id = location.hash.slice(1);
    if (id !== current && comparisons.some(item => item.id === id)) {
      resetFilters();
      jump(id);
    }
  };
  resetFilters();
  render(location.hash.slice(1) || "P01");
}

init();
