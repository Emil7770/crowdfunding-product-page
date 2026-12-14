var raised = 89914;
var goal = 100000;
var backers = 5007;
var bambooLeft = 101;
var blackLeft = 64;
var mahoganyLeft = 0;
var bookmarked = false;

var names = ["none", "bamboo", "black", "mahogany"];

function formatNumber(number) {
  return number.toLocaleString("en-US");
}

function setLeft(name, left) {
  var items = document.getElementsByClassName("left-" + name);
  for (var i = 0; i < items.length; i++) {
    items[i].textContent = left;
  }

  var reward = document.getElementById("reward-" + name);
  var option = document.getElementById("option-" + name);
  var button = document.getElementById("button-" + name);
  var radio = document.getElementById("radio-" + name);

  if (left === 0) {
    reward.classList.add("out");
    option.classList.add("out");
    button.disabled = true;
    button.textContent = "Out of Stock";
    radio.disabled = true;
  }
}

function updatePage() {
  document.getElementById("raised").textContent = formatNumber(raised);
  document.getElementById("backers").textContent = formatNumber(backers);

  var percent = raised / goal * 100;
  if (percent > 100) {
    percent = 100;
  }
  document.getElementById("progressBar").style.width = percent + "%";

  setLeft("bamboo", bambooLeft);
  setLeft("black", blackLeft);
  setLeft("mahogany", mahoganyLeft);
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("open");
}

function toggleBookmark() {
  var button = document.getElementById("bookmarkButton");
  var circle = document.getElementById("bookmarkCircle");
  var icon = document.getElementById("bookmarkIcon");
  var text = document.getElementById("bookmarkText");

  if (bookmarked === false) {
    bookmarked = true;
    button.classList.add("active");
    circle.setAttribute("fill", "#3cb3ab");
    icon.setAttribute("fill", "white");
    text.textContent = "Bookmarked";
  } else {
    bookmarked = false;
    button.classList.remove("active");
    circle.setAttribute("fill", "#2F2F2F");
    icon.setAttribute("fill", "#B1B1B1");
    text.textContent = "Bookmark";
  }
}

function selectOption(name) {
  for (var i = 0; i < names.length; i++) {
    var option = document.getElementById("option-" + names[i]);
    var panel = document.getElementById("panel-" + names[i]);
    option.classList.remove("selected");
    if (panel) {
      panel.classList.add("hidden");
    }
  }

  document.getElementById("option-" + name).classList.add("selected");
  document.getElementById("panel-" + name).classList.remove("hidden");
  document.getElementById("radio-" + name).checked = true;
}

function openModal(name) {
  document.getElementById("modalBackdrop").classList.remove("hidden");
  document.body.style.overflow = "hidden";

  if (name !== "") {
    selectOption(name);
  }
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
  document.body.style.overflow = "auto";
}

function closeSuccess() {
  document.getElementById("successBackdrop").classList.add("hidden");
  document.body.style.overflow = "auto";
  window.scrollTo(0, 0);
}

function getMinimum(name) {
  if (name === "none") {
    return 1;
  }
  if (name === "bamboo") {
    return 25;
  }
  if (name === "black") {
    return 75;
  }
  return 200;
}

function confirmPledge(name) {
  var amount = Number(document.getElementById("amount-" + name).value);
  var minimum = getMinimum(name);
  var error = document.getElementById("error-" + name);

  if (amount < minimum || amount % 1 !== 0) {
    error.textContent = "Please enter a whole number of at least $" + minimum;
    return;
  }

  error.textContent = "";
  raised = raised + amount;
  backers = backers + 1;

  if (name === "bamboo") {
    bambooLeft = bambooLeft - 1;
  }
  if (name === "black") {
    blackLeft = blackLeft - 1;
  }

  updatePage();
  closeModal();
  document.getElementById("successBackdrop").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

updatePage();
