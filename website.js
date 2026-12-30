const $ = id => document.getElementById(id);

const label = b => `CRAN ${b.version} (${b.size})`;

async function load() {
  let data;
  try {
    const r = await fetch("build/index.json", { cache: "no-store" });
    if (!r.ok) return;
    data = await r.json();
  } catch { return; } // fetch does not work over file://
  const builds = data.builds; // newest first
  const latest = builds[0];

  if ($("screens")) for (const src of data.screens) {
    const img = new Image();
    img.src = src;
    img.alt = "CRAN screenshot";
    $("screens").append(img);
  }
  if (!latest) return;
  if ($("latest")) $("latest").textContent = label(latest);
  if ($("log")) for (const b of builds) {
    const li = document.createElement("li");
    li.textContent = `CRAN ${b.version}, ${b.date}`;
    $("log").append(li);
  }
  if ($("file")) {
    $("file").textContent = label(latest);
    $("get").href = latest.file;
    $("get").hidden = false;
  }
}

load();
