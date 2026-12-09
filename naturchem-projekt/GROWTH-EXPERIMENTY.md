# Registr SEO a konverzních experimentů

> Interní provozní dokument. Aktualizovat podle živého webu, GSC a GA4. Starší projektové roadmapy mohou být neaktuální.

## Jemně podbarvené dlaždice na homepage — 9. 12. 2026

Starší lokální vzhled ze 2. 12. (zadavatel vybral „Podbarvené dlaždice“) přenesen na aktuální základ `71785dd`. Tři původní cesty mají stejně zarovnané karty, vlastní jemnou barvu, ostré rohy a na mobilu kompaktní vodorovné rozložení ikony, popisku a šipky. Zachovány současné texty, pořadí, adresy a měření prokliků. Bez nových obrázků, klientského skriptu a změny formuláře či prioritních testů u hlukových studií a emisí.

Hypotéza: zákazník snáze pozná, která ze tří cest řeší jeho situaci. Výchozí předpoklad je dnešní produkční podoba s tmavými kartami; odezva na nový vzhled zatím nezměřena. Porovnat až po nasazení stejně dlouhá dokončená období se stávajícím označením kliknutí `home_situation_paths` a s doručenými kvalifikovanými poptávkami. Samotné kliknutí není poptávka.

## Měření diisokyanátů: podklady a zadání — 9. 12. 2026

Audit na konkrétní službě našel pět obecných otázek o pracovním prostředí. Nové znění nahrazuje obecný blok třemi odpověďmi o bezpečnostních listech, osobním a stacionárním odběru a podkladech pro cenovou nabídku. Zachovává anonymní referenci z lakovny a rozsah služby. Zadavatel potvrdil, že Ing. Hezina ověřil přesné znění kandidáta `bd283a0`, a schválil ostré vydání dokončených úprav. Text služby i test přeneseny beze změny. Nové limity, ceny, povinnosti ani tvrzení o oprávnění nepřibývají.

Výchozí stav (odečet 9. 12.): [Search Console, přesná česká stránka](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Anaturchem.cz&page=!https%3A%2F%2Fwww.naturchem.cz%2Fsluzby%2Fmereni-diisokyanatu%2F&breakdown=query), 8. 9.–7. 12. 2026 podle grafu, Web, všechny země: 73 zobrazení, 9 prokliků. Průměrná pozice 3,9 je agregát ze směsi dotazů, ne pozice pro „měření diisokyanátů“. Poptávky z této stránky samostatně neověřeny. [HSE HSG173](https://www.hse.gov.uk/pubns/priced/hsg173.pdf#page=18) slouží pouze k ověření obecného rozdílu mezi oběma druhy odběru, nikoli výkladu českého práva.

Stávající dvě tlačítka předají zadání „Poptávám měření diisokyanátů“ pod dosavadní kategorií „Měření pracovního prostředí“. Nepřibývá formulář, analytická událost ani indexovatelná adresa. Porovnat stejně dlouhá dokončená 28/56denní okna podle českých vstupů a potvrzených B2B poptávek; nevyvozovat konverzní efekt z několika prokliků a oddělit plánovaný článek o expozičních limitech. EIA se nevydává bez ověření prodloužení autorizace a odborného posouzení finálního znění. Pozorování u emisí a hlukových studií pokračují nezměněná.

## Autorizované měření emisí: rozpoznatelná služba — 9. 12. 2026

Samostatný kandidát nad produkcí `5c714ca`. Česká služba `/sluzby/mereni-emisi/` má na produkci obecný titulek „Měření emisí“. Stránka je indexovaná a Google zvolil její vlastní kanonickou adresu. Pro přesný dotaz „autorizované měření emisí“ za 7. 9.–6. 12. 2026 vykázala doména v Česku 92 zobrazení a 1 proklik (průměrná pozice 17,2). Rozpad Web / všechny země: samotná služba 14 zobrazení a 1 proklik, nejčastěji zobrazovaný článek Poradny 28 zobrazení a 0 prokliků. Počty po stránkách se nesčítají na údaj domény.

Pouze česká služba dostane přesnější titulek, nadpis a stručný úvod, který uvádí výslovně jednorázové měření a výstup v podobě protokolu. [Registr MŽP](https://apps.mzp.cz/www/air-protections-persons.nsf/person.xsp?PID=MZEE8A01MF92) 9. 12. potvrdil NATURCHEM, IČO 27504379, oprávnění k jednorázovému měření a rozhodnutí MZP/2021/780/1387. Rozsah služby, odkazy, formulář, URL, kanonické adresy, jazykové varianty, sitemap datum, EIA, Poradna a vydaná úprava hlukových studií zůstávají. Před publikací zkontrolovat finální znění s odpovědným odborníkem a získat samostatný souhlas s nasazením.

Hypotéza: provozovatel hledající dodavatele snáze rozpozná rozdíl mezi nabídkou měření a vysvětlujícím článkem. V dokončených stejně dlouhých 28denních, při nízkém počtu 56denních oknech vyhodnocovat české prokliky a zobrazení přesného dotazu a souvisejících variant na službu. Zohlednit pozici, sezónnost a výběr titulku Googlem. Hlavní přínos hodnotit podle potvrzených kvalifikovaných poptávek na měření emisí, ne pouze podle analytické události.

Naplánovaný článek o kontinuálním měření z 9. 12. je samostatný vliv; odlišit vstupy do Poradny od vstupů na službu.

## Hlukové studie: orientační cena u nabídky — 8. 12. 2026

Výchozí produkce `d545261`, česká stránka `/sluzby/hlukove-studie/`. Cenový průvodce je veřejný, z panelu podkladů k nabídce na něj ale nevede odkaz. Search Console (Web, Česko, 7. 9.–6. 12.): „hluková studie“ 113 zobrazení / 0 kliknutí, „zpracování hlukové studie“ 51 / 0, „hluková studie cena“ 132 / 1. Jde o výsledky dotazů za doménu, ne pořadí ani konverze jednotlivé URL.

Kandidát A přidává jeden přímý odkaz na existující cenový průvodce vedle poptávky. Stávající tlačítka, stránky, metadata, ceny, přesměrování a měření zůstávají. Hypotéza: zájemce si udělá představu o rozpočtu a snáze zašle konkrétní zadání; odkaz sám o sobě nedokládá vyšší pozici. Ověřit po samostatném vydání za 28 dokončených dní proti stejně dlouhému období; při malém vzorku počkat 56 dní. Sledovat české vstupy na službu a cenový průvodce a kvalifikované doručené poptávky na hlukové studie, nevyvozovat vliv z několika analytických událostí. Nevydávat zároveň úpravu titulku této služby ani další zásah do její cesty k poptávce.

Vydáno 9. 12. 2026 jako `5c714ca`; ostrý odkaz a předvyplněná cesta k poptávce ověřeny. Nový kandidát měření emisí do tohoto experimentu nezasahuje.

## Čitelnost zákaznických textů — 8. 12. 2026, pouze lokálně

Výchozí stav v pracovní verzi: zkratkovité popisy služeb a přehledů, opakované šipky na interních odkazech a obecné přechody mezi články. Inventura zahrnuje vykreslené stránky všech tří jazyků a všech 301 zdrojů Poradny včetně konceptů. Návrhy vznikají po posouzení formulací v kontextu, nikoli náhradou všech podobných vět. Přepisy konkretizují výstupy a podklady, článkům ponechávají členění podle tématu. Při změně nadpisu kapitoly se zachovává původní kotva. Beze změny URL, rolí autorů, termínů, stavů vydání, rozsahu analytiky a doručování poptávek. Nové zkušenosti, záruky, lhůty ani odborné limity se nepřidávají.

Před případným vydáním ověřit aktuální main, odborně posoudit významově citlivé formulace a vyžádat samostatný souhlas. Hypotéza: popis konkrétní odpovědi, výstupu nebo dalšího kroku usnadní orientaci zejména u pracovního prostředí, kolaudace a odborných studií. Po vydání hodnotit tematické vstupy, návaznost na službu a doručené kvalifikované B2B poptávky ve stejně dlouhých úplných obdobích, oddělit sezónnost a souběžné úpravy. Redakce sama nedokládá změnu ve vyhledávání ani růst konverzí.

## Obsahová hloubka české Poradny — 7. 12. 2026, pouze lokálně

Inventura vlastní prózy a věcných tabulek nezapočítává titulky, seznamy zdrojů ani samostatné výzvy ke kontaktu. Z 51 českých konceptů pro rok 2027 bylo 46 pod 350 slovy, z toho 24 pod 250. Medián se po redakci změnil z 254 na 373 slov (rozsah 350–600). Doplněno také 27 nejkratších vydaných a pět naplánovaných článků: všech 145 českých verzí v inventuře dosahuje přibližně jedné strany vlastního obsahu. Anglické a německé verze prošly inventurou rozsahu, nikoli stejnou hloubkovou redakcí. Hranice je redakční pomůcka, ne kritérium vyhledávače ani náhrada věcného posouzení.

Změny vysvětlují rozhodnutí a typické odchylky provozovateli (osvětlení skladu před a po zaskladnění, rozlišení emisí a imisí, vstupy k bilanci lakovny, reprezentativní směna řidiče VZV). Modelové situace nevydáváme za klientské zakázky. Nepřidáváme návod na samotné měření, nové limity ani smyšlené zkušenosti. U upravených požadavků a odkazů ověřeno mimo jiné znění nařízení vlády č. 361/2007 Sb. k pracovnímu větrání, § 101 zákoníku práce u společného pracoviště, postup vydání a změny povolení na Portálu veřejné správy a sdělení MŽP k deponiím (ENV/2026/36084). Zůstávají původní adresy, kapitoly i termíny a stavy vydání. Před publikací nového znění je nutná odborná kontrola.

Hypotéza: užitečnější vysvětlení sníží nejistotu před poptávkou studie, měření nebo povolení. Po případném samostatně schváleném nasazení sledovat vstupy na tematické články, návaznost na příslušnou službu a doručené kvalifikované B2B poptávky. U lednových evidenčních témat vzít v úvahu sezónnost a to, zda byl text v porovnávaném období vůbec dostupný. Délka sama nezakládá vyšší návštěvnost ani lepší pozice.

## Čitelnější Poradna a výběr podkladů ke kolaudaci — 7. 12. 2026, pouze lokálně

Ověřeno živým HTML: články již mají značku Article a jmenné autorství s odkazem na medailonek; na hlavní stránce jsou tři fotografie měření a tři stávající vektorové ilustrace studií a dokumentace. FAQPage existuje. Budějovická laboratoř měla starší typ ProfessionalService; nahradit jej typem LocalBusiness při zachování identity, adresy i tří provozoven vedených jako místa. Nedoplňovat domnělá autorství, recenze ani hromadné regionální stránky. Zobrazení FAQ jako bohatého výsledku Google od května 2026 již nepodporuje.

Výchozí stav čtenářské šablony: každý text s více než jednou kapitolou měl shodnou postranní osnovu a druhý seznam pro mobil. Krátké články s nejvýše čtyřmi kapitolami nyní používají jediný kompaktní rozbalovací obsah bez nového JavaScriptu. Nezanikly žádné kotvy. V Poradně upraveny formulace a umístění návazností, při zachování vydání, zdrojů a odborných podmínek; u rozpouštědel oddělen příklad k čištění pistole od obecných pravidel a u mikroklimatu použita existující veřejná fotografie správné realizace. Kolaudace nabízí dva přímé další kroky i pro zákazníka, který teprve shání podklady. Nepřidáváme automatické rozhodnutí o zákonné povinnosti.

Hypotéza: návštěvník snáze vybere správné zadání a pošle potřebné podklady. Po samostatném schváleném nasazení srovnávat vstupy a dostupné souhrny cest z Poradny, kolaudace a měření diisokyanátů za stejně dlouhá dokončená období; rozhodující jsou doručené kvalifikované B2B poptávky. Bez nové telemetrie a bez tvrzení o růstu konverzí či lepším pořadí vyhledávání.

## Návaznost článků Poradny — 7. 12. 2026, pouze lokálně

Výchozí stav: 286 z 301 českých, anglických a německých verzí včetně naplánovaných článků a konceptů nemělo v samotném textu odkaz na jiný článek. Kontrola veřejné mapy webu potvrdila 244 dostupných cílů. Doplněno 384 kontextových propojení ve stejném jazyce a 25 odkazů na konkrétní odborné zdroje, vždy k relevantní pasáži nebo do stávajícího přehledu zdrojů. Třináct verzí ponecháno bez zásahu, protože už měly použitelnou návaznost. Zachovány původní citace, termíny, stavy publikace, adresy a kapitoly.

Lokálně ověřeno 301 vykreslených textů a nejméně jeden příchozí odkaz z jiného vydaného článku pro každý z 244 veřejných textů. Kompletní verify/build a následná kontrola 596 adres a dalších 281 interních cílů bez chyby. Změna nepřidává měření ani jiné skripty a není nasazena.

Hypotéza: provozovatel snáze najde vysvětlení související povinnosti, případně správnou službu. Po samostatně schváleném vydání sledovat u témat kolaudace a osvětlení, hluku a evidence emisí stejně dlouhá dokončená 28/56denní období: tematické vstupy z GSC, dostupné souhrny cest k relevantním službám v GA4 a skutečně doručené kvalifikované poptávky. Nové publikace, sezónnost a souběžné úpravy uvést zvlášť. Samotné doplnění odkazů nedokládá změnu pozic ani růst poptávek.

## Navazující vydání lokálních úprav — 8. 11. 2026

Omezený pilot Clarity je již nasazený jako `bf1d542`, produkční Ready ověřeno 8. 11. Následující oddíl o přípravě je historický. Na další výslovný pokyn k vydání hotových lokálních změn se připravuje užší sada nad tímto main: přepracovaný článek o ceně hlukové studie s třemi zadavatelem potvrzenými orientačními pásmy bez DPH a s přímou předvolbou správné služby; srozumitelná volba „Přijmout vše“ nově výslovně zahrnující popsaný účel Microsoft Clarity. Žádné předem zaškrtnuté volitelné souhlasy, převzetí starého souhlasu jako nového nebo změna rozsahu snímání. Jednotlivá volba Clarity, odmítnutí, odvolání a vyloučení formulářů zůstávají.

Výchozí slabiny: živý cenový článek dosud neuvádí schválené částky a souhlas s Clarity vyžaduje samostatné otevření nastavení. První změna má pomoci provozovateli odhadnout rozpočet a zaslat podklady ke konkrétní nabídce. Druhá zpřístupňuje informovanou volbu, nikoli automatické sledování. Konverzní efekt není naměřen; po vydání nepřisuzovat případný růst měřených relací nebo GA4 událostí automaticky novým zákazníkům. Srovnávat stejně dlouhá dokončená 28/56denní období, u cenového článku relevantní české dotazy/vstupy a skutečně doručené kvalifikované poptávky; malé vzorky a současné změny přiznat.

Navazující odpověď zadavatele v témže běhu výslovně potvrzuje odbornou kontrolu nového znění dalších 19 článků i dvou regionálních referencí NATURCHEMem. Do společné sady tedy patří všech 20 přepracovaných českých článků a obě rozšíření existujících fotografických případů. Zachovány dosavadní fotografie, autor, datum vydání, slugs, staré kapitoly a pondělní termíny devíti budoucích článků. Netvrdí se dokončená ruční revize zbývajících 226 jazykových souborů. Dvě další nové německé redakce a neodsouhlasená kolaudační archivní ukázka zůstávají mimo tuto sadu.

Nezahrnovat jiné pracovní kopie Cursoru, zamítnutou změnu hostingu ani mechanicky vracet obsah starších větví. Před jediným produkčním push vyžadovat verify/build celé společné sady, HTTP/SEO a UI kontrolu, nový odečet main a kontrolu přesného diffu. Návratový bod je zachovaný Ready `bf1d542`. Skutečný nový commit a Ready budou evidovány až po dokončení, nikoli předpokládány.

## Clarity — příprava 7. 11., omezený pilot schválen 8. 11. 2026

Zadavatel požádal o zapojení Microsoft Clarity do dlouhodobého vyhodnocování. Nad základem `7998add` vzniká oddělený, standardně vypnutý pilot ve větvi `codex/clarity-consent-pilot-2026-11-06`. Produkční web zatím nový sběr neobsahuje. Jde o přípravu diagnostiky ovládání, nikoli o nový obsahový, rankingový nebo CTR experiment.

Samostatný nový souhlas, omezené veřejné stránky, ukončení před přechodem na formuláře, ochrana proti pozdnímu načtení a odvolání, maskování formulářů a informace o soukromí v CS/EN/DE. Stávající souhlas GA4 neopravňuje k Clarity; běžné povolení statistiky a marketingu jej nezapíná. Sběr nezahrnuje celou cestu návštěvníka a dostupný vzorek omezuje souhlas i kompatibilita prohlížeče. Počet relací nelze vydávat za počet zákazníků.

Celé verify/build a cílená kontrola posledních změn PASS. Prohlížečové testy skutečné místní lišty: desktop, malé mobily v CS/EN/DE i telefon na šířku; odmítnutí odstraní vlastní cookies také na vyloučené stránce Kontakt. Šest lokálních právních stránek má úplné informace a kanonické odkazy; 585 URL sitemap zachováno. Zkouška skutečného dodavatelského SDK na syntetické stránce ověřila odmítnutí, odvolání a pět způsobů navigace bez předání soukromého parametru. Veškeré testovací analytické přenosy byly lokálně zachyceny, bez odeslání formuláře nebo relace do Clarity.

Hypotéza: opakovaná, konkrétním ovládáním vysvětlitelná chyba může vést k lepšímu návrhu a menšímu tření před poptávkou. Přímý lead/ranking efekt této přípravy není naměřen. Po případném samostatně schváleném nasazení oddělit nové měření od staršího konverzního baseline; použít GSC/GA4 a skutečně doručené kvalifikované poptávky, ne jen heatmapu. Konkrétní přístupy, schválení nastavení účtu, soukromé agregáty, omezení API a podrobné doklady jsou vedeny mimo repozitář. Kód není commitnutý, pushnutý ani nasazený; před vydáním kontrola aktuálního main/Cursoru a konkrétní souhlas se sběrem a produkcí.

Navazující konkrétní schválení 8. 11.: zadavatel povolil tuto větev do main a jeden produkční deployment. Předchozí odstavec popisuje historickou přípravu. Main i původní Ready ověřeny jako 7998add, režim Strict uložen samostatně a zapnutí pouze veřejného pilotního ID připraveno pro Production. Zopakované verify/build a následné ověření ostré verze jsou podmínkou vydání; samotné schválení ani uložená konfigurace nejsou důkazem nasazení. Bez změny článků, obchodních konverzí, GA4 definic, reklamních propojení, tarifu nebo DNS. Předchozí Ready 7998add zůstává návratovým bodem. Nenulová výpočetní režie a výběrový vzorek jsou známým omezením pilotu, nikoli slibem růstu poptávek.

## Schválené vydání konverzní návaznosti — 30. 10. 2026

Zadavatel výslovně schválil produkční vydání předložené sady a poté požaduje konkurenční zhodnocení jižních Čech. Nové úplné verify/build, ochranné srovnání původních metadat a místní SEO smoke PASS. Pouze jeden commit v oddělené codex větvi a jeden fast-forward push do main, jeden Git-triggered Vercel deployment; bez migrace hostingu, placených změn, nového odborného článku, testovací poptávky nebo cizí práce Cursoru. Rozsah, souhlas, baseline, předchozí zachovaný návratový deployment a vyhodnocení v [RELEASE-SEARCH-2026-10-30.md](RELEASE-SEARCH-2026-10-30.md). Finální produkční SHA a ověření se zaznamenávají soukromě až po skutečném Ready; samotný souhlas není dokladem dokončeného nasazení. Další nové návrhy z konkurenčního auditu nejsou automaticky zahrnuté do tohoto souhlasu. Níže uvedené místní stavy jsou historií přípravy sady.

## Řízení online růstu — ověření 29. 10. 2026

Zadavatel potvrdil komplexní dlouhodobou správu pro růst relevantních B2B poptávek, nikoli prioritu samotného LinkedIn. Nejnovější obchodní zaměření: hygienická měření a pracovní prostředí, kolaudace, hlukové a rozptylové studie; přednostně jižní Čechy a sousední kraje. Zadavatel je externí správce OSVČ, ve firmě nepracuje. Nepředstírat vlastnictví, zaměstnání ani odborné autorství. Konkrétní dřívější souhlasy zůstávají evidované, nepřevádějí se na neomezené právo publikovat a měnit účty.

Pořadí práce: spolehlivý provoz a skutečné přijetí poptávky → relevantní české komerční vstupy → jasná cesta článek/služba/případ na správné zadání → ověřené odborné a místní doložení → měřená distribuce profilů. LinkedIn je omezený doplňkový pilot, ne předpoklad další optimalizace nebo garance Google/AI pořadí. Srovnávat konkrétní vstupní stránky a dokončená stejně dlouhá období; při nízkých počtech prodloužit okno. Nové title/hero/CTA testy nepřekrývat s dosud nezralou společnou fází.

Aktuální GitHub main a Vercel Ready Production `d74d11a` znovu potvrzeny. Nové kompletní verify/build, SEO smoke a ochranné srovnání dosavadní místní sady PASS; přesný rozsah a návrat v [SEARCH-CONVERSION-2026-10-26.md](SEARCH-CONVERSION-2026-10-26.md). Žádný další produkční zásah. Kvótové a technické podmínky hostingu jsou samostatný provozní úkol, nikoli důvod hromadně vyřazovat indexované URL, blokovat zákazníky nebo vyhledávací roboty.

Ověřený přístup do Bing Webmaster Tools, úspěšná sitemap a pět úspěšných prioritních URL kontrol. Nejde o tvrzení první stránky, prokliku či AI citace. Přesné neveřejné GSC/GA4 a provozní odečty, limity interpretace a další rozhodnutí zůstávají mimo veřejný repozitář. Následně přečteny doručovací stavy skutečných poptávek v Resendu, bez jejich obsahu a bez testovacího odeslání. Zadavatel označil prakticky všechny říjnové poptávky za relevantní; jde o kvalitativní zpětnou vazbu firmy, nikoli přesný počet nových klientů nebo zakázek. GA4 už má dimenze služby i kategorie: použito stávající rozlišení úspěšných odeslání, žádné nové sledování ani změna nastavení. Google potvrzuje indexaci služeb osvětlení a mikroklimatu; jejich nízká viditelnost sama není důkazem vyřazení z indexu. Nový experiment aktivován nebyl.

Podle výslovného pokynu zadavatele web zůstává na Vercelu. Návrh migrace je zastavený a jeho oddělený prototyp do této větve ani vydání nepatří. Žádná změna DNS, poskytovatele nebo placeného tarifu. Místní sada nově opravuje také návaznost článku o kolaudaci celé haly na kompletní kolaudační měření, pracovní prostředí a osvětlení; článek zaměřený pouze na hluk nadále vede na hlukové měření. Ověření a měření v navázaném dokumentu. Produkční zveřejnění nadále vyžaduje konkrétní souhlas.

## Místní návaznost vyhledávání na poptávku — 26. 10. 2026

Na aktuální čtení GSC/GA4 navazuje samostatná větev `codex/search-conversion-2026-10-26`, základ main i veřejné produkce `d74d11a`. Úpravy zpřesňují odkazy z článků o provozních řádech a EIA, předvyplnění vibrací a mikroklimatu a párování dvou stávajících ověřených fotografických referencí. Pokud má článek už vlastní přímou poptávku, související služby nepřidávají další. Oprava katalogového JSON-LD odstraňuje typ Product bez nabídky či skutečné recenze; veřejná cena ani hodnocení se nevymýšlí. Jen skutečně změněné služby a produktové detaily mají novější sitemap lastmod. Bez změny titulů, H1, odborných článků, publikace, indexovaných adres, formulářové infrastruktury, analytiky či kvótové konfigurace. Žádný nový aktivní experiment, commit, push, indexační požadavek ani nasazení. Nové reference VZV a osvětlení čekají na archiv. Baseline, hypotézy, ochrany a další měření: [SEARCH-CONVERSION-2026-10-26.md](SEARCH-CONVERSION-2026-10-26.md).

## Schválené společné vydání místních UX úprav — 26. 10. 2026

Vlastník požádal dokončit mapové ovládání a vydat vše připravené na produkci; následně výslovně potvrdil i odbornou revizi všech tří německých článků. Před vydáním main i veřejná produkce `6e87fdd`, Vercel Ready / Current `DKeA7G7mNi6a37uaaiGMyBrTkhQt` jako zachovaný rollback. Balík spojuje níže popsané místní fáze; jejich původní označení „lokálně“ jsou historický stav, nikoli důkaz již provedeného nasazení. Nová kompaktní mapová lišta zachovává souhlas, tři provozovny a odložené načtení. Dokončené produkční SHA, čas a kontroly se ukládají soukromě až po potvrzení Ready. Žádný prokázaný růst či garance kvót. Rozsah, souhlas, ověření, jediné Git nasazení a návrat: [RELEASE-UX-2026-10-26.md](RELEASE-UX-2026-10-26.md).

## Jednotné ostré hrany karet podle přání vlastníka — 26. 10. 2026

Pouze lokální designová fáze: společný nulový poloměr obsahových karet, fotografických rámečků a panelů napříč veřejnými typy stránek i mobilními styly. Kruhové ikony a samostatné ovládací prvky ponechány. Bez změny odborného obsahu, cílových adres, metadat, konverzního měření nebo nových externích závislostí. Hypotézou je konzistentnější profesionální prezentace; růst poptávek ani SEO není prokázán. Baseline, rozsah, ochrany a ověření: [CARD-SHAPE-2026-10-26.md](CARD-SHAPE-2026-10-26.md).

## Místní zvýraznění katalogu po připomínce vlastníka — 26. 10. 2026

Připraven sytější tříbarevný rozcestník, podbarvené služby s jasnou plnou akcí, zachované jedinečné fotografie a dva obrazové situační vstupy. Bez textového hledání, nových URL, odborných tvrzení a bez změny pořadí podle potvrzených priorit. Hypotézou je snazší rozpoznání vhodné služby, nikoli již prokázaný růst. Pouze lokální fáze bez produkčního zásahu. Stav nedokončených částí auditu, baseline a ochrany: [CATALOG-VISUAL-2026-10-26.md](CATALOG-VISUAL-2026-10-26.md).

## Místní úpravy zákaznické cesty podle priorit vlastníka — 26. 10. 2026

**Následná připomínka vlastníka 26. 10.:** textové hledání je z místního katalogu, poradny i FAQ odstraněno; tematická navigace a všechny indexované cíle ponechány. Původní návrh katalogového hledání níže je překonaný mezikrok. Bez produkční změny a bez vyhlašování růstu. Aktuální rozsah a omezení dat jsou v aktualizaci CUSTOMER-JOURNEY-2026-10-26.md.

Vlastník potvrdil priority pracovní prostředí, kolaudace, hluk, vibrace a osvětlení; prodej techniky je vedlejší. Na audit navazuje místní zjednodušení mobilní navigace, oddělení situačních cest od jednotlivých měření, katalogové hledání, přesnější návaznost článků, dvě vzorové služby bez opakování podkladů a prioritní fotografické reference. Cílem je snadnější relevantní poptávka, nikoli více stránek či dosud neprokázaný růst SEO. Hlavní pracovní kopie Cursoru zůstává nedotčená. Žádná produkční fáze, commit, push či nasazení. Baseline, rozsah, ochrany a plán měření: [CUSTOMER-JOURNEY-2026-10-26.md](CUSTOMER-JOURNEY-2026-10-26.md).

## Lokální odložení mapy při přímé poptávce — 24. 10. 2026

Mobilní kontrola vrácené mapy ukázala zbytečné načtení externích podkladů i při přímém přesunu k formuláři: pod lištou zůstal jen 54px proužek mapy. První aktivace nyní čeká na ustálení posunu a znovu ověří dostatečně viditelnou část bloku. Při skutečné cestě ze služby Měření emisí se zachoval výběr služby a nevložil se mapový skript, stylesheet ani dlaždice; návrat nahoru mapu automaticky načte. Souhlas, formulář, zákaznické HTML a SEO údaje zachovány. Úplné verify/build, 887 GET kontrol a prohlížečové ověření prošly. Lokální řídicí JS +262 B gzip; žádný příslib Lighthouse skóre, růstu poptávek ani vyřešení kvót. Bez commitu, push či nasazení. Baseline, ochrany a rollback: [CONTACT-MAP-DEFER-2026-10-24.md](CONTACT-MAP-DEFER-2026-10-24.md).

## Lokální opravy německého pracovního prostředí — 24. 10. 2026

Navázáno na ověřenou jazykovou chybu, nikoli nové přestavování českých konverzních stránek. Připraveny německé texty mikroklimatu a chemických látek na pracovišti: česká působnost, konkrétní podklady pro zákazníka, odpovídající služba a jedna návaznost na kontakt. Ověřeny aktuální primární odborné podklady, zachována identita a všech 29 dalších fragmentů včetně H3, dvě a čtyři tabulky. Úplné verify/build, 887 GET kontrol, srovnání SEO/formulářů s baseline a mobilní ověření prošly. Tři z původních dvaceti chyb s anglickým tělem v německé verzi jsou lokálně opravené, sedmnáct zbývá. Bez commitu, push, publikace či nasazení; bez nového experimentu a tvrzení o již naměřeném růstu. Rozsah a hranice: [ARTICLE-WORKPLACE-DE-2026-10-24.md](ARTICLE-WORKPLACE-DE-2026-10-24.md).

## Lokální návrat mapy nahoru na Kontakt — 24. 10. 2026

Vlastník schválil obnovení přepínatelné mapy provozoven v úvodu Kontaktu. Jediná mapa na desktopu i mobilu, stejné podmínky souhlasu, načítání externích podkladů až po načtení dokumentu a při viditelnosti bloku. Adresy a přímý kontakt dostupné i bez souhlasu. Úplné verify/build, 887 GET kontrol a vizuální ověření desktop/mobil prošly; formulář i SEO údaje zachovány. Hypotéza: snazší nalezení konkrétní provozovny; nikoli prokázaný konverzní uplift. Bez commitu, push či nasazení. Podrobnosti a kontrola: [CONTACT-MAP-RESTORE-2026-10-24.md](CONTACT-MAP-RESTORE-2026-10-24.md).

## Lokální oprava prvního německého textu — 24. 10. 2026

Na jazykový audit navazuje věcný německý překlad existujícího článku o podkladech k posouzení záměru. Původní adresa, datum a všech 14 dosavadních odkazů na kapitoly zachovány, stejně jako šest tabulek. Doplněno volitelné bezpečně ověřené mapování názvů na stabilní ID, bez dalšího klientského JavaScriptu. Hypotéza: srozumitelnější podklady pro německy čtoucího B2B zákazníka s projektem v ČR a přirozená cesta k zadání. Z dvaceti potvrzených anglických těl zbývá lokálně devatenáct; produkce dosud nezměněná. Nové úplné verify/build, srovnání 592 HTML a 887 lokálních GET kontrol prošly. Bez produkční fáze, commitu, push, publikace či nasazení; neprohlašovat za naměřený růst SEO nebo poptávek. Rozsah a ochrany: [ARTICLE-LANGUAGE-REPAIR-2026-10-24.md](ARTICLE-LANGUAGE-REPAIR-2026-10-24.md).

## Lokální oprava témat jazykových článků — 24. 10. 2026

Pozorovaná chyba: přeložené téma článku resolver nerozpoznal a nahrazoval je heuristikou nad cizojazyčným nadpisem. Připravena izolovaná oprava převodu existujících EN/DE a historických názvů témat na kanonický klíč; český obsah a indexované adresy beze změny. Hypotéza: přesnější výběr oboru v poradně a návaznost na odpovídající službu. Kompletní verify/build a 887 lokálních GET kontrol prošly; nejde o naměřený růst zakázek. Samostatně zjištěná anglická těla v německých článcích nejsou touto opravou přeložena. Bez commitu, push, CMS publikace, nasazení či nové produkční fáze. Podrobnosti, baseline, zachované ochrany a rollback: [ARTICLE-TOPIC-QUALITY-2026-10-24.md](ARTICLE-TOPIC-QUALITY-2026-10-24.md).

## Společné schválené vydání — 16. 10. 2026

Vlastník po upřesnění rozdílu mezi pracovní větví a produkcí výslovně schválil kontrolu a produkční nasazení všech připravených vlastních úprav. Společná fáze spojuje komerční návaznost a strukturu služeb z `3284ed2` s dosud nevydanými úspornými katalogovými obrázky a stylistickými opravami dvanácti neveřejných redakčních konceptů. Základ main/produkce `8a96cf0`; předešlé konfigurace spotřeby a rychlosti zachovány. Hypotéza: snazší výběr služby a zadání poptávky, menší obrázkový přenos. Efekt na kvalifikované leady a pořadí zatím není změřen. Dvanáct konceptů nadále draft; žádná skutečná poptávka ani placený upgrade. Schválení, rozsah, ochrany, výchozí usage a rollback: [RELEASE-2026-10-16.md](RELEASE-2026-10-16.md). Skutečný produkční commit, čas a výsledek kontrol budou zaznamenány v soukromém výstupním protokolu bez dalšího deploymentu.

## Lokální zpřehlednění služeb se zachováním SEO — 16. 10. 2026

Na schválený audit navazuje osm konkrétních shrnutí podobných služeb, tři hlavní okruhy rozcestníku při zachování všech podskupin a adres, přesné popisy potvrzené nabídky CS/EN/DE a tři cílené odkazy z existujících článků. Bez rušení URL, změn indexace, přepisování vítězných titulů či nové produkční fáze. Vlastník 16. 10. schválil commit a push oddělené pracovní větve, nikoli sloučení do main či nasazení. Baseline, hypotéza, ověření a plán měření: [SEO-STRUKTURA-2026-10-16.md](SEO-STRUKTURA-2026-10-16.md).

## Lokální komerční nabídka a návaznost článků — 14. 10. 2026

Na výslovný pokyn vlastníka připraveny body 2 a 3 dokončeného Google/AI auditu. Samostatná větev `codex/serp-commercial-evidence-2026-10-14`, základ produkce `8a96cf0`; ostatní rozpracované kopie a Cursor nedotčeny. Sedm cílených nabídek nahrazuje obecné souhrny, sjednocena potvrzená tvorba SDS a kompletní IPPC/ISPOP, upřesněna GHG prezentace a konkrétní článek → služba → poptávka. Všech 12 článkových draftů zůstává neveřejných. Bez commitu, push, merge, publikace či deploymentu, bez požadavku na nové indexování a bez testovací poptávky. Jde o připravenou další společnou fázi, nikoli o nový aktivní experiment nebo potvrzený uplift. Baseline, rozsah, hypotéza, ochrany, ověření a měřicí plán: [SEO-KOMERCNI-NAVAZNOST-2026-10-14.md](SEO-KOMERCNI-NAVAZNOST-2026-10-14.md).

Dopracováno lokálně 16. 10.: finální `npm run verify`/build PASS, 886 lokálních URL/odkazových kontrol bez chyby, ověřené canonical/H1/JSON-LD u 21 jazykových službových verzí a skutečná cesta článek → studie → předvyplněný formulář bez odeslání. Mobil 320 px bez přetékání; krátké cenové podmínky po vizuální kontrole zkráceny. Náhled port 3125, bez aktivace produkční fáze.

## UX-2026-09-22 — lokální B2B úpravy a obnovení chatu

Stav aktualizovaný 23. 9. 2026: připraveno lokálně ve větvi `codex/b2b-quality-2026-09-22`, nově na základu `545ba57` se zrychlením Cursoru. Veřejný produkční snapshot i vzdálený GitHub main při kontrole stále uváděly `585ae82`; veřejná homepage neměla nové malé obrázky karet a stále přednačítala dva fonty. Bez nasazení a bez tvrzení o růstu SEO či poptávek. Aktuální GSC/GA4 baseline nebyla v tomto implementačním kroku odečtena; starší čísla níže nejsou současný výsledek.

| Oblast | Ověřený výchozí stav | Lokální změna / hypotéza |
| --- | --- | --- |
| Homepage / kontakt | Homepage explicitně blokovala Tawk i WhatsApp. | Tawk na desktopu po marketingovém souhlasu, WhatsApp vlevo dole; kontaktní formulář nadále bez překryvů. Oprava dostupnosti kontaktu, nikoliv konverze sama o sobě. |
| Mobilní menu | Služby byly dostupné až uvnitř kategorií. | Šest hlavních služeb přímo pod položkou Služby; zbytek zůstává v kategoriích bez duplikací. Hypotéza: snazší nalezení služby. |
| Články na homepage | Dva nové články neměly individuální mapování a používaly stejný obecný motiv. | Dvě odlišné existující tematické ilustrace a kratší titulky karet. H1, metadata, publikace a URL článků beze změny. |
| Důvěryhodnost homepage | Skutečný tým a podrobnější příklady byly až na vnitřních stránkách. | Návrh nového bloku s portrétem stažen 23. 9. podle přání uživatele. Homepage bez osobního bloku; portréty zachovány pouze v existujícím týmu na stránce O společnosti. |
| Reference u služeb | Odkaz vedl na obecný přehled příkladů. | Odkaz na odpovídající skupinu, automatické rozbalení cílové skupiny, viditelné označení anonymizace. |

Ochrany: původní pracovní prostor a změny Cursoru nedotčeny; žádné nové balíčky, ISR intervaly, placené služby nebo transformace obrázků; tři stávající grafiky studií na homepage zachovány. Výchozí hero/H1/hlavní CTA a landing-page experimenty neměněny. Tawk může po souhlasu zvýšit klientskou síťovou zátěž; obnovuje se na výslovné přání uživatele, pouze na desktopu.

Před případným nasazením znovu zkontrolovat rozdíl vůči aktuálnímu main a překryv s neuloženými změnami Cursoru. Změny z tohoto balíčku nelze bez řízeného testu vyhodnotit jednotlivě. Pro souhrnné vyhodnocení porovnat 28 kompletních dní před/po nasazení (při nízkém počtu poptávek 56), oddělit mobil/desktop a organické návštěvy. Hlavní metrika: skutečně úspěšné `generate_lead` a firmou potvrzené kvalifikované poptávky; podpůrně `form_start`, návštěvy služeb a telefon/e-mail. Kliknutí na chat ani WhatsApp není automaticky přijatá poptávka.

### Podklady, které musí dodat firma

- Vlastní fotografie měření, přístrojů a týmu v provozu, včetně oprávnění k použití. Generované ilustrace nenahrazují dokumentaci skutečných zakázek.
- Tři konkrétní zakázky s ověřeným zadáním, rozsahem a výsledkem; souhlas s názvem klienta nebo schválená anonymizace. Nelze přisuzovat výsledky klientům pouze podle jejich loga.
- Schválená anonymizovaná ukázka protokolu / studie bez osobních a obchodně citlivých dat.
- Schválení případných cenových rozpětí či termínů realizace. Stávající příslib reakce do 24 hodin není příslib hotové nabídky ani provedení měření.

Technické a vizuální výsledky kontroly: viz `B2B-QUALITY-2026-09-22.md`.

## Co považujeme za úspěch

- Primární konverze: úspěšně odeslaná poptávka (`generate_lead`).
- Sekundární signály: `form_start`, kliknutí na telefon a e-mail a kvalifikované kliknutí na CTA.
- Organický růst hodnotíme podle relevantních českých dotazů a cílových stránek, ne pouze podle celkové návštěvnosti.
- Zlepšení SEO nevyhlašujeme bez dostatečných dat. Standardní vyhodnocovací okno je 28 dní; u nízkého objemu 56 dní.
- Během vyhodnocovacího okna neměníme znovu stejný titul, H1, hero ani CTA, pokud nejde o chybu.

## Ověřená výchozí data

Data byla odečtena 23. 8. 2026 z aktuálních přehledů GSC a GA4.

### Google Search Console

Období 25. 7.–21. 8. 2026:

- 128 kliknutí
- 5 375 zobrazení
- CTR 2,4 %
- průměrná pozice 10,8

Předchozích 28 dní:

- 69 kliknutí
- 3 605 zobrazení
- CTR 1,9 %
- průměrná pozice 16,1

Kontrolní snímek odečtený 24. 8. 2026 za období 26. 7.–22. 8. 2026:

- 126 kliknutí
- 5 392 zobrazení
- CTR 2,3 %
- průměrná pozice 10,7

Jde o překrývající se kontrolní období, nikoli o vyhodnocení změn nasazených 23.–24. 8. 2026.

Kontrolní snímek odečtený 26. 8. 2026 za období 27. 7.–23. 8. 2026:

- 128 kliknutí
- 5 444 zobrazení
- CTR 2,4 %
- průměrná pozice 10,7

Data GSC končí 23. 8. 2026, takže stále neobsahují produkční změny nasazené 24. 8. 2026. Tento snímek je pouze kontrola výchozího stavu, nikoli vyhodnocení experimentů.

Kontrolní snímek odečtený 27. 8. 2026 za období 29. 7.–25. 8. 2026:

- 136 kliknutí
- 5 572 zobrazení
- CTR 2,4 %
- průměrná pozice 10,7

Období obsahuje pouze dva dny po změnách nasazených 24. 8. 2026, proto stále nejde o jejich vyhodnocení.

Kontrolní snímek odečtený 29. 8. 2026 za období 27. 5.–26. 8. 2026:

- 287 kliknutí
- 11 751 zobrazení
- CTR 2,4 %
- průměrná pozice 13,0
- zařízení: počítače 239 kliknutí / 9 222 zobrazení, mobily 46 / 2 484 a tablety 2 / 45
- země: Česko 255 kliknutí / 6 338 zobrazení; výrazná část zahraničních zobrazení pochází z obecných produktových a PDF dotazů mimo hlavní českou B2B poptávku

Jde o širší devadesátidenní kontext, nikoli o vyhodnocení změn z 23.–27. 8. 2026. Krátké produkční období tvoří jen malou část tohoto okna.

### GA4

Období 26. 7.–22. 8. 2026:

- 161 aktivních uživatelů
- 270 relací
- 4 události `generate_lead` od 4 uživatelů
- Google organic: 111 relací a 1 přiřazená klíčová událost
- Seznam organic: 23 relací a 0 přiřazených klíčových událostí

Poznámka: přehled GA4 zobrazoval 3 přiřazené klíčové události, zatímco surový počet `generate_lead` byl 4. Pro vyhodnocení zdrojů proto používat atribuci GA4, pro kontrolu funkčnosti formuláře surový počet událostí.

Kontrolní snímek odečtený 24. 8. 2026 za období 27. 7.–23. 8. 2026:

- 159 aktivních uživatelů a 272 relací
- 5 událostí `form_start` od 4 uživatelů
- 4 události `generate_lead` od 4 uživatelů
- homepage byla vstupní stránkou u 155 relací a získala 2 ze 3 přiřazených klíčových událostí

Při současném nízkém objemu dat není dokončení formuláře zjevné úzké místo: formulář zahájili 4 uživatelé a `generate_lead` odeslali rovněž 4 uživatelé. Prioritou zůstává přivést více kvalifikovaných návštěvníků na relevantní službu a kontaktní cestu. Událost `click_cta` se nepoužívá jako čistý krok konverzního trychtýře, protože ji současná implementace odesílá i pro některé interní navigační odkazy.

Kontrolní sedmidenní karta odečtená 26. 8. 2026:

- 66 relací v zobrazeném rozpadu: Organic Search 44, Direct 18 a Referral 4
- 1 událost `form_start`
- 0 klíčových událostí na webové platformě

Jde o krátké klouzavé okno a malý vzorek, nikoli o vyhodnocení změn z 24. 8. 2026. Signál pouze podporuje prioritu přivádět návštěvníky z odborného obsahu do přesné poptávkové cesty.

Kontrolní snímek vstupních stránek odečtený 27. 8. 2026 za období 30. 7.–26. 8. 2026:

- 287 relací, 167 aktivních uživatelů a 3 přiřazené klíčové události
- článek `/poradna/oznameni-zameru-eia-co-to-je-a-kdy-je-potreba` měl 0 měřených vstupních relací a 0 klíčových událostí

Nulový počet v GA4 nevylučuje návštěvy bez analytického souhlasu. Pro EXP-011 jde o měřitelnou výchozí hodnotu, nikoli o tvrzení, že stránku nikdo nenavštívil.

Kontrolní snímek odečtený 29. 8. 2026 za posledních 28 dní:

- 177 aktivních uživatelů, 310 relací a 1 738 událostí
- 8 událostí `form_start` od 7 uživatelů
- 5 surových událostí `generate_lead`, každá od jednoho uživatele
- atribuční přehled vstupních stránek obsahoval 4 klíčové události: homepage 2, `/sluzby/pracovni-prostredi` 1 a `/sluzby/mereni-emisi` 1
- podle kanálu připadly 3 ze 4 atribuovaných klíčových událostí na Organic Search a 1 na Direct
- podle zařízení: desktop 139 aktivních uživatelů, průměrné zapojení 2:00 a 3 klíčové události; mobil 38 uživatelů, zapojení 0:42 a 1 klíčová událost

Surový počet `generate_lead` a atribuovaný počet klíčových událostí se opět liší o jednu, stejně jako v dřívějším kontrolním období. Audit kódu 29. 8. 2026 našel jediný zdroj `generate_lead`: událost se volá až po úspěšné odpovědi kontaktního API a nevzniká u vyplněného honeypotu. Rozdíl proto evidovat jako vlastnost/reportovací nesoulad GA4 a ověřovat proti skutečně přijatým e-mailům a `lead_id`; z dat samotných neurčovat jeho příčinu.

### Stav konverzního měření

- `generate_lead` je v GA4 označen jako klíčová událost; další běžné interakce nejsou zaměňovány za dokončenou poptávku.
- Vlastní dimenze `inquiry_category` a `service_interest` jsou v GA4 zaregistrované od 12. 8. 2026.
- Vlastní dimenze `lead_id` byla v GA4 zaregistrovaná 26. 8. 2026. Dne 31. 8. bylo v období 24.–30. 8. potvrzeno jedno UUID u jedné události pro měření hluku a akustiku. Technické naplnění je pro tento případ ověřené; shoda s interním e-mailem a obchodní kvalifikace ještě ne.
- GA4 je propojeno s doménovou službou Search Console pro naturchem.cz.
- Vstupní stránku vyhodnocovat jako dimenzi relace a konkrétní službu podle `service_interest`.
- Surové události `generate_lead` a atribuované klíčové události zapisovat odděleně; jejich rozdíl nepřičítat automaticky chybě formuláře.

## Aktivní a připravené experimenty

| ID | Stav | Dotaz / stránka | Výchozí hodnota | Hypotéza a změna | Primární vyhodnocení |
|---|---|---|---|---|---|
| EXP-001 | Živý od 23. 8. 2026, pozorovat (`a309218`, obsažen v produkci `926d3e4`) | Homepage `/` | Předzměnový kontext: posledních 7 dní přibližně 60 relací, z toho 43 organic; 0 `form_start`, 0 klíčových událostí | Nová vizuální hierarchie a zkrácený obsah pomohou návštěvníkům rychleji vybrat situaci nebo službu. Homepage neměnit 14–28 dní od nasazení. | `generate_lead`, `form_start` a `click_cta` u relací začínajících na homepage; kvalitativně také rozložení kliknutí na hlavní navigační prvky. |
| EXP-002 | Živý od 23. 8. 2026, pozorovat (`d0e7599`) | `emise a imise` | Před změnou: 168 zobrazení, 0 kliknutí, pozice 12,1 za posledních 28 dní | Nasazená úprava snippetu lépe odpoví na informační záměr a zvýší CTR bez změny odborného významu. | GSC: dotaz, cílová stránka, kliknutí, CTR a pozice po 28 dnech oproti předchozím 28 dnům. |
| EXP-003 | Nasazen 24. 8. 2026 (`b335a8c`) | `hluková studie tepelné čerpadlo` → `/provozy-a-technologie/tepelna-cerpadla-vzt/` | 15 zobrazení, 0 kliknutí, pozice 14,1; varianta „tepelného čerpadla“ 7 zobrazení, pozice 15,1 | Přesnější titul a H1 „Hluková studie pro tepelné čerpadlo a VZT“ posílí shodu se studijním záměrem před instalací. | GSC po 28/56 dnech: obě varianty dotazu, CTR, pozice a cílová stránka. GA4: vstupy na stránku a následný `generate_lead`. |
| EXP-004 | Nasazen 24. 8. 2026 (`0aa4c97`) | `měření vibrací` | 43 zobrazení, 0 kliknutí, pozice 44,8 | Přesný interní odkaz z odborného článku pomůže Googlu i uživateli rozpoznat hlavní službu pro měření vibrací. | GSC po 56 dnech: dotaz a `/sluzby/mereni-vibraci/`; sledovat, zda se cílová URL nemění a zda roste pozice. |
| EXP-005 | Živý od 24. 8. 2026 (`f314b80`, produkce `b849a61`) | `měření hluku tepelného čerpadla` → `/mereni-hluku-tepelneho-cerpadla-vzt/` | 13 zobrazení, 0 kliknutí, pozice 37,0; dotaz s „cena“ 10 zobrazení, 0 kliknutí, pozice 31,2 | Přesná jednotná formulace v title/H1, stručné rozlišení měření a studie, FAQ a jasné podklady pro nabídku zvýší relevanci a kvalifikované poptávky. | GSC po 28/56 dnech: oba dotazy a přesná URL. GA4: vstupy, `form_start` a `generate_lead` s touto landing page jako vstupní stránkou. |
| EXP-006 | Živý od 24. 8. 2026 (`f0bef0f`, produkce `599f7a8`) | `protihluková opatření` → `/poradna/protihlukova-opatreni-pred-merenim-hluku/` | Stránka za 28 dní: 179 zobrazení, 3 kliknutí, CTR 1,7 %, pozice 8,4. Přesný dotaz: 46 zobrazení, 0 kliknutí, pozice 6,3. | Nahradit jediný obecný odkaz „Služby NATURCHEM“ přesným kontextovým odkazem „měření hluku a akustika“ na `/sluzby/mereni-hluku/`; nepřidávat další CTA ani neměnit title/H1, aby se posílila obchodní cesta i tematická vazba bez přehlcení článku. | GSC po 28/56 dnech: přesný dotaz a článek, kliknutí/CTR/pozice; cílová URL služby a případná změna kanibalizace. GA4: posloupnost článek → služba → `generate_lead`. |
| EXP-007 | Živý od 24. 8. 2026 (`4872050`, produkce `599f7a8`) | `/poradna/odborny-posudek-podle-zakona-o-ochrane-ovzdusi-kdy-je-potreba-a-co-musi-obsahovat/` → `/sluzby/odborne-posudky/` | Článek za 28 dní: 46 zobrazení, 3 kliknutí, CTR 6,5 %, pozice 5,8; zároveň 23 zobrazení ve funkcích Googlu s generativní AI. Závěrečná obchodní věta nebyla klikací. | Beze změny odborného textu propojit existující výraz „odborný posudek pro krajský úřad“ s přesnou službou. Návštěvník dostane přímý další krok bez nové CTA nebo prodlužování článku. | GA4 po 28/56 dnech: posloupnost článek → `/sluzby/odborne-posudky/` → `generate_lead`; GSC: článek a cílová služba, jejich zobrazení, kliknutí a pozice. |
| EXP-008 | Živý od 27. 8. 2026 (`e624588`, produkce `9d1f3bc`) | `/poradna/provozni-rad-zdroje-znecistovani-ovzdusi/` → poptávkový formulář pro `Provozní řády` | GSC 27. 7.–23. 8. 2026: 12 kliknutí a 183 zobrazení; GA4 výchozí stav: 4 organické relace, průměrná doba zapojení přibližně 10 s a 0 `generate_lead`. Ve funkcích Googlu s generativní AI měl článek 101 zobrazení. | Po první praktické odpovědi přidat jediný stručný informační box s podklady pro posouzení a odkazem na formulář s předvyplněnou službou. Title, H1 a odborný obsah neměnit; nepřidávat další globální CTA. | GA4 po 28/56 dnech: posloupnost článek → `click_inquiry_cta` → `form_start` → `generate_lead`, včetně `service_interest`. GSC: výkon článku a zobrazení ve funkcích s generativní AI; výsledek nevyvozovat z jednotek návštěv. |
| EXP-009 | Živý od 27. 8. 2026 (`d52ffcf`, produkce `9d1f3bc`) | Produktové stránky PCF → poptávkový formulář | Detail FID měl za 28 dní 67 zobrazení, 2 kliknutí a průměrnou pozici 30,5; původní CTA nepřenášelo konkrétní produkt. | CS/EN/DE CTA zachová kategorii přístroje a lokalizovaný název produktu ve formuláři, aby obchodní poptávka neztratila kontext. | GA4 po 28/56 dnech: produkt → `click_inquiry_cta` → `form_start` → `generate_lead`; ověřit kategorii `pristroj` a název produktu, nehodnotit úspěch podle obecných zahraničních zobrazení. |
| EXP-010 | Živý od 27. 8. 2026 (`9082fbc`, produkce `9d1f3bc`) | `fid detektor` a `detektor fid` | `fid detektor`: 25 zobrazení, 0 kliknutí, pozice 19,0; `detektor fid`: 33 zobrazení, 0 kliknutí, pozice 48,2. | Přesnější český popis kategorie a detailu vysvětluje použití FID pro GC a monitorovací přístroje. | GSC po 28/56 dnech: oba přesné dotazy, obě cílové stránky, kliknutí, CTR a pozice; GA4: vstupní relace a následná poptávková cesta. |
| EXP-011 | Živý od 27. 8. 2026 (`b339a2b`, produkce `9d1f3bc`); produkční CTA ověřeno 29. 8. 2026 | `/poradna/oznameni-zameru-eia-co-to-je-a-kdy-je-potreba/` → poptávkový formulář pro `EIA a oznámení záměru` | GSC 29. 7.–25. 8. 2026: 1 kliknutí, 167 zobrazení, CTR 0,6 % a pozice 5,5. Přesné dotazy `kdy je potřeba eia` a `oznámení záměru eia` měly dohromady 8 zobrazení, 0 kliknutí a pozice 6,3/6,5. GA4 30. 7.–26. 8. 2026: 0 měřených vstupních relací a 0 klíčových událostí. Ve funkcích Googlu s generativní AI měl článek 61 zobrazení. | Za první praktickou odpověď vložit jediný stručný přechod na formulář s předvolenou službou EIA. Title, H1 a odborný výklad neměnit, aby se samostatně měřilo odstranění tření mezi informačním vstupem a poptávkou. | GA4 po 28/56 dnech: `click_inquiry_cta` → `form_start` → `generate_lead` a `service_interest = EIA a oznámení záměru`. GSC: výkon článku a AI zobrazení jako kontrolní metriky, nikoli jako důkaz obchodního výsledku. |
| EXP-012 | Živý od 31. 8. 2026, 11:20 SELČ (`fd26dca`) | `ippc povolení` → `/sluzby/ippc-integrovana-povoleni/` | Nový GSC odečet 31. 8.: 1.–28. 8. = 14 zobrazení, 0 kliknutí, CTR 0 %, pozice 17,4; 4. 7.–28. 8. = 17 zobrazení, 0 kliknutí, pozice 17,6. V obou oknech všechna zobrazení vedou na správnou službu. Historický odečet 29. 8. měl 17 zobrazení / 0 kliknutí / pozici 17,6. | V IPPC článku nahradit jediný obecný odkaz na přehled služeb přesným odkazem na IPPC. Usnadní návaznost článek → služba → předvyplněná poptávka. Kvůli malému vzorku neměnit title, H1 ani odborný výklad. | Po skutečném nasazení zaznamenat datum a porovnat 28/56 dní: GSC přesný dotaz a URL, GA4 cesta do `generate_lead` se službou IPPC. Lokální kontrola odkazu není výsledek SEO. |
| EXP-013 | Živý od 3. 9. 2026, 10:24 SELČ (`397c0c0`) | `autorizované měření emisí` → `/autorizovana-osoba-mereni-emisi/` | GSC 4.–31. 8.: přesný dotaz 2 zobrazení, 0 kliknutí, pozice 49; všechna zobrazení vedou na tuto URL. Stránka celkem 2 kliknutí / 14 zobrazení / CTR 14,3 % / pozice 9,7. | Zachovat cílovou URL, změnit title a H1 na přesný název služby, doplnit ověřitelnou důvěryhodnost, vstupy, proces, FAQ a primární zdroje. Z hlavní služby a tří tematických článků vést přesné interní odkazy. Tím se posílí relevance této stránky bez přepisování obecné `/sluzby/mereni-emisi/`. | GSC po 28/56 dnech, nejdříve 1. 10. / 29. 10. s ohledem na zpoždění dat: přesný dotaz, blízké varianty, cílová URL, zobrazení, CTR a pozice. GA4: vstupy na landing page, přechody do formuláře a skutečně přijaté `generate_lead`. Nízký baseline vyžaduje 56denní okno. |
| EXP-014 | Živý od 3. 9. 2026, 10:24 SELČ (`397c0c0`) | `hluková studie` a komerční varianty → `/sluzby/hlukove-studie/` | GSC 4.–31. 8.: stránka 1 kliknutí / 72 zobrazení / CTR 1,4 % / pozice 10,3. Viditelné dotazy: `hluková studie cena` 5 zobrazení, `hlukové studie` 3 a tři další studijní varianty po 1 zobrazení; všechny bez kliknutí. | Přesný titul a H1 v jednotném čísle vyjasní službu i typické použití pro KHS, stavby a technologie. Meta description a úvod sdělí rozsah a cestu k nabídce bez vymyšlené ceny nebo termínu. Ostatní strukturu a CTA ponechat, aby byl zásah měřitelný. | GSC po 28/56 dnech, nejdříve 1. 10. / 29. 10. s ohledem na zpoždění dat: výkon celé URL a dotazů obsahujících `hlukov` + `studi`, CTR při srovnatelné pozici a přijaté poptávky se službou Hlukové studie. Samotný růst zobrazení není obchodní výsledek. |
| EXP-015 | Lokálně připraven 3. 9. 2026, NENASAZEN | `/poradna/chladova-zatez-na-pracovisti/` → přesná poptávka tepelné a chladové zátěže | GSC 5. 8.–1. 9.: 4 kliknutí / 126 zobrazení. GA4 6. 8.–2. 9.: 6 organických relací, 5 aktivních uživatelů, průměrné zapojení 9 s a 0 atribuovaných klíčových událostí. Specializovaná služba dosud ve formuláři ztrácela přesný kontext a předvolila obecné `Měření pracovního prostředí`. | Beze změny odborného výkladu vložit jediný stručný box po první odpovědi a přidat neveřejnou přesnou předvolbu `Měření tepelné a chladové zátěže`, která se zobrazí jen po příchodu z relevantního CTA. | Po nasazení 28/56 dní: GSC stránka a relevantní dotazy; GA4 `click_inquiry_cta` → `form_start` → `generate_lead` s přesným `service_interest`; obchodní potvrzení podle `lead_id`. |
| TECH-001 | Živý od 24. 8. 2026 (`6962c6b`, produkce `b849a61`) | Jazykový atribut všech HTML dokumentů | Před změnou byl jazyk opravován klientským skriptem | Serverově vykreslený `html lang` odstraní nejednoznačnost pro vyhledávače a asistivní technologie bez zvýšení ISR rozsahu. | Technická kontrola po nasazení: CS/EN/DE `html lang`, canonical, hreflang, 404 `noindex`, počet vygenerovaných stránek a Vercel usage. |
| TECH-002 | Živý od 24. 8. 2026 (`1a4cd30`, produkce `599f7a8`) | Směrování jazyků / Vercel Function CPU | Vercel za 25. 7.–24. 8. 2026: Active CPU 3 h 27 min z 4 h (86,5 %); middleware tvořil 1 h 40 min, tedy 48,4 %. ISR Writes byly současně na 168 564 z 200 000 jednotek (84,3 %). | Přesun českých redirectů a interních locale rewrites z middleware do statických pravidel Next/Vercel zachová veřejné URL a odstraní spuštění middleware funkce při běžném zobrazení stránky. | Po nasazení: CS/EN/DE URL, canonical, hreflang, API a assety; Vercel Active CPU podle typu po 24 h a v klouzavém 30denním okně. Cíl: middleware CPU se nepřičítá k novým požadavkům; celkový pokles nelze vyhlásit, dokud stará data nevypadnou z okna. |
| TECH-003 | Živý od 27. 8. 2026 (`ac9a41e`, produkce `9d1f3bc`) | Kontrast textových odkazů na odborné články na homepage | PageSpeed 27. 8. 2026: přístupnost 97/100 a nevyhovující `.home-editorial-cta`; laboratorní kontrast světlé varianty byl nedostatečný. | Textová CTA používají tmavé varianty stávajících barev s kontrastem 7,24 : 1 až 8,79 : 1, bez změny obsahu nebo rozvržení. | Po nasazení zopakovat PageSpeed mobil/desktop a ověřit odstranění konkrétní kontrastní chyby. |
| TECH-004 | Živý od 27. 8. 2026 (`e74b356`, produkce `9d1f3bc`); 31. 8. ověřeno samostatné 12h okno s 0 zápisy a 0 časovými revalidacemi | Časové ISR / Vercel Hobby Write Units | Vercel okno 28. 7. 17:00–27. 8. 2026: 177 523 z 200 000 ISR Write Units (88,8 %) a přibližně 3 h 13 min ze 4 h Fluid Active CPU. Observability za posledních 12 hodin ukázala dalších 1,4 tis. Write Units a 84 časových revalidací. | Homepage, Poradna, články a sitemap zůstanou mezi deploymenty plně statické. Publish v CMS už vytváří commit a Vercel deployment, takže dnešní článek se zveřejní během buildu bez průběžných ISR zápisů. Budoucí naplánovaný článek vyžaduje v den zveřejnění nový Publish/deployment. | Dále kontrolovat nová oddělená časová okna; výsledek 30. 8. 21:00–31. 8. 09:00 není garance budoucí nulové spotřeby. Staré jednotky budou z klouzavého okna odpadávat postupně, ne na konci měsíce. |
| TECH-005 | Živý od 31. 8. 2026 (`80e8d7d`); mobilní PageSpeed 91–99, medián 95, desktop 100; obchodní vyhodnocení čeká na data | Mobilní načítání homepage a sdílených assetů | PageSpeed 29. 8. 2026: mobilní výkon 87, LCP 3,6 s, CLS 0,013 a TBT 0 ms; desktop výkon 100 a LCP 0,6 s. LCP hero mělo 320 ms zpoždění před načtením, 470 ms načítání a 1 670 ms zpoždění vykreslení; CSS blokovalo vykreslení odhadem 560 ms. GA4 za posledních 28 dní: mobil 38 aktivních uživatelů, průměrné zapojení 42 s a 1 klíčová událost; desktop 139 uživatelů, 2:00 a 3 klíčové události. | Media-specifické AVIF hero obrázky, serverově vykreslený první hero snímek, lazy-load sekundárních obrázků, rozdělení CSS podle rout a serverový náhled referencí sníží objem kritických dat a hydratace bez změny obsahu, URL nebo konverzní cesty. | Opakovaná produkční měření jsou v `POST-RELEASE-2026-08-31.md`; po 28/56 dnech (28. 9. / 26. 10., s ohledem na zpoždění dat) GA4 engagement, `form_start` a `generate_lead` podle zařízení. Jedna mobilní konverze není důkaz zlepšení. |
| TECH-006 | Kód a statický snímek nasazeny 31. 8. 2026 v `fd26dca`; automatika NEAKTIVOVÁNA | Budoucí datum vydání článku / homepage a Poradna | Statické stránky se samy po dosažení data nevystaví; na 2. a 8. 9. jsou v repozitáři naplánované články. | Dvakrát denně porovnat veřejný statický snímek s aktuálním schváleným main a požádat o build jen při nově splatném článku. Bez návštěvnického časového ISR; před prvním zapnutím vyžaduje zvláštní souhlas, správný deploy hook a opt-in proměnnou. | V den vydání ověřit článek, homepage, Poradnu, sitemap a veřejné indexy; sledovat počet deploymentů a Vercel usage. Čas cron ani nepřekročení kvót nelze garantovat. Provozní postup v RELEASE-GROWTH-FOLLOWUPS-2026-08-31.md. |
| TECH-007 | Živý od 31. 8. 2026, 11:20 SELČ (`fd26dca`) | Veřejné indexy článků pro vyhledávání, jazyky a AI | Web a vyhledávání měly 69 českých článků, ale llms-articles.txt a jazyková mapa 71 včetně dvou budoucích URL. Regulární parser krátil víceřádkové titulky a výňatky. | Jeden generátor s plným YAML parserem a stejným pražským datem jako web; pouze aktuálně veřejné články. Zachovat existující URL a úplné titulky. | Technická shoda seznamů CS 69 / EN 56 / DE 56 k 31. 8.; po každém vydání stejný počet a žádné budoucí/draft URL. Dopad na AI citace ani poptávky zatím není prokázán. |
| TECH-008 | Lokálně ověřen 31. 8. 2026, NENASAZEN | Tři pracovní HTML kopie v `/loga-referenci/` | Všechny tři URL vracejí na produkci 200 a zobrazují cizí weby; dohromady 376 848 B. Aplikační kód na ně neodkazuje. Jejich indexace ani dopad na pozice nejsou prokázané. | Přesunout podklady mimo public, zachovat všech 19 log a CMS. Prebuild kontrola odmítne neodsouhlasené HTML ve veřejných assetech. Bez změny obchodního obsahu nebo ISR. | Při schváleném nasazení ověřit 404 původních URL, všechna loga 200, homepage a CMS. Sledovat případné chybné odkazy; nevyhlašovat SEO či rychlostní přínos jen podle odstraněných bajtů. |
| DATA-001 | Živý od 24. 8. 2026 (`e0d93a2`, produkce `b849a61`) | Poptávkový formulář / `generate_lead` | 4 surové události za posledních 28 dní; honeypot vracel záměrně úspěšnou odpověď stejně jako přijatá poptávka | Klient při vyplněném honeypotu neodešle `generate_lead`, takže zablokovaný spam nezvýší počet obchodních konverzí. | Po nasazení průběžně porovnávat počet reálně přijatých poptávek s `generate_lead`; rozdíl musí mít vysvětlitelnou příčinu, například odmítnutý analytický souhlas. |
| DATA-002 | Živý od 24. 8. 2026 (`eddd123`) | Kliknutí do poptávkové cesty | Za 27. 7.–23. 8. 2026 měl široký event `click_cta` 22 událostí od 15 uživatelů, ale zahrnoval také běžné interní odkazy se třídou `button` nebo `section-link-inline`. | Nový event `click_inquiry_cta` se odešle jen pro interní odkazy mířící přímo na `#poptavkovy-formular`; zachová `page_path`, text a URL odkazu a případně `service_interest` nebo `inquiry_category`. Stávající `click_cta` zůstane beze změny pro historickou návaznost. | Od data nasazení sledovat uživatele a relace v posloupnosti `click_inquiry_cta` → `form_start` → `generate_lead`, vždy se souhlasem se statistickými cookies. |
| DATA-003 | Živý od 24. 8. 2026 (`263867b`, produkce `599f7a8`); 1. 9. firma UUID poptávku nezaregistrovala, kvalifikace NEPROBĚHLA | Anonymní identifikace odeslané poptávky | Za 27. 7.–23. 8. 2026 byly zaznamenány 4 události `generate_lead`, ale v měření 0 kvalifikovaných a 0 konvertovaných leadů; skutečná obchodní kvalifikace není ověřená. Interní poptávka a GA4 dosud neměly společný neosobní klíč. | Server po validaci vytvoří náhodné UUID, vloží je do interního e-mailu a vrátí je až po přijetí interního e-mailu Resendem; klient stejné `lead_id` připojí k `generate_lead`. Jméno, e-mail ani telefon se do GA4 neposílají. Přijetí API poskytovatelem ale není důkaz následného doručení do firemní schránky. | Případ z 24.–30. 8. nezapočítávat jako kvalifikovaný lead. V Resend ověřit stav `delivered`, `bounced`, `suppressed`, `failed` nebo `delayed`. Pro další případy je lokálně připraveno krátké ID v předmětu, ID poskytovatele v neosobním serverovém logu a stejné plné ID v potvrzení zákazníkovi; před nasazením znovu ověřit a po něm provést schválený interní test. |
| DATA-004 | Živý od 27. 8. 2026 (`b339a2b`, produkce `9d1f3bc`) | Předvyplněné méně časté služby v poptávkovém formuláři | URL správně předala například `EIA a oznámení záměru` a server by ji přijal ve skrytém poli, ale návštěvník ji mezi zobrazenými volbami neviděl. Stejný problém se týkal například provozních řádů, IPPC, ISPOP nebo školení. | Předvolenou službu, která není v základním stručném seznamu, zobrazit na začátku jako běžnou zaškrtnutou a lokalizovanou volbu. Návštěvník tak vidí zachovaný kontext a může jej před odesláním změnit. | Po nasazení sledovat `service_interest` u `form_start` a `generate_lead`; nevytvářet testovací odeslání. Automatický test a produkční HTML ověřily zachování EIA kontextu. |
| DATA-005 | Živý od 31. 8. 2026, 11:20 SELČ (`fd26dca`) | Dokončení poptávky, přílohy a přesnost `generate_lead` | Přílohy se kontrolovaly až po uploadu; odpověď čekala také na potvrzovací e-mail. Chyběl synchronní zámek dvojkliku a požadavek na `leadId` v klientské podmínce konverze. Bez načteného JS formulář používal výchozí GET; mobilní pole měla 15,2 px. Výskyt ztracených či duplicitních skutečných poptávek není změřen. | Stejná validace souborů před uploadem i na serveru, zachování textu při chybě, zaostření chybějícího kontaktu, mobilní pole 16 px, explicitní POST a pojistka dvojkliku. Úspěch čeká na přijetí interního e-mailu poskytovatelem; zákaznické potvrzení proběhne následně. Konverze vyžaduje serverové `leadId`. | Mockované testy bez e-mailů/GA4 a mobilní kontrola; po nasazení sledovat skutečné chyby API, dokončení formuláře podle zařízení a shodu `lead_id` s přijatými poptávkami. Přijetí poskytovatelem není záruka doručení do schránky ani obchodní kvalifikace. |
| DATA-006 | Kritická produkční závada zjištěna 3. 9. 2026, NENAPRAVENO | Skutečné doručení interního oznámení z formuláře | Resend suppression detail: `naturchem@naturchem.cz`, původ `Complaint`, od 1. 9. 2026 19:23. Novější interní zprávy mají stav `Suppressed`, zatímco potvrzení odesílatelům mohou být `Delivered`. Za 20. 8.–3. 9. Resend eviduje 46 e-mailů, 0 bounce a 1 complaint (2,17 %, riziková úroveň). | Nejdříve potvrdit příjemce a příčinu complaintu; potom odstranit suppression, přidat ověřený záložní firemní příjem, udělat jeden schválený end-to-end test a zavést nízkotřecí bot ochranu. `generate_lead` nesmí být obchodně započten jen podle přijetí API. | Primární důkaz je `Delivered` v Resendu plus skutečné přijetí v firemní schránce a následná kvalifikace podle `lead_id`. Podklad: `AUDIT-RESEND-SUPPRESSION-2026-09-03.md`. |
| DATA-007 | Turnstile kód živý od 4. 9. v `91ed8dc`, produkční ochrana NEAKTIVNÍ; doplňková pojistka lokálně připravena | Automatický spam a potvrzovací e-maily | Produkce nemá Turnstile klíče. Kontrola Resendu 4. 9. potvrdila pokračující automatické odesílání: interní zprávy pro hlavního příjemce jsou `Suppressed`, zatímco potvrzení odesílatelům jsou `Delivered`. | Aktivovat Turnstile pro `naturchem.cz` a `www.naturchem.cz`. Doplňkově posílat zdvořilostní potvrzení pouze po úspěšném ověření a interní kopie odesílat každému příjemci nezávisle, aby suppression jedné adresy nezablokoval záložní. | Po aktivaci: jeden schválený test; interní oznámení musí být `Delivered` a skutečně přijaté u hlavního i záložního příjemce. Dále sledovat suppression/complaint a potvrzení neposílat u odmítnutých či neověřených podání. |

## Pravidla vyhodnocení

1. Zapsat přesný produkční commit a datum nasazení.
2. V GSC filtrovat zároveň dotaz i cílovou stránku; samotný souhrn webu nestačí.
3. Porovnat stejné délky období a zaznamenat i změnu průměrné pozice, aby CTR nebylo vytržené z kontextu.
4. V GA4 oddělit surový `generate_lead` od atribuovaných klíčových událostí podle zdroje.
5. U nízkého objemu nevyvozovat závěr z jednotek zobrazení nebo jedné konverze; prodloužit okno na 56 dní.
6. Každý další zásah do stejné stránky založit jako nový experiment, aby zůstal dohledatelný důvod změny.

## Stránky chráněné podle konverzních dat

Kontrola GSC a GA4 odečtená 29. 8. 2026 za posledních 28 dní:

- `/sluzby/pracovni-prostredi/`: GSC 7 kliknutí / 75 zobrazení, CTR 9,3 % a pozice 3,6; GA4 5 organických vstupních relací a 1 atribuovaná klíčová událost. Dotazy s kliknutími jsou kvůli nízkému objemu v GSC anonymizované. Title, H1 ani hlavní CTA nyní neměnit; stránku použít jako srovnávací příklad přesné služby.
- `/sluzby/mereni-emisi/`: GSC 1 kliknutí / 46 zobrazení, CTR 2,2 % a pozice 3,8; jediný viditelný klik pocházel ze značkového dotazu `naturchem`. GA4 eviduje 1 organickou vstupní relaci a 1 atribuovanou klíčovou událost. Vzorek je příliš malý pro zásah nebo závěr o obecných neznačkových dotazech.
- homepage `/`: GSC 25 kliknutí / 175 zobrazení, CTR 14,3 % a pozice 8,5; dotaz `naturchem` přinesl 19 kliknutí z 26 zobrazení. GA4 připisuje organické homepage 1 klíčovou událost. Homepage zůstává během vyhodnocování EXP-001 a před nasazením TECH-005 bez další obsahové změny.

Tyto hodnoty neprokazují příčinný vliv konkrétního textu nebo rozvržení na poptávku. Slouží jako ochranný baseline, aby další experiment nepoškodil stránky, které už přivedly měřenou organickou klíčovou událost.

## Nejbližší termíny kontroly

- 6. 9. 2026: pouze technická a konverzní kontrola homepage po 14 dnech; bez dalšího redesignu, pokud není zjištěna chyba.
- 20. 9. 2026: první plné 28denní vyhodnocení EXP-001 a EXP-002.
- 21. 9. 2026: první 28denní vyhodnocení EXP-005.
- 19. 10. 2026: 56denní vyhodnocení EXP-005 při nízkém objemu dat.
- 21. 9. 2026: první 28denní kontrola EXP-003 a EXP-004.
- 19. 10. 2026: 56denní vyhodnocení EXP-003 a EXP-004 při nízkém objemu dat.
- 26. 9. 2026: kontrolní GSC a GA4 snímek chráněných stránek. EXP-012 byl nasazen 31. 8. v `fd26dca`; jeho 28/56denní vyhodnocení připadá na 28. 9. / 26. 10. s ohledem na zpoždění dat.
- 28. 9. 2026: první 28denní vyhodnocení TECH-005; při nízkém objemu 26. 10. 2026. Respektovat zpoždění GA4/GSC.
- 2. a 8. 9. 2026: v aktuálním obsahu jsou naplánované články. Statická architektura vyžaduje nasazení v den publikace nebo později; bez zvláštního schválení neprovádět automatický deployment. Detail názvů a URL je v `POST-RELEASE-2026-08-31.md`.

## Záznam produkční kontroly

- 4. 9. 2026, produkce `91ed8dc`: nová homepage je živá a Vercel deployment je `Ready`. Před releasem prošel `npm run verify`; produkční kontrola ověřila desktop, mobil, kontaktní stránku i count-up statistiky. Jde o nový konverzní experiment homepage, proto další obsahový redesign od tohoto data neprovádět bez chyby nebo vyhodnocení.
- 4. 9. 2026, GSC baseline před releasem: 6. 8.–2. 9. = 144 kliknutí, 5,68 tis. zobrazení, CTR 2,5 % a průměrná pozice 10,1. Homepage měla 21 kliknutí / 144 zobrazení / CTR 14,6 % / pozici 7,9. Data končí před releasem a nemohou dokazovat jeho přínos.
- 4. 9. 2026, GA4 baseline: 7. 8.–3. 9. = 316 relací, 204 relací se zapojením a 4 atribuované klíčové události. Tři jsou z Organic Search (homepage, `/sluzby/mereni-emisi/`, `/sluzby/pracovni-prostredi/`) a jedna z Direct na homepage. Surový report `generate_lead` obsahuje 5 událostí od 5 uživatelů; bez shody s přijatou zprávou nejde o ověřené obchodní poptávky.
- 4. 9. 2026, doručení: suppression `naturchem@naturchem.cz` je stále aktivní a produkční Turnstile klíče nejsou nastavené. Nové zjevně automatické formuláře nadále vytvářejí potlačené interní zprávy a doručená potvrzení odesílatelům. Prioritou před dalším SEO releasem je obnovit bezpečnou a ověřitelnou doručovací cestu.

- 3. 9. 2026, produkce `397c0c0`: EXP-013 a EXP-014 jsou živé na `www.naturchem.cz`. Produkční build ve Vercelu je Ready a má přiřazené produkční domény. Veřejná kontrola ověřila nový emisní title/H1, canonical, FAQ schema a primární zdroje; hlukový title/H1; nový článek `/poradna/priprava-na-mereni-emisi/` a jeho přítomnost v sitemap. Produkční smoke prošel 501 adres ze sitemap a 213 dalších interních odkazů bez chyby; routing smoke prošel canonicaly, hreflang, přesměrování, assety, 404/noindex a validační odpověď kontaktního API. Rollback základ je `1b398ce`.
- 3. 9. 2026, GSC: aktuální 28denní okno 5. 8.–1. 9. má 144 kliknutí, 5 672 zobrazení, CTR 2,5 % a průměrnou pozici 10,2. Dotaz `měření hluku české budějovice` má 56 zobrazení a 0 kliknutí; dnešní změny v tomto okně ještě nejsou. Aktuální sitemap se 501 URL byla znovu úspěšně odeslána 3. 9.; GSC před novým zpracováním stále ukazovalo poslední čtení 1. 9. a 498 objevených stránek. Nový článek byl při kontrole Googlu dosud neznámý, což je výchozí indexační stav, nikoli chyba živé stránky.
- 3. 9. 2026, indexace: přehled GSC aktualizovaný 28. 8. ukazuje 506 indexovaných a 126 neindexovaných adres. Osm 404 příkladů je totožných s auditem z 31. 8.; šest dnes vede přes redirect na 200 a dvě technické adresy mají oprávněnou 404, proto se nespouští hromadné „Ověřit opravu“. Z 12 `Procházeno – momentálně neindexováno` nejsou aktuální české obchodní HTML stránky: jde o PDF/obrázky/LLM soubor/font a dvě nekanonické jazykové cesty. Šest `Objeveno – momentálně neindexováno` tvoří dva české články a čtyři jazykové varianty; sledovat po novém zpracování sitemap, bez změny IPPC článku během EXP-012.
- 3. 9. 2026, GA4: za 27. 8.–2. 9. jsou 2 události `form_start` od 2 uživatelů a 1 `generate_lead` od 1 uživatele. Jde o již známé ID poptávky na měření hluku, které firma 1. 9. nepotvrdila ve schránce; v tomto okně je proto 0 ověřených kvalifikovaných leadů. Nová dohledatelnost nasazená 3. 9. se použije až na další skutečné odeslání; bez něj nelze doručení ověřit.
- 3. 9. 2026 večer, srovnatelný 28denní snímek: GSC 5. 8.–1. 9. = 144 kliknutí, 5,67 tis. zobrazení, CTR 2,5 % a pozice 10,2. GA4 6. 8.–2. 9. = 310 relací, 167 aktivních uživatelů, 8 `form_start` od 7 uživatelů, 5 surových `generate_lead` a 4 atribuované klíčové události ve vstupním reportu. Surové leady jsou po jednom ve službách `(not set)`, `Kolaudační měření`, `Měření hluku a akustika`, `mereni` a `nevim`; atribuované vstupy jsou homepage direct, homepage `email.seznam.cz / referral`, `/sluzby/pracovni-prostredi` z Google organic a `/sluzby/mereni-emisi` z Google organic. Pouze hlukový případ byl firmou výslovně nepotvrzen; ostatní nelze bez shody s přijatými e-maily označit za skutečné ani kvalifikované poptávky. Výsledkem je 0 v tomto projektu ověřených kvalifikovaných leadů, nikoli tvrzení, že firma žádné poptávky neobdržela.

- 1. 9. 2026, DATA-003: firma potvrdila, že poptávku s UUID `4994eef1-4e79-4717-9b6b-40bdb2a2bdc7` na měření hluku nezaregistrovala. Nejde proto o kvalifikovanou poptávku ani získanou zakázku. Audit verze nasazené v rozhodném období potvrzuje, že `generate_lead` vznikl až po přijetí interního e-mailu Resend API bez okamžité chyby; následné doručení do cílového poštovního serveru tím prokázáno není. Historický runtime log už Vercel Hobby nezobrazil a účet Resend nebyl přihlášen. Lokálně, bez deploymentu, je připravena lepší neosobní dohledatelnost dalšího případu.
- 31. 8. 2026, 17:16 SELČ: GA4 pro 24.–30. 8. s metrikou pouze `generate_lead` ukazuje 1 atribuovanou konverzi z řádku `/sluzby/pracovni-prostredi` + `google / organic` (1 relace). Surový počet za stejné období je také 1. Přímé párování přes UUID filtr nebylo dokončeno; přijetí a kvalifikace čekají na firmu. Nejde o důkaz příčinného přínosu experimentu. Podklad v AUDIT-ASSETS-A-POPTAVKY-2026-08-31.md; stránku nadále chránit před souběžným přepisováním.
- 31. 8. 2026 odpoledne: DATA-003 má potvrzené první skutečně naplněné UUID v GA4 (24.–30. 8.: 1 událost, služba Měření hluku a akustika). Párování e-mailu a kvalifikace čekají na firemní potvrzení. TECH-008 lokálně archivuje tři veřejně dostupné kopie cizích HTML webů mimo public a přidává prebuild kontrolu. Tento nový balík není nasazen. Důkazy a stav: [AUDIT-ASSETS-A-POPTAVKY-2026-08-31.md](AUDIT-ASSETS-A-POPTAVKY-2026-08-31.md).
- 31. 8. 2026, produkce `80e8d7d`: TECH-005 je nasazen. Tři mobilní PageSpeed běhy 99 / 95 / 91, medián 95 a LCP 2,9 s; desktop třikrát 100. Jde o laboratorní zlepšení, ne zatím obchodní či SEO výsledek.
- 31. 8. 2026, TECH-004: Observability pro 30. 8. 21:00–31. 8. 09:00 ukázala 0 ISR Write Units a 0 časových revalidací. Otevřená 12hodinová kontrola z tabulky výše je tím provedena. Klouzavý součet zůstává 178 107 / 200 000; nulový budoucí růst ani všechny kvóty nelze garantovat.
- 31. 8. 2026: nová provozní priorita – Hobby je podle ověřených podmínek Vercelu osobní/nekomerční plán, zatímco NATURCHEM web získává obchodní poptávky. Rozhodnutí o Pro nebo vhodném alternativním hostingu čeká na uživatele; žádná placená změna nebyla provedena.
- 31. 8. 2026: GA4 za 3.–30. 8. stále 5 surových a 4 atribuované `generate_lead`; atribuované vstupy homepage 2, pracovní prostředí 1, emise 1. Stránky chránit před dalším souběžným přepisováním. Nový snímek a odkazy na zdroje: [POST-RELEASE-2026-08-31.md](POST-RELEASE-2026-08-31.md).
- 31. 8. 2026, DATA-001 / DATA-003: dvě cílená hledání srpnových oznámení formuláře v připojeném Gmailu, druhé včetně spamu a koše, nevrátila žádnou odpovídající zprávu. Není to důkaz nulových poptávek ani nedoručování: cílová firemní schránka nebyla ověřena. K párování chybí přístup k relevantním oznámením nebo anonymizovaný přehled `datum, lead_id, služba, obchodní stav`. Bez osobních údajů v repozitáři; žádné odeslání, označení ani změna e-mailu neproběhly.
- 24. 8. 2026, produkce `b849a61`: nová landing page EXP-005 vrací HTTP 200 a zobrazuje správný H1.
- 24. 8. 2026, TECH-001: živé CS, EN a DE stránky vracejí serverový atribut `html lang` jako `cs`, `en` a `de`.
- 24. 8. 2026: produkční homepage zobrazuje aktuální článek z 24. 8. 2026; před nasazením prošlo 498 URL sitemap a 139 dalších interních odkazů bez chyby.
- 26. 8. 2026: vzdálená větev `main` stále ukazuje na produkční commit `599f7a8`; opakovaný produkční smoke test ověřil 498 URL sitemap a 139 dalších interních odkazů bez chyby, včetně canonical, hreflang, jazykového směrování, assetů, 404 a validační odpovědi kontaktního API bez odeslání formuláře.
- 26. 8. 2026: v GA4 byla zaregistrovaná eventová vlastní dimenze `lead_id`; čeká se na první skutečnou poptávku pro ověření shody s interním e-mailem.
- 26. 8. 2026: kontrolní GSC snímek končí 23. 8. 2026, a proto ještě nemůže vyhodnotit produkční změny z 24. 8. 2026.
- DATA-001 se ověřuje porovnáním skutečných přijatých poptávek a GA4; produkční formulář nebyl při technické kontrole odeslán, aby nevznikla falešná obchodní konverze.

## Příležitosti z GSC auditu 24. 8. 2026

| Priorita | Dotaz / stránka | Důkaz za 28 dní | Rozhodnutí |
|---|---|---|---|
| 1 | `měření hluku české budějovice` | 50 zobrazení, 0 kliknutí, pozice 8,8. Homepage získala 35 zobrazení na pozici 10,3; přesná landing page 13 zobrazení na pozici 7,1. | Jde o kanibalizaci s lepším výkonem přesné landing page. Homepage během EXP-001 neměnit; znovu vyhodnotit 6. a 20. 9. 2026 a následně rozhodnout o přesnějším interním propojení. |
| 2 | `/poradna/protihlukova-opatreni-pred-merenim-hluku/` | Stránka 179 zobrazení, 3 kliknutí, CTR 1,7 %, pozice 8,4. Přesný dotaz `protihluková opatření`: 46 zobrazení, 0 kliknutí, pozice 6,3. | Připravit samostatný experiment s přesným odkazem na `/sluzby/mereni-hluku/`; neměnit současně titulek článku, aby šel vyhodnotit přenos na službu. |
| 3 | EXP-003, studie tepelného čerpadla | `/provozy-a-technologie/tepelna-cerpadla-vzt/`: 46 zobrazení, 0 kliknutí, pozice 11,5. Přesný dotaz má 15 zobrazení na pozici 14,1. | Připravenou úpravu title/H1 ponechat jako samostatný experiment odlišující studii před instalací od měření skutečného provozu. |
| 4 | EXP-004, `měření vibrací` | 43 zobrazení, 0 kliknutí, pozice 44,7; všechna zobrazení vedou na `/sluzby/mereni-vibraci/`. | Přesný interní odkaz z odborného článku je vhodný; cílová URL je stabilní a nedochází ke kanibalizaci. |

## GEO baseline v GSC — funkce s generativní AI

- Období 26. 7.–22. 8. 2026: **1 102 zobrazení** ve funkcích s generativní AI ve Vyhledávání Google. Přehled je v beta verzi a ukazuje pouze zobrazení, nikoli dotazy, kliknutí nebo poptávky; tato hodnota proto není obchodní konverze.
- Nejviditelnější české odborné vstupy: `/poradna/provozni-rad-zdroje-znecistovani-ovzdusi/` (100 zobrazení), `/poradna/emise-vs-imise-proc-provozovatel-resi-oboji/` (59), `/poradna/oznameni-zameru-eia-co-to-je-a-kdy-je-potreba/` (51) a `/poradna/jednotne-environmentalni-stanovisko-podklady-rychlejsi-rizeni/` (35).
- Kontrolní období 27. 7.–23. 8. 2026: **1 104 zobrazení**. Nejsilnějším českým odborným vstupem zůstává článek o provozním řádu (101), následovaný články `emise vs. imise` (62), oznámení záměru EIA (53) a JES (33). Přírůstky jsou příliš malé pro závěr o trendu a období stále předchází změnám z 24. 8. 2026.
- Z komerčních stránek měly nejvyšší viditelnost `/en/sluzby/hlukove-studie/` (30), česká homepage (14), `/mereni-prasnosti/` (14), `/sluzby/pracovni-prostredi/` (13), `/sluzby/akusticke-posudky/` (12) a `/sluzby/hlukove-studie/` (12).
- Pracovní hypotéza: odborné články jsou hlavním vstupem do AI výsledků. Zachovat jejich odbornou přesnost a přidávat pouze tematicky přesné přechody na související služby; úspěch vyhodnocovat až společně s následnými návštěvami a `generate_lead`, ne podle samotných AI zobrazení.
- Další srovnatelná 28denní kontrola: 21. 9. 2026. Sledovat celková zobrazení, podíl obchodně relevantních českých stránek a návazné konverzní cesty v GA4.

Další technické poznatky:

- GSC stále vykazuje starou URL `http://www.naturchem.cz/` (213 zobrazení a 2 kliknutí), ale živá URL se aktuálně přesměruje na `https://www.naturchem.cz/` a výsledná stránka má správný canonical. Sledovat pokles staré varianty, nyní bez zásahu do kódu.
- Mobilní zařízení měla 13 kliknutí z 1 220 zobrazení, CTR 1,1 % a pozici 8,3; počítače 112 kliknutí z 4 151 zobrazení, CTR 2,7 % a pozici 11,4. Mobilní dotazy jsou však z velké části informační a vícejazyčné, takže samotný rozdíl neprokazuje problém mobilního rozhraní.

## Monitoring 28. 9. 2026 — baseline před vyhodnocením nových služeb

- Kompletní srovnání 29. 8.–25. 9. vs. 1.–28. 8.: GSC 218 vs. 146 kliknutí, AI zobrazení 2 189 vs. 1 251, ale GA4 `generate_lead` 5 vs. 5 a `form_start` 6 vs. 8. Nejde o potvrzené kvalifikované poptávky; Resend vyžaduje nové přihlášení.
- Produkční redesign služeb `83793e1` z 27. 9. se v těchto datech ještě neprojevuje. Zachovat stabilní variantu, nepřidávat souběžný konverzní experiment a nepřisuzovat mu předchozí růst.
- Aktuální Vercel ISR Reads 77,9 % limitu, Writes 0; limity nepřekročeny, budoucí nepřekročení nelze garantovat.
- Podrobná evidence, indexace, interpretace a omezení: [MONITORING-2026-09-28.md](MONITORING-2026-09-28.md).

## Lokální implementace auditu 2.–3. 10. 2026

- Pouze lokální větev `codex/audit-quality-2026-10-02` na ověřeném produkčním základu `83793e1`; bez nasazení a bez změny definice primární konverze.
- Opravy ilustrací, kompaktní katalog/poradna, nenápadný chat a měření výběru služby. Jeden návrh SEO description hlukových studií: baseline 1 kliknutí / 172 zobrazení, pozice 10,7; komerční dotaz „hluková studie cena“ 23 zobrazení / 0 kliknutí / pozice 15,2.
- Nejde o prokázaný růst poptávek ani o spuštění dalšího produkčního experimentu. Doručení čeká na správný Resend účet a kvalifikaci firmou, usage na přihlášení Vercel.
- Úplné hypotézy, změny, ochrana Cursoru, ověřovací podklady a rollback: [IMPLEMENTACE-AUDIT-2026-10-02.md](IMPLEMENTACE-AUDIT-2026-10-02.md).

## Lokální B2B dopracování 3. 10. 2026

- Na výslovný požadavek uživatele doplněno rozcestí pro podniky/EHS/BOZP, externí ekology/environmentální firmy a projektové či veřejné zadavatele. Zachovány tři původní komerční cesty a úvodní LCP.
- Kratší titulky pouze na homepage kartách, úsporné mobilní články a unikátní ilustrace bezpečnostních listů. Bez nových neověřených obchodních slibů a bez nasazení.
- Měření `select_audience` a homepage `select_service` je mezikrok, nikoli hotová poptávka. Efekt ověřit po schválení a dostatečných post-change datech; neprohlašovat už nyní lepší SEO či více klientů.
- Podklad, hypotéza, assety, prompt, ochrana původních změn a ověření: [B2B-PREZENTACE-2026-10-03.md](B2B-PREZENTACE-2026-10-03.md).

## Lokální UX dopracování 3. 10. 2026

Aktuální návrh homepage a formuláře je popsán v [UX-POLISH-2026-10-03.md](UX-POLISH-2026-10-03.md). Nahrazuje velký B2B panel kompaktními neklikacími rolemi a jedním kontextovým partnerským proklikem. Bez spuštění produkčního experimentu; `select_audience` nyní náleží pouze skutečnému partnerskému odkazu. Předchozí tři klikací role nejsou stejnou měřicí sadou.

## Lokální autentické fotografie 4. 10. 2026

Na výslovné zadání uživatele zapojeno osm vybraných fotografií do homepage, šesti měřicích služeb a přístrojového vybavení. Zachovány kompaktní struktura, SVG studií/EIA, kontaktní cesta a SEO. Opraveno i sdílené hero přiřazení kolaudace a nové haly. Hypotéza je vyšší důvěra B2B zadavatelů, nikoli již změřený růst poptávek nebo rankingů. Pouze lokální návrh, bez nového produkčního experimentu. Rozsah, zdroje, omezení rozlišení, skutečné obrazové rozpočty, ověření a podmínky nasazení: [AUTENTICKE-FOTOGRAFIE-2026-10-04.md](AUTENTICKE-FOTOGRAFIE-2026-10-04.md).

## TECH-009 — ochrana Vercel kvót 4. 10. 2026

- Baseline Vercel: ISR Reads 1 093 696 / 1 000 000, Fast Origin Transfer 8,61 / 10 GB, ISR Writes 0. Předchozí 12hodinové okno obsahovalo zhruba 10 tisíc požadavků Meta-ExternalAgent. Historický součet není průběžná rychlost spotřeby.
- Cílený WAF zákaz Meta-ExternalAgent byl aktivován již v předchozím kroku; běžní návštěvníci a důležití vyhledávací/AI roboti zůstávají povoleni. Tento krok nemá nový deployment aplikace.
- Do společného lokálního návrhu přeneseny odpovídající robots pravidlo, externí cachovatelné CSS, ochrana statického publikování a omezené vedlejší přednačítání. Bez globálního zákazu AI a bez placeného upgradu.
- Hypotéza: pokles zbytečných bot požadavků a opakovaného origin transferu. Efekt ověřit ve stejně dlouhých 12/24hodinových oknech; nelze garantovat nepřekročení kvót ani vynulování klouzavého součtu.
- Evidence a omezení: [RYCHLOST-VERCEL-2026-10-04.md](RYCHLOST-VERCEL-2026-10-04.md).

## TECH-010 — lokální rychlost bez odstranění obchodních vstupů 4. 10. 2026

- Pouze lokální implementace v již rozpracovaném fotografickém/B2B návrhu. Žádný commit, push nebo produkční deployment; nezasahuje do definice primární konverze.
- Měřený baseline stejného lokálního návrhu: homepage HTML 508 569 → 133 446 B, poradna 663 506 → 128 307 B, FAQ 663 126 → 250 510 B. Jde o objem HTML, nikoli o procento zrychlení celé stránky nebo důkaz vyšších konverzí.
- Poradna má nejvýše 12 karet na stránku, úplné hledání a filtrování se načítá až při použití. Všech 187 publikovaných článků je dostupných bez JavaScriptu; 14 nových statických stránkovaných přehledů, žádná původní obsahová URL odstraněna.
- Statické responzivní AVIF/WebP, sdílené varianty, menší sémantická kopie FAQ a odlehčení společných stylů. Osm schválených autentických fotografií zachováno. Cena za předpřipravené varianty: přibližně +24,7 MB veřejných souborů, nikoli menší Deployment Storage.
- Ověření: kompletní verify/build, 750 lokálních kontrol URL/odkazů a routing smoke bez chyby, skutečná mobilní cesta CTA → formulář a desktopové stránkování/filtrování. Žádné odeslání reálné/testovací poptávky.
- Hypotéza: méně přenosu a práce při první návštěvě, nižší odchody a vyšší dokončení relevantních poptávek. Po schváleném nasazení měřit tři mobilní PageSpeed běhy a stejně dlouhá 28denní GA4/GSC období včetně skutečně přijatých kvalifikovaných leadů; při malém vzorku 56 dní.
- Podrobný rozsah, kompromisy, ověření a společný rollback: [RYCHLOST-VERCEL-2026-10-04.md](RYCHLOST-VERCEL-2026-10-04.md).

## TECH-011 — lokální výkon homepage 5. 10. 2026

- Uživatelem dodaný aktuální PageSpeed: mobil 87 (LCP 3,6 s), desktop 89 (TBT 260 ms). Žádné dostatečné CrUX údaje; nejde o prokázaný výsledek u všech návštěvníků.
- Izolovaná větev `codex/performance-2026-10-05-release` na produkčním základu `8ef44bd`; původní Cursor změny zachovány. Uživatel 5. 10. 2026 výslovně schválil nasazení. Úspěšné vydání a následná měření se potvrzují samostatným záznamem, nikoli tímto schválením.
- Homepage CSS ve stejném lokálním měření gzip 33 769 → 14 206 B (-57,9 %). HTML a styly kontaktu/služeb se nezvětšují; celkový součet JS se prakticky nezměnil. Úspornější animace statistik, měření hlavičky, variabilní font a omezení prefetch/widget práce. Obsah, URL, fotografie, konverzní definice a ochrana Vercel kvót zachovány.
- Hypotéza: menší čekání na první vykreslení a méně práce CPU usnadní dokončení kvalifikovaných poptávek. Nejde o naměřené vyšší skóre, SEO nebo konverze; existující obsahové experimenty se nemění.
- Verify/build a 750 URL/odkazových kontrol prošly; mobilní CTA → předvyplněný formulář, desktopové i mobilní menu a chat/WhatsApp ověřeny bez odeslání poptávky. Po schválení nasazení 3+3 PageSpeed běhy, následně stejná 28/56denní období GA4 s potvrzenými leady.
- Podklady, přesné rozpočty, omezení a rollback: [PERFORMANCE-2026-10-05.md](PERFORMANCE-2026-10-05.md).

## TECH-012 — lokální mobilní vykreslování 5. 10. 2026

- Nový report uživatele: mobil 64, TBT 1 500 ms, LCP 2,752 s. Kontrolní běh **stejného produkčního commitu f004d29 před novým nasazením**: mobil 96 / TBT 26 ms, desktop 100. Pozorováno velké kolísání CPU; 96 není výsledkem nové opravy a 100 na mobilu není potvrzeno.
- Větev `codex/mobile-performance-2026-10-05`: nativní serverové odkazy místo 38 homepage Next Link instancí a běžných odkazů patičky, odložený layout/paint pouze spodních homepage sekcí a lokální containment statistik. Zachována celá prezentace, fotografie, obchodní cesty, SEO, consent a definice `generate_lead`.
- Hypotéza: méně počáteční práce CPU a lepší rezerva na slabších telefonech, následně snazší dokončení kvalifikovaných poptávek. Žádný spuštěný produkční konverzní experiment ani prokázaný růst. Přenos JS se prakticky nezměnil; neprohlašovat tuto změnu za velké zmenšení JS.
- Verify/build, 750 kontrol URL/odkazů a routing smoke prošly; mobilní menu a skutečná cesta karta → služba → předvyplněná poptávka i desktop mega menu ověřeny bez odeslání. Uživatel 5. 10. 2026 výslovně schválil commit, push do main v `Ikaros277/naturchem-web` a jeden Vercel deployment; úspěšné vydání a další měření se potvrzují samostatně. Výchozí reporty, skutečné rozpočty, kompromisy, testy a rollback: [PERFORMANCE-MOBILE-2026-10-05.md](PERFORMANCE-MOBILE-2026-10-05.md).
- První pokus `0d37887` byl pushnut do main, ale Vercel `4n33qpW4Uvtmiuku2hnyFVWgqNoD` skončil chybou nového HTML guardu. Produkční consent bootstrap přidává 2 975 B proti lokálnímu sestavení bez analytického nastavení; skutečný nový produkční HTML objem 136 104 B je menší než předchozích 136 858 B. Před opakovaným pokusem ostrý web stále potvrzuje `f004d29`, změna TECH-012 není nasazena a nemá post-release skóre. Oprava pouze testovacího limitu rozlišuje obě naměřené varianty, neodstraňuje consent ani analytiku. Uživatel následně výslovně schválil push opravy testu do main a jeden další produkční deployment; úspěch se musí ověřit samostatně.

## Lokální SEO mikroklimatu a vibrací 6. 10. 2026

Na výslovné zadání uživatele připraven samostatný návrh na `codex/seo-services-evidence-2026-10-06` ze základu `ea31548`, shodného s ověřeným aktuálním GitHub main. Přesnější české title/H1 a FAQ, relevantní propojení poradny, přesný kontext ve formuláři a nový skutečný snímek ruční brusky. Bez nových URL, přepisování homepage, změn ISR nebo neověřených referencí. Zatím lokální; není spuštěn nový produkční experiment ani doložen rankingový/obchodní přínos.

EXP-004 má dosud plánované 56denní okno do 19. 10.; před případným schváleným nasazením zaznamenat jeho vyhodnocení nebo přechod do nové fáze. Jeho stávající odkaz v článku je zachován. EXP-013/014 a další služby nejsou obsahově měněny. Firemní evidence zakázek čeká na poskytnutí umístění a přístupu; žádné soukromé zdrojové údaje nejsou veřejně publikovány.

Baseline, hypotézy, fotografie, ochrany a podmínky ověření: [SEO-SLUZBY-DOLOZENI-2026-10-06.md](SEO-SLUZBY-DOLOZENI-2026-10-06.md).

## Kontrola po nasazení

Společný lokální balík audit/B2B/UX/fotografie a TECH-009/TECH-010 uživatel výslovně schválil k produkčnímu vydání 4. 10. 2026. Přednasazovací ověření, tehdejší main, kvóty, ochrana Cursoru a rollback: [RELEASE-PRIPRAVA-2026-10-04.md](RELEASE-PRIPRAVA-2026-10-04.md). Přesný nový commit a úspěšné živé nasazení se potvrzují samostatně po stavu Ready, nikoli tímto schválením.

- Úspěšný produkční build a známý rollback commit.
- HTTP 200 na změněných URL; canonical a hreflang odpovídají produkční doméně.
- Formulář odešle poptávku a `generate_lead` vznikne až po úspěšném přijetí serverem.
- GSC nemá nový indexační problém a sitemap zůstává dostupná.
- Vercel usage a ISR zápisy zůstávají v bezpečné rezervě tarifu.

## Dotazový audit 7. 10. 2026 — bez nového zásahu

GSC úplná česká 28denní období 7. 9.–4. 10. vs. 10. 8.–6. 9.: 199 vs. 136 kliknutí, 5 325 vs. 3 847 zobrazení, Google AI odkazy 2 026 vs. 1 196. Po dvou ručně vyřešených CAPTCHA dokončeno všech 93 plánovaných dotazů: 45 s NATURCHEMem mezi hlavními výsledky první stránky, 48 bez nalezeného našeho hlavního výsledku, ve 22 z 29 skupin alespoň jedna varianta. Nejnovější skutečně ověřené stavy, konkrétní indexační mezery a ochrana EXP-004/013/014: [GOOGLE-AUDIT-2026-10-07.md](GOOGLE-AUDIT-2026-10-07.md). Nejde o národní/mobilní pořadí ani tržně vážené skóre. Růst viditelnosti není doložený růst kvalifikovaných poptávek. Žádný obsahový experiment ani nasazení tímto auditem spuštěno nebylo.

## Lokální implementace 19 slabších oblastí 7. 10. 2026

Na následné výslovné zadání uživatele připraveny změny všech 19 slabších dotazových skupin v dosavadní izolované větvi. Nabídka SDS, úplného servisu IPPC/povolení/ISPOP a GHG bez akreditovaného EU ETS ověření vychází z dnešních přímých potvrzení uživatele. Šest ověřených anonymních realizací, konkrétní FAQ, interní odkazy, kontext poptávky a opravená breadcrumb struktura; žádné nové URL ani tvrzení o již dosaženém SEO přínosu.

GitHub main dnes ověřen jako ea31548. Verify/build, rychlostní rozpočty, 758 lokálních URL/odkazových kontrol, routing a 29 cílových SEO kontrol prošly. Desktop/mobil a CTA → předvyplnění zkontrolovány bez odeslání poptávky. Soukromé protokoly a klientská identita nejsou v repozitáři; produkce ani Cursor checkout nejsou změněny.

EXP-004/013/014 zůstávají produkčně nedotčeny; nový obsah pro jejich stránky je pouze připravená další fáze a před vydáním potřebuje vyhodnocení/přefázování. Celý baseline, hypotézy, skutečné změny, limity doložení, ověření, podmínky schválení a rollback: [SEO-SLUZBY-IMPLEMENTACE-2026-10-07.md](SEO-SLUZBY-IMPLEMENTACE-2026-10-07.md).

## Hlubší archivní doložení 7. 10. 2026 — další lokální fáze

Na výslovné zadání vlastníka rozšířen průzkum interní evidence a doplněno 11 dalších anonymních ukázek podložených konkrétními výstupy. IPPC, ISPOP, bezpečnostní listy, chemické poradenství, EIA, GHG data, provozní řády a diisokyanáty. Celkem 19 službových poznámek praxe; v českých referencích 24 karet, z toho 11 nově doložených případů sdílených se službami. Bez nových URL, bez změny homepage/ISR a bez zveřejnění klientských dokumentů. GHG reference i profil jednatele sjednoceny s potvrzenou nabídkou bez nezávislého akreditovaného ověření EU ETS.

Verify/build a výkonové rozpočty PASS, SEO smoke 758 adres/odkazů a routing bez chyb; desktop/mobil ověřen. Účinek na hodnocení důvěry, pořadí nebo leady není měřen. Zatím lokální návrh, nikoli aktivovaný experiment; žádné další produkční oprávnění tímto zápisem nevzniká. Dokladová matice soukromě mimo repo; baseline, hypotézy, publikační limity a rollback: [ARCHIV-KREDIBILITA-2026-10-07.md](ARCHIV-KREDIBILITA-2026-10-07.md).

## Fotografické reference 8. 10. 2026 — lokální prezentační fáze

Na výslovné zadání vlastníka připraveno osm fotografických karet ze stávajících 24 příkladů; dalších 16 bez snímku, bez duplicitního těla a bez nových URL. Tři fotografie přímo prověřeny s protokoly, pět autentických kontextových snímků výslovně ilustračních. BPS a hluk svářeče nyní ukotveny v konkrétních vlastních výstupech; znění CS/EN/DE věcně konzistentní, bez nedoložených výsledků. Každá karta má výstup a odpovídající službu/poptávku.

Nové statické varianty 384 945 B celkem, bez metadat, tváří, on-demand obrazových transformací nebo nové galerie. Homepage a ISR politika beze změny. Finální verify/build a všechny výkonové rozpočty PASS; 758 URL/odkazových kontrol a routing bez chyby; desktop/375/320 px a skutečné předvolení ISPOP/Hlukové studie ověřeny bez odeslání. Jmenovaní zákazníci zůstávají před dlouhým přehledem a mobilní seznam jde skutečně rozbalit.

Hypotéza: čitelnější, konkrétní doložení a kratší cesta od podobné zakázky k poptávce. Není to naměřený ranking ani růst leadů. EXP-004/013/014 neaktivovány/nepřepsány. Bez commitu/push/merge/deploymentu; před publikací náhled a kontrola práv/souhlasů. Baseline, rozsah, omezení a ověření: [FOTOGRAFICKE-REFERENCE-2026-10-08.md](FOTOGRAFICKE-REFERENCE-2026-10-08.md).

## Oprava fotografických vazeb 8. 10. 2026 — pouze lokálně

Vlastník odmítl pět tematických snímků jako neodpovídající popsaným realizacím. Byly odstraněny z karet; textové příklady zůstávají v kompaktních skupinách. Aktuálně tři skutečné foto–případ vazby a 21 případů bez fotografie. Cíl osmi doložených fotografických referencí zatím není dosažen; žádný počet nebyl doplněn generickými fotografiemi. Lakovna nově se skutečnou kazetou označenou Isokyanáty z pracoviště P5, ověřenou se stranou 3 původního vlastního protokolu. Starší test počtu osmi fotografií se nesmí vydávat za důkaz správné věcné vazby.

Regresní kontrola odmítá ilustrační náhrady a nepoužité exporty, chrání všech 24 referencí a kontext poptávky. Použité exporty 369 844 B, bez změny homepage/ISR/lead událostí nebo produkce. Očekávána věrohodnější prezentace; ranking ani konverzní efekt nebyl naměřen. Aktuální rozsah a historie odmítnutého návrhu: [FOTOGRAFICKE-REFERENCE-2026-10-08.md](FOTOGRAFICKE-REFERENCE-2026-10-08.md).

Ověření opravy: verify/build a rychlostní rozpočty PASS, 758 URL/odkazových kontrol a routing bez chyby. Desktop 1366 px / mobil 375 i 320 px bez přetékání; správné snímky a cesta lakovna → odpovídající předvolená poptávka potvrzeny bez odeslání. HTML referencí 214 790 B proti 224 775 B odmítnuté verze, ostatní sledované stránky beze změny. Jen lokální náhled, bez commitu nebo nasazení.

## Rozšíření všech měřicích fotografických ukázek 8. 10. 2026 — pouze lokálně

Vlastník požádal více než tři fotografie, alespoň ke všem vypsaným měřicím zakázkám. Baseline: tři správné foto–případ vazby, 24 českých příkladů, HTML referencí 214 790 B. Nově devět skutečně prověřených fotografických vazeb, žádné tematické náhrady. Doplněny lakovací boxy s TOC, dvě kogenerace v jednom areálu, dva kotle na biomasu, mikroklimatické měření ve výrobě, ruční nářadí se snímačem vibrací a venkovní jednotka tepelného čerpadla.

Pět starších obecných popisů nově ukotveno v konkrétních vlastních výstupech, nepředstírat totožnost s dříve obecně popsaným případem. Přesný rozsah opraven podle protokolů také v EN/DE. Jeden nový doložený případ vibrací zvyšuje CS počet na 25: devět fotografických měřicích a 16 kompaktních studijních/dokumentačních případů, bez duplicitního těla. Samostatné protokoly jedné automobilové zakázky nejsou vydávány za další klienty. Dosavadní URL a skupinové kotvy chráněny.

Devět sad 54 statických variant celkem 1 335 603 B, bez soukromých metadat, tváří, dokumentů, adres nebo výsledků expozice. Šest nových sad přidává 965 759 B. Bez klientské galerie, nového runtime, on-demand obrazových transformací, změny ISR či analytiky. Na úzkém mobilu zjištěný souběh názvu skupiny a šipky řešen vyhrazením místa jen u referencí.

Hypotéza: přesnější vizuální důkaz rozsahu práce, vyšší důvěra B2B návštěvníka a snazší přechod k odpovídající poptávce. Po případném schváleném vydání porovnat stejně dlouhá úplná období reference → služba/formulář → úspěšné generate_lead s potvrzenými kvalifikovanými poptávkami. Kliknutí není lead, ranking ani konverzní uplift nebyl změřen. EXP-004/013/014 neaktivovány ani přepsány. Stále pouze lokálně bez commitu/push/merge/deploymentu; před vydáním schválit snímky, texty a práva zveřejnění. Podrobnosti a soukromá zdrojová matice: [FOTOGRAFICKE-REFERENCE-2026-10-08.md](FOTOGRAFICKE-REFERENCE-2026-10-08.md).

Finální ověření tohoto rozšíření: verify/build a výkonové rozpočty PASS, 231 immutable URL beze změny; 758 URL/odkazových kontrol a routing bez chyby. Desktop načetl všech devět skutečných fotografií, mobil 375/320 px bez přetékání; nový kontext Měření vibrací potvrzen ve skutečném formuláři bez odeslání. Mobilní překrytí názvu skupiny šipkou odstraněno a vizuálně ověřeno. HTML referencí 235 097 B (+20 307 B proti třem kartám), ostatní sledované hlavní stránky beze změny. Nový náhled a snímek celé devítikartové sekce připraveny k lokálnímu odsouhlasení.

## Schválený společný release a kontrola rychlosti 8. 10. 2026

Vlastník devět skutečných fotografických referencí odsouhlasil a výslovně zadal kontrolu rychlosti mobil/PC a produkční nasazení. Baseline původního ostrého ea31548: PageSpeed cloud 91 mobil /100 PC, bez dostatku CrUX dat. V průběhu přípravy odstraněn router/prefetch v 18 referenčních CTA, odlehčena responzivní loga a drobné problémy přístupnosti. Fotografie jsou statické, nové cache pouze na assety; 337 immutable souborů zamčeno, dosavadní URL nepozměněny. Lokální měření mají jiný kontext a neprokazují růst leadů ani univerzální 100.

Vydání začne novou společnou obsahovou/prezentační fázi; dosavadní EXP-004 na vibrace nebude po nasazení vyhodnocován jako izolovaný zásah. Odkazy EXP-013/014 zachovány, sdílené změny ale tvoří rušivý faktor jejich vyhodnocení. Hypotéza: lepší doložení a snazší kontakt zvýší podíl kvalifikovaných skutečně doručených poptávek. Vyhodnocení stejně dlouhých úplných 28/56denních období GSC/GA4 a potvrzených leadů. Není potvrzen efekt před vydáním/data.

Žádný placený upgrade, změna DNS ani testovací poptávka. Historické 30denní ISR již nad limitem; nasazení samo kvótu zpětně neopravuje. Konkrétní rozsah, všechna lokální měření včetně horšího PC běhu, preflight a rollback: [RELEASE-PERFORMANCE-2026-10-08.md](RELEASE-PERFORMANCE-2026-10-08.md). Vydání je zatím schválené a připravené; Ready a skutečný produkční commit se ověřují následně, nejsou předpokládány.

Následné potvrzení: b3d2ee0 jedním fast-forward pushem na main nasazen Ready 8. 10. 13:50:20, ostrý publication-state a devět skutečných fotografií ověřeny. Nová společná fáze skutečně začíná tímto vydáním; neizolovat původní EXP-004 ani přisuzovat společný zásah EXP-013/014. Nový PageSpeed cloud: homepage 87 mobil /100 PC, reference 99/100, osvětlení dvě mobilní měření 84 a 80 /PC 100. Přístupnost/BP/SEO 100 ve všech kontrolních výsledcích, nikoli potvrzené pořadí či konverzní zlepšení. Zbývající mobilní LCP/CSS a proměnlivý CLS zaznamenány; cíl univerzální 100 nedosažen. Celá post-release evidence v lokálním DEPLOYMENT-B3D2EE0-2026-10-08.md; bez druhého push/deploymentu jen kvůli zprávě.

## TECH-013 — další mobilní úspora a nový B2B audit 8. 10. 2026, nasazení schváleno 9. 10.

Vlastník požádal zlepšit mobil a následně porovnat relevantní českou konkurenci. Samostatná codex/mobile-lcp-audit-2026-10-08 ze skutečně nasazeného b3d2ee0. Baseline: blokující CSS služeb 32 470 B gzip a dvě deklarace stejného Source Sans 3 způsobující čtyři WOFF2 požadavky /182 344 B. Nově ověřená službová sada 16 171 B gzip (−50,2 %), jediná font deklarace /2 požadavky /91 172 B, statické službové a FAQ odkazy bez vlastního routeru. Veřejný obsah, URL, SEO metadata, formulářová předvolba, consent, lead událost a ISR politika zachovány.

Hypotéza: menší první přenos a kratší zobrazení na mobilu sníží tření před poptávkou. Lokální pozorování LH home 64 → 72/69, osvětlení 55 → 68/63; ne cloud PSI a ne potvrzený konverzní uplift. Některé CPU/TBT/PC běhy horší, všechny zachovány; 100 všude není prokázáno. Verify/build a službové CSS guardy všech tří jazyků PASS, vizuální menu/FAQ/CTA/předvolba ověřeny bez odeslání. Soukromý čerstvý srovnávací prezentační audit dává NATURCHEM 8,7/10, ne pořadí ve vyhledávačích.

Vlastník 9. 10. výslovně schválil produkční nasazení („Tak to nahoď.“). Probíhá finální ověření a příprava jednoho produkčního buildu, nikoli již potvrzené Ready. Vydání označit jako technický rušivý faktor společné fáze b3d2ee0 a EXP-004/013/014, ne přepisovat výsledky. Podrobnosti, všechny baseline a běhy, publikační hranice, rollback a plán vyhodnocení: [MOBILE-AUDIT-2026-10-08.md](MOBILE-AUDIT-2026-10-08.md).

Následné potvrzení 9. 10. (lokální evidence, bez dalšího push/deploymentu): commit 9f9864a jedním fast-forward pushem na main, Vercel BCaTFA3r3nZhoBcQ28F9Q14Fcgy6 Ready, skutečný production-state SHA ověřen. Finální verify/build, 758 lokálních URL/odkazových kontrol a 13 omezených produkčních kontrol bez chyby; mobilní FAQ/menu a skutečná předvolba formuláře ověřeny bez odeslání. Cloud PSI: homepage 91 mobil /100 PC, osvětlení 89 a 87 mobil /100 PC. A11y/BP/SEO 100, ale první osvětlení CLS 0,184, opakování 0,008; 100 všude nedosaženo. Historické ISR 1 101 994 /1 M přetrvává. TECH-013 je nyní nasazený technický rušivý faktor společné fáze, ne potvrzený konverzní/rankingový uplift. Veškerá post-release evidence a rollback v lokálním DEPLOYMENT-9F9864A-2026-10-09.md.

## Schválené navázání na aktuální Cursor main — 19. 10. 2026

Majitel výslovně požádal aplikovat odsouhlasené úpravy také na současný web a zachovat mezitím provedenou práci Cursoru. Nová izolovaná codex/service-message-release-2026-10-19 vychází z reálně ověřeného main a Ready produkce c2c5d7c. Přenesen pouze požadovaný přesun barevného přehledu pracovního prostředí a snížení nepotřebných klientských překladových dat. Nové SEO titulky, monitoring včetně soukromého určení reportů a testů, všechny články a rozpracovaná hlavní složka zůstávají zachovány. Čekající právní revize kotelny není součástí vydání.

Naměřený nový baseline: 591 sestavených dokumentů; raw HTML 82 802 307 → 76 789 945 B. Lokální gzip homepage 27 478 → 23 894 B, emise 29 757 → 26 160 B. Úplné zákaznické texty, odkazy, metadata, schema a souhlasy chráněny. Hypotéza: rychlejší orientace v nabídce a menší první přenos sníží tření před kvalifikovanou poptávkou. Není to již prokázaný konverzní, rankingový nebo účtovací přínos.

Nové celé verify/build, zachovaný test monitoringu a kontroly klientských oblastí prošly; 886 místních URL/link kontrol bez chyby. Nový neměnný c2c5d7c baseline ověřil všech 591 dokumentů, shodný sitemap a 271 chráněných zdrojů. PC/mobil a služba → předvyplněná poptávka ověřeny bez odeslání. Plán jednoho produkčního Git buildu, bez preview/placeného upgradu; skutečný commit a Ready se ověří po push. Vydání bude další technický/prezentační rušivý faktor EXP-008/011/013/014; výsledky oddělit a měřit stejné úplné intervaly s doručením a kvalifikací skutečných leadů. Baseline, souhlas, přesný rozsah, testy a rollback c2c5d7c: [RELEASE-SERVICE-PERFORMANCE-2026-10-19.md](RELEASE-SERVICE-PERFORMANCE-2026-10-19.md).

## Lokální kontrola kvality měření — 20. 10. 2026

Nad aktuálním vydaným dd9a751 připravena úzká ochrana vlastních GA4 událostí. Offline skutečný bootstrap a helper reprodukovaly zápis generate_lead do fronty i bez statistické volby / po jejím odvolání; nejde o prokázaný externí přenos nebo příčinu chybějících GA4 údajů. Nově společná funkce respektuje aktuální statistický souhlas, zachovává existující parametry platných událostí a výpadek volitelného tagu nemění úspěšně přijatou poptávku na chybu.

Cíl: důvěryhodnější rozhodování podle skutečných, souhlas respektujících konverzí, nikoli zvýšení analytických čísel. API, doručování, formulářový výsledek, souhlasy, veřejné texty, 591 stránek SEO/schema, sitemap a robots zachovány. Izolované regresní a integrační testy, verify/build a 886 místních URL/link kontrol prošly. Bez skutečné poptávky, nových závislostí, commitu, push nebo nasazení. GA4 aktuálně vyžaduje ruční obnovení identity a dnešní doručovací historie Resendu není přístupná; nové meziobdobní nebo kvalifikační výsledky nejsou tvrzeny.

Před případným výslovně schváleným vydáním znovu zkontrolovat main/Cursor; změnu měření označit skutečným datem a nepovažovat případný pokles událostí bez souhlasu za pokles zakázek. Žádný překrývající se obsahový/CTR experiment. Rozsah, omezení reprodukce, testy a další postup: [ANALYTICS-CONSENT-2026-10-20.md](ANALYTICS-CONSENT-2026-10-20.md).

Následné upřesnění 20. 10.: vlastník ověření GA4 dokončil a správné přehledy byly skutečně dočteny. Původní poznámka o požadovaném přihlášení je historický stav, nikoli současná překážka. Podrobný konverzní rozpad zůstává mimo veřejný repozitář; neposkytuje post-data tohoto nevydaného návrhu ani automatické nové ověření Resendu.

## Mobilní poptávkový formulář — pouze lokálně, 20. 10. 2026

Po novém konverzním auditu vlastník požádal rovnou opravit mobilní slabinu. Skutečná cesta homepage/služba → kontakt funguje; zjištěné konkrétní tření je dlouhý základní formulář, nepovinné přerušení uprostřed a vstupy kolem 41 px. Nad současným dd9a751 připraven souvislý hlavní formulář, jediné rozbalení příloh/místa/termínu, mobilní hlavní vstupy 48 px a chyba chybějícího kontaktu přímo u polí. Krátké popisky CS/EN/DE, žádné nové povinné pole nebo duplicita form_start. API, odborný obsah, URL, SEO a cache beze změny.

Hypotéza: menší tření při mobilním kontaktu, nikoli už prokázaný růst kvalifikovaných poptávek. Základní 390px formulář při první zkoušce 1 173 →867 px (přibližně −26 %). Izolované integrační testy, zachovaná předvolba, souhlasy a doručování; žádná skutečná poptávka nebo produkční zásah. Případné další schválené vydání bude novou prezentační fází a rušivým faktorem EXP-008/011/013/014, ne jejich izolovaným výsledkem. Baseline, přesná změna, testy, měření a rollback: [MOBILE-INQUIRY-2026-10-20.md](MOBILE-INQUIRY-2026-10-20.md).

## Jemné animace rozhraní — pouze lokálně, 21. 10. 2026

Na navazující výslovné zadání majitele přidáno plynulé rozvíjení/sbalování mobilních kategorií a krátké jemné reakce tlačítek a hlavních karet. Mobilní menu zachovává nativní details, navigační odkazy a klávesnici; jediný delegovaný posluchač existuje pouze během otevřeného panelu. Vnoření, rychlé obrácení směru, preference omezeného pohybu a cleanup jsou regresně testované. Seznamy v těle mají čistě CSS výškové přechody s bezpečným nativním chováním starších prohlížečů. Bez těžké knihovny, nové URL, textového/SEO zásahu, externích požadavků nebo nového měření.

Baseline je skoková změna výšky menu, nikoli doložená příčina nízkých mobilních konverzí. Hypotéza: lepší orientace a čitelná reakce rozhraní; žádný naměřený lead/ranking uplift. Celé verify/build, rozsah feature fallbacku, skutečná UI zkouška a podmínky případného vydání v [INTERACTION-MOTION-2026-10-21.md](INTERACTION-MOTION-2026-10-21.md). Stále pouze lokálně, bez commitu/push/merge/deploymentu. Dřívější návrhy formuláře a souhlasů zůstávají zachovány, Cursor checkout nedotčen.

Doplnění 21. 10.: na další zadání upraven průběh počítadel homepage na 1 500 ms bez úvodní prodlevy, s rychlým nástupem a kubickým zpomalením. Drobné číselné hodnoty se již kvůli zaokrouhlování neustálí předčasně; původní statistiky i přístupný/SEO text jsou neměnné. Test skutečné komponenty, B2B, lint/typecheck a build/postbuild prošly. Jde pouze o kultivaci prezentace, nikoli naměřený růst leadů. Podrobnosti v navazující části [INTERACTION-MOTION-2026-10-21.md](INTERACTION-MOTION-2026-10-21.md). Bez commitu nebo produkčního zásahu.

## Mobilní služby v úplných kategoriích — pouze lokálně, 21. 10. 2026

Na nové zadání vlastníka odstraněna matoucí kombinace šesti vytažených služeb a kategorií se zbytkem nabídky. Po rozbalení Služby nově jen Přehled služeb a tři úplné skupiny; všechny dosavadní navigační cíle a jejich řazení zachovány. Celý nadpis skupiny rozbaluje, nikoli skrytě naviguje. CS/EN/DE, desktop beze změny, dosavadní animace i jasná poptávka zachovány. Nepoužívaný rozdělovací helper a CSS odstraněny.

Hypotéza: předvídatelnější nalezení správné nabídky a kratší první seznam. Nejde o menší počet klepnutí na každou službu ani již naměřený růst poptávek. Skutečný render regresně chrání úplnost, přesně tři kategorie a žádné duplicitní cíle. Baseline, kompromis rychlých zkratek, testy a podmínky případného vydání: [MOBILE-SERVICE-NAV-2026-10-21.md](MOBILE-SERVICE-NAV-2026-10-21.md). Stále bez commitu, push, produkce nebo skutečné testovací poptávky; předchozí lokální návrhy a Cursor práce zachovány.

## Schválené společné vydání mobilních úprav — 21. 10. 2026

Majitel po kontrole posledního náhledu výslovně požádal nasazení. Dosavadní zápisy „pouze lokálně“ pro kratší formulář, interakce, počítadla a úplné mobilní kategorie jsou historickým stavem přípravy; nyní se připravuje jedno společné vydání nad ověřeným main / Ready dd9a751. Zahrnuta ochrana analytických událostí aktuálním souhlasem; nesmí být chybně interpretována jako pokles skutečných poptávek. Cursor checkout, odborné články a všechny URL/SEO zachovány. Skutečný nový Ready se ověří až po push. Souhlas, baseline, celý rozsah, testy, měření a rollback: [RELEASE-MOBILE-INTERACTIONS-2026-10-21.md](RELEASE-MOBILE-INTERACTIONS-2026-10-21.md).

## Schválené články a kratší titulky — 21. 10. 2026

Majitel upozornil na nevydaný článek plánovaný na 19. 10. Skutečný zdroj všech 12 nových článků byl draft; přihlášený GitHub navíc prokázal skipped plánovač bez aktivační proměnné a deploy hook secretu. Po vysvětlení majitel výslovně schválil odbornou revizi všech 12 i jejich publikaci podle pondělních termínů. Zvlášť schválil vytvoření a chráněné uložení omezeného Vercel napojení pro web-naturchem / main a aktivaci plánovače. Tato změna ochranu všech ostatních konceptů neruší.

Vedle odstranění publikační překážky připravena revize všech 246 jazykových nadpisů CS/EN/DE: stručné úplné názvy v CMS, H1, kartách, schema i metadatech; bez změny URL a odborných těl. Pixelový odhad doplňuje 50znakový redakční rozpočet včetně brandu, ale není příslibem neořezání Google. Dvanáct původních pondělních dat zachováno, první článek má být doplněn dodatečně, ostatní nezveřejnit před termínem. Nová společná obsahová/CTR fáze navazuje na současný Ready 46a7fcb, není izolovaným výsledkem předchozího růstu ani právě nasazených mobilních interakcí.

Ověření a produkční Ready zatím dokončovány. Neměnný source baseline chrání všechna původní odborná těla a ostatní údaje, s jedinou výjimkou 12 schválených publikačních stavů. Souhlas, přesný rozsah, technické guardy, omezení, rollback a plán 28/56denního měření: [ARTICLE-TITLES-PUBLICATION-2026-10-21.md](ARTICLE-TITLES-PUBLICATION-2026-10-21.md). Tajný hook ani neveřejná analytika do repozitáře nepatří.

## TECH-014 — čtenářská šablona poradny, pouze lokální návrh 9. 10. 2026

Na zadání vlastníka připraven širší čtenářský panel, sticky obsah na PC a nativní rozbalovací obsah na telefonu. Hlavní kapitoly mají skutečné kotvy bez dalšího klientského JavaScriptu; zachován celý odborný text, zdrojové/službové odkazy, URL a SEO metadata. Hypotéza je menší tření při hledání odpovědi a následném kontaktu, nikoli prokázaný růst pozic nebo leadů. Vlastník 9. 10. výslovně schválil společné produkční vydání článků, odstranění kontaktu na Žilkovou a dříve zadaného skrytí WhatsAppu. GitHub main při preflightu `9f9864a`; připravuje se jeden produkční build, Ready a skutečný commit se ověří následně. TECH-014 bude prezentační rušivý faktor společné fáze, nikoli izolovaný SEO experiment. Baseline, ochrany a vyhodnocení: [ARTICLE-READING-2026-10-09.md](ARTICLE-READING-2026-10-09.md), [CONTACTS-CLEANUP-2026-10-09.md](CONTACTS-CLEANUP-2026-10-09.md).
