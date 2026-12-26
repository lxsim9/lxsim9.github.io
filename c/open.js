"use strict";

// Turns this page's "?s=160025&i=2" into the app's own link. The same limits as in ComicLink.swift.
(function () {
  const asked = new URLSearchParams(location.search);

  // One number of plain digits, or null. Something given twice is nobody's guess.
  function number(name, digits) {
    const found = asked.getAll(name);
    if (found.length !== 1 || !/^[0-9]+$/.test(found[0]) || found[0].length > digits) return null;
    return Number(found[0]);
  }

  const series = number("s", 9);
  const issue = number("i", 7);
  if (!series) {
    document.getElementById("broken").hidden = false;
    return;
  }

  const address = "babacomics://series/" + series + (issue === null ? "" : "?issue=" + issue);
  const button = document.getElementById("open");
  button.href = address;
  button.hidden = false;

  // Tried once by itself, for whoever got here because iOS didn't open the app from the link. Not while the page is out of
  // sight: then the app may be in front already, and would be opened a second time. Safari loads a page anew when someone comes back to it later, and must not throw them into the app again.
  window.addEventListener("load", function () {
    if (document.visibilityState !== "visible") return;
    try {
      if (sessionStorage.getItem(address)) return;
      sessionStorage.setItem(address, "tried");
    } catch (error) {
      return;
    }
    location.href = address;
  });
})();
