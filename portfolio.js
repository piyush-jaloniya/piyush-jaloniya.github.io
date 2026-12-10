const reportPages = {
  overview: {
    file: "powerbi-overview.png",
    width: 1291,
    height: 800,
    label: "Executive overview",
    alt: "Power BI executive overview of Olist revenue, orders, and delivery performance"
  },
  products: {
    file: "powerbi-products.png",
    width: 1273,
    height: 791,
    label: "Products and categories",
    alt: "Power BI report of category revenue rankings, Pareto distribution, and freight burden"
  },
  customers: {
    file: "powerbi-customers.png",
    width: 1280,
    height: 793,
    label: "Customers and delivery",
    alt: "Power BI report of repeat purchases, customer cohorts, delivery timing, and payments"
  }
};

const reportButtons = document.querySelectorAll("[data-report]");
const reportImage = document.getElementById("report-image");
const reportLink = document.getElementById("report-image-link");
const reportCaption = document.getElementById("report-caption");

for (const button of reportButtons) {
  button.addEventListener("click", () => {
    const page = reportPages[button.dataset.report];
    const path = "assets/" + page.file;

    for (const reportButton of reportButtons) {
      reportButton.setAttribute("aria-pressed", String(reportButton === button));
    }

    reportImage.src = path;
    reportImage.alt = page.alt;
    reportImage.width = page.width;
    reportImage.height = page.height;
    reportLink.href = path;
    reportCaption.textContent = page.label + " · Click the image to enlarge";
  });
}
