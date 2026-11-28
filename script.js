
"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const formatINR = (value) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(Number.isFinite(value) ? value : 0);
};

const numberValue = (id) => {
  const element = document.getElementById(id);
  if (!element) return 0;
  const value = Number(element.value);
  return Number.isFinite(value) ? Math.max(0, value) : 0;
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[char]));

$("#currentYear").textContent = new Date().getFullYear();

/* MOBILE NAVIGATION */

$("#mobileMenu").addEventListener("click", () => {
  $("#navLinks").classList.toggle("open");
});

$$(".nav-links a").forEach(link => {
  link.addEventListener("click", () => $("#navLinks").classList.remove("open"));
});

/* TOOL FILTERS */

$("#toolTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  $$(".tool-tab").forEach(tab => tab.classList.remove("active"));
  button.classList.add("active");

  const filter = button.dataset.filter;

  $$(".tool-card").forEach(card => {
    card.classList.toggle(
      "hidden",
      filter !== "all" && card.dataset.category !== filter
    );
  });
});

/* CALCULATOR CONTENT */

const calculatorContent = $("#calculatorContent");
const calculatorCategory = $("#calculatorCategory");

const toolInfo = {
  gst: {
    category: "TAX & GST",
    title: "GST Calculator",
    description: "Calculate an illustrative GST amount from a taxable value or GST-inclusive amount.",
    disclaimer: "The rate you enter is used only for estimation. Actual GST treatment and rates depend on the transaction, place of supply, service classification and applicable law."
  },
  commission: {
    category: "TRAVEL BUSINESS",
    title: "Travel Commission Calculator",
    description: "Estimate commission earnings and the remaining amount after commission.",
    disclaimer: "This is a simple percentage calculation. Actual commission agreements may use different bases, exclusions, slabs or settlement terms."
  },
  package: {
    category: "TRAVEL BUSINESS",
    title: "Tour Package Profitability",
    description: "Estimate your tour package revenue, costs, profit and profit margin.",
    disclaimer: "This simplified estimate excludes taxes, overhead allocations, refunds, cancellations and other costs unless entered in the fields."
  },
  breakeven: {
    category: "BUSINESS FINANCE",
    title: "Break-even Calculator",
    description: "Estimate the number of packages or bookings required to cover fixed costs.",
    disclaimer: "Assumes a constant selling price and variable cost per unit. Actual results may differ with changing demand, pricing, capacity and costs."
  },
  currency: {
    category: "BUSINESS FINANCE",
    title: "Currency & Margin Calculator",
    description: "Convert a foreign-currency cost using your chosen exchange rate and estimate your selling margin.",
    disclaimer: "Enter your own exchange rate. This tool does not fetch live market rates and does not include bank spreads, conversion fees or taxes."
  },
  invoice: {
    category: "BUSINESS FINANCE",
    title: "Simple Invoice Generator",
    description: "Prepare a printable invoice draft for your business.",
    disclaimer: "This is a basic invoice template, not a validated GST invoice system. Verify mandatory fields, tax treatment and invoice numbering before issuing an invoice."
  }
};

function resultBox(label = "Estimated result", main = "₹0.00", lines = []) {
  return `
    <div class="calc-result">
      <div class="result-label">${label}</div>
      <div class="result-main" id="resultMain">${main}</div>
      <div class="result-lines" id="resultLines">
        ${lines.map(line => `
          <div class="result-line">
            <span>${line[0]}</span>
            <strong>${line[1]}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function field(id, label, value, hint = "", type = "number", step = "0.01") {
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      <input id="${id}" type="${type}" value="${value}" ${type === "number" ? `min="0" step="${step}"` : ""}>
      ${hint ? `<div class="field-hint">${hint}</div>` : ""}
    </div>
  `;
}

function selectField(id, label, options) {
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      <select id="${id}">
        ${options.map(option => `<option value="${option[0]}">${option[1]}</option>`).join("")}
      </select>
    </div>
  `;
}

function renderTool(tool) {
  const info = toolInfo[tool];
  if (!info) return;

  calculatorCategory.textContent = info.category;

  let markup = `
    <h3 class="calc-title">${info.title}</h3>
    <p class="calc-description">${info.description}</p>
  `;

  if (tool === "gst") {
    markup += `
      <div class="calc-layout">
        <div class="calc-fields">
          ${field("gstAmount", "Amount (₹)", 10000)}
          ${field("gstRate", "GST rate (%)", 18)}
          ${selectField("gstMode", "Calculation type", [
            ["exclusive", "Add GST to amount"],
            ["inclusive", "GST already included in amount"]
          ])}
          <div>
            <button class="calc-action" id="gstCalculate">Calculate GST</button>
            <button class="calc-reset" id="calcReset">Reset</button>
          </div>
        </div>
        ${resultBox("Total amount", "₹11,800.00", [
          ["Taxable value", "₹10,000.00"],
          ["GST amount", "₹1,800.00"],
          ["CGST (illustrative)", "₹900.00"],
          ["SGST (illustrative)", "₹900.00"]
        ])}
      </div>
    `;
  }

  if (tool === "commission") {
    markup += `
      <div class="calc-layout">
        <div class="calc-fields">
          ${field("commissionBase", "Eligible booking amount (₹)", 50000)}
          ${field("commissionRate", "Commission rate (%)", 10)}
          ${selectField("commissionMode", "Commission treatment", [
            ["deduct", "Deduct commission from booking amount"],
            ["add", "Add commission on top of base amount"]
          ])}
          <div>
            <button class="calc-action" id="commissionCalculate">Calculate commission</button>
            <button class="calc-reset" id="calcReset">Reset</button>
          </div>
        </div>
        ${resultBox("Commission amount", "₹5,000.00", [
          ["Booking base", "₹50,000.00"],
          ["Commission", "₹5,000.00"],
          ["Remaining after commission", "₹45,000.00"]
        ])}
      </div>
    `;
  }

  if (tool === "package") {
    markup += `
      <div class="calc-layout">
        <div class="calc-fields">
          ${field("packageSelling", "Selling price per package (₹)", 35000)}
          ${field("packageHotel", "Hotel cost (₹)", 10000)}
          ${field("packageTransport", "Transport cost (₹)", 4000)}
          ${field("packageActivities", "Activities and other costs (₹)", 3000)}
          ${field("packageOther", "Additional costs (₹)", 1000)}
          <button class="calc-action" id="packageCalculate">Calculate profitability</button>
        </div>
        ${resultBox("Estimated profit", "₹17,000.00", [
          ["Selling price", "₹35,000.00"],
          ["Total costs", "₹18,000.00"],
          ["Profit margin", "48.57%"]
        ])}
      </div>
    `;
  }

  if (tool === "breakeven") {
    markup += `
      <div class="calc-layout">
        <div class="calc-fields">
          ${field("fixedCosts", "Monthly fixed costs (₹)", 100000)}
          ${field("unitPrice", "Selling price per booking (₹)", 15000)}
          ${field("variableCost", "Variable cost per booking (₹)", 10000)}
          <button class="calc-action" id="breakevenCalculate">Calculate break-even</button>
        </div>
        ${resultBox("Bookings required", "20 bookings", [
          ["Contribution per booking", "₹5,000.00"],
          ["Monthly fixed costs", "₹1,00,000.00"],
          ["Break-even revenue", "₹3,00,000.00"]
        ])}
      </div>
    `;
  }

  if (tool === "currency") {
    markup += `
      <div class="calc-layout">
        <div class="calc-fields">
          ${field("foreignCost", "Foreign currency cost", 500)}
          ${selectField("foreignCurrency", "Currency", [
            ["USD", "USD - US Dollar"],
            ["EUR", "EUR - Euro"],
            ["GBP", "GBP - Pound Sterling"],
            ["AED", "AED - UAE Dirham"],
            ["THB", "THB - Thai Baht"],
            ["SGD", "SGD - Singapore Dollar"],
            ["MYR", "MYR - Malaysian Ringgit"]
          ])}
          ${field("exchangeRate", "Your exchange rate (₹ per unit)", 85)}
          ${field("sellingPrice", "Your selling price (₹)", 55000)}
          <button class="calc-action" id="currencyCalculate">Calculate margin</button>
        </div>
        ${resultBox("Estimated profit", "₹12,500.00", [
          ["Converted cost", "₹42,500.00"],
          ["Selling price", "₹55,000.00"],
          ["Profit margin", "22.73%"]
        ])}
      </div>
    `;
  }

  if (tool === "invoice") {
    markup += `
      <div class="invoice-fields">
        ${field("invoiceBusiness", "Business name", "", "", "text")}
        ${field("invoiceNumber", "Invoice number", "MW-001", "", "text")}
        ${field("invoiceCustomer", "Customer name", "", "", "text")}
        ${field("invoiceDate", "Invoice date", new Date().toISOString().slice(0, 10), "", "date")}
        ${field("invoiceDescription", "Service / Package description", "Travel service", "", "text")}
        ${field("invoiceAmount", "Amount (₹)", 25000)}
        ${field("invoiceTax", "Tax rate (%) - if applicable", 0)}
      </div>
      <div style="margin-top:18px">
        <button class="calc-action" id="invoiceGenerate">Generate printable invoice</button>
      </div>
      <p class="calc-disclaimer">${info.disclaimer}</p>
      <div id="invoiceFeedback" class="field-hint" style="margin-top:12px"></div>
    `;
  }

  if (tool !== "invoice") {
    markup += `<p class="calc-disclaimer">${info.disclaimer}</p>`;
  }

  calculatorContent.innerHTML = markup;
  bindCalculator(tool);
}

function updateResult(main, lines) {
  $("#resultMain").textContent = main;
  $("#resultLines").innerHTML = lines.map(line => `
    <div class="result-line">
      <span>${line[0]}</span>
      <strong>${line[1]}</strong>
    </div>
  `).join("");
}

/* CALCULATOR LOGIC */

function bindCalculator(tool) {
  if (tool === "gst") {
    $("#gstCalculate").addEventListener("click", () => {
      const amount = numberValue("gstAmount");
      const rate = numberValue("gstRate");
      const inclusive = $("#gstMode").value === "inclusive";

      const tax = inclusive
        ? amount - amount / (1 + rate / 100)
        : amount * rate / 100;

      const taxable = inclusive ? amount - tax : amount;
      const total = inclusive ? amount : amount + tax;

      updateResult(formatINR(total), [
        ["Taxable value", formatINR(taxable)],
        ["GST amount", formatINR(tax)],
        ["CGST (illustrative)", formatINR(tax / 2)],
        ["SGST (illustrative)", formatINR(tax / 2)]
      ]);
    });
  }

  if (tool === "commission") {
    $("#commissionCalculate").addEventListener("click", () => {
      const base = numberValue("commissionBase");
      const rate = numberValue("commissionRate");
      const commission = base * rate / 100;
      const deduct = $("#commissionMode").value === "deduct";
      const total = deduct ? base : base + commission;
      const remaining = deduct ? base - commission : base;

      updateResult(formatINR(commission), [
        ["Booking base", formatINR(base)],
        ["Commission", formatINR(commission)],
        ["Customer total", formatINR(total)],
        ["Remaining after commission", formatINR(remaining)]
      ]);
    });
  }

  if (tool === "package") {
    $("#packageCalculate").addEventListener("click", () => {
      const selling = numberValue("packageSelling");
      const costs = numberValue("packageHotel")
        + numberValue("packageTransport")
        + numberValue("packageActivities")
        + numberValue("packageOther");

      const profit = selling - costs;
      const margin = selling > 0 ? profit / selling * 100 : 0;

      updateResult(formatINR(profit), [
        ["Selling price", formatINR(selling)],
        ["Total costs", formatINR(costs)],
        ["Profit / loss", formatINR(profit)],
        ["Profit margin", `${margin.toFixed(2)}%`]
      ]);
    });
  }

  if (tool === "breakeven") {
    $("#breakevenCalculate").addEventListener("click", () => {
      const fixed = numberValue("fixedCosts");
      const price = numberValue("unitPrice");
      const variable = numberValue("variableCost");
      const contribution = price - variable;

      if (contribution <= 0) {
        updateResult("Not achievable", [
          ["Contribution per booking", formatINR(contribution)],
          ["Reason", "Selling price must exceed variable cost."]
        ]);
        return;
      }

      const units = Math.ceil(fixed / contribution);
      updateResult(`${units} bookings`, [
        ["Contribution per booking", formatINR(contribution)],
        ["Monthly fixed costs", formatINR(fixed)],
        ["Break-even revenue", formatINR(units * price)]
      ]);
    });
  }

  if (tool === "currency") {
    $("#currencyCalculate").addEventListener("click", () => {
      const foreign = numberValue("foreignCost");
      const rate = numberValue("exchangeRate");
      const selling = numberValue("sellingPrice");
      const converted = foreign * rate;
      const profit = selling - converted;
      const margin = selling > 0 ? profit / selling * 100 : 0;

      updateResult(formatINR(profit), [
        ["Foreign currency", `${foreign.toFixed(2)} ${$("#foreignCurrency").value}`],
        ["Converted cost", formatINR(converted)],
        ["Selling price", formatINR(selling)],
        ["Profit margin", `${margin.toFixed(2)}%`]
      ]);
    });
  }

  if (tool === "invoice") {
    $("#invoiceGenerate").addEventListener("click", generateInvoice);
  }

  const reset = $("#calcReset");
  if (reset) {
    reset.addEventListener("click", () => renderTool(tool));
  }
}

/* INVOICE GENERATOR */

function generateInvoice() {
  const business = $("#invoiceBusiness").value.trim();
  const number = $("#invoiceNumber").value.trim();
  const customer = $("#invoiceCustomer").value.trim();
  const date = $("#invoiceDate").value;
  const description = $("#invoiceDescription").value.trim();
  const amount = numberValue("invoiceAmount");
  const taxRate = numberValue("invoiceTax");

  if (!business || !number || !customer || !date || !description || amount <= 0) {
    $("#invoiceFeedback").textContent = "Please complete all required fields and enter a valid amount.";
    return;
  }

  const tax = amount * taxRate / 100;
  const total = amount + tax;

  $("#printArea").innerHTML = `
    <h1>${escapeHTML(business)}</h1>
    <p>INVOICE</p>
    <p><strong>Invoice number:</strong> ${escapeHTML(number)}</p>
    <p><strong>Date:</strong> ${escapeHTML(date)}</p>
    <p><strong>Bill to:</strong> ${escapeHTML(customer)}</p>
    <table>
      <thead>
        <tr><th>Description</th><th>Amount</th></tr>
      </thead>
      <tbody>
        <tr><td>${escapeHTML(description)}</td><td>${formatINR(amount)}</td></tr>
        <tr><td>Tax (${taxRate.toFixed(2)}%)</td><td>${formatINR(tax)}</td></tr>
      </tbody>
    </table>
    <div class="invoice-total">Total: ${formatINR(total)}</div>
    <p style="margin-top:40px">This invoice draft is generated for review. Verify applicable legal and tax requirements before issuing.</p>
  `;

  $("#invoiceFeedback").textContent = "Invoice prepared. Use the print dialog to print or save as PDF.";
  window.print();
}

/* TOOL SELECTION */

function selectTool(tool, scroll = false) {
  renderTool(tool);

  $$(".side-tool").forEach(button => {
    button.classList.toggle("active", button.dataset.tool === tool);
  });

  if (scroll) {
    $("#calculator").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

$$(".side-tool").forEach(button => {
  button.addEventListener("click", () => selectTool(button.dataset.tool));
});

$$(".tool-open").forEach(button => {
  button.addEventListener("click", () => selectTool(button.dataset.tool, true));
});

/* CONTACT ENQUIRY */

$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#contactName").value.trim();
  const email = $("#contactEmail").value.trim();
  const business = $("#businessType").value;
  const message = $("#contactMessage").value.trim();

  if (!name || !email || !business || !message) return;

  const subject = encodeURIComponent(`MyAccountsWala enquiry - ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nBusiness type: ${business}\n\nRequirements:\n${message}`
  );

  // Replace this placeholder with the client's verified enquiry email.
  const recipient = "REPLACE_WITH_CLIENT_EMAIL";

  if (recipient === "REPLACE_WITH_CLIENT_EMAIL") {
    $("#formFeedback").textContent =
      "Form validated. Replace the placeholder email in script.js to enable email enquiries.";
    return;
  }

  $("#formFeedback").textContent = "Opening your email application...";
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

/* INITIAL STATE */

renderTool("gst");
