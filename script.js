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
const hasSignatories = list.children.length > 0;
document.querySelector("#signatories").hidden = !hasSignatories;
document.querySelector("#signatories-link").hidden = !hasSignatories;
