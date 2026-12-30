// Screenshots: screens/1.png ... screens/5.png
const SCREENS = [1, 2, 3, 4, 5].map(n => `screens/${n}.png`);
const $ = id => document.getElementById(id);

if ($("screens")) for (const src of SCREENS) {
  const img = new Image();
  img.alt = "CRAN screenshot";
  img.onerror = () => img.remove();
  img.src = src;
  $("screens").append(img);
}

function link(version, url) {
  const a = document.createElement("a");
  a.href = url;
  a.textContent = `CRAN ${version}`;
  return a;
}

async function load() {
  let builds;
  try {
    const r = await fetch("builds.json", { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    // newest version first: a1.0.10 goes above a1.0.9
    builds = Object.entries(await r.json())
      .sort(([a], [b]) => b.localeCompare(a, "en", { numeric: true }));
  } catch (e) {
    console.error("builds.json:", e);
    return;
  }
  if (!builds.length) return;
  const [version, url] = builds[0];

  if ($("latest")) $("latest").replaceChildren(link(version, url));
  if ($("log")) for (const [v, u] of builds) {
    const li = document.createElement("li");
    li.append(link(v, u));
    $("log").append(li);
  }
  if ($("file")) {
    $("file").textContent = `CRAN ${version}`;
    $("get").href = url;
    $("get").hidden = false;
  }
}

load();
