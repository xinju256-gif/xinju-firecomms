import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { parseDocument } from 'htmlparser2';
import { findAll, textContent } from 'domutils';

const run = promisify(execFile);
const origin = 'https://www.firecomms.com';
const hosts = ['www.firecomms.com', 'firecomms.com'];
const categories = ['redlink', 'optolock', 'LC', 'smi-transceivers', 'cables-and-plugs', 'accessories', 'plugged-connectors', 'plugless-connectors'];
const work = await mkdtemp(path.join(tmpdir(), 'firecomms-catalog-'));
const rows = new Map();
const categoryCounts = {};
const hasClass = (node, name) => node.attribs?.class?.split(/\s+/).includes(name);
const byClass = (nodes, name) => findAll(node => hasClass(node, name), nodes);
const clean = node => node ? textContent(node).replace(/\s+/g, ' ').trim() : '';
const cells = row => row.children.filter(node => node.name === 'td');
const partNumber = text => text.replace(/[‐‑–]/g, '-').replace(/\s*-\s*/g, '-').trim().toUpperCase();
const isPart = id => /^[A-Z0-9-]+$/.test(id) && /\d/.test(id);

function officialUrl(url) {
  const result = new URL(url, origin + '/');
  assert(result.protocol === 'https:' && hosts.includes(result.hostname) && !result.username && !result.password);
  return result.href;
}

async function fetchPage(route) {
  const { stdout } = await run('curl', ['-fsSL', '--proto', '=https', '--proto-redir', '=https', '--retry', '2', '--max-time', '35', officialUrl(route)], { maxBuffer: 4 << 20 });
  return parseDocument(stdout);
}

function pdfAnchor(nodes) {
  return findAll(n => n.name === 'a' && /\.pdf$/i.test(n.attribs.href || ''), nodes)
    .find(n => !n.attribs.href.includes('keyboard-shortcuts'))?.attribs.href;
}

function insert(record) {
  const existing = rows.get(record.id);
  if (!existing) rows.set(record.id, record);
  else if (!existing.pdf && record.pdf) rows.set(record.id, { ...existing, pdf: record.pdf });
  else if (existing.pdf && record.pdf) assert.equal(record.pdf, existing.pdf, record.id + ': inconsistent manufacturer PDFs');
}

function table(category, page) {
  const parts = byClass(page.children, 'partNumber');
  const publishedCount = findAll(n => n.attribs?.id === 'totalProduct', page.children)[0]?.attribs.value;
  assert(parts.length && (!publishedCount || Number(publishedCount) === parts.length), category + ': incomplete product table');
  categoryCounts[category] = parts.length;
  for (const part of parts) {
    const row = cells(part.parent.parent);
    const link = findAll(n => n.name === 'a' && n.attribs['data-productid'], part.children)[0];
    const detail = byClass(page.children, 'product_detail_tr_' + link.attribs['data-productid'])[0];
    assert(detail, clean(part) + ': missing product detail');
    const download = findAll(n => n.name === 'a' && n.attribs.onclick?.includes("'Data Sheet'"), detail.children)[0];
    const pdf = download?.attribs.onclick.match(/downloadFile\('([^']+\.pdf)'/i)?.[1];
    const source = officialUrl('/' + category);
    for (const id of clean(part).split(',').map(partNumber)) {
      if (id === 'SMI PASSIVES' || ['FA-BFC-KXD', 'FD-XXX-XXX'].includes(id) || isPart(id)) {
        insert({
          id: id === 'SMI PASSIVES' ? 'SMI-PASSIVES' : id,
          family: clean(row[1]), source, rate: row.length >= 9 ? clean(row[3]) : '',
          polarity: clean(row[4]), orientation: clean(row[5]), status: clean(row[8]),
          pdf: pdf && officialUrl(pdf)
        });
      } else throw new Error('Unclassified catalog label: ' + id);
    }
  }
}

async function supplemental() {
  const obsolete = await fetchPage('/obsolete-products');
  for (const row of findAll(n => n.name === 'tr', obsolete.children)) {
    const [part, desc] = cells(row).map(clean);
    const id = part && partNumber(part);
    if (!id || !isPart(id)) continue;
    const pdf = pdfAnchor(row.children);
    insert({ id, family: 'Obsolete product', desc, status: 'Obsolete', source: officialUrl('/obsolete-products'), pdf: pdf && officialUrl(pdf) });
  }

  const boards = await fetchPage('/eval-boards');
  for (const row of findAll(n => n.name === 'tr', boards.children)) {
    const [, label] = cells(row).map(clean);
    if (!label || !/^(EVAL\s*-|EVB1053-)/i.test(label)) continue;
    const id = partNumber(label.replace(/\s*&\s*/g, '-'));
    assert(isPart(id), label);
    const pdf = pdfAnchor(row.children);
    insert({ id, family: 'Evaluation board', source: officialUrl('/eval-boards'), guide: true, pdf: pdf && officialUrl(pdf) });
  }

  const media = await fetchPage('/media-converter');
  for (const [id, file, family] of [
    ['FY-ENC-KSU', 'FY-ENC-KSU_Media_Converter_Datasheet_Rev_C.pdf', 'Fast Ethernet media converter'],
    ['FY-ES3-KSU', 'POF_Switch_Datasheet_Rev_A.pdf', 'Fast Ethernet POF switch']
  ]) {
    const link = findAll(n => n.name === 'a' && n.attribs.href?.endsWith('/' + file), media.children)[0];
    assert(link, id);
    insert({ id, family, source: officialUrl('/media-converter'), pdf: officialUrl(link.attribs.href), rate: '100 Mbps' });
  }
}

async function checkPdf(url, number) {
  if (!url) return '';
  const file = path.join(work, number + '.pdf');
  try {
    await run('curl', ['-fsSL', '--proto', '=https', '--proto-redir', '=https', '--retry', '1', '--max-time', '35', url, '-o', file]);
    assert((await readFile(file)).subarray(0, 5).equals(Buffer.from('%PDF-')));
    const { stdout } = await run('pdftotext', ['-layout', file, '-'], { maxBuffer: 3 << 20 });
    return stdout.replace(/[‐‑–]/g, '-');
  } catch (error) {
    console.error('PDF unavailable:', url, error.code || error.message);
    return '';
  }
}

function covers(record, text) {
  if (!text) return false;
  const normalized = text.toUpperCase();
  const ids = record.id === 'EVAL-FT1M2HNR-FR1M2HNR'
    ? ['FT1M2HNR', 'FR1M2HNR'] : [record.id];
  return ids.every(id => new RegExp('(?<![A-Z0-9-])' + id.split('-').join('[ \t]*-[ \t]*') + '(?![A-Z0-9-])').test(normalized));
}

function orderingFacts(record, text) {
  if (!/^F[RT][A-Z0-9]+$/.test(record.id) || !text) return {};
  const firstPage = text.split('\f')[0];
  const lines = firstPage.split('\n');
  const table = lines.findIndex(line => /ORDERING INFORMATION|ORDERING OPTIONS/i.test(line));
  if (table < 0) return {};
  const item = lines.findIndex((line, index) => index > table && new RegExp('\\b' + record.id + '\\b', 'i').test(line));
  if (item < 0) return {};
  const column = lines[item].toUpperCase().indexOf(record.id);
  const cell = lines.slice(Math.max(table + 1, item - 1), item + 2)
    .map(line => line.slice(0, column)).join(' ').replace(/\s+/g, ' ');
  const orientation = cell.match(/\b(Horizontal|Vertical|Tilted)\b/i)?.[1];
  const polarity = /non-\s*inverting/i.test(cell) ? 'Non-Inverting' : /\binverting\b/i.test(cell) ? 'Inverting' : '';
  const speed = cell.match(/\b(\d+(?:\.\d+)?)\s*MBd\b/i)?.[1];
  const range = firstPage.match(/\b(10)\s+to\s+(250)\s+MBd\b/i);
  const rate = /^FR00A/.test(record.id) && /analog/i.test(firstPage) ? 'Analog'
    : speed ? speed + ' MBd' : range ? range[1] + '–' + range[2] + ' MBd' : '';
  return { ...(rate && {rate}), ...(orientation && {orientation}), ...(polarity && {polarity}) };
}

try {
  const pages = await Promise.all(categories.map(category => fetchPage('/' + category)));
  categories.forEach((category, index) => table(category, pages[index]));
  await supplemental();
  const urls = [...new Set([...rows.values()].map(record => record.pdf).filter(Boolean))];
  const pdfText = new Map();
  for (let i = 0; i < urls.length; i += 4) {
    await Promise.all(urls.slice(i, i + 4).map(async (url, j) => pdfText.set(url, await checkPdf(url, i + j))));
  }
  const records = [...rows.values()].sort((a, b) => a.id.localeCompare(b.id));
  for (const record of records) {
    record.documentStatus = !record.pdf ? 'not listed' : covers(record, pdfText.get(record.pdf)) ? 'verified' : 'part number unconfirmed';
    if (record.documentStatus !== 'verified') delete record.pdf;
    else {
      const facts = orderingFacts(record, pdfText.get(record.pdf));
      if (Object.keys(facts).length) record.datasheetFacts = facts;
    }
  }
  const data = '(function (products) {\n  if (typeof module === "object" && module.exports) module.exports = products;\n  else window.firecommsManufacturerCatalog = products;\n})([\n'
    + records.map(record => '  ' + JSON.stringify(record)).join(',\n') + '\n]);\n';
  const output = process.argv[2] || 'assets/js/firecomms-manufacturer-catalog.js';
  await writeFile(output, data);
  console.log(JSON.stringify({ categoryCounts, products: records.length, documents: urls.length, linkedModels: records.filter(record => record.pdf).length }, null, 2));
} finally {
  await rm(work, { recursive: true, force: true });
}
