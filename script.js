"use strict";
const list = document.querySelector("#signatory-list");
const signatories = Array.isArray(window.DOGMA26_SIGNATORIES) ? window.DOGMA26_SIGNATORIES : [];
for (const entry of signatories) {
  if (!entry.artist) continue;
  const li = document.createElement("li");
  const name = document.createElement("span");
  name.textContent = entry.artist;
  li.append(name);
  if (entry.signed) {
    const time = document.createElement("time");
    time.dateTime = entry.signed;
    time.textContent = entry.signed;
    li.append(time);
  }
  list.append(li);
}
document.querySelector("#signatory-empty").hidden = list.children.length > 0;
const form = document.querySelector("#application-form");
const fields = form.elements;
const status = document.querySelector("#application-status");
const preview = document.querySelector("#application-preview");
const applicationText = document.querySelector("#application-text");

function prepareApplication() {
  for (const field of ["artist", "release", "recorded", "location", "medium", "documentation"]) {
    const input = fields[field];
    input.setCustomValidity(input.value.trim() ? "" : "Please complete this field.");
  }
  if (!form.reportValidity()) return null;
  const value = key => fields[key].value.trim();
  const subject = "dogma26 certificate application: " + value("artist") + " — " + value("release");
  const body = [
    "dogma26 CERTIFICATE APPLICATION", "",
    "Artist: " + value("artist"),
    "Release: " + value("release"),
    "Recorded: " + value("recorded"),
    "Location: " + value("location"),
    "Recording medium: " + value("medium"),
    "Release or listening link: " + (value("releaseLink") || "Not provided"),
    "", "Recording process and documentation:", value("documentation"),
    "", "I affirm compliance with all five dogma26 rules and submit this release for review."
  ].join("\r\n");
  applicationText.value = body;
  preview.hidden = false;
  return { subject, body };
}

form.addEventListener("input", (event) => {
  if (typeof event.target.setCustomValidity === "function") event.target.setCustomValidity("");
  preview.hidden = true;
  status.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const application = prepareApplication();
  if (!application) return;
  status.textContent = "Your email draft is ready. If your email app does not open, copy the application and send it to the address above.";
  window.location.href = "mailto:bangmarkus@gmail.com?subject=" + encodeURIComponent(application.subject) + "&body=" + encodeURIComponent(application.body);
});

document.querySelector("#copy-application").addEventListener("click", async () => {
  const application = prepareApplication();
  if (!application) return;
  try {
    await navigator.clipboard.writeText(application.body);
    status.textContent = "Application copied. Paste it into an email to the address above.";
  } catch {
    applicationText.focus();
    applicationText.select();
    status.textContent = "Select and copy the prepared application below, then paste it into your email.";
  }
});

form.querySelector('button[type="submit"]').disabled = false;
document.querySelector("#copy-application").disabled = false;
