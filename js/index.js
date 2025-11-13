var modeContainer = document.querySelector("div.nav .mood");
var sunIcon = document.querySelector("div.nav .mood .icon .sun");
var moonIcon = document.querySelector("div.nav .mood .icon .moon");
var bodyEl = document.querySelector("body");
var headList = document.querySelector(".list h2");
var navBar = document.querySelector("div.nav");
var listChose = document.querySelectorAll(".list ul li");
var allBtn = document.getElementById("all");
var activeBtn = document.getElementById("active");
var inactiveBtn = document.getElementById("inactive");
var cardsEl = document.querySelectorAll(".cad");
var cardHead = document.querySelectorAll(".cad header div.text h4");
var cardPara = document.querySelectorAll(".cad header div.text p");
var inputElement = document.querySelectorAll(".inner2 .toggle-checkbox");
var cardMain = document.querySelectorAll(".cards .cardMain");
var removeBtn = document.querySelectorAll(".inner2 button");

modeContainer.addEventListener("click", function () {
  if (sunIcon.classList.contains("d-block")) {
    sunIcon.classList.remove("d-block");
    sunIcon.classList.add("d-none");
    moonIcon.classList.remove("d-none");
    moonIcon.classList.add("d-block");
  } else {
    moonIcon.classList.remove("d-block");
    moonIcon.classList.add("d-none");
    sunIcon.classList.add("d-block");
    sunIcon.classList.remove("d-none");
  }
  if (bodyEl.classList.contains("dark-mode-body")) {
    bodyEl.classList.remove("dark-mode-body");
    bodyEl.classList.add("light-mode-body");
  } else {
    bodyEl.classList.add("dark-mode-body");
    bodyEl.classList.remove("light-mode-body");
  }
  if (headList.classList.contains("dark-mode-head")) {
    headList.classList.remove("dark-mode-head");
    headList.classList.add("light-mode-head");
  } else {
    headList.classList.add("dark-mode-head");
    headList.classList.remove("light-mode-head");
  }
  if (navBar.classList.contains("dark-mode-nav")) {
    navBar.classList.remove("dark-mode-nav");
    navBar.classList.add("light-mode-nav");
  } else {
    navBar.classList.add("dark-mode-nav");
    navBar.classList.remove("light-mode-nav");
  }
  for (var i = 0; i < listChose.length; i++) {
    if (listChose[i].classList.contains("dark-mode-list")) {
      listChose[i].classList.remove("dark-mode-list");
      listChose[i].classList.add("light-mode-list");
    } else {
      listChose[i].classList.add("dark-mode-list");
      listChose[i].classList.remove("light-mode-list");
    }
  }
  for (var i = 0; i < cardsEl.length; i++) {
    if (cardsEl[i].classList.contains("dark-mode-card")) {
      cardsEl[i].classList.remove("dark-mode-card");
      cardsEl[i].classList.add("light-mode-card");
    } else {
      cardsEl[i].classList.add("dark-mode-card");
      cardsEl[i].classList.remove("light-mode-card");
    }
  }
  for (var i = 0; i < cardHead.length; i++) {
    if (cardHead[i].classList.contains("dark-mode-head")) {
      cardHead[i].classList.remove("dark-mode-head");
      cardHead[i].classList.add("light-mode-head");
    } else {
      cardHead[i].classList.add("dark-mode-head");
      cardHead[i].classList.remove("light-mode-head");
    }
  }
  for (var i = 0; i < cardPara.length; i++) {
    if (cardPara[i].classList.contains("dark-mode-para")) {
      cardPara[i].classList.remove("dark-mode-para");
      cardPara[i].classList.add("light-mode-para");
    } else {
      cardPara[i].classList.add("dark-mode-para");
      cardPara[i].classList.remove("light-mode-para");
    }
  }
});

for (var i = 0; i < listChose.length; i++) {
  listChose[i].addEventListener("click", function (e) {
    listChose.forEach(function (li) {
      li.classList.remove("active");
    });
    e.target.classList.add("active");
  });
}
function showCard(el) {
  el.classList.remove("d-none");
}
function hideCard(el) {
  el.classList.add("d-none");
}

// All => show all cards
allBtn.addEventListener("click", function () {
  cardMain.forEach(function (card) {
    showCard(card);
  });
});
// Active => show only checked
activeBtn.addEventListener("click", function () {
  cardMain.forEach(function (card) {
    var checkbox = card.querySelector("input.toggle-checkbox");
    if (checkbox && checkbox.checked) {
      showCard(card);
    } else {
      hideCard(card);
    }
  });
});

// Inactive => show only unchecked
inactiveBtn.addEventListener("click", function () {
  cardMain.forEach(function (card) {
    var checkbox = card.querySelector("input.toggle-checkbox");
    if (checkbox && !checkbox.checked) {
      showCard(card);
    } else {
      hideCard(card);
    }
  });
});

// remove function
for (var i = 0; i < removeBtn.length; i++) {
  removeBtn[i].addEventListener("click", function (e) {
    var card = e.target.closest(".cardMain");
    if (card) {
      card.remove();
    }
  });
}
