// DashCore — main script (charts use Chart.js CDN; everything else is dependency-free)
(function () {
  "use strict";

  /* Dark / light theme (saved in localStorage) */
  var saved = null;
  try { saved = localStorage.getItem("dashcore-theme"); } catch (e) {}
  if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      if (dark) document.documentElement.removeAttribute("data-theme");
      else document.documentElement.setAttribute("data-theme", "dark");
      try { localStorage.setItem("dashcore-theme", dark ? "light" : "dark"); } catch (e) {}
      btn.textContent = dark ? "🌙" : "☀️";
    });
    btn.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";
  });

  /* Mobile sidebar */
  var menuBtn = document.querySelector(".menu-btn");
  var sidebar = document.querySelector(".sidebar");
  var overlay = document.querySelector(".overlay");
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
  }
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      if (overlay) overlay.classList.toggle("show");
    });
  }
  if (overlay) overlay.addEventListener("click", closeSidebar);

  /* Toast helper */
  window.dashToast = function (msg) {
    var t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, 3200);
  };

  /* Demo forms: prevent reload, show confirmation.
     Replace with your backend endpoint / fetch() call in production. */
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      dashToast(form.getAttribute("data-demo") || "Saved successfully (demo).");
    });
  });

  /* Table search filter (tables page) */
  var filter = document.getElementById("table-filter");
  if (filter) {
    filter.addEventListener("input", function () {
      var q = filter.value.toLowerCase();
      document.querySelectorAll("#data-table tbody tr").forEach(function (row) {
        row.style.display = row.textContent.toLowerCase().indexOf(q) > -1 ? "" : "none";
      });
    });
  }

  /* Charts — Chart.js from CDN. If offline / CDN blocked, show fallback note. */
  function chartColors() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    return { grid: dark ? "rgba(148,163,184,.15)" : "rgba(100,116,139,.12)",
             text: dark ? "#94a3b8" : "#64748b" };
  }
  function initCharts() {
    if (typeof Chart === "undefined") {
      document.querySelectorAll(".chart-fallback").forEach(function (el) { el.style.display = "block"; });
      document.querySelectorAll(".chart-box").forEach(function (el) { el.style.display = "none"; });
      return;
    }
    var c = chartColors();
    Chart.defaults.color = c.text;
    Chart.defaults.font.family = "'Segoe UI',system-ui,sans-serif";

    var sales = document.getElementById("salesChart");
    if (sales) new Chart(sales, {
      type: "line",
      data: { labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
        datasets: [
          { label: "Revenue", data: [42,55,48,70,66,84,79,95,88,104,98,122],
            borderColor: "#4f46e5", backgroundColor: "rgba(79,70,229,.14)", fill: true, tension: .42, borderWidth: 2.5, pointRadius: 3 },
          { label: "Expenses", data: [30,34,32,40,38,45,44,50,47,55,52,60],
            borderColor: "#f59e0b", backgroundColor: "rgba(245,158,11,.10)", fill: true, tension: .42, borderWidth: 2.5, pointRadius: 3 }
        ] },
      options: { responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
        scales: { x: { grid: { display: false } }, y: { grid: { color: c.grid },
          ticks: { callback: function (v) { return "$" + v + "k"; } } } } }
    });

    var orders = document.getElementById("ordersChart");
    if (orders) new Chart(orders, {
      type: "bar",
      data: { labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
        datasets: [{ label: "Orders", data: [132,168,145,190,224,261,198],
          backgroundColor: "#4f46e5", borderRadius: 7, maxBarThickness: 34 }] },
      options: { responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { grid: { display: false } }, y: { grid: { color: c.grid } } } }
    });

    var traffic = document.getElementById("trafficChart");
    if (traffic) new Chart(traffic, {
      type: "doughnut",
      data: { labels: ["Organic search","Direct","Social media","Referral"],
        datasets: [{ data: [46,24,19,11],
          backgroundColor: ["#4f46e5","#f59e0b","#059669","#db2777"], borderWidth: 3,
          borderColor: document.documentElement.getAttribute("data-theme") === "dark" ? "#111c33" : "#ffffff" }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: "64%",
        plugins: { legend: { position: "bottom" } } }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initCharts);
  else initCharts();
})();
