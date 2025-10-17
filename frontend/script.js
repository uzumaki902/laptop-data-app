const runQueryBtn = document.getElementById('runQuery');
const loadAllBtn = document.getElementById('loadAll');
const clearBtn = document.getElementById('clear');
const sqlInput = document.getElementById('sqlInput');
const resultPre = document.getElementById('resultPre');
const resultTable = document.getElementById('resultTable');
const tableSelect = document.getElementById('tableSelect');
const refreshDatasetBtn = document.getElementById('refreshDataset');

function showPre(text) {
  resultTable.style.display = 'none';
  resultPre.style.display = 'block';
  resultPre.textContent = text;
}

function renderTable(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    showPre('No rows');
    return;
  }

  // Build table header
  const columns = Object.keys(rows[0]);
  resultTable.innerHTML = '';
  const thead = document.createElement('thead');
  const htr = document.createElement('tr');
  columns.forEach(col => { const th = document.createElement('th'); th.textContent = col; htr.appendChild(th); });
  thead.appendChild(htr);

  const tbody = document.createElement('tbody');
  for (const row of rows) {
    const tr = document.createElement('tr');
    for (const col of columns) {
      const td = document.createElement('td');
      let v = row[col];
      if (v === null || v === undefined) v = '';
      td.textContent = v;
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }

  resultTable.appendChild(thead);
  resultTable.appendChild(tbody);
  resultPre.style.display = 'none';
  resultTable.style.display = 'table';
}

async function runSql(sql) {
  showPre('Running...');
  try {
    const res = await fetch('/api/query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sql })
    });
    const data = await res.json();
    if (!res.ok) {
      showPre(`Error: ${data.error || JSON.stringify(data)}`);
      return;
    }

    // If result is array, render a table; otherwise show JSON
    if (Array.isArray(data)) renderTable(data);
    else showPre(JSON.stringify(data, null, 2));
  } catch (err) {
    showPre('Error: ' + err.message);
  }
}

runQueryBtn.addEventListener('click', () => {
  const sql = sqlInput.value.trim();
  if (!sql) return alert('Enter a SQL query');
  runSql(sql);
});

loadAllBtn.addEventListener('click', () => {
  // Load the full dataset (cap to 5000 rows to avoid browser freeze)
  const tbl = tableSelect.value || 'laptops';
  runSql(`SELECT * FROM ${tbl} LIMIT 5000`);
});

async function previewTable() {
  const tbl = tableSelect.value || 'laptops';
  runSql(`SELECT * FROM ${tbl} LIMIT 20`);
}

refreshDatasetBtn.addEventListener('click', () => previewTable());

// On load: preview the active table
window.addEventListener('DOMContentLoaded', () => previewTable());

clearBtn.addEventListener('click', () => {
  sqlInput.value = '';
  showPre('No results yet');
});
