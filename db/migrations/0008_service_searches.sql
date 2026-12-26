-- "Elektricist" has its own page now, /elektricist/, and alarms have /sisteme-alarmi/. The older pages leave those
-- searches to them, so that two pages do not compete. A text changed in the panel since then stays as it is.
UPDATE services
SET seo_title = 'Instalime elektrike në Prishtinë dhe Kosovë | Energo Sys',
    seo_description = 'Instalime elektrike të reja dhe rinovime për shtëpi, banesa, biznese dhe industri, në Prishtinë dhe në gjithë Kosovën: kabllim, kuadro, tokëzim. Kërkoni ofertë.',
    page = CASE WHEN json_extract(page, '$.overviewTitle') = 'Elektricist në Prishtinë, nga kuadri deri te priza e fundit'
      THEN json_set(page, '$.overviewTitle', 'Instalime elektrike, nga kuadri deri te priza e fundit') ELSE page END,
    version = version + 1,
    updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
WHERE slug = 'instalime-elektrike' AND seo_title = 'Elektricist në Prishtinë: instalime elektrike | Energo Sys';

UPDATE services
SET seo_title = 'Kamera sigurie në Prishtinë dhe Kosovë | Energo Sys',
    seo_description = 'Kamera sigurie për shtëpi dhe biznese, në Prishtinë dhe në gjithë Kosovën: vendosje, regjistrim dhe shikim nga telefoni, edhe bashkë me alarm. Kërkoni ofertë.',
    version = version + 1,
    updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
WHERE slug = 'sisteme-te-sigurise' AND seo_title = 'Kamera sigurie dhe sisteme alarmi në Kosovë | Energo Sys';

UPDATE pages
SET seo_title = 'Shërbime elektrike në Prishtinë dhe Kosovë | Energo Sys',
    seo_description = 'Të gjitha shërbimet elektrike në një vend: projektim, instalime, panele, ndriçim, riparime, Smart Home, kamera sigurie dhe alarm, në gjithë Kosovën.',
    version = version + 1,
    updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
WHERE slug = 'sherbimet' AND seo_title = 'Shërbimet | Elektricist në Kosovë, Energo Sys';

-- One more question on /inxhinier-elektrik/. The other questions stay.
UPDATE services
SET page = json_insert(page, '$.faqs[#]', json_object(
      'question', 'Çfarë bën një inxhinier elektrik?',
      'answer', 'Inxhinieri elektrik llogarit ngarkesat, harton projektin, zgjedh kabllot dhe mbrojtjet, mbikëqyr punimet dhe i kontrollon me matje. Inxhinieria elektrike përfshin edhe [Smart Home](/sherbimet/smart-home/) dhe sistemet e sigurisë. Punën në terren e kryen [elektricisti](/elektricist/).')),
    version = version + 1,
    updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
WHERE slug = 'projektime-matje-elektrike' AND instr(page, 'Çfarë bën një inxhinier elektrik?') = 0;
