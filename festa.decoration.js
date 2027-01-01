
/* DECORATION SETTINGS */

const decoration = {
  on: true,
  iconfall: ["❄️"]
};


/* DECORATION ENGINE */

(function () {

  if (window.__BSDecorationLoaded) return;
  window.__BSDecorationLoaded = true;

  function init() {

    const style = document.createElement("style");

    style.textContent = `
      #bsIconFall {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 999999;
        display: none;
      }

      .bsFallIcon {
        position: absolute;
        top: -50px;
        line-height: 1;
        user-select: none;
        pointer-events: none;
        will-change: transform, opacity;
        animation: bsFall linear forwards;
      }

      @keyframes bsFall {
        0% {
          transform: translate3d(0, -50px, 0) rotate(0deg);
          opacity: 0;
        }

        10%, 90% {
          opacity: 1;
        }

        100% {
          transform: translate3d(var(--drift), 110vh, 0)
                     rotate(var(--rotation));
          opacity: 0;
        }
      }
    `;

    document.head.appendChild(style);

    const layer = document.createElement("div");
    layer.id = "bsIconFall";
    document.body.appendChild(layer);

    let timer = null;
    let active = 0;

    const maxParticles = 45;

    function createIcon() {

      if (!decoration.on || !decoration.iconfall.length) return;
      if (active >= maxParticles) return;

      const icon = document.createElement("span");

      icon.className = "bsFallIcon";

      icon.textContent = decoration.iconfall[
        Math.floor(Math.random() * decoration.iconfall.length)
      ];

      icon.style.left = Math.random() * 100 + "%";
      icon.style.fontSize = (5 + Math.random() * 15) + "px";
      icon.style.animationDuration = (5 + Math.random() * 5) + "s";

      icon.style.setProperty("--drift", (Math.random() * 200 - 100) + "px");
      icon.style.setProperty("--rotation", (Math.random() * 700 - 350) + "deg");

      layer.appendChild(icon);
      active++;

      icon.addEventListener("animationend", () => {
        icon.remove();
        active--;
      }, { once: true });

    }

    function stop() {
      clearInterval(timer);
      timer = null;
      layer.replaceChildren();
      layer.style.display = "none";
      active = 0;
    }

    function start() {

      stop();

      if (!decoration.on || !decoration.iconfall.length) return;

      layer.style.display = "block";

      for (let i = 0; i < 12; i++) {
        setTimeout(() => {
          if (decoration.on) createIcon();
        }, i * 120);
      }

      timer = setInterval(createIcon, 180);
    }

    window.BSDecoration = {
      start,
      stop,
      refresh: start,
      update: () => decoration.on ? start() : stop()
    };

    if (decoration.on) start();

  }

  if (document.body) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  }

})();
