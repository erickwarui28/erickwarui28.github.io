(() => {
  const gh = "https://github.com/erickwarui28",
    li = "https://www.linkedin.com/in/erick-warui-328947100/",
    email = "mailto:erickwarui28@gmail.com";
  // Use the original cards as the single source for descriptions, stack and URLs.
  const view = document.getElementById("portfolio");
  const originalDemo = document.getElementById("opTodoWatchDemo");
  const demoHome = originalDemo.parentElement;
  const artwork = {
    "op-crm/": ["Web", "CRM", "#b6cafe"],
    "es-todo/": ["Web + Android", "es-todo/icon-192.png", "#b2efd0"],
    "PesaDiary/": ["Android", "PesaDiary/assets/logo512.png", "#fce0a6"],
    "wwjd/": ["Android", "wwjd/assets/logo-icon.svg", "#fbe6b9"],
    "op-cctv/": ["Android", "op-cctv/assets/icon.png", "#bcdbfa"],
    "op-flashback/": ["Android", "↶", "#c5b9ff"],
    "op-ma/": ["Web", "images/op-market-analysis.svg", "#ffcb9e"],
    "campus-fix/": ["Web", "CF", "#f7c9da"],
    "vibefinance/": ["Web demo", "vibefinance/icon.png", "#d0d7ff"],
  };
  const cardsByUrl = new Map(
    [...document.querySelectorAll("main.container article")].map((card) => [
      card.querySelector("a").getAttribute("href"),
      card,
    ])
  );
  const items = Object.entries(artwork).map(([url, [type, art, color]]) => {
    const card = cardsByUrl.get(url);
    return {
      name: card.querySelector("h3").innerHTML,
      url,
      type,
      art,
      color,
      desc: card.querySelector(".outcome").innerHTML,
      tech: card.querySelector(".stack").innerHTML,
      play: card.querySelector('a[href*="play.google.com"]')?.href,
    };
  });
  const icon = (i) => {
    let v = items[i].art,
      c = "icon i" + i;
    return v.includes(".")
      ? '<img alt="" class="' + c + '" src="' + v + '">'
      : '<span aria-hidden="true" class="' + c + '">' + v + "</span>";
  };
  const link = (href, label, cl = "") =>
    '<a class="' +
    cl +
    '" href="' +
    href +
    '" ' +
    (href.startsWith("http") ? 'target="_blank" rel="noopener"' : "") +
    ">" +
    label +
    "</a>";
  function actions(i) {
    const x = items[i];
    const label =
      i === 8 ? "Live demo" : x.play && i !== 1 ? "Learn more" : "Open app";
    return (
      '<div class="actions">' +
      link(x.url, label + " ↗") +
      (x.play ? link(x.play, "Google Play ↗") : "") +
      (i === 1 ? "<span data-demo-slot></span>" : "") +
      "</div>"
    );
  }
  const heroLinks =
    '<div class="cta">' +
    link("#work", "Explore work ↓", "btn") +
    link(gh, "GitHub ↗") +
    "</div>";
  function nav(n) {
    return (
      '<nav><a class="brand" href="#top">' +
      [
        '<span class="logo">EW</span> Erick Warui',
        'Erick Warui<i style="color:#ab3d21">✳</i>',
        "<span>✿</span> Erick Warui",
      ][n] +
      '</a><div class="links">' +
      link("#work", "Work") +
      link(gh, "GitHub ↗") +
      link(li, "LinkedIn ↗") +
      link("#contact", n === 1 ? "Get in touch ↗" : "Let’s talk ↗", "btn") +
      "</div></nav>"
    );
  }
  let stopOrbit;
  function animateOrbit(svg) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const rings = Array.from(svg.querySelectorAll("path")).map((path, i, paths) => {
      const u = (i * 2 * Math.PI) / paths.length;
      const x = Math.cos(u), y = 0.58 * Math.sin(u);
      return { path, u, dx: 0.89 * x + 0.46 * y, dy: 0.89 * y - 0.46 * x };
    });
    let visible = false, frame = 0, elapsed = 0, last = 0;
    function tick(now) {
      if (last) elapsed += Math.min(now - last, 64);
      last = now;
      const phase = (elapsed % 16000) * Math.PI / 8000;
      const twist = 1.15 * Math.sin(phase);
      const lift = 0.85 * Math.sin(2 * phase);
      // Only the ring centers change. Project their displacement through
      // the same camera as graphic() and reuse the original SVG outlines.
      for (const { path, u, dx, dy } of rings) {
        const dr = 23 * (Math.sin(3 * u + twist) - Math.sin(3 * u));
        const angle = 2 * u + 0.5;
        const dz = 0.815 * 54 * (Math.sin(angle + lift) - Math.sin(angle));
        const tx = dx * dr - 0.46 * dz;
        const ty = dy * dr - 0.89 * dz;
        path.setAttribute("transform", "translate(" + tx.toFixed(2) + " " + ty.toFixed(2) + ")");
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (reduced.matches) {
        elapsed = 0;
        rings.forEach(({ path }) => path.removeAttribute("transform"));
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(frame);
    };
  }

  function graphic() {
    let rings = "";
    for (let j = 0; j < 88; j++) {
      let u = (j * Math.PI * 2) / 88;
      let path = "";
      for (let i = 0; i <= 90; i++) {
        let t = (i * 2 * Math.PI) / 90,
          r = 146 + 64 * Math.cos(t) + 23 * Math.sin(3 * u);
        let x = r * Math.cos(u),
          y = r * Math.sin(u),
          z = 65 * Math.sin(t) + 54 * Math.sin(2 * u + 0.5);
        let b = 0.58 * y - 0.815 * z;
        path +=
          (i ? "L" : "M") +
          (265 + 0.89 * x + 0.46 * b).toFixed(1) +
          " " +
          (235 - 0.46 * x + 0.89 * b).toFixed(1);
      }
      rings +=
        '<path d="' +
        path +
        '" opacity="' +
        (0.44 + (0.53 * (Math.cos(u) + 1)) / 2) +
        '"/>';
    }
    return (
      '<svg viewBox="0 0 530 460" fill="none" stroke="url(#line)" stroke-width="1.3"><defs><linearGradient id="line" x2="1" y2="1"><stop stop-color="#dbff92"/><stop offset=".6" stop-color="#91eb8a"/><stop offset="1" stop-color="#58a894"/></linearGradient></defs>' +
      rings +
      "</svg>"
    );
  }
  const flower =
    '<svg viewBox="0 0 140 140" class="stamp">' +
    Array.from(
      { length: 22 },
      (_, i) =>
        '<ellipse cx="70" cy="70" rx="23" ry="67" fill="none" stroke="currentColor" stroke-width="1.35" transform="rotate(' +
        (i * 180) / 22 +
        ' 70 70)"/>'
    ).join("") +
    "</svg>";
  const box =
    '<div class="box"><svg viewBox="0 0 480 440" fill="none" stroke="#241737" stroke-width="3"><path d="M44 317Q-12 198 166 150T422 248Q486 362 247 329T88 112Q193 5 324 81" stroke-dasharray="8 9"/><path d="M235 149 Q250 212 304 214Q241 226 237 284Q224 226 166 219Q225 210 235 149Z" fill="#fcff74"/><path d="M400 41v57m-29-29h58m-48-20 39 39m0-39-39 39M64 305v60m-30-30h60m-51-21 42 42m0-42-42 42" stroke-width="6"/></svg>' +
    [1, 4, 5, 2].map(icon).join("") +
    "</div>";
  const dash =
    '<div class="dashboard" aria-label="Illustrative CRM dashboard"><div class="screen"><b>WorkSuite</b>　 /　 Overview<div class="nums"><div>Projects<strong>24</strong></div><div>Clients<strong>56</strong></div><div>Tickets<strong>12</strong></div></div><section>Project activity<svg viewBox="0 0 330 85" preserveAspectRatio="none"><path d="M0 22H330 M0 45H330 M0 70H330" stroke="#dbe1f3"/><path d="M0 71L26 47L48 58L89 29L115 42L164 15L202 32L230 22L258 34L300 10L333 6V85H0" fill="#ebf1ff"/><path d="M0 71L26 47L48 58L89 29L115 42L164 15L202 32L230 22L258 34L300 10L333 6" fill="none" stroke="#325bff" stroke-width="3"/></svg></section></div></div>';
  function scene(i) {
    return (
      '<div class="scene" style="--shade:' +
      items[i].color +
      '">' +
      (i === 4
        ? '<img alt="" class="shot" src="op-cctv/assets/01-home.png"><img alt="" class="shot" src="op-cctv/assets/03-storage.png">'
        : i === 1
        ? '<div class="mini" aria-hidden="true">' +
          icon(1) +
          " <b>Today</b><div><i></i>Review prototype<small>09:00</small></div><div><i></i>Plan next sprint<small>11:00</small></div><div><i></i>Test Android build</div></div>"
        : i === 0
        ? dash
        : icon(i)) +
      "</div>"
    );
  }
  window.renderPortfolio = function (theme) {
    const n = ["orbit", "editorial", "playful", "studio"].indexOf(theme);
    stopOrbit?.();
    stopOrbit = null;
    demoHome.append(originalDemo);
    view.hidden = true;
    view.replaceChildren();
    if (n < 0) return;
    view.className = theme;
    let hero = [
      '<section class="hero"><div class="art">' +
        (n === 0 ? graphic() : "") +
        '</div><div class="over">Available for remote work</div><h1>Erick Warui<span style="color:#c5fa68">.</span><br><em>Software</em> <br>Engineer</h1><p>I build web platforms and Android apps, from tools for small teams to private, on-device finance.</p>' +
        heroLinks +
        "</section>",
      '<section class="hero"><div><div class="over">Software engineer &nbsp; / &nbsp; 01–09</div><h1>Software<br><em>by Erick.</em></h1></div><div>' +
        flower +
        '<p>I’m Erick Warui, a software engineer building web and Android products. I work with teams around the world.</p><div class="cta">' +
        link("#work", "Browse projects ↓") +
        link(li, "LinkedIn ↗") +
        "</div></div></section>",
      '<section class="hero"><div><div class="over">Erick Warui &nbsp; / &nbsp; Software engineer</div><h1>Small screens.<br><em>Big ideas.</em></h1><p>I build apps for everyday problems, from finding a lost moment to making sense of M-Pesa spending.</p>' +
        heroLinks +
        "</div>" +
        box +
        "</section>",
      '<aside><span class="mark">EW</span><div><h2>Erick Warui</h2><p>Software engineer<br>Remote worldwide</p></div><div class="side">' +
        link("#top", "<span>⊞</span> Overview") +
        link("#work", "<span>≡</span> Projects") +
        link(gh, "<span>↗</span> GitHub") +
        link(li, "<span>↗</span> LinkedIn") +
        "</div>" +
        link("#contact", "Contact me ↗", "btn") +
        '</aside><main><div class="over">Portfolio / Software engineering</div><h1>Web platforms &amp;<br>Android applications.</h1><p>Full-stack development with Laravel, React, Kotlin and Python.</p><section class="lead"><div><span class="over" style="color:#cee0ff">Featured project</span><h2>ES-AI CRM<br>WorkSuite</h2><p>One place for teams to manage clients, projects, tickets and HR.</p>' +
        link("op-crm/", "Open WorkSuite ↗", "btn") +
        "</div>" +
        dash +
        "</section>",
    ][n];
    let order = [
      [4, 1, 0, 5, 2, 3, 6, 7, 8],
      [0, 4, 5, 1, 2, 3, 7, 6, 8],
      [5, 1, 4, 2, 3, 7, 6, 8, 0],
      [1, 2, 4, 5, 3, 6, 7, 8],
    ][n];
    let cards = order
      .map((i, j) => {
        let { name, type, desc, color, tech } = items[i],
          h = "<h3>" + name + "</h3>",
          p = "<p>" + desc + '</p><span class="tech">' + tech + "</span>",
          act = actions(i);
        return (
          '<article class="project" style="--shade:' +
          color +
          '">' +
          [
            scene(i) + '<div class="more">' + h + p + act + "</div>",
            '<span class="over">0' +
              (j + 1) +
              "</span><div>" +
              h +
              '<div class="tag">' +
              type +
              "</div></div><div>" +
              p +
              "</div>" +
              act,
            icon(i) + "<div>" + h + p + act + "</div>",
            '<div class="pair">' + icon(i) + h + "</div>" + p + act,
          ][n] +
          "</article>"
        );
      })
      .join("");
    view.innerHTML =
      '<div class="wrap" id="top">' +
      (n < 3 ? nav(n) : "") +
      hero +
      '<div class="title" id="work"><h2>' +
      ["Selected work", "Project index", "The app collection", "More projects"][
        n
      ] +
      '</h2><span class="pill">' +
      (n === 3 ? "08" : "09") +
      ' projects</span></div><div class="' +
      (n === 1 ? "index" : "grid") +
      '">' +
      cards +
      '</div><div class="mobile-links">' +
      link(gh, "GitHub ↗") +
      link(li, "LinkedIn ↗") +
      link(email, "Email ↗") +
      "</div>" +
      (n === 3 ? "</main>" : "") +
      "</div>";
    view.querySelector("[data-demo-slot]").replaceWith(originalDemo);
    view
      .querySelectorAll(".art,.box,.stamp,.scene,.dashboard")
      .forEach((el) => el.setAttribute("aria-hidden", "true"));
    view
      .querySelectorAll(".project")
      .forEach((card) =>
        card
          .querySelectorAll("a")
          .forEach((a) =>
            a.setAttribute(
              "aria-label",
              a.textContent.replace(" ↗", "") +
                " for " +
                card.querySelector("h3").textContent
            )
          )
      );
    if (n !== 3) view.querySelector(".wrap").setAttribute("role", "main");
    view.hidden = false;
    if (n === 0) stopOrbit = animateOrbit(view.querySelector('.art svg'));
  };
})();
