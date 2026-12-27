/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
const matter = require("gray-matter");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const css = { __esModule: true, default: new Proxy({}, { get: (_, name) => String(name) }) };
const link = ({ children, href, ...props }) => {
  const domProps = { ...props };
  delete domProps.scroll;
  delete domProps.prefetch;
  return React.createElement("a", { ...domProps, href }, children);
};
const load = require("./lib/load-typescript.js")({
  "./homepage.module.css": css,
  "./count-up-stat.module.css": css,
  "./service-improvements.module.css": css,
  "./header-inquiry-cta.module.css": css,
  "./service-detail.module.css": css,
  "./accredited-scope.module.css": css,
  "./tawk-launcher.module.css": css,
  "@/components/HeroPhoto": { HeroPhoto: () => React.createElement("img", { src: "/hero/mereni-emisi.webp", alt: "" }) },
  "next/link": { __esModule: true, default: link },
  "next/script": { __esModule: true, default: () => null },
  "next/navigation": { usePathname: () => "/" },
  "@/components/CookieConsentBanner": { useCookieConsentState: () => ({ updatedAt: "fixture", marketing: true }) },
  "@/lib/i18n/locale-link": { LocaleLink: link },
  "@/components/PageHeroBand": { PageHeroBand: ({ children }) => React.createElement("section", null, children) },
  "@/components/ServiceEvidence": { ServiceEvidence: () => null },
  "@/components/ServicePoradnaTeaser": { ServicePoradnaTeaser: () => null },
  "@/components/ServiceFaqTeaser": { ServiceFaqTeaser: () => null }
});
const { isChatExcludedPath, canShowTawk } = load(path.join(root, "src/lib/chat-visibility.ts"));
const { MobileServiceMegaGroups } = load(path.join(root, "src/components/ServiceMegaMenu.tsx"));
const { ServiceEvidence } = load(path.join(root, "src/components/ServiceEvidence.tsx"));
const { heroThemeForArticle } = load(path.join(root, "src/lib/poradna-topic.ts"));
const { getHeroImageSrc } = load(path.join(root, "src/lib/hero-images.ts"));
const { homeArticleTitle } = load(path.join(root, "src/lib/home-article-titles.ts"));
const { ServicePage } = load(path.join(root, "src/components/ServicePage.tsx"));
const { HomeServiceIndex } = load(path.join(root, "src/components/HomeServiceIndex.tsx"));
const { HomeDemandPaths, HomeSituationPaths } = load(path.join(root, "src/components/HomeDemandPaths.tsx"));
const { readContactUrlPrefill } = load(path.join(root, "src/lib/contact-url-prefill.ts"));
const { serviceMegaGroups } = load(path.join(root, "src/lib/service-megamenu.ts"));
const { prioritizeMeasurements } = load(path.join(root, "src/lib/service-order.ts"));
const { localesForConstrainedPath } = load(path.join(root, "src/lib/locale-constrained-paths.ts"));
const { stripLocaleFromPathname } = load(path.join(root, "src/lib/i18n/navigation.ts"));
const { HomeHeroShell } = load(path.join(root, "src/components/HomeHeroShell.tsx"));
const { HeaderInquiryCta } = load(path.join(root, "src/components/HeaderInquiryCta.tsx"));
const { contactUrl } = load(path.join(root, "src/lib/contact-url.ts"));
const { getContactServiceChoice } = load(path.join(root, "src/lib/i18n/contact-inquiry-i18n.ts"));
const { CountUpStatValue } = load(path.join(root, "src/components/CountUpStatValue.tsx"));
const { TawkToChat } = load(path.join(root, "src/components/TawkToChat.tsx"));
const { LocaleProvider } = load(path.join(root, "src/lib/i18n/locale-context.tsx"));
const { verifyImmutableAssets, hash } = require("./verify_immutable_assets.js");

async function main() {
  // Only the two owner-approved public contacts; WhatsApp must not mount even with an env override.
  for (const locale of ["cs", "en", "de"]) {
    const { teamMembers } = load(path.join(root, "src/lib/team" + (locale === "cs" ? "" : "-" + locale) + ".ts"));
    assert.deepEqual(teamMembers.map(member => member.name), ["Ing. František Hezina", "Ing. Petra Svátová, DiS."]);
    assert.deepEqual(teamMembers[0].phones, ["+420 603 216 983", "+420 774 100 570"]);
    assert.deepEqual(teamMembers[1].phones, ["+420 774 100 572"]);
  }
  const chatWidgetsSource = fs.readFileSync(path.join(root, "src/components/LiveChatWidgets.tsx"), "utf8");
  assert.doesNotMatch(chatWidgetsSource, /WhatsAppButton|wa\.me/);
  assert.match(chatWidgetsSource, /<TawkToChat\s*\/>/, "Keep the existing Tawk.to contact path");
  for (const locale of ["cs", "en", "de"]) {
    const serviceModule = load(path.join(root, "src/lib/dedicated-service-pages" + (locale === "cs" ? "" : "-" + locale) + ".ts"));
    const pages = serviceModule.dedicatedServicePages || serviceModule.dedicatedServicePagesEn;
    const { stripInlineMarkdown } = load(path.join(root, "src/lib/plain-text.ts"));
    for (const page of Object.values(pages)) {
      const html = renderToStaticMarkup(await ServicePage({ ...page, locale }));
      assert.ok(html.includes('data-service-layout="compact"'), page.slug);
      assert.equal((html.match(/<h1\b/g) || []).length, 1, page.slug + ": one H1");
      assert.ok(!html.includes('id="service-evidence-heading"'), "Do not restore the long standalone case-study section");
      assert.ok((html.match(/data-service-evidence/g) || []).length <= 1, "At most one compact, verified practice note");
      if (locale !== "cs") assert.ok(!html.includes("data-service-evidence"), "Do not leak Czech practice notes into translations");
      for (const field of ["scope", "whenNeeded", "docs", "outputs", "commonMistakes", "practicalSituations"]) {
        const visibleText = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]*>/g, "")
          .replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&gt;/g, ">").replace(/&lt;/g, "<");
        for (const item of page[field] || []) assert.ok(visibleText.includes(stripInlineMarkdown(item)), page.slug + ": missing " + field);
      }
    }
  }
  const emissionFixture = {
    slug: "sluzby/mereni-emisi", title: "Měření emisí", intro: "Synthetic emissions fixture",
    contactService: "Měření emisí", faqCategoryId: "emise",
    scope: ["PILOT-SCOPE"], whenNeeded: ["PILOT-WHEN"], outputs: ["PILOT-OUTPUT"],
    docs: ["PILOT-DOC"], commonMistakes: ["PILOT-RISK"], practicalSituations: ["PILOT-PRACTICE"]
  };
  for (const locale of ["cs", "en", "de"]) {
    const html = renderToStaticMarkup(await ServicePage({ ...emissionFixture, locale }));
    assert.ok(html.includes('data-service-layout="compact"'), "Compact layout must support all locales");
    for (const field of ["SCOPE", "WHEN", "OUTPUT", "DOC", "RISK", "PRACTICE"]) {
      assert.ok(html.includes("PILOT-" + field), "Original technical content lost: " + field);
    }
    if (locale === "cs") {
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      assert.equal((html.match(/<img\b/g) || []).length, 1, "Only one service image in the pilot");
      assert.ok(!html.includes("service-overview-grid"));
      const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
      for (const type of ["Service", "BreadcrumbList", "FAQPage", "ItemList"]) assert.ok(schemas.some(s => s["@type"] === type), "Missing schema: " + type);
      for (const item of schemas.find(s => s["@type"] === "ItemList").itemListElement) {
        assert.ok(html.includes('href="' + new URL(item.url).pathname + '"'), "Related link lost from pilot");
      }
      for (const question of schemas.find(s => s["@type"] === "FAQPage").mainEntity) assert.ok(html.includes(question.name), "FAQ schema must match displayed disclosures");
      const contacts = [...html.matchAll(/href="([^"]*kontakt[^"]*)"/g)].map(m => m[1]);
      assert.equal(contacts.length, 2, "Two contextual inquiry actions, not repeated blocks");
      for (const href of contacts) assert.ok(href.includes("service=M%C4%9B%C5%99en%C3%AD%20emis%C3%AD") && href.endsWith("#poptavkovy-formular"));
    }
  }
  const homepageSource = fs.readFileSync(path.join(root, "src/app/[locale]/page.tsx"), "utf8");
  assert.ok(!homepageSource.includes("HomeProof") && !homepageSource.includes("/team/"), "Homepage should not contain the rejected director profile block");
  const pendingViewportChat = renderToStaticMarkup(React.createElement(LocaleProvider, {
    locale: "cs", messages: require(path.join(root, "messages/cs.json"))
  }, React.createElement(TawkToChat)));
  assert.ok(pendingViewportChat.includes('data-tawk-suppressed="true"'), "Suppress loaded vendor frames until the desktop viewport is known");
  assert.ok(fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8").includes("body:has([data-tawk-suppressed])"), "Keep fallback protection against a vendor reopening a hidden widget");
  assert.deepEqual(serviceMegaGroups.map(group => group.id), ["mereni", "studie", "dokumentace"], "Keep the three service families");
  assert.equal(serviceMegaGroups.flatMap(group => group.links).length, 25, "Keep existing services and lighting calculations");
  assert.ok(serviceMegaGroups.find(group => group.id === "dokumentace").links.some(link => link.href === "/sluzby/ispop"), "ISPOP reporting belongs with documentation, not modelling");
  const menuLinks = serviceMegaGroups.flatMap(group => group.links.map(link => link.href));
  assert.ok(!menuLinks.includes("/mereni-pro-kolaudaci") && !menuLinks.includes("/mereni-nove-haly"), "Campaign links should stay outside the service megamenu");
  for (const prefix of ["", "/cs", "/en", "/de"]) {
    for (const end of ["", "/"]) {
      assert.equal(isChatExcludedPath(prefix + "/" + end), false);
      assert.equal(isChatExcludedPath(prefix + "/kontakt" + end), true);
      for (const mobile of [true, false, null]) {
        for (const consent of [true, false]) {
          assert.equal(canShowTawk(prefix + "/" + end, mobile, consent), mobile === false && consent);
          assert.equal(canShowTawk(prefix + "/kontakt" + end, mobile, consent), false);
        }
      }
    }
    assert.equal(isChatExcludedPath(prefix + "/sluzby/mereni-hluku/"), false);
  }
  for (const locale of ["cs", "en", "de"]) {
    const prefix = locale === "cs" ? "" : "/" + locale;
    const menuModule = load(path.join(root, `src/lib/service-megamenu${locale === "cs" ? "" : "-" + locale}.ts`));
    const localizedGroups = menuModule[locale === "cs" ? "serviceMegaGroups" : locale === "en" ? "serviceMegaGroupsEn" : "serviceMegaGroupsDe"];
    const menu = renderToStaticMarkup(React.createElement(MobileServiceMegaGroups, { groups: localizedGroups }));
    const mobileLinks = [...menu.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(mobileLinks, localizedGroups.flatMap(group => (group.id === "mereni" ? prioritizeMeasurements(group.links) : group.links).map(item => item.href)), "Every existing service remains once, in the owner-prioritized category order");
    assert.equal(new Set(mobileLinks).size, mobileLinks.length, "No repeated service destinations");
    assert.equal((menu.match(/<details\b/g) || []).length, 3, "Three complete mobile categories, no separate six-link block");
    assert.ok(!menu.includes("nav-mobile-direct-services"));
    const summaries = [...menu.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/g)];
    assert.equal(summaries.length, 3);
    assert.ok(summaries.every(match => !/<a\b/.test(match[1])), "The whole category heading toggles; no conflicting navigation inside the control");
    const categories = [...menu.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)];
    categories.forEach((match, index) => {
      const hrefs = [...match[1].matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(link => link[1]);
      const group = localizedGroups[index];
      assert.deepEqual(hrefs, (group.id === "mereni" ? prioritizeMeasurements(group.links) : group.links).map(item => item.href), "Preserve every destination and the confirmed priorities in " + locale);
    });
    const evidence = renderToStaticMarkup(await ServiceEvidence({ locale, slug: "sluzby/pracovni-prostredi" }));
    assert.ok(evidence.includes(prefix + "/reference/#pracovni-prostredi"));
    const labels = require(path.join(root, "messages", locale + ".json")).header;
    const { pageEnquiries } = load(path.join(root, "src/lib/page-enquiries.ts"));
    const enquiries = await pageEnquiries(locale);
    for (const className of ["button nav-cta-main", "button nav-mobile-cta"]) {
      const vibration = getContactServiceChoice(locale, "Měření vibrací");
      const vibrationInquiry = { href: contactUrl(vibration.value), label: vibration.label };
      const renderHeaderLink = pathname => renderToStaticMarkup(React.createElement(LocaleProvider, {
        locale, messages: require(path.join(root, "messages", locale + ".json"))
      }, React.createElement(HeaderInquiryCta, { labels, className, pathname, vibrationInquiry, enquiries })));
      const cta = renderHeaderLink("/");
      assert.equal((cta.match(/<a /g) || []).length, 1, "Keep one inquiry link per header variant");
      // LocaleLink is mocked as an anchor, without URL localization or normalization.
      assert.ok(cta.includes('href="/kontakt#poptavkovy-formular"'));
      assert.ok(cta.includes(labels.cta) && cta.includes(labels.responseTime));
      assert.ok(cta.indexOf("data-header-inquiry-response") < cta.indexOf("</a>"));
      for (const pathname of ["/jihocesky-kraj/", "/sluzby/", "/reference/", "/poradna/mereni-vibraci-ostatni/", "/poradna/vibrace-stroje-obsluha-a-sousedni-budova/"]) {
        assert.equal(renderHeaderLink(pathname), cta);
      }
      for (const [route, [service, message]] of Object.entries(enquiries)) {
        const html = renderHeaderLink(route);
        assert.equal(html, renderHeaderLink(route + "/"));
        const href = html.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&");
        if (service) assert.equal(href, contactUrl(service, message), route);
        else {
          const url = new URL(href, "https://www.naturchem.cz");
          assert.equal(url.searchParams.get("category"), "nevim");
          assert.equal(url.searchParams.get("message"), message.trim());
          assert.equal(url.searchParams.has("service"), false);
        }
      }
      for (const route of ["/sluzby/mereni-vibraci", "/poradna/mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci", "/poradna/mereni-vibraci-ridicu-vzv-priprava-smeny",
        "/poradna/vibrace-vice-nastroju-v-jedne-smene", "/poradna/vibrace-voziku-pojezd-dva-povrchy"]) {
        const html = renderHeaderLink(route);
        assert.equal(html, renderHeaderLink(route + "/"));
        assert.ok(html.includes(vibration.label) && html.includes(labels.cta));
        const url = new URL(html.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz");
        assert.equal(url.pathname + url.hash, "/kontakt#poptavkovy-formular");
        const expected = [["service", "Měření vibrací"]];
        if (route === "/sluzby/mereni-vibraci") expected.push(["message", enquiries[route][1].trim()]);
        if (route === "/poradna/mereni-vibraci-ridicu-vzv-priprava-smeny") {
          const dir = locale === "cs" ? "articles" : "articles-" + locale;
          const md = fs.readFileSync(path.join(root, "content", dir, path.basename(route) + ".md"), "utf8");
          const target = md.match(/\]\(([^)]*?kontakt[^)]*?poptavkovy-formular)\)/)[1];
          const message = new URL(target, "https://www.naturchem.cz").searchParams.get("message");
          assert.match(message, /VZV|forklift drivers|Staplerfahrer/);
          expected.push(["message", message]);
        }
        assert.deepEqual([...url.searchParams], expected);
      }
      assert.match(renderHeaderLink("/kontakt/"), /href="#poptavkovy-formular"/);
    }
    const html = renderToStaticMarkup(await ServicePage({
      locale, slug: "sluzby/mereni-hluku", title: "Noise fixture", intro: "Synthetic test only",
      contactService: "Měření hluku", scope: Array.from({ length: 7 }, (_, i) => "SCOPE-" + i),
      whenNeeded: Array.from({ length: 6 }, (_, i) => "WHEN-" + i),
      outputs: Array.from({ length: 5 }, (_, i) => "OUTPUT-" + i),
      docs: Array.from({ length: 5 }, (_, i) => "DOC-" + i),
      practicalSituations: Array.from({ length: 5 }, (_, i) => "PRACTICE-" + i)
    }));
    for (const [key, count] of [["SCOPE", 7], ["WHEN", 6], ["OUTPUT", 5], ["DOC", 5], ["PRACTICE", 5]]) {
      for (let i = 0; i < count; i++) assert.ok(html.includes(key + "-" + i), key + " item lost");
    }
    const contacts = [...html.matchAll(/href="([^"]*kontakt[^"]*)"/g)].map(m => m[1]);
    assert.ok(contacts.length >= 2);
    for (const href of contacts) {
      assert.ok(href.startsWith(prefix + "/kontakt/"), href);
      assert.ok(href.includes("service=") && href.endsWith("#poptavkovy-formular"), href);
    }
    const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
    const list = schemas.find(s => s["@type"] === "ItemList");
    assert.ok(list && list.itemListElement.length > 3);
    for (const item of list.itemListElement) {
      const pathname = new URL(item.url).pathname;
      assert.ok(html.includes('href="' + pathname + '"'), "Schema link absent from visible HTML: " + pathname);
    }
    const index = renderToStaticMarkup(React.createElement(HomeServiceIndex, { locale }));
    assert.equal((index.match(/<h3>/g) || []).length, 6);
    assert.equal((index.match(/<img\b/g) || []).length, 3, "Three measurement photos must remain visible");
    const cards = [...index.matchAll(/<li>(.*?)<\/li>/gs)].map(match => match[1]);
    assert.equal(cards.length, 6);
    const motifs = ["plume", "rotor", "bubble", "wave", "dust", "factory"];
    cards.forEach((card, i) => {
      assert.equal((card.match(/<svg\b/g) || []).length, 1, "One illustration per service card");
      assert.equal(card.includes("<img"), i < 3, "Only measurement cards have a photo");
      assert.ok(card.includes('data-motif="' + motifs[i] + '"'), "Missing service motif: " + motifs[i]);
    });
    assert.ok(!index.includes("/_next/image"), "Homepage media must use static assets");
    for (const image of index.matchAll(/<img\b[^>]*src="([^"]+)"/g)) {
      assert.ok(fs.existsSync(path.join(root, "public", image[1])), "Missing measurement image: " + image[1]);
      assert.ok(/-card(?:-384)?\.webp$/.test(image[1]), "Preserve pre-sized lightweight service-card assets");
      assert.ok(fs.statSync(path.join(root, "public", image[1])).size < 20000, "Service-card image exceeded its 20 KB budget");
    }
    assert.equal((index.match(/fetchPriority="low"/g) || []).length, 3, "Card images must not compete with the hero LCP");
    assert.ok(index.includes('href="' + prefix + '/sluzby/mereni-hluku/"'));
    assert.ok(index.includes('href="' + prefix + '/sluzby/pracovni-prostredi/"'));
    const demand = renderToStaticMarkup(React.createElement(HomeDemandPaths, { locale }));
    assert.ok(!demand.includes("<p>"), "Situations should not return to paragraph-heavy cards");
    assert.equal((demand.match(/data-b2b-role=/g) || []).length, 3, "Three visible B2B roles without a second service catalog");
    assert.equal((demand.match(/data-b2b-audience=/g) || []).length, 1, "Only the actionable partner link tracks audience selection");
    const partnerAnchor = [...demand.matchAll(/<a\b[^>]*>/g)].find(match => match[0].includes('data-b2b-audience="environmental_partner"'))?.[0];
    const partnerHref = partnerAnchor?.match(/href="([^"]+)"/)?.[1]?.replace(/&amp;/g, "&");
    assert.ok(partnerHref, "Environmental partners need a direct inquiry path");
    const partnerUrl = new URL(partnerHref, "https://www.naturchem.cz");
    assert.equal(partnerUrl.pathname, prefix + "/kontakt/");
    assert.equal(partnerUrl.hash, "#poptavkovy-formular");
    const partnerPrefill = readContactUrlPrefill(partnerUrl.search);
    assert.equal(partnerPrefill.initialCategory, "nevim");
    assert.deepEqual(partnerPrefill.initialServices, [], "Do not preselect an unrequested service for a partner");
    assert.ok(partnerPrefill.initialMessage.length > 40 && partnerPrefill.initialMessage.includes("\n"));
    assert.ok(!demand.includes("b2bCredential"), "Do not repeat hero accreditation in the B2B panel");
    const situations = renderToStaticMarkup(React.createElement(HomeSituationPaths, { locale }));
    assert.ok(!demand.includes('id="home-needs-heading"'), "Move existing paths, do not duplicate them");
    assert.ok(situations.includes('<h2 id="home-needs-heading">'), "Situation navigation keeps its linkable level-two heading");
    assert.equal((situations.match(/<a\b/g) || []).length, 3, "Keep all three commercial demand paths");
    assert.deepEqual([...situations.matchAll(/href="([^"]+)"/g)].map((match) => match[1]), [
      prefix + "/mereni-pro-kolaudaci/",
      prefix + "/mereni-pracovniho-prostredi-kategorizace-praci/",
      prefix + "/pro-stavebni-firmy/"
    ], "A visual change must retain the order and targets of the original three paths");
    assert.equal((situations.match(/class="situationDescription"/g) || []).length, 3, "Each tile gives one short description of the destination");
    const tileImages = [...situations.matchAll(/class="situationMedia" aria-hidden="true"><img\b([^>]+)>/g)].map(([, image]) => image);
    assert.equal(tileImages.length, 3, "Each situation has one decorative image");
    const tileSources = tileImages.map(image => {
      assert.match(image, /\balt=""/, "Don't duplicate a tile's accessible name");
      assert.match(image, /\bloading="lazy"/);
      assert.match(image, /\bfetchPriority="low"/, "Don't compete with the hero LCP photo");
      const src = image.match(/\bsrc="([^"]+)"/)?.[1];
      assert.match(src ?? "", /^\/hero\/.+-(?:320|384)\.webp$/, "Use a pre-sized static thumbnail");
      return src;
    });
    assert.equal(new Set(tileSources).size, 3, "No repeated image across the three situations");
    assert.ok(tileSources.reduce((sum, src) => sum + fs.statSync(path.join(root, "public", src)).size, 0) <= 33_000, "Bound the total thumbnail transfer");
    assert.equal((situations.match(/data-service-placement="home_situation_paths"/g) || []).length, 1, "One delegated placement identifies all three situation links without duplicated markup");
    const hero = renderToStaticMarkup(React.createElement(HomeHeroShell, {
      locale, credential: "Fixture", ariaLabel: "Hero",
      theme: "homepage-mereni", initialPhoto: null
    }, React.createElement("h1", null, "Fixture")));
    assert.ok(hero.includes(situations), "Render all three task entries in the initial hero HTML");
    assert.ok(hero.indexOf("<h1>") < hero.indexOf(situations), "The headline remains the first orientation point");
    assert.ok(hero.indexOf(situations) < hero.indexOf("<figure"), "Read the task choices before the photo, as on mobile");
    assert.ok(!hero.includes("/sluzby/#"), "The hero has one set of choices rather than a second catalog navigation");
    assert.ok(!/role="tab|tabindex="-1"/.test(hero));
    assert.ok(homepageSource.indexOf("<HomeHeroSection") < homepageSource.indexOf("className={styles.stats}"), "Put the three customer paths before counters and client links");
    assert.ok(homepageSource.indexOf("<HomeHeroSection") < homepageSource.indexOf("<HomeServiceIndex"), "Situation paths must precede the service catalog");
    assert.equal((index.match(/data-service-placement="home_service_index"/g) || []).length, 6);
    for (const match of (demand + situations).matchAll(/href="([^"]+)"/g)) {
      const pathname = stripLocaleFromPathname(new URL(match[1], "https://www.naturchem.cz").pathname);
      const available = localesForConstrainedPath(pathname);
      assert.ok(!available || available.includes(locale), "Unavailable localized campaign URL: " + match[1]);
    }
  }
  const articleSlugs = ["kolaudace-vyrobni-haly-provozovny-khs-mereni", "vyjmenovany-stacionarni-zdroj-povoleni-provozu"];
  // Full-size sources were visually reviewed: genuine unannotated photographs,
  // used here as illustrations, not proof that these facilities fall under ETS/IPPC.
  const cleanArticlePhotos = {
    "zmena-integrovaneho-povoleni-ippc-podstatna-zmena": "/hero/authentic-2026-10/prumyslova-hala.webp",
    "eu-ets-ghg-kdy-sledovat-vykazovat-emise-sklenikovych-plynu": "/reference/authentic-2026-10-08/kotelna-biomasa-960.webp"
  };
  for (const [slug, src] of Object.entries(cleanArticlePhotos)) {
    assert.ok(fs.existsSync(path.join(root, "public", src)), "Reviewed article photo exists");
    for (const directory of ["articles", "articles-en", "articles-de"]) {
      const article = matter(fs.readFileSync(path.join(root, "content", directory, slug + ".md"), "utf8"));
      assert.equal(article.data.heroImage, src, "Use the reviewed image consistently across locales");
    }
    const uses = fs.readdirSync(path.join(root, "content/articles")).filter(file => file.endsWith(".md")).filter(file =>
      matter(fs.readFileSync(path.join(root, "content/articles", file), "utf8")).data.heroImage === src
    );
    assert.equal(uses.length, 1, "Do not repeat these illustrations across articles");
  }
  const articleImages = articleSlugs.map(slug => getHeroImageSrc(heroThemeForArticle({ slug, title: "Fixture" })));
  assert.equal(new Set(articleImages).size, 2, "Latest articles need distinct illustrations");
  for (const src of articleImages) {
    assert.ok(fs.existsSync(path.join(root, "public", src)));
    assert.ok(fs.existsSync(path.join(root, "public", src.replace(/\.webp$/, "-640.webp"))));
    assert.notEqual(src, getHeroImageSrc("mereni-emisi"));
  }
  assert.equal(heroThemeForArticle({ title: "Fixture", topic: "Pracovní prostředí" }), "pracovni-prostredi");
  assert.equal(heroThemeForArticle({ title: "Fixture", topic: "Rozptylové studie" }), "rozptylove-studie");
  assert.equal(homeArticleTitle({ slug: articleSlugs[0], title: "Full title" }, "en"), "Full title");
  assert.equal(homeArticleTitle({ slug: "unmapped", title: "Full title" }, "cs"), "Full title");
  for (const slug of ["bezpecnostni-listy-v-provozu-co-musi-zamestnavatel", "skladovani-chemickych-latek-smesi-kontrola"]) {
    assert.ok(homeArticleTitle({ slug, title: "Full original article title" }, "cs").length < 60, "Readable homepage labels, not altered article titles");
    assert.equal(homeArticleTitle({ slug, title: "Full original article title" }, "en"), "Full original article title");
  }
  const count = renderToStaticMarkup(React.createElement(CountUpStatValue, { value: "14 000+" }));
  assert.ok(count.includes('class="reserve">14 000+</span>'));
  assert.ok(count.includes('data-nosnippet="" aria-hidden="true"'));
  assert.equal(count.split("14 000+").length, 2, "One final value, even in SSR attributes");
  const header = fs.readFileSync(path.join(root, "src/components/HeaderClient.tsx"), "utf8");
  assert.equal((header.match(/<HeaderInquiryCta\b/g) || []).length, 2, "One shared header link and one inside the open drawer");
  assert.ok(!header.includes("nav-cta-desktop") && !header.includes("nav-cta-mobile"));
  assert.equal(count.replace(/<[^>]*>/g, ""), "14 000+", "One stable, accessible text value per stat");

  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "naturchem-immutable-test-"));
  try {
    fs.writeFileSync(path.join(temp, "fixture.bin"), "published");
    const baseline = { "/fixture.bin": hash(Buffer.from("published")) };
    assert.equal(verifyImmutableAssets(temp, baseline), 1);
    fs.writeFileSync(path.join(temp, "fixture.bin"), "replacement");
    assert.throws(() => verifyImmutableAssets(temp, baseline), /versioned filename/);
  } finally { fs.rmSync(temp, { recursive: true }); }
  assert.equal(hash(Buffer.from("<svg>\r\n</svg>"), "/x.svg"), hash(Buffer.from("<svg>\n</svg>"), "/x.svg"));
  console.log("PASS B2B: CS/EN/DE inquiry links, complete service content, schema/links, service index, hero, counters, chat and immutable cache protection");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
