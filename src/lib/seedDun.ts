// Delt løvetann-dun-grafikk og -lag — brukt av rbSeedWind (hover på
// Utforsk-rutene, kategori-kortene og knappene). Selve illustrasjonen,
// kontur-skyggen og det delte overlegget defineres bare ett sted.
export const R = (a: number, b: number) => a + Math.random() * (b - a);

function dunSvg(): string {
  let hairs = "";
  for (let i = 0; i < 15; i++) {
    const a = -Math.PI + (i / 14) * Math.PI;
    hairs += "M10 11L" + (10 + Math.cos(a) * 9).toFixed(1) + " " + (11 + Math.sin(a) * 9).toFixed(1);
  }
  return (
    '<svg viewBox="0 0 20 34" style="display:block;width:100%;height:100%;overflow:visible"><path d="' +
    hairs +
    '" fill="none" stroke="#fbf6ea" stroke-width=".7" stroke-linecap="round" opacity=".95"/><path d="M10 11V27" stroke="#fbf6ea" stroke-width=".9"/><ellipse cx="10" cy="29.5" rx="1.4" ry="3" fill="#8a6a3a"/><circle cx="10" cy="11" r=".9" fill="#fbf6ea"/></svg>'
  );
}

const DUN = dunSvg();

let sharedLayer: HTMLElement | null = null;

/** Ett delt position:fixed; inset:0; pointer-events:none; overflow:visible
    -lag over HELE siden (opprettes én gang, lazy), ikke ett eget fixed-lag
    per frø og ikke inne i ruten/knappen selv. Alle frø er absolutt
    posisjonerte barn av dette laget. */
export function getSeedLayer(): HTMLElement {
  if (sharedLayer && sharedLayer.isConnected) return sharedLayer;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;overflow:visible;z-index:9999";
  document.body.appendChild(layer);
  sharedLayer = layer;
  return layer;
}

/** Bygger (men fester IKKE) ett frø-element klart til å animeres med WAAPI
    og fjernes av kalleren. Ingen CSS-transition eller -animation settes her
    — bare statisk inline stil, bevegelsen kommer utelukkende fra
    el.animate(). Kontur-skyggen i to lag er med vilje sterk — rutene/
    knappene får ofte en krembakgrunn ved hover som nesten er identisk med
    frøets egen kremfarge; uten den tydelige mørke konturen forsvinner
    frøene akkurat der de skal synes best. */
export function createDunSeedElement(w: number, h: number): HTMLElement {
  const el = document.createElement("i");
  el.setAttribute("aria-hidden", "true");
  el.style.cssText =
    "position:absolute;left:0;top:0;will-change:transform,opacity;filter:drop-shadow(0 0 1px rgba(17,17,16,.75)) drop-shadow(0 0 2.5px rgba(17,17,16,.4));width:" +
    w +
    "px;height:" +
    h +
    "px";
  el.innerHTML = DUN;
  return el;
}
