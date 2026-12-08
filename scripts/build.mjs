import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import { parseDocument } from 'htmlparser2';
import { findAll, textContent } from 'domutils';
import catalog from '../assets/js/main.js';
import { renderModelPages } from './model-pages.mjs';
import { applications, renderApplications } from './application-pages.mjs';

const root = process.cwd();
const out = path.join(root, 'dist');
const base = 'https://firecomms-cn.com';
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md = new MarkdownIt({html:false, linkify:true, typographer:false});
const safeImage = value => /^\/(?!\/)/.test(value ?? '') || /^https:\/\//i.test(value ?? '') ? value : '';
const write = (name, content) => { const file=path.join(out,name); fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,content); };
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});
const excluded = new Set(['dist','content','node_modules','.git','scripts','work','package.json','package-lock.json','netlify.toml','README-DEPLOY.txt','README-LAYOUT.txt','README-BILINGUAL.txt','config.yml','test-build.mjs']);
for (const entry of fs.readdirSync(root,{withFileTypes:true})) {
  if (excluded.has(entry.name) || entry.name.startsWith('.')) continue;
  fs.cpSync(path.join(root,entry.name),path.join(out,entry.name),{recursive:true});
}
// Older uploaded pages refer to assets/*, while this repository stores files at root.
for (const [source,destination] of [['style.css','assets/css/style.css'],['main.js','assets/js/main.js'],['simacity-logo.jpg','assets/img/simacity-logo.jpg'],['firecomms-logo.png','assets/img/firecomms-logo.png'],['wechat-qr.jpg','assets/img/wechat-qr.jpg'],['wechat-qr-old.jpg','assets/img/wechat-qr-old.jpg']]) {
  if (fs.existsSync(path.join(root,source)) && !fs.existsSync(path.join(out,destination))) {
    fs.mkdirSync(path.dirname(path.join(out,destination)),{recursive:true});
    fs.copyFileSync(path.join(root,source),path.join(out,destination));
  }
}
const articlesDir=path.join(root,'content/articles');
const articles=[];
const news = JSON.parse(fs.readFileSync(path.join(root, 'content/firecomms-news.json'), 'utf8'));
if(fs.existsSync(articlesDir)) for(const file of fs.readdirSync(articlesDir).filter(f=>f.endsWith('.md'))) {
  const {data,content}=matter(fs.readFileSync(path.join(articlesDir,file),'utf8'));
  if(data.draft === true || data.title === '后台发布测试') continue;
  if(!data.title || !data.date) throw new Error(`${file}: 缺少标题或日期`);
  const date=new Date(data.date);
  if(Number.isNaN(date.getTime())) throw new Error(`${file}: 日期格式错误`);
  // Future-dated content stays unpublished until a build after that time.
  if(date.getTime()>Date.now()) continue;
  const slug=crypto.createHash('sha256').update(file).digest('hex').slice(0,16);
  articles.push({enTitle:String(data.title_en ?? '').trim(),enDescription:String(data.description_en ?? ''),enBody:String(data.body_en ?? '').trim(),title:String(data.title), description:String(data.description ?? ''),date:date.toISOString(), displayDate:new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(date),image:safeImage(data.image),url:`/articles/${slug}/`,body:sanitizeHtml(md.render(content),{allowedTags:[...sanitizeHtml.defaults.allowedTags,'img','h1','h2'],allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,img:['src','alt','title'],a:['href','title']},allowedSchemes:['https','http','mailto','tel'],allowProtocolRelative:false})});
}
articles.sort((a,b)=>b.date.localeCompare(a.date)||a.url.localeCompare(b.url));
function enhanceHeader(html) {
 const english=/<html[^>]*lang=["']en/i.test(html);
 const label=english?'Technical Articles':'技术文章';
 const url=english?'/en/articles/':'/articles/';
 const newsroom=english?'/en/news/':'/news/';
 const newsLabel=english?'News &amp; Events':'新闻动态';
 const links=`<a href="${url}">${label}</a><a href="${newsroom}">${newsLabel}</a>`;
 html=html.replace(/<li class="nav-item"><a class="nav-link" href="(?:\/en)?\/(?:articles|news)\/">[^<]*<\/a><\/li>/g,'');
 html=html.replace(/<a href="about\.html#news"[^>]*>[^<]*<\/a>/,links);
 html=html.replace(/(<div class="mobile-menu"[\s\S]*?<a href="about\.html"[^>]*>[^<]*<\/a>)/,`$1<div class="mobile-about-links">${links}</div>`);
 return html;
}
function sharedHeader(english,alternate) {
 const source=fs.readFileSync(path.join(root,english?'en/index.html':'index.html'),'utf8');
 const match=source.match(/<body[^>]*>([^]*?)<section class="hero"/);
 if(!match) throw new Error('首页页头结构变化，请核对共用页头。');
 return enhanceHeader(`<html lang="${english?'en':'zh-CN'}">`+match[1]).replace(/^<html[^>]*>/,'')
 .replace(/(href|src)="(?!https?:|mailto:|tel:|#|\/)([^" ]+)"/g,(_,attr,url)=>`${attr}="${url.startsWith('../')?'/'+url.slice(3):english&&attr==='href'?'/en/'+url:'/'+url}"`)
 .replace(/<a[^>]*class="lang-btn(?: active)?"[^>]*>/g,tag=>tag.includes('active')?tag:tag.replace(/href="[^"]*"/,`href="${alternate}"`))
 .replace(/(<a href=")\/(?:en\/)?index\.html("[^>]*>\s*(?:English|中文)(?:\s+Chinese)?\s*<\/a>)/g, (_, open, close) => open + alternate + close);
}
const cert='/assets/pdf/firecomms-simacity-authorization-2026.pdf';
const modelNames = new Map(catalog.modelIds.map(model => [model.toUpperCase(), model]));
const brandRelationship = english => english
  ? 'Firecomms is the product brand. Shanghai SIMACITY Electronics provides local support with part selection, manufacturer datasheets, sample requests and quotes.'
  : 'Firecomms（飞尔康）是产品品牌，上海芯聚电子（SIMACITY）提供本地选型、原厂规格书、样品申请和询价支持。';

function matchingPdf(model, officialLinks = []) {
  const officialPdf = officialLinks.find(url => {
    const filename = new URL(url).pathname.split('/').at(-1).replace(/%20/g, ' ');
    return filename.toUpperCase().split(/[\s_.]+|-(?=DATA)/).includes(model.toUpperCase());
  });
  const product = modelNames.has(model.toUpperCase()) && catalog.findProduct(model);
  const datasheet = product && catalog.datasheetPath(product, model);
  return (/^https:\/\//.test(datasheet) ? datasheet : '') || officialPdf ||
    (datasheet && fs.existsSync(path.join(out, datasheet.slice(1))) ? datasheet : '');
}

function pdfLink(model, english, officialLinks) {
  const pdf = matchingPdf(model, officialLinks);
  const label = model + (english ? ' Manufacturer PDF' : ' 原厂 PDF');
  return pdf ? '<a href="' + escape(pdf) + '">' + escape(label) + '</a>' : '';
}

function articleInquiry(article, english) {
  const doc = parseDocument(article.body);
  const modelPattern = /(?<![A-Z0-9-])(?:F[BRET]-?[0-9][A-Z0-9-]{4,}|FY-[A-Z0-9]+-[A-Z0-9]+|(?:AFBR|HFBR)-[A-Z0-9]+)(?![A-Z0-9-])/gi;
  const titleModels = article.title.match(modelPattern);
  const mentioned = titleModels || textContent(doc).match(modelPattern) || [];
  const models = [...new Set(mentioned.map(model => modelNames.get(model.toUpperCase()) || model.toUpperCase()))];
  const officialLinks = findAll(node => node.name === 'a', doc.children)
    .map(node => node.attribs.href || '')
    .filter(url => /^https:\/\/(?:www\.)?firecomms\.com\/[^?#]+\.pdf(?:[?#].*)?$/i.test(url));
  const resources = models.flatMap(model => {
    const detail = modelNames.has(model.toUpperCase())
      ? '<a href="' + catalog.modelPageHref(!english, model) + '">' + escape(model) + '</a>' : '';
    const links = [detail, pdfLink(model, english, officialLinks)].filter(Boolean);
    return links.length ? ['<li>' + links.join(' · ') + '</li>'] : [];
  });
  const polarity = /接收极性|接收输出.*极性|接收器.*极性|LC 光链路.*极性|receiv(?:e|er)\b.{0,30}polarity/i.test(article.title);
  const question = polarity
    ? (english ? 'Ask SIMACITY about receive polarity' : (models.length === 2 ? '咨询这两个型号的接收极性' : '咨询接收极性'))
    : (english ? 'Ask SIMACITY about this article' : '咨询本文的选型与验证');
  const topic = polarity ? (english ? 'Receive polarity: ' : '接收极性：') + article.title : article.title;
  return {
    question,
    href: catalog.contactHref(!english, models, topic),
    resources: resources.length ? '<ul class="related-models">' + resources.join('') + '</ul>' : ''
  };
}

function enhanceSolutions(html, english) {
  const doc = parseDocument(html, { withEndIndices: true });
  const hasClass = (node, name) => (node.attribs?.class || '').split(/\s+/).includes(name);
  const cards = findAll(node => hasClass(node, 'sol-card'), doc.children).reverse();
  for (const card of cards) {
    const body = findAll(node => hasClass(node, 'sol-card-body'), card.children)[0];
    const title = textContent(findAll(node => node.name === 'h3', card.children)[0]);
    const links = findAll(node => node.name === 'a' && /^product-detail\.html\?model=/.test(node.attribs.href || ''), body.children);
    const models = [...new Set(links.map(node => new URLSearchParams(node.attribs.href.split('?')[1]).get('model')))];
    const pdfs = models.map(model => pdfLink(model, english)).filter(Boolean);
    const topic = (english ? 'Application and link review: ' : '应用选型与链路核对：') + title;
    const cta = '<div class="application-inquiry" style="margin-top:16px;">'
      + (pdfs.length ? '<p>' + pdfs.join(' · ') + '</p>' : '')
      + '<a class="btn btn-outline" href="' + escape(catalog.contactHref(!english, models, topic)) + '">'
      + (english ? 'Ask SIMACITY about ' + escape(title) : '咨询' + escape(title) + '选型') + '</a></div>';
    const insertAt = html.lastIndexOf('</div>', body.endIndex);
    html = html.slice(0, insertAt) + cta + html.slice(insertAt);
  }
  return html;
}

function updateModelLinks(html, english) {
 return html.replace(/href="(?:https:\/\/(?:www\.)?firecomms-cn\.com)?(?:\/(?:en\/)?|(?:\.\.\/)?)product-detail\.html\?([^"]+)"/g, (link, query) => {
  const args = new URLSearchParams(query.replace(/&amp;/g, '&'));
  const model = modelNames.get((args.get('model') || '').toUpperCase());
  if (!model) return link;
  const en = args.get('lang') ? args.get('lang') === 'en' : english;
  return 'href="' + catalog.modelPageHref(!en, model) + '"';
 });
}

const enArticles=articles.filter(a=>a.enTitle&&a.enBody).map(a=>({...a,title:a.enTitle,description:a.enDescription,body:sanitizeHtml(md.render(a.enBody),{allowedTags:[...sanitizeHtml.defaults.allowedTags,'img','h1','h2'],allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,img:['src','alt','title'],a:['href','title']},allowedSchemes:['https','http','mailto','tel'],allowProtocolRelative:false}),url:'/en'+a.url}));
function page(title,description,url,body,structured='',english=false,alternate='/en/articles/') {
 const zh=english?alternate:url,en=english?url:alternate;
 const company=english?'Shanghai SIMACITY Technology Co., Ltd.':'上海芯聚电子科技有限公司';
 const address=english?'Suite I, 22/F, Building 726, Huarmin Harmonie International, West Yan’an Road, Changning District, Shanghai, China':'上海市长宁区延安西路华敏翰尊国际726栋22楼I座';
 return `<!doctype html><html lang="${english?'en':'zh-CN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)} | Firecomms SIMACITY</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${base}${url}"><link rel="alternate" hreflang="zh-CN" href="${base}${zh}"><link rel="alternate" hreflang="en" href="${base}${en}"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/article-style.css">${/^\/(?:en\/)?(?:articles|news)\/$/.test(url)?'<link rel="stylesheet" href="/article-list.css?v=20261126-title-rows">':''}<link rel="stylesheet" href="/site-nav-fix.css"><link rel="stylesheet" href="/company-info.css">${structured}</head><body class="article-page">${sharedHeader(english,alternate)}<main>${body}</main><footer><div class="wrap">${company}<br>${address}<br><a href="tel:+862162271972">+86 21 6227 1972</a> · <a href="mailto:firecomms@simacity.com.cn">firecomms@simacity.com.cn</a><br><a href="https://www.firecomms.com/" target="_blank" rel="noopener noreferrer">${english?'Firecomms Official Website':'Firecomms 原厂官网'} ↗</a> · <a href="${cert}" target="_blank" rel="noopener noreferrer">${english?'Authorization Certificate (PDF)':'原厂代理证（PDF）'} ↗</a></div><div class="site-icp" style="text-align:center;padding:16px 24px;font-size:14px;line-height:1.7"><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-underline-offset:4px">沪ICP备2026013493号-2</a></div></footer><script src="/main.js?v=20261118-fr50d" defer></script></body></html>`;
}
for(const english of [false,true]) {
 const list=english?enArticles:articles;
 const prefix=english?'/en/articles/':'/articles/';
 const alternate=english?'/articles/':'/en/articles/';
 const cards=list.map(a=>`<article class="article-title-row" data-search="${escape(a.title+' '+a.description)}"><h2><a href="${a.url}">${escape(a.title)}</a></h2></article>`).join('');
 const count=english?`${list.length} article${list.length===1?'':'s'}`:`共 ${list.length} 篇文章`;
 const empty=english?(list.length?'No matching articles. Please try another keyword.':'Technical articles are being prepared. Contact us for product selection support.'):(list.length?'没有找到匹配的文章，请更换关键词。':'技术文章正在整理中，您也可以直接联系我们获取选型支持。');
 write(prefix.slice(1)+'index.html',page(english?'Technical Articles & Selection Guides':'飞尔康技术文章与选型指南',english?'Firecomms product selection guides, application notes and technical resources.':'Firecomms 飞尔康产品选型、应用案例与技术资料。',prefix,`<section class="article-hero"><div class="wrap"><span class="eyebrow">FIRECOMMS · TECHNICAL RESOURCES</span><h1>${english?'Technical Articles & Selection Guides':'技术文章与选型指南'}</h1><p>${brandRelationship(english)}</p></div></section><section class="wrap listing"><label for="article-search">${english?'Search by part number or keyword':'搜索型号或关键词'}</label><input id="article-search" type="search" placeholder="${english?'Enter a part number, application or question':'输入型号、应用或问题'}" autocomplete="off"><p class="count" id="count" aria-live="polite">${count}</p><div class="article-title-list">${cards}</div><p id="empty" class="empty" ${list.length?'hidden':''}>${empty}</p>${english&&articles.length>enArticles.length?'<p><a href="/articles/">Browse additional articles in Chinese →</a></p>':''}</section><script src="/article-search.js?v=20261118-fr50d" defer></script>`,'',english,alternate));
 for(const a of list) {
  const counterpart=english?a.url.replace(/^\/en/,''):enArticles.some(e=>e.url==='/en'+a.url)?'/en'+a.url:'/en/articles/';
  const schema=JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.description,datePublished:a.date,inLanguage:english?'en':'zh-CN',mainEntityOfPage:base+a.url,publisher:{'@type':'Organization',name:english?'Shanghai SIMACITY Technology Co., Ltd.':'上海芯聚电子科技有限公司'},...(a.image?{image:a.image.startsWith('/')?base+a.image:a.image}:{})}).replace(/</g,'\\u003c');
  const mail=`mailto:firecomms@simacity.com.cn?subject=${encodeURIComponent((english?'Technical inquiry: ':'技术咨询：')+a.title)}`;
  const inquiry = articleInquiry(a, english);
  write(`${a.url.slice(1)}index.html`,page(a.title,a.description,a.url,`<div class="wrap detail"><a class="back" href="${prefix}">← ${english?'Back to technical articles':'返回技术文章'}</a><article class="paper"><time datetime="${a.date}">${english?a.date.slice(0,10):escape(a.displayDate)}</time><h1>${escape(a.title)}</h1><p class="article-service">${brandRelationship(english)}</p>${a.description?`<p class="summary">${escape(a.description)}</p>`:''}${a.image?`<img class="article-cover" src="${escape(a.image)}" alt="${escape(a.title)}">`:''}<div class="prose">${updateModelLinks(a.body, english)}</div>${inquiry.resources}</article><aside class="cta"><div><p>${english?'Share your link conditions, quantity or sample needs.':'请补充链路工况、数量或样品需求。'}</p></div><a class="button" href="${escape(inquiry.href)}">${escape(inquiry.question)}</a><a href="${escape(mail)}">${english?'Email us':'邮件咨询'}</a><a href="tel:+862162271972">${english?'Call us':'电话咨询'}</a></aside></div>`,`<script type="application/ld+json">${schema}</script>`,english,counterpart));
 }
}
const newsUrls = [];
for (const english of [false, true]) {
 const prefix = english ? '/en/news/' : '/news/';
 const alternate = english ? '/news/' : '/en/news/';
 const heading = english ? 'News & Events' : '新闻动态';
 const description = english ? 'Firecomms announcements, trade events and technical updates.' : 'Firecomms 飞尔康发布的展会、产品和技术动态。';
 const cards = news.map(post => `<article class="article-title-row"><h2><a href="${prefix}${post.slug}/">${escape(english ? post.titleEn : post.title)}</a></h2><time datetime="${post.date}">${post.date}</time></article>`).join('');
 write(prefix.slice(1) + 'index.html', page(heading, description, prefix,
  `<section class="article-hero"><div class="wrap"><h1>${escape(heading)}</h1><p>${description}</p></div></section><section class="wrap listing"><div class="article-title-list">${cards}</div></section>`,
  '', english, alternate));
 newsUrls.push(prefix);
 for (const post of news) {
  const url = prefix + post.slug + '/';
  const title = english ? post.titleEn : post.title;
  const summary = english ? post.summaryEn : post.summary;
  const products = (post.models || []).map(model => `<li><a href="${catalog.modelPageHref(!english, model)}">${escape(model)}</a></li>`).join('');
  const related = products ? `<ul class="related-models">${products}</ul>` : '';
  write(url.slice(1) + 'index.html', page(title, summary, url,
   `<div class="wrap detail"><a class="back" href="${prefix}">${english ? 'Back to news' : '返回新闻动态'}</a><article class="paper"><time datetime="${post.date}">${post.date}</time><h1>${escape(title)}</h1><p>${escape(summary)}</p>${related}<p><a class="button" href="${escape(post.source)}">${english ? 'Read the original at Firecomms' : '阅读 Firecomms 原文'}</a></p></article></div>`,
   '', english, alternate + post.slug + '/'));
  newsUrls.push(url);
 }
}

const modelUrls = renderModelPages({ write, page, escape, base, articles, enArticles, brandRelationship });
const applicationUrls = renderApplications({ write, page, escape, base });

// Add entries at build time, without replacing tracked existing page source.
for(const name of [...fs.readdirSync(out).filter(f=>f.endsWith('.html')), ...fs.readdirSync(path.join(out,'en')).filter(f=>f.endsWith('.html')).map(f=>'en/'+f)]) {
 const file=path.join(out,name);let html=fs.readFileSync(file,'utf8');
 const english = name.startsWith('en/');
 const directory = english ? '/en/models/' : '/models/';
 const directoryLabel = english ? 'Browse all Firecomms part numbers' : '查看 Firecomms 全部料号';
 html=enhanceHeader(html);
 if (name === 'about.html' || name === 'en/about.html') {
  const english = name.startsWith('en/');
  const newsPrefix = english ? '/en/news/' : '/news/';
  const recentArticles = (english ? enArticles : articles).slice(0, 3);
  html = html.replace('<!-- recent-articles -->', recentArticles.map(article =>
   `<li><a href="${article.url}">${escape(article.title)}</a></li>`).join(''));
  html = html.replace('<!-- recent-news -->', news.slice(0, 3).map(post =>
   `<li><a href="${newsPrefix}${post.slug}/">${escape(english ? post.titleEn : post.title)}</a></li>`).join(''));
 }
 if (name === 'solutions.html' || name === 'en/solutions.html') html=enhanceSolutions(html, name.startsWith('en/'));
 if (/(?:^|\/)(?:products|product-index)\.html$/.test(name)) {
  html=html.replace(/(<main\b[^>]*>)/, `$1<p><a href="${directory}" class="btn btn-outline">${directoryLabel}</a></p>`);
 }
 if (/(?:^|\/)product-detail\.html$/.test(name)) {
  html=html.replace('</head>', '<meta name="robots" content="noindex,follow"></head>');
  html=html.replace(/(<main\b[^>]*>)/, `$1<noscript><p><a href="${directory}">${directoryLabel}</a></p></noscript>`);
 }
 if (/(?:^|\/)cross-ref\.html$/.test(name)) {
  html=html.replace(/<a\b([^>]*?)href="[^"]*product-detail\.html[^"]*"([^>]*)><code class="fc-code">([A-Z0-9-]+)<\/code><\/a>/g, (link, before, after, model) =>
   modelNames.has(model) ? `<a${before}href="${catalog.modelPageHref(!english, model)}"${after}><code class="fc-code">${model}</code></a>` : link);
 }
 html=updateModelLinks(html, english);
 html=html.replace('</head>','<link rel="stylesheet" href="/site-nav-fix.css"></head>');
 fs.writeFileSync(file,html);
}
let sitemap=fs.existsSync(path.join(root,'sitemap.xml'))?fs.readFileSync(path.join(root,'sitemap.xml'),'utf8'):'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>';
sitemap=sitemap.replace(/<url>\s*<loc>https:\/\/firecomms-cn\.com\/articles\/[^]*?<\/url>/g,'');
sitemap=sitemap.replace('</urlset>',`<url><loc>${base}/articles/</loc></url>${articles.map(a=>`<url><loc>${base}${a.url}</loc><lastmod>${a.date.slice(0,10)}</lastmod></url>`).join('')}</urlset>`);
sitemap=sitemap.replace('</urlset>',`<url><loc>${base}/en/articles/</loc></url>${enArticles.map(a=>`<url><loc>${base}${a.url}</loc></url>`).join('')}</urlset>`);
sitemap=sitemap.replace('</urlset>', [...modelUrls, ...newsUrls, ...applicationUrls].map(url => `<url><loc>${base}${escape(url)}</loc></url>`).join('') + '</urlset>');
write('sitemap.xml',sitemap);
let commit = process.env.COMMIT_REF;
if (!commit) {
 try { commit = execFileSync('git', ['rev-parse', 'HEAD'], {encoding:'utf8', stdio:['ignore','pipe','ignore']}).trim(); }
 catch { commit = null; }
}
write('release.json', JSON.stringify({commit, manufacturerModels: catalog.products.filter(product => product.manufacturerSource).length, modelPagesInSitemap: modelUrls.length - 2, news: news.length}) + '\n');
// Admin remains reachable; no forced catch-all rewrite is installed.
let robots=fs.existsSync(path.join(root,'robots.txt'))?fs.readFileSync(path.join(root,'robots.txt'),'utf8'):'User-agent: *\nAllow: /\n';
if(!robots.includes('Disallow: /admin/')) robots=robots.replace('User-agent: *','User-agent: *\nDisallow: /admin/');
if(!robots.includes('Sitemap:')) robots+=`\nSitemap: ${base}/sitemap.xml\n`;
write('robots.txt',robots);
// Keep one square SIMACITY icon on every static and generated page.
function addFavicon(dir) {
 for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
  const file=path.join(dir,entry.name);
  if (entry.isDirectory()) { addFavicon(file); continue; }
  if (!entry.name.endsWith('.html')) continue;
  let html=fs.readFileSync(file,'utf8');
  const english=/^<html[^>]*lang=["']en/i.test(html) || /<html[^>]*lang=["']en/i.test(html.slice(0,200));
  for (const app of applications) {
   html=html.replace(new RegExp('(?:/en/|/)?solutions\\.html#'+app.slug,'g'),(english?'/en':'')+'/applications/'+app.slug+'/');
  }
  if (file===path.join(out,'solutions.html') || file===path.join(out,'en/solutions.html')) {
   html=html.replace(/(<div class="sol-card" id="([^"]+)">[\s\S]*?<div class="sol-card-body">)/g,(all,opening,slug)=>{
    const app=applications.find(a=>a.slug===slug);
    return app ? opening+'<p><a href="'+(english?'/en':'')+'/applications/'+slug+'/">'+(english?'Explore specific applications →':'查看细分应用 →')+'</a></p>' : opening;
   });
  }
  html=html.replace(/\s*<link\s+rel="icon"[^>]*>/gi,'');
  html=html.replace(/<\/head>/i,'<link rel="icon" type="image/png" href="/favicon.png"></head>');
  fs.writeFileSync(file,html);
 }
}
addFavicon(out);
console.log(`构建完成：${articles.length} 篇公开文章；输出目录 dist。`);
