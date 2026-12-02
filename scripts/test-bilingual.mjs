import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const names=['index.html','about.html','contact.html','cross-ref.html','products.html','product-index.html','product-detail.html','solutions.html'];
for(const script of ['main.js','assets/js/main.js']) {
 const text=fs.readFileSync(script,'utf8');const start=text.indexOf('  function initLangSwitch() {');const end=text.indexOf('  /*',start);
 const fn=text.slice(start,end);
 for(const name of names)for(const en of [false,true]) {
  const path=(en?'/en/':'/')+name;const target=en?'zh':'en';let click;
  const button={getAttribute:k=>k==='data-lang'?target:null,addEventListener:(type,cb)=>{click=cb},textContent:target};
  const window={location:{pathname:path,search:name==='product-detail.html'?'?model=FB2M5KVR&lang='+(en?'en':'zh'):'?source=check',hash:'#test'}};
  const context={document:{querySelectorAll:()=>[button]},window,URLSearchParams};
  vm.runInNewContext(fn+';initLangSwitch();',context);click.call(button,{preventDefault(){}});
  const dest=new URL(window.location.href,'https://example.com');
  assert.equal(dest.pathname,(en?'/':'/en/')+name);assert.equal(dest.hash,'#test');
  if(name==='product-detail.html'){assert.equal(dest.searchParams.get('model'),'FB2M5KVR');assert.equal(dest.searchParams.get('lang'),target);}
 }
}
for(const name of names)for(const folder of ['','en/']) {
 const html=fs.readFileSync('dist/'+folder+name,'utf8');
 assert(html.includes('href="'+(folder?'/en/articles/':'/articles/')+'"'));assert(html.includes('/site-nav-fix.css'));
 assert(folder? /<html lang="en"/.test(html): /<html lang="zh(?:-CN)?"/.test(html));
}
assert(fs.readFileSync('dist/index.html','utf8').includes('塑料光纤通信专家'));
assert(fs.readFileSync('dist/en/index.html','utf8').includes('Plastic Fiber Optic'));
assert(fs.readFileSync('dist/articles/index.html','utf8').includes('上海芯聚 × Firecomms中国'));
console.log('通过：8组中英文页面、32次语言切换、产品型号/锚点保留、双语导航与文章页中文页头。');

assert(fs.readFileSync('dist/en/articles/index.html','utf8').includes('Technical Articles &amp; Selection Guides'));
assert(fs.readFileSync('dist/en/articles/index.html','utf8').includes('Search by part number or keyword'));
assert(!fs.readFileSync('dist/en/articles/index.html','utf8').includes('上海市长宁区'));
for(const script of ['main.js','assets/js/main.js']) {
 const text=fs.readFileSync(script,'utf8'),start=text.indexOf('  function initLangSwitch() {'),end=text.indexOf('  /*',start),fn=text.slice(start,end);
 for(const english of [false,true]) {
  let click;const target=english?'zh':'en',dest=english?'/articles/':'/en/articles/';
  const button={getAttribute:k=>k==='data-lang'?target:null,addEventListener:(_,cb)=>click=cb};
  const window={location:{pathname:english?'/en/articles/':'/articles/',search:'',hash:''}};
  vm.runInNewContext(fn+';initLangSwitch();',{document:{querySelectorAll:()=>[button],querySelector:()=>({getAttribute:()=>dest})},window,URLSearchParams});
  click.call(button,{preventDefault(){}});assert.equal(window.location.href,dest);
 }
}
console.log('通过：英文文章栏目及文章页语言切换。');

for (const file of ['main.js', 'assets/js/main.js']) {
 const source = fs.readFileSync(file, 'utf8');
 const start = source.indexOf('  function initLangSwitch() {');
 const languageSwitch = source.slice(start, source.indexOf('  /*', start));
 let click;
 const button = { getAttribute: () => 'zh', addEventListener: (_, listener) => { click = listener; } };
 const window = { location: { pathname:'/en/product-detail', search:'?model=FE50MLIR', hash:'' } };
 vm.runInNewContext(languageSwitch + ';initLangSwitch();', {
  window, URLSearchParams, document: { querySelectorAll: () => [button] }
 });
 click.call(button, { preventDefault() {} });
 const result = new URL(window.location.href, 'https://firecomms-cn.com');
 assert.equal(result.pathname, '/product-detail.html');
 assert.equal(result.searchParams.get('model'), 'FE50MLIR');
}

for (const file of ['main.js', 'assets/js/main.js']) {
 const source = fs.readFileSync(file,'utf8').replace(/\}\)\(\);\s*$/, 'initContactForm();\n})();');
 const handlers = {};
 const classList = { add() {}, remove() {} };
 const fields = Object.fromEntries(['name','company','phone','email','product','topic','message','qtype'].map(key => {
  const id = 'f-' + key;
  return [id, { id, value: '', maxLength: 300, classList, addEventListener() {}, set defaultValue(value) { this.value = value; } }];
 }));
 fields['contact-form-inner'] = { addEventListener(type, callback) { handlers[type] = callback; } };
 const search = new URLSearchParams({model:'HFBR-1522Z / FT05MHNR', topic:'替代核对：引脚、极性与链路条件'});
 const window = { location: { search: '?' + search } };
 vm.runInNewContext(source, {window, URLSearchParams, document: {
  addEventListener() {},
  getElementById: id => fields[id]
 }});
 assert.equal(fields['f-product'].value, 'HFBR-1522Z / FT05MHNR');
 assert.equal(fields['f-topic'].value, '替代核对：引脚、极性与链路条件');
 fields['f-product'].value = 'HFBR-1521Z / FT05MHNR';
 fields['f-topic'].value = '样品与极性 & PHY';
 fields['f-message'].value = '10 m POF，需 2 个样品';
 handlers.submit({ preventDefault() {} });
 const mail = new URL(window.location.href);
 assert.equal(mail.pathname, 'firecomms@simacity.com.cn');
 assert.match(mail.searchParams.get('subject'), /HFBR-1521Z \/ FT05MHNR · 样品与极性 & PHY/);
 assert.match(mail.searchParams.get('body'), /10 m POF，需 2 个样品/);
}
console.log('通过：替代型号和咨询事项自动带入，可编辑，邮件草稿使用修改后的值。');

// Audit navigation groups across static pages and generated article pages.
const {parseDocument}=await import('htmlparser2');
const dom=await import('domutils');
function walkHtml(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walkHtml(dir+'/'+e.name):e.name.endsWith('.html')?[dir+'/'+e.name]:[]);}
function isNavigation(node){for(let p=node;p;p=p.parent)if(p.type==='tag'&&(p.name==='nav'||p.name==='footer'||/\b(nav-list|nav-dropdown|mobile-menu)\b/.test(p.attribs.class||'')))return true;return false;}
let audited=0;
for(const file of walkHtml('dist')){
 const doc=parseDocument(fs.readFileSync(file,'utf8'));
 const nav=dom.findOne(n=>n.name==='ul'&&/\bnav-list\b/.test(n.attribs.class||''), doc.children);
 if (nav) {
  const locale = file.startsWith('dist/en/') ? '/en' : '';
  const archives = [locale + '/articles/', locale + '/news/'];
  const about = nav.children.find(item => item.name === 'li' && item.children.some(node =>
   node.name === 'a' && /(?:^|\/)about\.html$/.test(node.attribs.href || '')));
  assert(about, file + ': missing About navigation group');
  for (const href of archives) {
   assert.equal(dom.findAll(n=>n.name==='a'&&n.attribs.href===href, nav.children).length, 1, file);
   assert(dom.findOne(n=>n.name==='a'&&n.attribs.href===href, about.children), file);
  }
  const mobile = dom.findOne(n=>/\bmobile-about-links\b/.test(n.attribs?.class||''), doc.children);
  assert(mobile, file + ': missing About links in mobile navigation');
  assert.deepEqual(dom.findAll(n=>n.name==='a', mobile.children).map(n=>n.attribs.href), archives, file);
 }
 for(const group of dom.findAll(n=>n.type==='tag'&&(n.name==='ul'||/\b(nav-dropdown|mobile-menu)\b/.test(n.attribs.class||''))&&isNavigation(n),doc.children)){
  const seen=new Set();for(const item of group.children.filter(n=>n.type==='tag')){
   const links=item.name==='a'?[item]:dom.findAll(n=>n.type==='tag'&&n.name==='a',item.children||[]);
   if(links.length!==1)continue;
   const key=(links[0].attribs.href||'')+' '+dom.textContent(links[0]).replace(/\s+/g,' ').trim();
   assert(!seen.has(key),`${file}: duplicate navigation entry ${key}`);seen.add(key);
  }
 }
 for(const column of dom.findAll(n=>n.type==='tag'&&/\bfooter-col\b/.test(n.attribs.class||''),doc.children)){
  const heading=dom.findAll(n=>n.type==='tag'&&n.name==='h4',column.children)[0];
  if(!heading||!['解决方案','Solutions'].includes(dom.textContent(heading).trim()))continue;
  const links=dom.findAll(n=>n.type==='tag'&&n.name==='a',column.children);
  assert.equal(links.length,8,file+': footer must contain all eight solutions');
  assert.equal(new Set(links.map(n=>n.attribs.href)).size,8,file+': solutions must be unique');
 }
 audited++;
}
console.log(`通过：${audited}个页面的导航和页脚无重复，解决方案页脚均为8个独立入口。`);

// Run the actual catalog/detail renderer for the uploaded FR50DxxR datasheet.
const fr50dSkus=['FR50DHNR','FR50DHIR','FR50DVNR','FR50DVIR','FR50DWNR','FR50DWIR'];
let fr50dReference;
for(const file of ['main.js','assets/js/main.js']){
 const source=fs.readFileSync(file,'utf8').replace(/\}\)\(\);\s*$/,'window.__catalog={PRODUCT_DATA,productSkus,skuFamily,initProductDetail};\n})();');
 let detail={innerHTML:''};
 const document={addEventListener(){},getElementById:id=>id==='detail-container'?detail:id==='product-detail-page'?{}:null,querySelector:()=>null};
 const window={location:{pathname:'/product-detail.html',search:'',hash:''}};
 vm.runInNewContext(source,{window,document,URLSearchParams,setTimeout,clearTimeout});
 const api=window.__catalog,p=api.PRODUCT_DATA.find(x=>x.id==='FR50DxxR');
 assert(p);assert.equal(p.rateText,'DC–50 MBd');assert.equal(p.supply,'3.3 V ±5% / 5 V ±5%');
 assert.equal(JSON.stringify(api.productSkus(p.id)),JSON.stringify(fr50dSkus));
 assert.equal(p.datasheet,'/assets/pdf/fr50dxxr-rev-p1.pdf');
 assert(p.datasheetNote.en.includes('Preliminary'));assert.equal(p.ordering.length,6);
 const serialized=JSON.stringify(p);if(fr50dReference)assert.equal(serialized,fr50dReference);else fr50dReference=serialized;
 for(const sku of fr50dSkus){
  assert.equal(api.skuFamily(sku),'FR50DxxR');
  for(const english of [false,true]){
   detail.innerHTML='';window.location.pathname=(english?'/en':'')+'/product-detail.html';window.location.search='?model='+sku;
   api.initProductDetail();
   assert(detail.innerHTML.includes('FR50DxxR'));assert(detail.innerHTML.includes('href="/assets/pdf/fr50dxxr-rev-p1.pdf"'));
   for(const model of fr50dSkus)assert(detail.innerHTML.includes(model));
   assert(detail.innerHTML.includes(english?'Non-inverting':'非反相'));
   assert(detail.innerHTML.includes(english?'Inverting':'反相'));
   assert(!detail.innerHTML.includes('1500Vrms'));
   assert(document.title.includes(english?'Firecomms China':'Firecomms中国'));
  }
 }
 assert.equal(api.PRODUCT_DATA.find(x=>x.id==='FR50MxxR').datasheet,'assets/pdf/fr50mxxr.pdf');
}
assert(fs.readFileSync('dist/assets/pdf/fr50dxxr-rev-p1.pdf').subarray(0,4).equals(Buffer.from('%PDF')));
for(const lang of ['','en/'])assert(fs.readFileSync('dist/'+lang+'products.html','utf8').includes('/models/fr50dxxr/'));
console.log('通过：FR50DxxR独立产品、6个订购型号、24次双语详情渲染、PDF入口、原M系列资料保留。');

const { default: catalog } = await import('../assets/js/main.js');
for (const [id, file] of [['FB01GKAR','fb01gkar.pdf'], ['FB2M5PVR','fb2m5pvr.pdf']]) {
 const pdf = '/assets/pdf/' + file;
 assert.equal(catalog.datasheetPath(catalog.findProduct(id), id), pdf);
 assert.equal(fs.readFileSync('dist' + pdf).subarray(0,4).toString(), '%PDF');
 for (const lang of ['','en/']) assert(fs.readFileSync('dist/' + lang + 'products.html','utf8').includes('/models/' + id.toLowerCase() + '/'));
}
for (const id of ['FB1M2KPR','FB1M2LPR','FB2M5KPR','FB2M5LPR']) {
 const manufacturerPdf = catalog.datasheetPath(catalog.findProduct(id), id);
 if (id.startsWith('FB1M2')) {
  assert(manufacturerPdf.startsWith('https://www.firecomms.com/'));
  assert(decodeURIComponent(manufacturerPdf).includes(id));
  assert.equal(catalog.findProduct(id).statusTextEn, 'Obsolete');
 } else assert.equal(manufacturerPdf, '');
 const pdf = id.toLowerCase() + '.pdf';
 assert(!fs.existsSync('dist/' + pdf));
 assert(!fs.existsSync('dist/assets/pdf/' + pdf));
}
assert.equal(catalog.findProduct('FB00AKAR').rateText, 'DC–125 MBd');
assert.equal(catalog.datasheetPath(catalog.findProduct('FR10MHIR'), 'FR10MHIR'), '');
console.log('通过：两份规格书归入实际料号，四个错挂路径已移除，旧候选料号不显示不匹配的 PDF。');

const { default: importedCatalog } = await import('../assets/js/firecomms-manufacturer-catalog.js');
const officialNews = JSON.parse(fs.readFileSync('content/firecomms-news.json','utf8'));
assert(importedCatalog.length >= 132);
assert.equal(new Set(importedCatalog.map(record => record.id)).size, importedCatalog.length);
for (const record of importedCatalog) {
 const product = catalog.findProduct(record.id);
 assert.equal(product.id, record.id);
 assert.equal(product.manufacturerSource, record.source);
 if (record.pdf) assert(catalog.datasheetPath(product, record.id));
}
assert(officialNews.length >= 12);
for (const lang of ['', 'en/']) {
 const archive = fs.readFileSync('dist/' + lang + 'news/index.html','utf8');
 const about = parseDocument(fs.readFileSync('dist/' + lang + 'about.html','utf8'));
 assert(!dom.findOne(n=>n.attribs?.id==='news-modal',about.children));
 for (const id of ['articles','news']) {
  const section = dom.findOne(n=>n.name==='section'&&n.attribs.id===id, about.children);
  const links = dom.findAll(n=>n.name==='a', section.children);
  assert(links.length > 1);
  assert.equal(links.at(-1).attribs.href, '/' + lang + id + '/');
 }
 for (const item of officialNews) {
  assert(archive.includes('/' + lang + 'news/' + item.slug + '/'));
  assert(fs.readFileSync('dist/' + lang + 'news/' + item.slug + '/index.html','utf8').includes(item.source));
 }
}
console.log('通过：原厂目录各料号独立解析，中英文动态列表、详情及来源链接。');

const sitemap = parseDocument(fs.readFileSync('dist/sitemap.xml', 'utf8'), {xmlMode:true});
const urls = dom.findAll(n=>n.name==='loc', sitemap.children).map(dom.textContent);
assert.equal(new Set(urls).size, urls.length, 'Sitemap URLs must be unique');
for (const address of urls) {
 const url = new URL(address);
 const file = 'dist' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '');
 assert(fs.existsSync(file), address + ' must map to an output file');
 assert(!url.searchParams.has('model'), address + ': use the static canonical model path');
}
for (const locale of ['', '/en']) {
 const directory = fs.readFileSync('dist' + locale + '/models/index.html', 'utf8');
 const main = fs.readFileSync('dist' + locale + '/products.html', 'utf8');
 assert(main.includes('href="' + locale + '/models/"'));
 for (const record of importedCatalog) {
  const url = catalog.modelPageHref(locale === '', record.id);
  const absolute = 'https://firecomms-cn.com' + url;
  assert(directory.includes('href="' + url + '"'), url + ': missing from the model directory');
  assert(urls.includes(absolute), url + ': missing from the sitemap');
  const html = fs.readFileSync('dist' + url + 'index.html', 'utf8');
  const doc = parseDocument(html);
  const title = dom.findOne(n=>n.name==='h1', doc.children);
  assert(dom.textContent(title).startsWith('Firecomms ' + record.id + ' '));
  assert(html.includes('rel="canonical" href="' + absolute + '"'));
  assert(html.includes(record.source));
  assert.deepEqual(dom.findAll(n=>n.name==='h2', doc.children).map(dom.textContent), locale
   ? ['Product overview','Key specifications','Selection and differences','Sources','SIMACITY support and contact']
   : ['产品说明','关键参数','选型差异','资料来源','芯聚服务与联系']);
 }
 const legacy = fs.readFileSync('dist' + locale + '/product-detail.html', 'utf8');
 assert(legacy.includes('content="noindex,follow"'));
 const unverified = fs.readFileSync('dist' + locale + '/models/fb2m5kpr/index.html', 'utf8');
 assert(unverified.includes('content="noindex,follow"'));
 assert(!urls.includes('https://firecomms-cn.com' + locale + '/models/fb2m5kpr/'));
}
console.log('通过：132 个原厂条目的中英文静态页面、产品目录直链、页面顺序、canonical 和 sitemap 均已核对。');
