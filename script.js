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
const form = document.querySelector("#certificate-form");
const fields = form.elements;
const today = new Date();
fields.signed.value = [today.getFullYear(), String(today.getMonth()+1).padStart(2,"0"), String(today.getDate()).padStart(2,"0")].join("-");
const set = (id,value,fallback="—") => document.querySelector("#"+id).textContent = value.trim() || fallback;
function sync() {
  set("p-release", fields.release.value, "Release title");
  set("p-artist", fields.artist.value, "Artist name");
  set("p-signature", fields.artist.value, "Artist name");
  set("p-recorded", fields.recorded.value);
  set("p-location", fields.location.value);
  set("p-medium", fields.medium.value);
  document.querySelector("#medium-row").hidden = !fields.medium.value.trim();
  set("p-signed", fields.signed.value);
  const complete = form.checkValidity() && ["artist","release","recorded","location"].every(k => fields[k].value.trim());
  document.querySelector("#certificate-status").textContent = complete ? "SELF-DECLARED COMPLIANCE" : "DRAFT — NOT YET AFFIRMED";
  return complete;
}
form.addEventListener("input", sync);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (sync()) window.print();
  else if (form.checkValidity()) alert("Please fill in the required release details.");
});
sync();
