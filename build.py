#!/usr/bin/env python3
"""Build hdvaguide.org from src/site.html.

Edit src/site.html (the whole site in one file), then run:  python3 build.py
It writes index.html, one page per section (ssdi.html, veterans.html, ...),
shared cached files in assets/, calendar files in cal/, sitemap.xml and robots.txt.
"""
import hashlib, html, os, re, glob, datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = 'https://hdvaguide.org'
OG_IMAGE = SITE + '/og-image.jpg'

# slug, pane id, title, description
SECTIONS = [
    ('start', 'start', "New to Huntington's Disease? Start Here", "A calm, step-by-step checklist for Virginia families after an HD diagnosis or positive gene test: who to call first, benefits to apply for, and where to find support."),
    ('ask', 'search', "Ask a Question About HD in Virginia", "Ask plain-language questions about Huntington's disease care, benefits and resources in Virginia."),
    ('clinics', 'clinics', "Huntington's Disease Clinics and Doctors in Virginia", "HD specialty clinics at VCU, UVA and Carilion, plus neurologists, therapists and supporting providers across Virginia."),
    ('resources', 'resources', "Virginia HD Resource Directory", "More than 300 services for Virginia families living with Huntington's disease: in-home care, adult day programs, transportation, equipment, caregiver support and more."),
    ('ssdi', 'ssdi', "SSDI and SSI for Huntington's Disease", "How to apply for Social Security disability (SSDI and SSI) with Huntington's disease, including Compassionate Allowance and tips for Virginia families."),
    ('medicare', 'medicare', "Medicare and Medicaid for Huntington's Disease in Virginia", "Medicare, Virginia Medicaid, the CCC Plus waiver and home health for people with Huntington's disease."),
    ('veterans', 'veterans', "Veterans with Huntington's Disease: VA Benefits in Virginia", "VA health care, disability, caregiver support (PCAFC), housing grants and more for veterans and families living with HD in Virginia."),
    ('legal-planning', 'planning', "Legal and Financial Planning for Huntington's Disease", "Advance directives, power of attorney, special needs trusts, ABLE accounts and elder law help for Virginia HD families."),
    ('long-term-care', 'ltc', "Long-Term Care for Huntington's Disease in Virginia", "Home care, assisted living, nursing homes and hospice that understand Huntington's disease in Virginia, and how to pay for them."),
    ('news', 'news', "The HD Daily: Huntington's Disease News", "The latest Huntington's disease research and community news, gathered from trusted sources with full credit."),
    ('clinical-trials', 'trials', "Huntington's Disease Clinical Trials", "Current HD clinical trials including AMT-130, votoplam, SKY-0515 and more: where they are, what phase, and results so far."),
    ('faces-of-hd', 'faces', "#FacesofHD: Virginia's Huntington's Disease Community", "Faces and stories from Virginia's Huntington's disease community. Add your photo to the mural."),
    ('guides', 'guides', "HD Guides: Gene Testing, Driving, Work, Swallowing and More", "Plain-language guides for Virginia HD families: deciding about gene testing, juvenile HD, work rights and FMLA, driving and DMV review, swallowing, a behavior crisis plan, guardianship and hospice."),
    ('my-plan', 'plan', "My HD Plan: Organize Your Huntington's Disease Projects", "A free, simple planner for HD families: save projects like SSDI, in-home care and clinical trials, check off steps, record calls and turn notes into to-do lists, and invite helpers."),
    ('caregivers', 'caregivers', "Caregiving and In-Home Care for Huntington's Disease in Virginia", "Every way to get help at home for HD in Virginia: Medicaid CCC Plus waiver aides, Medicare home health, PACE and VA programs, how family members get paid to be caregivers, respite, training and HD caregiver groups."),
    ('stories', 'watch', "Huntington's Disease Video Stories", "Families living with Huntington's disease and HD experts share their stories and advice, in short videos you can watch right here."),
    ('photos', 'photos', "HD Awareness Day Photo Albums", "Photos from Virginia HD Awareness Day and HDVA community events."),
    ('youth', 'youth', "HD Youth Zone: For Kids, Teens and Young Adults", "Support, games and resources for young people growing up with Huntington's disease in the family."),
    ('events', 'events', "Huntington's Disease Events in Virginia and Beyond", "HD awareness days, conferences, walks and advocacy events, with add-to-calendar links."),
    ('advocacy', 'advocacy', "HD Advocacy: Contact Your Virginia Lawmakers", "Find your Virginia and U.S. lawmakers by address and send a ready-to-go letter about Huntington's disease."),
    ('picks', 'picks', "Picks That Help: Make and Share Your List", "Make a list of the products and tips that help your family with Huntington's disease, and share it with one link. Saved on your device."),
    ('find-help', 'help', "Find Help for Huntington's Disease in Virginia", "HD doctors, people to talk to, services near you, help at home and crisis help for Virginia families living with Huntington's disease."),
    ('learn', 'learn', "Learn About Huntington's Disease: Guides, Recipes, Research", "Bite-sized guides, benefits, care at home, food and recipes, research in plain words and family stories for Huntington's disease in Virginia."),
    ('espanol', 'espanol', "Guía en español: enfermedad de Huntington en Virginia", "Recursos en español para familias con la enfermedad de Huntington en Virginia."),
]


def h8(text):
    return hashlib.sha1(text.encode('utf-8')).hexdigest()[:8]


def esc(t):
    return html.escape(t, quote=True)


def set_meta(page, title, desc, url, robots=None):
    full_title = title if 'HDVA' in title or title.startswith('Virginia Resource Guide') else title + ' | HDVA Guide'
    page = re.sub(r'<title>.*?</title>', '<title>' + esc(full_title) + '</title>', page, count=1, flags=re.S)
    page = re.sub(r'<meta name="description" content="[^"]*"/>', '<meta name="description" content="' + esc(desc) + '"/>', page, count=1)
    page = re.sub(r'<meta property="og:title" content="[^"]*"/>', '<meta property="og:title" content="' + esc(title) + '"/>', page, count=1)
    page = re.sub(r'<meta property="og:description" content="[^"]*"/>', '<meta property="og:description" content="' + esc(desc) + '"/>', page, count=1)
    page = re.sub(r'<meta name="twitter:title" content="[^"]*"/>', '<meta name="twitter:title" content="' + esc(title) + '"/>', page, count=1)
    page = re.sub(r'<meta name="twitter:description" content="[^"]*"/>', '<meta name="twitter:description" content="' + esc(desc) + '"/>', page, count=1)
    page = re.sub(r'<meta (property="og:image"|name="twitter:image") content="[^"]*"/>', lambda m: '<meta ' + m.group(1) + ' content="' + OG_IMAGE + '"/>', page)
    extra = ('<link rel="canonical" href="' + url + '"/>\n<meta property="og:url" content="' + url + '"/>\n'
             '<meta property="og:site_name" content="HDVA Virginia HD Resource Guide"/>\n'
             '<meta property="og:image:width" content="1200"/>\n<meta property="og:image:height" content="630"/>\n')
    if robots:
        extra += '<meta name="robots" content="' + robots + '"/>\n'
    return page.replace('<meta name="twitter:card"', extra + '<meta name="twitter:card"', 1)


def main():
    src = open(os.path.join(ROOT, 'src', 'site.html'), encoding='utf-8').read()

    # ---- shared assets
    os.makedirs(os.path.join(ROOT, 'assets'), exist_ok=True)
    for old in glob.glob(os.path.join(ROOT, 'assets', 'site-*.css')) + glob.glob(os.path.join(ROOT, 'assets', 'app*-*.js')):
        os.remove(old)
    # CSS stays inline (small once compressed, and it lets the page paint at once).
    # The JavaScript moves to cached files shared by every page.
    css_name = 'inline css'
    shell = src

    n = [0]
    def js_out(mm):
        n[0] += 1
        code = mm.group(1)
        name = 'assets/app' + ('' if n[0] == 1 else str(n[0])) + '-' + h8(code) + '.js'
        open(os.path.join(ROOT, name), 'w', encoding='utf-8').write(code)
        return '<script defer src="' + name + '"></script>'
    shell = re.sub(r'<script>([\s\S]*?)</script>', js_out, shell)

    # settings that must apply before first paint
    early = "<script>try{if(localStorage.getItem('hdva_easy'))document.documentElement.classList.add('easy')}catch(e){}</script>\n"
    shell = shell.replace('</head>', early + '</head>', 1)
    shell = shell.replace('<!-- built -->', '')
    banner = '<!-- Built by build.py from src/site.html. Edit src/site.html, not this file. -->\n'
    shell = shell.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n' + banner, 1)

    # ---- pages
    home = set_meta(shell, "Virginia Resource Guide for Huntington's Disease",
                    "Free statewide guide for Virginia families facing Huntington's disease: HD clinics, caregiver support, disability benefits, veterans services, legal planning, long-term care, clinical trials and news.",
                    SITE + '/')
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(home)
    urls = [(SITE + '/', '1.0')]
    for slug, pane, title, desc in SECTIONS:
        if 'id="pane-' + pane + '"' not in shell:
            raise SystemExit('missing pane ' + pane)
        pg = set_meta(shell, title, desc, SITE + '/' + slug)
        pg = pg.replace('</head>', "<script>window.START_TAB='" + pane + "'</script>\n</head>", 1)
        pg = pg.replace('<div id="pane-home" class="pane active home">', '<div id="pane-home" class="pane home">', 1)
        pg = re.sub(r'<div id="pane-' + re.escape(pane) + r'" class="pane', '<div id="pane-' + pane + '" class="pane active', pg, count=1)
        if pane == 'espanol':
            pg = pg.replace('<html lang="en">', '<html lang="es">', 1)
        open(os.path.join(ROOT, slug + '.html'), 'w', encoding='utf-8').write(pg)
        urls.append((SITE + '/' + slug, '0.8'))

    # 404: same as home, works from any path
    nf = set_meta(shell, 'Page not found | HDVA Guide', 'That page moved. Start from the Virginia HD Resource Guide home page.', SITE + '/', robots='noindex')
    nf = nf.replace('<head>', '<head>\n<base href="/"/>', 1)
    open(os.path.join(ROOT, '404.html'), 'w', encoding='utf-8').write(nf)

    # ---- calendar files
    os.makedirs(os.path.join(ROOT, 'cal'), exist_ok=True)
    for old in glob.glob(os.path.join(ROOT, 'cal', '*.ics')):
        os.remove(old)
    for st, en, title, where in re.findall(r'data-cal="([\d-]+)\|([\d-]+)\|([^|"]+)\|([^"]*)"', src):
        end = (datetime.date.fromisoformat(en) + datetime.timedelta(days=1)).strftime('%Y%m%d')
        slug = st + '-' + re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', html.unescape(title).lower()))
        ics = '\r\n'.join(['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HDVA//Guide//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
                           'BEGIN:VEVENT', 'UID:' + slug + '@hdvaguide.org', 'DTSTAMP:' + st.replace('-', '') + 'T000000Z',
                           'DTSTART;VALUE=DATE:' + st.replace('-', ''), 'DTEND;VALUE=DATE:' + end,
                           'SUMMARY:' + html.unescape(title), 'LOCATION:' + html.unescape(where),
                           'DESCRIPTION:From hdvaguide.org. Confirm details with the organizer.', 'URL:' + SITE + '/events',
                           'END:VEVENT', 'END:VCALENDAR', ''])
        open(os.path.join(ROOT, 'cal', slug + '.ics'), 'w', encoding='utf-8', newline='').write(ics)

    # ---- service worker (offline + app install). Version changes with every build.
    js_files = sorted(os.path.basename(f) for f in glob.glob(os.path.join(ROOT, 'assets', 'app*-*.js')))
    precache = ['./', 'index.html', 'start.html', 'resources.html', 'ssdi.html', 'offline.html', 'manifest.webmanifest',
                'icons/icon-192.png', 'logo-300.jpg'] + ['assets/' + f for f in js_files]
    ver = h8(''.join(js_files) + open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read())
    sw = open(os.path.join(ROOT, 'src', 'sw.template.js'), encoding='utf-8').read()
    sw = sw.replace('__VERSION__', ver).replace('__PRECACHE__', repr(precache).replace("'", '"'))
    open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8').write(sw)

    # ---- sitemap + robots
    today = datetime.date.today().isoformat()
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, pr in urls:
        sm.append('  <url><loc>' + u + '</loc><lastmod>' + today + '</lastmod><priority>' + pr + '</priority></url>')
    sm.append('</urlset>')
    open(os.path.join(ROOT, 'sitemap.xml'), 'w').write('\n'.join(sm) + '\n')
    open(os.path.join(ROOT, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n')
    print('built', len(urls), 'pages,', css_name, n[0], 'scripts')


if __name__ == '__main__':
    main()
