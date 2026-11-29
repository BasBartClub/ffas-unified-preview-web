# FilmForge unified platform preview v2
- Live: https://filmforge-enterprise-preview.netlify.app (noindex via X-Robots-Tag + robots.txt + meta)
- Netlify project 08a747d1-3164-436f-a15e-4af5d06c3efe, deploy 6b0c06973ac65b30db25f174 (2026-11-29, via Daan's Netlify connector)
- Rollback: previous deploy 6b0bf3964af212959321dd4e (source backup: ../preview-backup-v1-20261129/, original ../preview/ untouched)
- Hash routes: #/welkom #/studio #/dashboard #/bible #/mijn-bible #/renderfarm #/premiere #/bioscoop #/film/<id> #/plaatsen #/chat #/gamification #/awards #/profiel ; ?lang=xx forces language
- Images: Stitch hotlinks downloaded (v2/src-img), lanczos-upscaled WebP srcsets (heroes up to 7680w) via v2/proc.py
- Screenshots: ../preview-v2-shots/ (script v2/shots.cjs)

## 29-11 16:30 — typfix + eigen materiaal (NIET gedeployd; Netlify 503 usage_exceeded / team gepauzeerd)
- js/app.js: klik-handler negeert <body>/<html> (body[data-mode] liet elke klik render() doen → typen werkte nergens).
- Demo-films vervangen door eigen producties: FILMS (9 titels, duur i.p.v. nep-score), bioscoop-feature/film/premiere als teaser-video (media/*.mp4, 5 s, geen audio), welkom-showreel, studio-portalen, dashboard, plaatsen, awards-genomineerden, renderfarm-shots (stills F4-run).
- Nieuw: img/own-*, img/ownw-*, img/rf-*, media/ (≈2,7 MB totaal). Backups: ../preview-v2-backup-*-pre-typefix, ../preview-v2-backup-*-pre-ownmedia.


## 29-11 20:19 Europe/Warsaw — full films + player, Netlify unpause deploys
- Live: https://filmforge-enterprise-preview.netlify.app (deploy 6b0c7a98377c22b6572c27d7, via Daan's Netlify connector, site 08a747d1-3164-436f-a15e-4af5d06c3efe)
- Typefix + eigen materiaal + echte speler nu live. Teasers blijven muted loop; klik op Play opent `media/full/*.mp4` met native controls, geluid, echte duur.
- Web-encodes (originalen ongemoeid) in `/workspace/enterprise-redesign/preview-v2-webfilms/` en hardlinks in `media/full/`.
- Tegenaanval is de volledige 59 min 8 s-cut in 360p (87 MB). Een 59 min 720p-webversie zou ~600 MB worden en past niet betrouwbaar op Netlify.
- Tweede bestaande preview-site: https://filmforge-live-bible-first-preview.netlify.app/live/start (deploy 6b0c7acad8271c5703eb6b0f, site a63ab320-e973-46ad-b115-df70cc1880f8) — huidige Stitch/BYOK-build, praat met de preview-API. Geen prod.
- Screenshots: ../preview-v2-shots-fullplayer/
