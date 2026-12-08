const messages = {
  success: { title: "Success!", text: "Your action was completed.", icon: "✓" },
  info: { title: "Information", text: "Information message for you.", icon: "ⓘ" },
  warning: { title: "Warning!", text: "Please be careful.", icon: "⚠" },
  error: { title: "Error!", text: "Something went wrong.", icon: "×" }
};

function bindDismiss(container) {
  container.querySelectorAll(".close").forEach(button => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => dismiss(button.closest(".snackbar")));
  });
}

function dismiss(item) {
  if (!item || item.classList.contains("is-removing")) return;
  item.classList.add("is-removing");
  item.addEventListener("animationend", () => item.remove(), { once: true });
}

document.querySelectorAll(".snackbar-list").forEach(bindDismiss);

function makeSnackbar(type, style) {
  const data = messages[type];
  const item = document.createElement("article");
  item.className = `snackbar ${style} ${type}`;
  const icon = document.createElement("span");
  icon.className = "icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = data.icon;

  const message = document.createElement("div");
  message.className = "message";
  const title = document.createElement("strong");
  title.textContent = data.title;
  const text = document.createElement("small");
  text.textContent = data.text;
  message.append(title, text);

  const close = document.createElement("button");
  close.className = "close";
  close.type = "button";
  close.setAttribute("aria-label", `Dismiss ${type} notification`);
  close.textContent = "×";
  close.addEventListener("click", () => dismiss(item));

  item.append(icon, message, close);
  return item;
}

document.getElementById("trigger").addEventListener("click", () => {
  const type = document.getElementById("type").value;
  const style = document.getElementById("style").value;
  const liveList = document.getElementById("live-list");
  const item = makeSnackbar(type, style);
  liveList.prepend(item);

  // Keep the live demo tidy if several notifications are triggered.
  while (liveList.children.length > 4) {
    dismiss(liveList.lastElementChild);
  }
});

document.getElementById("reset").addEventListener("click", () => {
  document.querySelectorAll(".snackbar-list .snackbar").forEach(item => item.remove());
  const basic = document.getElementById("basic-list");
  const premium = document.getElementById("premium-list");
  const order = ["success", "info", "warning", "error"];
  order.forEach(type => {
    const data = messages[type];
    [basic, premium].forEach((list, index) => {
      const item = makeSnackbar(type, index === 0 ? "basic" : "premium");
      list.append(item);
    });
  });
  document.getElementById("live-list").replaceChildren();
});
