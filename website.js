// screenshots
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
    builds = await r.json();
  } catch (e) {
    console.error("builds.json:", e);
    return;
  }
  // "latest"
  const { latest, ...versions } = builds;
  const list = Object.entries(versions).reverse();
  let url = versions[latest] || latest || list[0]?.[1];
  if (!url) return;
  if (!list.some(([, u]) => u === url)) list.unshift(["latest", url]);

  $("get").href = url;
  for (const [v, u] of list) {
    const li = document.createElement("li");
    li.append(link(v, u));
    $("log").append(li);
  }
}

load();
