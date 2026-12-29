// Shared header and footer. Edit navigation here only.
(function () {
  var LI = "https://www.linkedin.com/in/skhanyiso-nkosi-4771b7196/";
  var lite = document.body.dataset.shell === "lite";
  var home = document.body.dataset.page === "home" ? "" : "index.html";
  var links = [["about","About"],["experience","Experience"],["projects","Work"],["skills","Skills"],["contact","Contact"]]
    .map(function (l) { return '<li><a href="' + home + "#" + l[0] + '">' + l[1] + "</a></li>"; }).join("");
  var li = '<a href="' + LI + '" target="_blank" rel="noopener">LinkedIn</a>';
  if (lite) {
    document.body.insertAdjacentHTML("afterbegin", '<div style="padding:14px 20px;display:flex;gap:20px;flex-wrap:wrap;background:#1a1a2e;font:600 15px sans-serif"><a style="color:#fff" href="index.html#projects">Back to portfolio</a><a style="color:#bbe1fa;margin-left:auto" href="' + LI + '" target="_blank" rel="noopener">LinkedIn</a></div>');
  } else {
    document.body.insertAdjacentHTML("afterbegin", '<header><nav><a class="logo" href="index.html"><span class="logo-initial">S</span><span class="logo-text">Nkosi</span></a><ul class="nav-links">' + links + "<li>" + li + '</li></ul><button class="menu-toggle" aria-label="Toggle menu"><span></span><span></span><span></span></button></nav></header>');
  }
  document.body.insertAdjacentHTML("beforeend", '<footer class="footer" style="text-align:center;padding:24px">© 2026 Skhanyiso Nkosi. ' + li + "</footer>");
})();
