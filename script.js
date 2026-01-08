const form = document.getElementById("spfForm");
const input = document.getElementById("domainInput");
const resultDiv = document.getElementById("result");
const loading = document.getElementById("loading");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  resultDiv.innerHTML = "";
  loading.classList.remove("hidden");

  const domain = input.value.trim();

  if (!isValidDomain(domain)) {
    showError("Invalid domain format.");
    loading.classList.add("hidden");
    return;
  }

  try {
    const response = await fetch(
      `https://dns.google/resolve?name=${domain}&type=TXT`
    );
    const data = await response.json();

    if (!data.Answer) {
      showError("No TXT records found.");
      return;
    }

    const spfRecords = data.Answer
      .map(a => a.data.replace(/"/g, ""))
      .filter(txt => txt.startsWith("v=spf1"));

    if (spfRecords.length === 0) {
      showError("No SPF record found for this domain.");
      return;
    }

    spfRecords.forEach(record => {
      const div = document.createElement("div");
      div.className = "spf-record";
      div.innerHTML = highlightSPF(record);
      resultDiv.appendChild(div);
    });

  } catch (err) {
    showError("DNS lookup failed.");
  } finally {
    loading.classList.add("hidden");
  }
});

function showError(msg) {
  resultDiv.innerHTML = `<p class="error">${msg}</p>`;
}

function isValidDomain(domain) {
  return /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(domain);
}

function highlightSPF(record) {
  return record
    .replace(/include:[^\s]+/g, m => `<span class="highlight">${m}</span>`)
    .replace(/redirect=[^\s]+/g, m => `<span class="highlight">${m}</span>`);
}
