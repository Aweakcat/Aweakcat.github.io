// 页面逻辑。日常更新只需改 data 中的文件。
(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const ids = ["profile", "about", "skillsData", "projectsData", "hobbiesData", "lifeData", "studyData", "contactData"];
  const missing = ids.filter(key => !window[key]);
  if (missing.length) {
    $("main").textContent = "请检查以下文件的路径、英文引号和逗号：" +
      missing.map(key => "data/" + key.replace(/Data$/, "") + ".js").join("、");
    return;
  }
  const {profile, about, skillsData, projectsData, hobbiesData, lifeData, studyData, contactData} = window;
  const values = {...profile, email: contactData.email, hobbyIntro: hobbiesData.intro};
  const fill = text => text.replace(/\{(\w+)\}/g, (match, key) =>
    typeof values[key] === "string" ? values[key] : match);

  function add(parent, tag, text, className = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    parent.append(node);
    return node;
  }

  function link(parent, label, url, style, external = false) {
    if (!url || !/^(#|https?:\/\/|mailto:)/i.test(url)) return;
    const a = add(parent, "a", label, style);
    a.href = url;
    if (external) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  }

  const links = $("#links");
  document.title = fill(profile.title);
  $(".logo").textContent = $("h1").textContent = profile.name;
  $(".eyebrow").textContent = profile.greeting;
  $(".hero-desc").textContent = fill(profile.intro);
  $(".cta .btn-primary").textContent = profile.projectButton;
  $(".cta .btn-ghost").textContent = profile.contactButton;
  $(".footer .container").textContent = fill(profile.footer);
  profile.tags.forEach(tag => add($(".hero .tag-row"), "span", fill(tag), "tag accent"));

  const photo = $(".avatar img");
  const fallback = $("#avatarFallback");
  fallback.textContent = profile.fallback || Array.from(profile.name)[0] || "";
  photo.alt = profile.name + "的头像";
  photo.onload = () => {
    photo.hidden = false;
    fallback.classList.remove("visible");
  };
  if (profile.avatar) photo.src = profile.avatar;

  function section(id, data) {
    const root = $("#" + id);
    root.hidden = false;
    link(links, data.nav, "#" + id);
    root.querySelector("h2").textContent = data.title;
    const subtitle = root.querySelector(".section-sub");
    subtitle.textContent = data.subtitle;
    subtitle.hidden = !data.subtitle;
    return root;
  }

  section("about", about);
  about.paragraphs.forEach(line => {
    if (!fill(line)) return;
    const p = add($(".about-text"), "p", "");
    line.split("**").forEach((part, i) => {
      if (i % 2) add(p, "strong", fill(part));
      else p.append(fill(part));
    });
  });
  about.facts.forEach(([key, value]) => {
    if (!fill(value)) return;
    const li = add($(".about-card ul"), "li", "");
    add(li, "span", key);
    li.append(" " + fill(value));
  });

  section("skills", skillsData);
  skillsData.groups.forEach(group => {
    const box = add($(".skill-groups"), "div", "", "skill-group");
    const title = add(box, "h3", "");
    add(title, "span", "", group.color === "blue" ? "dot" : "dot " + group.color);
    title.append(group.title);
    const row = add(box, "div", "", "tag-row");
    group.items.forEach(item => add(row, "span", item, "tag"));
  });

  // 空的附加分区同时隐藏导航。项目区保留原首页按钮对应的锚点。
  for (const [id, data] of Object.entries({
    projects: projectsData, hobbies: hobbiesData, life: lifeData, study: studyData
  })) {
    if (!data.records.length && id !== "projects") continue;
    const grid = section(id, data).querySelector(".proj-grid");
    for (const record of data.records) {
      const card = $("#card").content.firstElementChild.cloneNode(true);
      card.querySelector("h3").textContent = record.title;
      const date = card.querySelector("time");
      if (record.date) date.textContent = record.date;
      else date.remove();
      const img = card.querySelector("img");
      if (record.image) {
        img.alt = record.alt || record.title;
        img.src = record.image;
      } else img.remove();
      card.querySelector("p").textContent = record.text;
      const row = card.querySelector(".tags");
      if (record.tags?.length) record.tags.forEach(tag => add(row, "span", tag, "tag"));
      else row.remove();
      link(card, data.linkLabel, record.url, "proj-link", true);
      grid.append(card);
    }
  }

  link(links, contactData.nav, "#contact");
  $(".contact-card h3").textContent = contactData.title;
  $(".contact-card p").textContent = contactData.text;
  const buttons = $(".contact-links");
  if (contactData.email) link(buttons, contactData.emailButton, "mailto:" + contactData.email, "btn btn-primary");
  contactData.links.forEach(item => link(buttons, item.label, item.url, "btn btn-ghost", true));

  const menu = $("#menuBtn");
  function showMenu(open) {
    links.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  }
  menu.addEventListener("click", () => showMenu(!links.classList.contains("open")));
  links.addEventListener("click", event => {
    if (event.target.closest("a")) showMenu(false);
  });
})();
