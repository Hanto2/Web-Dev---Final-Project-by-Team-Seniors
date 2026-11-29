// URL Threat Inspector: switch active tab and panel
const tabs = document.querySelectorAll(".lab-tab");
const panels = document.querySelectorAll(".lab-panel");

for (let i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function () {
        document.querySelector(".lab-tab.active").classList.remove("active");
        document.querySelector(".lab-panel.active").classList.remove("active");

        tabs[i].classList.add("active");
        panels[i].classList.add("active");
    });
}

// Click-to-copy phone numbers in the reporting directory
const phoneLinks = document.querySelectorAll(".hotline-tile, .dispatch-phone");

for (const link of phoneLinks) {
    const box = link.querySelector(".hotline-num") || link;
    const number = box.textContent.trim();

    link.addEventListener("click", function (event) {
        event.preventDefault();
        navigator.clipboard.writeText(number);
        box.textContent = "Copied!";
        setTimeout(function () { box.textContent = number; }, 1500);
    });
}

// Community Report Form: log reports in the page (resets on refresh)
const reportForm = document.getElementById("report-form");
const flaggedList = document.getElementById("flagged-list");

reportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const category = document.querySelector('input[name="category"]:checked').value;
    const target = document.getElementById("target-input").value.trim();
    const details = document.getElementById("details-input").value.trim();

    if (details === "") return;

    const item = document.createElement("li");
    item.className = "flagged-item";
    item.innerHTML =
        '<span class="flagged-badge"></span>' +
        '<p class="flagged-target"></p>' +
        '<p class="flagged-details"></p>';

    item.querySelector(".flagged-badge").textContent = category;
    item.querySelector(".flagged-target").textContent = target;
    item.querySelector(".flagged-details").textContent = details;

    flaggedList.prepend(item);
    document.getElementById("flagged-count").textContent = flaggedList.children.length + " logged";
    document.getElementById("flagged-feed").classList.remove("hidden");
    reportForm.reset();
});