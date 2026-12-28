(() => {
  const two = n => String(n).padStart(2, "0");
  function target() {
    const now = new Date();
    const day = [now.getFullYear(), two(now.getMonth()+1), two(now.getDate())].join("-");
    const clock = [now.getHours(), now.getMinutes(), now.getSeconds()].map(two).join("");
    const file = "_posts/" + day + "-" + clock + ".md";
    const content = [
      "---", 'title: "在这里写标题"', 'topic: "学习笔记"', "---", "",
      "## 今天学到了什么？", "", "", "## 试了一个例子", "", "", "## 下次想弄清什么？", "", ""
    ].join("\n");
    return "https://github.com/magicmei666/magicmei666.github.io/new/main/?filename=" +
      encodeURIComponent(file) + "&value=" + encodeURIComponent(content);
  }
  for (const a of document.querySelectorAll("[data-write]")) {
    const refresh = () => { a.href = target(); };
    refresh();
    a.addEventListener("click",refresh);
    a.addEventListener("contextmenu",refresh);
  }
  const input = document.querySelector("[type=search]");
  if (!input) return;
  const rows = Array.from(document.querySelectorAll("[data-note]"));
  const groups = document.querySelectorAll("[data-group]");
  const message = document.getElementById("nothing");
  const filter = () => {
    const q = input.value.trim().toLowerCase().split(/\s+/);
    let visible = 0;
    for (const row of rows) {
      const text = (row.textContent + " " + row.dataset.note).toLowerCase();
      row.hidden = !q.every(s => text.includes(s));
      if (!row.hidden) visible++;
    }
    for (const group of groups) group.hidden = !group.querySelector("[data-note]:not([hidden])");
    message.hidden = visible !== 0;
  };
  input.addEventListener("input",filter);
  window.addEventListener("pageshow",filter);
  filter();
})();