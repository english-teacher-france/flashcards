export function detectDelimiter(text, selectedValue = 'auto') {
  if (selectedValue !== 'auto') {
    return selectedValue === '\\t' ? '\t' : selectedValue;
  }

  const candidates = [';', '\t', ',', '/'];
  let best = ';';
  let bestScore = null;

  for (const candidate of candidates) {
    const rows = parseCSV(text, candidate);
    if (rows.length === 0) continue;

    const widths = new Map();
    for (const row of rows) {
      if (row.length >= 2) widths.set(row.length, (widths.get(row.length) || 0) + 1);
    }
    if (widths.size === 0) continue;

    let modalWidth = Infinity;
    let matchingRows = 0;
    for (const [width, count] of widths) {
      if (count > matchingRows || (count === matchingRows && width < modalWidth)) {
        modalWidth = width;
        matchingRows = count;
      }
    }

    const score = [matchingRows / rows.length, matchingRows, -modalWidth];
    if (bestScore === null || score.some((value, i) =>
      value > bestScore[i] && score.slice(0, i).every((v, j) => v === bestScore[j]))) {
      best = candidate;
      bestScore = score;
    }
  }

  return best;
}

export function parseCSV(text, delim) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  let wasQuoted = false;

  const endCell = () => {
    row.push(wasQuoted ? cell : cell.trim());
    cell = '';
    wasQuoted = false;
  };
  const endRow = () => {
    endCell();
    if (row.some(c => c !== '')) rows.push(row);
    row = [];
  };

  text = text.replace(/\r\n?/g, '\n');

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"' && cell.trim() === '') {
      inQuotes = true;
      wasQuoted = true;
      cell = '';
    } else if (ch === delim) {
      endCell();
    } else if (ch === '\n') {
      endRow();
    } else {
      cell += ch;
    }
  }

  if (cell !== '' || row.length > 0 || wasQuoted) endRow();

  return rows;
}
