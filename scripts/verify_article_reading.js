/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const Markdown = require('react-markdown').default;
const remarkGfm = require('remark-gfm').default;
const root = path.resolve(__dirname, '..');
const load = require('./lib/load-typescript')({
  './article-reading.module.css': { __esModule: true, default: new Proxy({}, { get: (_, name) => String(name) }) }
});
const { renderArticleMarkdown } = load(path.join(root, 'src/components/ArticleMarkdown.tsx'));
const { articleOutlineMode, parseArticleHeadingIds, parseArticleHeadingAliases } = load(path.join(root, 'src/lib/article-reading.ts'));
const { ArticleReadingLayout } = load(path.join(root, 'src/components/ArticleReadingLayout.tsx'));
const { getRelatedServicesForArticle } = load(path.join(root, 'src/lib/poradna-service-links.ts'));
const { readContactUrlPrefill } = load(path.join(root, 'src/lib/contact-url-prefill.ts'));
for (const file of ['src/components/ArticleMarkdown.tsx','src/components/ArticleReadingLayout.tsx','src/lib/article-reading.ts']) {
  const source = fs.readFileSync(path.join(root,file),'utf8');
  assert.doesNotMatch(source, /["']use client["']|useEffect\(|next\/link|dangerouslySetInnerHTML/, 'Keep article content and chapter links server rendered: ' + file);
}
const fixture = '# Úvod\n\n## Časté **dotazy** s [odkazem](/sluzby/) a `kódem`\n\nText.\n\n### Podrobnost\n\n## Časté dotazy s odkazem a kódem\n\n```md\n## Toto není kapitola\n```\n\nDalší kapitola\n---\n\n> ## Citace není kapitola obsahu\n\n| Název | Výsledek |\n|---|---|\n| Případ | 1 |\n\n**Podklady** [Pošlete zadání](/kontakt/?service=Emise#poptavkovy-formular)';
const parsed = renderArticleMarkdown(fixture);
assert.equal(articleOutlineMode(1, 1200), 'none');
assert.equal(articleOutlineMode(4, 599), 'compact');
assert.equal(articleOutlineMode(5, 200), 'rail');
assert.equal(articleOutlineMode(2, 600), 'rail');
assert.equal(renderArticleMarkdown('Dva [krátké odkazy](/velmi/dlouha/adresa/).').wordCount, 3, 'Count words in the link label but not the URL');
const referencePicture = renderToStaticMarkup(renderArticleMarkdown('![Měřicí sestava](/reference/authentic-2026-10-08/hala-mikroklima-640.webp)').content);
assert.match(referencePicture, /<picture class="article-reference-image"><source type="image\/avif"/);
assert.match(referencePicture, /width="960" height="540" alt="Měřicí sestava" loading="lazy"/);
assert.doesNotMatch(referencePicture, /\/_next\/image|rel="preload"/, 'Do not optimize at runtime or preload an editorial inline photo');
assert.equal(parsed.hasInquiry, true, 'Recognize an existing inquiry, including a nested bold link');
for (const body of [
  '[Pošlete zadání](/kontakt/?service=Mikroklima#poptavkovy-formular)',
  '**[Pošlete zadání](https://www.naturchem.cz/kontakt/#poptavkovy-formular)**',
  '[Anfrage](/de/kontakt/#poptavkovy-formular)',
  '[Dotaz][formular]\n\n[formular]: /kontakt/#poptavkovy-formular',
]) assert.equal(renderArticleMarkdown(body).hasInquiry, true);
for (const body of [
  '`[Ukázka](/kontakt/#poptavkovy-formular)`',
  '[Cizí formulář](https://example.com/kontakt/#poptavkovy-formular)',
  '[Zavolejte](/kontakt/)',
  '[Jiná stránka](/poradna/#poptavkovy-formular)',
  'Text #poptavkovy-formular bez odkazu.',
]) assert.equal(renderArticleMarkdown(body).hasInquiry, false);
assert.deepEqual(parsed.headings.map(h=>h.id),['kapitola-uvod','kapitola-caste-dotazy-s-odkazem-a-kodem','kapitola-caste-dotazy-s-odkazem-a-kodem-2','kapitola-dalsi-kapitola']);
for (const [locale, label] of [['cs','Modelový příklad'], ['en','Illustrative example'], ['de','Fallbeispiel (fiktiv)']]) {
  const example = renderToStaticMarkup(renderArticleMarkdown('> **' + label + '** Text.', locale).content);
  assert.match(example, /class="article-example" role="note"/);
  assert.ok(example.includes('<strong>' + label + '</strong> Text.'));
}
assert.match(renderToStaticMarkup(renderArticleMarkdown('> **Citace** Text.').content), /<blockquote>/);
const rendered = renderToStaticMarkup(parsed.content);
assert.doesNotMatch(rendered, /<h1\b/);
assert.match(rendered, /class="article-inquiry-callout"/);
assert.match(rendered, /role="region" aria-label="Tabulka v článku" tabindex="0"/);
assert.ok(rendered.indexOf('class="article-table-hint"') < rendered.indexOf('class="article-table-wrap"'), 'Explain horizontal scrolling before the table');
const usefulFormats = renderToStaticMarkup(renderArticleMarkdown([
  '## Emisní limity',
  '| Období | Limit |\n| --- | ---: |\n| Dříve | 50 mg/m³ |\n| Nově | **20 mg/m³** |',
  '## Etapy projektu',
  '3. **Po instalaci.** Ověření podkladů.\n4. **Při převzetí.** Předání protokolů.',
  '## Provozní situace',
  '- **Trasa vozíku.** Posouzení přejezdů.\n\n- **Nové sedadlo.** Ověření účinku.',
  '## Zdroje',
  '- [Dokument](/sluzby/)\n- Doplňkový podklad',
].join('\n\n')).content);
assert.match(usefulFormats, /<div class="article-table-wrap" data-article-table-compact=""><table aria-labelledby="kapitola-emisni-limity">/, 'Short comparisons retain their chapter name without a redundant scroll region');
assert.doesNotMatch(usefulFormats, /article-table-hint/);
assert.match(usefulFormats, /<ol start="3" class="article-stage-list">/, 'Ordered stages preserve native numbering, including a non-default start');
assert.match(usefulFormats, /<ul role="list" class="article-situation-list">/, 'Independent examples remain an accessible list, not steps');
assert.match(usefulFormats, /<ul>\s*<li><a href="\/sluzby\/">/, 'Ordinary references remain an unstyled list');
const wide = renderToStaticMarkup(renderArticleMarkdown('| A | B | C |\n|---|---|---|\n| 1 | 2 | 3 |\n| 4 | 5 | 6 |', 'de').content);
assert.doesNotMatch(wide, /data-article-table-compact/);
assert.match(wide, /class="article-table-hint"[^>]*>Die Tabelle/);
assert.match(wide, /role="region" aria-label="Tabelle im Artikel" tabindex="0"/);
assert.equal(renderArticleMarkdown('### Jen podkapitoly\n\n### Druhé téma').headings.length,2);
assert.equal(renderArticleMarkdown('Odstavec bez nadpisu.').headings.length,0);
assert.equal(renderArticleMarkdown('## **Emise &amp; vlivy**').headings[0].title,'Emise & vlivy');
const pendingBody = '[Budoucí článek](/poradna/ceka/#kapitola) a [Vydaný článek](/poradna/venku/)';
const articleLinks = slugs => renderToStaticMarkup(renderArticleMarkdown(pendingBody, 'cs', undefined, undefined, '', new Set(slugs)).content);
assert.match(articleLinks(['ceka']), /<p>Budoucí článek a <a href="\/poradna\/venku\/"/);
assert.match(articleLinks([]), /href="\/poradna\/ceka\/#kapitola"/);
const responsive = renderToStaticMarkup(renderArticleMarkdown('| Situace | Řešení |\n|---|---|\n| Změna | Zkontrolujte podklady. |').content);
assert.match(responsive, /class="article-stack"/);
assert.match(responsive, /data-label="Řešení"/);
const summarize = (body, excerpt) => renderArticleMarkdown(body, 'en', undefined, undefined, excerpt).summary;
assert.equal(summarize('An **operator** needs [clear information](/sluzby/).', 'An operator needs clear information.'), '');
assert.equal(summarize('A useful introduction. A second sentence.', 'A useful introduction.'), '');
assert.equal(summarize('Café and  clear information.', 'Cafe\u0301 and clear information.'), '');
assert.equal(summarize('A useful introduction.', 'A distinct overview.'), 'A distinct overview.');
assert.equal(summarize('A different opening.\n\nA distinct overview.', 'A distinct overview.'), 'A distinct overview.');
assert.equal(summarize('## A heading\n\nA distinct overview.', 'A distinct overview.'), 'A distinct overview.');
assert.equal(summarize('An introduction without an excerpt.', ''), '');
assert.match(fs.readFileSync(path.join(root, 'src/app/[locale]/poradna/[slug]/page.tsx'), 'utf8'), /excerpt=\{reading\.summary\}/, 'Use the deduplicated summary in the page; metadata retains the excerpt');
const stableIds = parseArticleHeadingIds({ 'Neue Überschrift': 'kapitola-original-heading' });
const stableReading = renderArticleMarkdown('## Neue Überschrift\n\nDeutscher Text.', 'de', stableIds);
assert.deepEqual(stableReading.headings, [{ id: 'kapitola-original-heading', title: 'Neue Überschrift', level: 2 }]);
assert.match(renderToStaticMarkup(stableReading.content), /<h2 id="kapitola-original-heading"/);
assert.equal(parseArticleHeadingIds(undefined), undefined);
for (const value of [[], 'invalid', { Heading: '<script>' }, { Heading: 'article-outline' }, { One: 'kapitola-same', Two: 'kapitola-same' }, { '': 'kapitola-empty' }]) {
  assert.throws(() => parseArticleHeadingIds(value), /headingIds/);
}
assert.throws(() => renderArticleMarkdown('## Other heading', 'de', stableIds), /headingIds references/);
assert.equal(renderArticleMarkdown('## toString', 'de').headings[0].id, 'kapitola-tostring');
assert.throws(() => parseArticleHeadingIds({ 'Same  heading': 'kapitola-one', 'Same heading': 'kapitola-two' }), /unique headings/);
const aliases = parseArticleHeadingAliases({ 'kapitola-old-section': 'kapitola-new-section', 'kapitola-alter-abschnitt': 'kapitola-new-section' });
const aliasReading = renderArticleMarkdown('## New section\n\nUseful text.', 'en', undefined, aliases);
const aliasHtml = renderToStaticMarkup(aliasReading.content);
assert.match(aliasHtml, /id="kapitola-old-section" aria-hidden="true" class="article-legacy-anchor"/);
assert.equal(aliasReading.headings.length, 1, 'Legacy targets never add obsolete entries to the outline');
assert.equal(parseArticleHeadingAliases(undefined), undefined);
for (const value of [[], 'invalid', { '<script>': 'kapitola-safe' }, { 'kapitola-old': 'article-outline' }, { 'kapitola-same': 'kapitola-same' }]) assert.throws(() => parseArticleHeadingAliases(value), /headingAliases/);
assert.throws(() => renderArticleMarkdown('## New section', 'en', undefined, parseArticleHeadingAliases({ 'kapitola-old': 'kapitola-missing' })), /missing target/);
assert.throws(() => renderArticleMarkdown('## New section', 'en', undefined, parseArticleHeadingAliases({ 'kapitola-new-section': 'kapitola-new-section-2' })), /collides/);
const translatedFile = 'co-poslat-pro-rychle-posouzeni-zameru.md';
const translated = matter(fs.readFileSync(path.join(root, 'content/articles-de', translatedFile), 'utf8'));
const reference = matter(fs.readFileSync(path.join(root, 'content/articles-en', translatedFile), 'utf8'));
assert.equal(translated.data.slug, reference.data.slug, 'Compare the same public article, not a filename collision');
const translatedReading = renderArticleMarkdown(translated.content, 'de', parseArticleHeadingIds(translated.data.headingIds));
const referenceReading = renderArticleMarkdown(reference.content, 'en', parseArticleHeadingIds(reference.data.headingIds));
assert.ok(translatedReading.headings.length >= 3, 'The revised article retains a useful outline');
assert.equal(translatedReading.headings.length, referenceReading.headings.length, 'Matching revised scope across EN/DE');
assert.notEqual(translated.content.trim(), reference.content.trim(), 'German article must not contain the copied English body');
assert.doesNotMatch(translated.content, /For industrial, manufacturing|For a quick assessment|The aim is not to propose|## Summary/);
assert.match(translated.content, /\]\(\/de\/kontakt\/#poptavkovy-formular\)/, 'One relevant German inquiry path');
const recommendedWordCount = 1000;
const longArticles = [];
let checked = 0, repeatedSummariesOmitted = 0, compactOutlines = 0, compactPublic = 0;
for (const [locale, folder] of [['cs','articles'],['en','articles-en'],['de','articles-de']]) {
  for (const file of fs.readdirSync(path.join(root,'content',folder)).filter(f=>f.endsWith('.md') && !f.startsWith('_') && !/^(readme|changelog)\.md$/i.test(f))) {
    const article = matter(fs.readFileSync(path.join(root,'content',folder,file),'utf8'));
    const body = article.content;
    if (locale === 'cs') assert.doesNotMatch(body, /^#{1,6}\s+(?:Co\s+(?:(?:teď|nyní)\s+)?(?:dělat|udělat|podniknout)\b|Co\s+s\s+tím\b|Jak\s+na\s+to\b)/mi, 'Use an article-specific chapter title: ' + file);
    const wordCount = (body.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
    if (wordCount > recommendedWordCount) longArticles.push({ locale, file, wordCount });
    const result = renderArticleMarkdown(body,locale,parseArticleHeadingIds(article.data.headingIds),parseArticleHeadingAliases(article.data.headingAliases),article.data.excerpt||'');
    const html = renderToStaticMarkup(result.content);
    const original = renderToStaticMarkup(Markdown({children:body,remarkPlugins:[remarkGfm],components:{h1:({children})=>React.createElement('h2',{},children)}}));
    const text = value => value.replace(/<p class="article-table-hint">[\s\S]*?<\/p>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
    assert.equal(text(html),text(original),'Do not change or hide source article text: ' + file);
    const hrefs = value => [...value.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(hrefs(html),hrefs(original),'Preserve all source and service links: ' + file);
    for (const href of hrefs(html)) {
      if (!href.includes('kontakt') || !href.includes('service=')) continue;
      const target = new URL(href.replaceAll('&amp;', '&'), 'https://www.naturchem.cz');
      if (!['www.naturchem.cz', 'naturchem.cz'].includes(target.hostname) ||
          !/^\/(?:en\/|de\/)?kontakt\/?$/.test(target.pathname) || !target.searchParams.has('service')) continue;
      const primary = new URLSearchParams({service: target.searchParams.get('service')});
      assert.ok(readContactUrlPrefill(primary.toString()).initialServices.length, 'Unknown inquiry service: ' + file + ' ' + href);
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length,'Unique anchors: ' + file);
    for (const heading of result.headings) assert.equal(ids.filter(id=>id===heading.id).length,1);
    const shell = renderToStaticMarkup(React.createElement(ArticleReadingLayout,{locale,headings:result.headings,wordCount:result.wordCount,excerpt:result.summary,summaryLabel:'Summary',summaryAria:'Summary'},result.content));
    assert.equal(shell.includes('class="article-tldr '), Boolean(result.summary), 'Display a summary only when it differs from the opening: ' + file);
    if (article.data.excerpt && !result.summary) repeatedSummariesOmitted++;
    assert.equal(shell.includes('id="article-outline"'),result.headings.length>1);
    const mode = articleOutlineMode(result.headings.length,result.wordCount);
    assert.equal([...shell.matchAll(/data-article-outline-link/g)].length,result.headings.length*(mode==='rail'?2:mode==='compact'?1:0));
    assert.equal(shell.includes('data-article-outline-compact'),mode==='compact');
    if (mode === 'compact') {
      compactOutlines++;
      if (article.data.status !== 'draft' && Date.parse(article.data.publishedAt) <= Date.now()) compactPublic++;
      assert.match(shell, /<details[^>]+data-article-outline-compact=""[^>]*><summary>/, 'One native disclosure for a short article');
      assert.doesNotMatch(shell, /class="rail"/, 'Short articles do not need a sidebar');
    }
    for (const service of getRelatedServicesForArticle(article.data.title||file,article.data.slug||file,undefined,locale)) assert.ok(!service.title.startsWith('/'),'No raw URL as a service title: ' + file);
    checked++;
  }
}
assert.ok(checked>=180);
if (longArticles.length) {
  console.log(`Editorial review (${recommendedWordCount} words recommended, not a limit):`);
  for (const { locale, file, wordCount } of longArticles) {
    console.log(`  ${locale}/${file}: ${wordCount} words — check that the extra detail helps the reader.`);
  }
}
const cmsConfig = require('js-yaml').load(fs.readFileSync(path.join(root, 'public/admin/config.yml'), 'utf8'));
const cmsFields = cmsConfig.collections.find(collection => collection.name === 'poradna').fields;
for (const name of ['headingIds', 'headingAliases']) {
  const field = cmsFields.find(item => item.name === name);
  assert.equal(field?.widget, 'hidden', 'CMS retains technical chapter mappings without exposing them to the writer');
  assert.equal(field.required, false);
  assert.deepEqual(field.default, {});
}
console.log('PASS article reader: '+checked+' source articles, '+repeatedSummariesOmitted+' repeated opening summaries omitted, '+compactOutlines+' compact outlines ('+compactPublic+' published), server-rendered text/links and unique anchors');
if (process.argv.includes('--rendered')) {
  const { formatArticleDate } = load(path.join(root, 'src/lib/format-date.ts'));
  const app = path.join(root, '.next/server/app');
  const sitemap = fs.readFileSync(path.join(app, 'sitemap.xml.body'), 'utf8');
  const lastmod = new Map([...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => [
    new URL(block.match(/<loc>(.*?)<\/loc>/)[1]).pathname, block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]
  ]));
  function files(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):e.name.endsWith('.html')?[path.join(dir,e.name)]:[]); }
  let count=0;
  for (const file of files(path.join(root,'.next/server/app'))) {
    const html=fs.readFileSync(file,'utf8');
    if (!html.includes('data-article-reading-body')) continue;
    assert.equal([...html.matchAll(/<h1\b/g)].length,1,'One article headline: ' + file);
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    for (const [,target] of html.matchAll(/<a\b[^>]*href="#(kapitola-[^"]+)"[^>]*data-article-outline-link/g)) assert.equal(ids.filter(id=>id===target).length,1,'Rendered outline target: ' + file);
    assert.match(html,/"@type":"Article"/);
    const [locale, , slug] = path.relative(app, file).split(path.sep);
    const route = (locale === 'cs' ? '' : '/' + locale) + '/poradna/' + path.basename(slug, '.html') + '/';
    const labels = require(path.join(root, 'messages', locale + '.json')).poradna;
    const byline = (html.match(/<p class="article-hero-meta muted">([\s\S]*?)<\/p>/)?.[1] || '').replaceAll('<!-- -->', '');
    const published = html.match(/"datePublished":"([^"]+)"/)?.[1];
    const modified = html.match(/"dateModified":"([^"]+)"/)?.[1];
    assert.ok(Date.parse(modified) >= Date.parse(published), route + ': publication and revision order');
    assert.ok(Date.parse(lastmod.get(route)) >= Date.parse(modified), route + ': sitemap must cover the last editorial change');
    const visible = [...byline.matchAll(/<span>([^<]*)<time datetime="([^"]+)">([^<]+)<\/time><\/span>/gi)]
      .map(([, label, iso, date]) => [label.trim(), iso, date]);
    const expected = [[labels.publishedLabel, published, formatArticleDate(published, locale)]];
    if (formatArticleDate(modified, locale) !== expected[0][2]) {
      expected.push([labels.updatedLabel, modified, formatArticleDate(modified, locale)]);
    }
    assert.deepEqual(visible, expected, route + ': dates in the byline must agree with Article structured data');
    assert.ok(html.includes('property="article:published_time" content="' + published + '"'), route);
    assert.ok(html.includes('property="article:modified_time" content="' + modified + '"'), route);
    assert.match(html,/class="article-body" data-article-reading-body/);
    const tableCount = [...html.matchAll(/class="article-table-wrap"/g)].length;
    const compactTables = [...html.matchAll(/class="article-table-wrap" data-article-table-compact=""><table/g)].length;
    const explainedTables = [...html.matchAll(/<p class="article-table-hint">[^<]*<\/p><div class="article-table-wrap"/g)].length;
    assert.equal(explainedTables + compactTables, tableCount, 'Scrollable tables have a hint; compact comparisons fit without one: ' + file);
    if (file.endsWith('kolaudace-vyrobni-haly-provozovny-khs-mereni.html')) assert.match(html, /<ol class="article-stage-list">/);
    if (file.endsWith('mereni-vibraci-ridicu-vzv-priprava-smeny.html')) assert.match(html, /<ul role="list" class="article-situation-list">/);
    if (file.endsWith('brouseni-kovu-plastu-emisni-limit-2028.html')) assert.match(html, /data-article-table-compact=""/);
    count++;
  }
  assert.ok(count>=180,'Check all rendered article locales');
  console.log('PASS article reader rendered: '+count+' static article pages, complete HTML and valid outline targets');
}
