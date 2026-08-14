const checks = [
  "Build static assets into public/",
  "Publish public/ with GitLab Pages",
  "Run GitLab SAST on repository source",
  "Run GitLab DAST against the deployed Pages URL"
];

const list = document.querySelector("#checklist");

for (const label of checks) {
  const item = document.createElement("li");
  item.textContent = label;
  list.append(item);
}
