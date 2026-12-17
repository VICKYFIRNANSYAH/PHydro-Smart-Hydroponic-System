// Dashboard PHydro. Semua angka masih data contoh, belum tersambung ke sensor.
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const sample = [240, 160, 671, 414, 555, 257, 901, 613, 727, 414, 555, 257];

function draw(selector, options) {
  new ApexCharts(document.querySelector(selector), {
    dataLabels: { enabled: false },
    ...options,
    chart: { toolbar: { show: false }, zoom: { enabled: false }, ...options.chart },
    tooltip: { theme: "dark", ...options.tooltip },
  }).render();
}

const plainTooltip = { x: { show: false }, marker: { show: false }, y: { title: { formatter: () => "" } } };

// Grafik kecil: pH air, suhu air, baterai surya
["#chart1", "#chart2", "#chart3"].forEach((selector) => {
  draw(selector, {
    series: [{ name: "Nilai", data: sample }],
    chart: { type: "line", height: 65, sparkline: { enabled: true } },
    stroke: { width: 3, curve: "smooth" },
    colors: ["#fff"],
    xaxis: { categories: months },
    tooltip: plainTooltip,
  });
});

// Aktivitas pompa
draw("#chart4", {
  series: [
    { name: "Asam", data: [44, 55, 57, 56, 61, 58, 63, 60, 66] },
    { name: "Basa", data: [76, 85, 101, 98, 87, 105, 91, 114, 94] },
    { name: "Sirkulasi", data: [35, 41, 36, 26, 45, 48, 52, 53, 41] },
  ],
  chart: { type: "bar", height: 300, foreColor: "#9ba7b2" },
  plotOptions: { bar: { columnWidth: "55%" } },
  grid: { borderColor: "rgba(255,255,255,0.12)" },
  stroke: { width: 2, colors: ["transparent"] },
  colors: ["rgba(255,255,255,0.6)", "#fff", "rgba(255,255,255,0.25)"],
  xaxis: { categories: months.slice(1, 10) },
});

// Intensitas cahaya
draw("#chart5", {
  series: [{ name: "Intensitas", data: sample.slice(0, 8) }],
  chart: { type: "area", height: 45, sparkline: { enabled: true } },
  stroke: { width: 2, curve: "smooth" },
  fill: { type: "gradient", gradient: { opacityFrom: 0.2, opacityTo: 0.5 } },
  colors: ["#fff"],
  xaxis: { categories: months.slice(0, 8) },
  tooltip: plainTooltip,
});

// Menu samping dan pilihan latar
const wrapper = document.querySelector(".wrapper");
document.querySelectorAll(".mobile-toggle-menu, .toggle-icon").forEach((button) => {
  button.addEventListener("click", () => wrapper.classList.toggle("toggled"));
});

const switcher = document.querySelector(".switcher-wrapper");
document.querySelector(".switcher-btn").addEventListener("click", () => switcher.classList.toggle("switcher-toggled"));
document.querySelector(".close-switcher").addEventListener("click", () => switcher.classList.remove("switcher-toggled"));

function applyTheme(id) {
  document.body.className = `bg-theme bg-${id}`;
  localStorage.setItem("phydro-theme", id);
}
document.querySelectorAll(".switcher li").forEach((item) => item.addEventListener("click", () => applyTheme(item.id)));
const savedTheme = localStorage.getItem("phydro-theme");
if (savedTheme) applyTheme(savedTheme);
