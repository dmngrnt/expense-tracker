export const printPDF = (monthData, rowsWithPrev, closingBalance, formatMoneyFn) => {
  const { reportMonth, currency, openingBalance } = monthData;
  const yearMonth = reportMonth.split("-");
  const monthName = new Date(reportMonth).toLocaleString("default", { month: "long", year: "numeric" });

  const categoryStyles = {
    A: { color: "#3b5fc0", bg: "#edf0fb" },
    F: { color: "#b06000", bg: "#fdf3e7" },
    M: { color: "#5a5a7a", bg: "#f0f0f5" },
    T: { color: "#1a7a4a", bg: "#edf7f2" },
    MED: { color: "#7b3fc0", bg: "#f5f0fb" },
    HT: { color: "#c05555", bg: "#fdf0f0" },
  };

  const rowsHtml = rowsWithPrev.map((row, idx) => {
    const prevBal = idx === 0 ? openingBalance : rowsWithPrev[idx - 1].rem;
    const style = categoryStyles[row.category] || { color: "#444", bg: "#f0f0f0" };
    return `
      <tr>
        <td class="mono">${row.date || ""}</td>
        <td class="mono">${formatMoneyFn(prevBal, currency)}</td>
        <td class="mono grn">${row.receivable ? formatMoneyFn(row.receivable, currency) : ""}</td>
        <td class="mono red">${row.expense ? formatMoneyFn(row.expense, currency) : ""}</td>
        <td>${row.purpose}</td>
        <td class="mono">${formatMoneyFn(row.rem, currency)}</td>
        <td><span style="display:inline-block;padding:2px 7px;border-radius:4px;font-size:7pt;font-weight:700;color:${style.color};background:${style.bg}">${row.category}</span></td>
      </tr>
    `;
  }).join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Expense Report – ${monthName}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        body { font-family: 'DM Sans', sans-serif; background: white; padding: 10mm 12mm; }
        table { width: 100%; border-collapse: collapse; border: 1pt solid #c8c6c0; font-size: 8pt; }
        .titlebar td { padding: 0; border: none; background: #1a1a2e !important; }
        .titlebar-inner { display: flex; justify-content: space-between; align-items: center; padding: 7pt 10pt; }
        .tl { font-size: 10.5pt; font-weight: 700; color: white; }
        .tr2 { font-size: 9.5pt; font-weight: 600; color: white; }
        thead .hdr th { background: #2d2d4a !important; color: white !important; padding: 6pt 8pt; text-align: left; font-size: 7.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4pt; border-right: 0.5pt solid rgba(255,255,255,0.18); }
        tbody td { padding: 5.5pt 8pt; border-bottom: 0.5pt solid #dddbd2; border-right: 0.5pt solid #dddbd2; vertical-align: middle; }
        tbody tr:nth-child(even) td { background: #f8f7f3 !important; }
        .mono { font-family: 'DM Mono', monospace; font-size: 7.5pt; font-weight: 500; }
        .red { color: #c0392b !important; font-weight: 700; }
        .grn { color: #1a7a4a !important; font-weight: 700; }
        .closing td { background: #1a1a2e !important; color: white !important; font-weight: 700; padding: 7pt 8pt; border: none !important; }
        .closing .lbl { font-size: 8.5pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5pt; }
        .closing .val { font-family: 'DM Mono', monospace; font-size: 11pt; font-weight: 700; text-align: right; color: #c8a96e !important; }
        @media print { @page { size: A4; margin: 8mm; } }
      </style>
    </head>
    <body>
      <table>
        <thead>
          <tr class="titlebar"><td colspan="7">
            <div class="titlebar-inner">
              <span class="tl">Expense and Receivable Report – ${monthName}</span>
              <span class="tr2">Total Records: ${rowsWithPrev.length}</span>
            </div>
          </td></tr>
          <tr class="hdr">
            <th>DATE</th><th>ACCOUNT BALANCE</th><th>RECEIVABLES</th>
            <th>EXPENSES</th><th>SOURCE/PURPOSE</th><th>REMAINING BALANCE</th><th>CATEGORY</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="closing">
            <td colspan="2"></td>
            <td class="lbl" colspan="4">TOTAL CLOSING BALANCE</td>
            <td class="val">${formatMoneyFn(closingBalance, currency)}</td>
          </tr>
        </tbody>
      </table>
    </body>
    </html>
  `;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.top = "0";
  iframe.style.left = "0";
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "none";
  iframe.style.zIndex = "9999";
  iframe.style.background = "white";
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow.document;
  doc.open();
  doc.write(html);
  doc.close();

  // Add close & print buttons (same as your HTML)
  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕ Close Preview";
  closeBtn.style.cssText = "position:fixed;top:12px;right:12px;z-index:10000;padding:10px 18px;background:#1a1a2e;color:white;border:none;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;font-family:DM Sans,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.3);";
  closeBtn.onclick = () => iframe.remove();
  document.body.appendChild(closeBtn);

  const printBtn = document.createElement("button");
  printBtn.textContent = "🖨 Save as PDF";
  printBtn.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:10000;padding:14px 32px;background:#1a7a4a;color:white;border:none;border-radius:10px;font-size:15px;font-weight:700;cursor:pointer;font-family:DM Sans,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.25);";
  printBtn.onclick = () => iframe.contentWindow.print();
  document.body.appendChild(printBtn);
};