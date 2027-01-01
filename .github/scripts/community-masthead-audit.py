from __future__ import annotations
import argparse, json, re, html
from collections import Counter
from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path

VERSION = '20261229-static-four-panels-v2'
NAV_VERSION = '20261231-longmont-editorial-sweep-v2'
THEMES = {
    'authors':('creative',0), 'arts':('creative',1), 'food':('creative',2), 'shopping':('creative',3),
    'professional':('services',0), 'trades':('services',1), 'wellness':('services',2), 'farm':('services',3),
    'outdoors':('community',0), 'events':('community',1), 'history':('community',2), 'community':('community',3),
    'pets':('specialty',0), 'auto':('specialty',1), 'education':('specialty',2), 'photography':('specialty',3),
}
MASTS = {'mkt-network-community-mast','community-mast','ll-live-banner','mkt-makers-header'}
HEADER = {'lln-header','ll-live-header'}
TAGS = {'tsw-tag','tag','profile-kicker','eyebrow','ey','category','profile-category','profile-summary','summary','crumb','co-crumb','tsw-breadcrumb'}
VOID = set('area base br col embed hr img input link meta param source track wbr'.split())

@dataclass
class Node:
    tag: str
    attrs: dict
    start: int
    start_end: int
    end: int=0
    text: list=field(default_factory=list)
    main: bool=False
    @property
    def classes(self): return set((self.attrs.get('class') or '').split())
    @property
    def value(self): return ' '.join(' '.join(self.text).split())[:900]

class Scan(HTMLParser):
    def __init__(self,source):
        super().__init__(convert_charrefs=True)
        self.source=source
        self.lines=[0]+[x.end() for x in re.finditer('\n',source)]
        self.nodes=[]; self.stack=[]
        self.feed(source); self.close()
    def loc(self):
        line,col=self.getpos()
        return self.lines[line-1]+col
    def handle_starttag(self,tag,attrs):
        # Treat void elements as self-closing; retain original source offsets.
        start=self.loc(); n=Node(tag,dict(attrs),start,start+len(self.get_starttag_text()),main=any(x.tag=='main' for x in self.stack))
        self.nodes.append(n)
        if tag in VOID: n.end=n.start_end
        else: self.stack.append(n)
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
        if tag not in VOID: self.stack.pop().end=self.loc()+len(self.get_starttag_text())
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i].tag==tag:
                end=self.source.find('>',self.loc())+1
                self.stack[i].end=end
                self.stack=self.stack[:i]
                return
    def handle_data(self,data):
        for n in self.stack:
            if n.tag in {'h1','title','p'} or n.classes & TAGS or n.tag=='header':
                # Only page metadata, first headings and paragraphs are needed.
                if sum(map(len,n.text))<2000: n.text.append(data)

def clean(s):
    return ' '.join(html.unescape(s or '').lower().replace('-',' ').replace('_',' ').split())
def first(nodes,pred):
    return next((n for n in nodes if pred(n)),None)

RULES = [
('authors',r'\bauthors?\b|\bnovelist\b|publishing|\bwriter\b|science fiction|fantasy author|book writing|poetry'),
('photography',r'photography|photographer|portrait studio|portraits|videograph|film production|video production|camera studio'),
('pets',r'\bpets?\b|animal hospital|veterinar|dog groom|dog walk|kennel|pet care|animal rescue|animal shelter|wildlife rehab|animal control'),
('auto',r'automotive|auto repair|car repair|vehicle repair|mechanic|tire shop|auto detail|car detailing|collision repair|body shop|auto glass'),
('trades',r'plumb|electrician|electrical contractor|roof|locksmith|carpenter|construction|handyman|hvac|heating|remodel|home repair|painting contractor|home improvement|home garden|landscaping|landscape design|house cleaning|general contractor'),
('wellness',r'yoga|pilates|wellness|fitness|gym|massage|\bspa\b|salon|barber|skincare|beauty|dental|dentist|medical|health|therapy|chiropract|tattoo|physical therapy|athletic|optomet|acupunct'),
('farm',r'\bfarm\b|farming|ranch|orchard|grower|agricultur|produce farm|farmers market|nursery|florist|flower farm|local essentials|apiary'),
('food',r'coffee|cafe|café|barista|bakery|baker|restaurant|bistro|catering|food|brewery|brewpub|distill|winery|chocolat|\bdeli\b|ice cream|\bchef\b|pizza|tavern|\bdin(er|ing)\b|\bbar\b|cheese|creamery'),
('arts',r'arts? (?:and |& )?culture|art studio|arts? and crafts|art gallery|artisan|artists?|makers?|pottery|ceramic|stained glass|glass art|jewelry|crafts?|handmade|tailor|alterations|sewing|embroidery|woodwork|sculpt|painting|creative studio|textiles|weaving|yarn|screenprint|metalwork|illustrator'),
('education',r'schools?|education|learning|tutor|classes|lessons|childcare|daycare|music instruction|training|preschool'),
('history',r'history|historic|heritage|museum|railroad depot|archives'),
('events',r'events?|festival|concert|music venue|theat[er]+|cinema|performing arts|entertainment|fairground|wedding|live music|arcade|bowling'),
('outdoors',r'outdoor|recreation|hiking|\bski\b|snowboard|\bbike\b|bicycle|cycling|campground|camping|travel|adventure|nature area|kayak|rafting|fishing|hotel|lodging|\binn\b|resort|climbing|skydiving'),
('shopping',r'retail|shopping|\bshop\b|boutique|bookstore|bookshop|antiques?|vintage|gift|apparel|clothing|records|comic|specialty store|furniture|marketplace|vendor market'),
('professional',r'professional|account|financial|insurance|legal|attorney|marketing|consult|staffing|realtor|real estate|architect|engineering|tax service|bookkeep|business service|software|technology|employment|web design|printing'),
('community',r'community|nonprofit|non profit|volunteer|charity|church|library|public service|resources|food rescue|food bank|chamber of commerce|senior center|public media')
]
# Broad directory names must not override more specific professions.
ROUTE = [
('authors',r'(?:^| )(?:for authors|authors|books)$'),
('pets',r'(?:^| )(?:animals|animals pets|animals and pets|pets)$'),
('arts',r'(?:^| )(?:makers|arts crafts makers|arts culture|arts and culture)$'),
('community',r'(?:^| )(?:community|community resources|community and resources|about|contact|get involved|become a contributor)$'),
('education',r'(?:^| )(?:education|classes learning|education learning|education and learning)$'),
('events',r'(?:^| )(?:events|entertainment|entertainment recreation|entertainment and recreation|things to do)$'),
('farm',r'(?:^| )(?:farms local essentials|farms and local essentials|farms)$'),
('food',r'(?:^| )(?:food drink|food and drink)$'),
('wellness',r'(?:^| )(?:health wellness|health and wellness|sports fitness equipment|sports fitness|sports and fitness)$'),
('trades',r'(?:^| )(?:home garden gifts|home garden|home and garden)$'),
('professional',r'(?:^| )(?:professional services|professional business services|claim your business|careers|jobs)$'),
('shopping',r'(?:^| )(?:shopping specialty stores|shopping|shop)$'),
('outdoors',r'(?:^| )(?:outdoor recreation adventure|travel outdoors|travel and outdoors|regions|mountain towns|front range|eastern plains|western slope|southern colorado)$'),
('history',r'(?:^| )history$'),
('photography',r'(?:^| )photography$'),
('community',r'(?:^| )(?:directory|businesses|towns|site map|search|spotlight|blog)$')
]
def pick(s,rules=RULES):
    s=clean(s)
    # Geographic labels in a profile are not the line of business.
    s=re.sub(r'\b(?:estes park|colorado springs|woodland park|winter park|mountain village|commerce city|farmington)\b','',s)
    return next((k for k,r in rules if re.search(r,s,re.I)),None)

# Name- and category-specific rules take precedence over incidental terms in
# long descriptions. These rules cover the most common known listing types.
NAME_RULES = [
    ('authors',r'\bauthors?\b|\bnovelist\b|\bwriter\b|\bpoet\b|publishing|\bpress\b(?=.*(?:book|author))'),
    ('history',r'\bhistoric(?:al)?\b|\bheritage\b|\bmuseum\b|\barchives\b|\bhistoric depot\b|\bpreservation\b|\bhistory\b|\bfarmstead\b'),
    ('community',r'\blibrary\b|\btown hall\b|\bcity hall\b|\bcommunity association\b|\bchamber of commerce\b|\bcommunity foundation\b|\bpublic media\b|\bchurch\b|\btemple\b|\bsenior center\b|\bfood bank\b|\bfood pantry\b|\bfood rescue\b|\bmeals on wheels\b|\bfood assistance\b|\bvolunteer fire\b|\bfire protection district\b|\bnonprofit\b|\bfaith\b|\bhumane society\b(?=.*(?:community|volunteer))'),
    ('professional',r'\bstaffing\b|\brecruit(?:ing|ment)?\b|\bemployment\b|\bjobs\b|\bcareers\b|\barchitecture\b|\barchitects?\b|\baccount(?:ing|ants?)\b|\bbookkeep\w*\b|\bfinancial\b|\binsurance\b|\battorneys?\b|\bmarketing\b|\bconsult(?:ing|ants?)\b|\breal estate\b|\bengineering\b|\bweb design\b|\bcomputer\b|\bsoftware\b|\btechnology\b|\bprinting\b'),
    ('photography',r'\bphotography\b|\bphotographer\b|\bportraits? studio\b|\bold time portraits\b|\bvideography\b|\bfilm production\b|\bvideo production\b|\bphoto studio\b'),
    ('education',r'\buniversity\b|\bcollege\b|\bpreschool\b|\bdaycare\b|\bchildcare\b|\bschool\b$|\bschools\b|\btutor\w*\b|\bclassroom\b|\bmusic lessons\b|\bteaching\b'),
    ('pets',r'\bpets?\b|\banimal hospital\b|\bveterinar\w*\b|\bdog grooming\b|\bkennels?\b|\banimal rescue\b|\bhorse rescue\b|\bwildlife rehabilitation\b|\bhumane society\b|\banimal control\b'),
    ('auto',r'\bautomotive\b|\bauto \b|\bcar repair\b|\bmuffler\b|\bmotorcycle\b|\bmechanic\b|\btire\b|\bdetailing\b|\bdetail hub\b|\bvehicle repair\b|\bcollision\b'),
    ('trades',r'\blocksmith\b|\bplumb\w*\b|\belectrician\b|\belectrical\b|\bconstruction\b|\broofing\b|\bhandyman\b|\bcarpentry\b|\bwell supply\b|\bpump & well\b|\bhvac\b|\bheating\b|\bbuilding supply\b|\blumber\b|\bforestry products\b'),
    ('events',r'\bfairgrounds?\b|\bcounty fair\b|\bevents? center\b|\bevent venue\b|\bfestival\b|\btheat(?:re|er)\b|\bopera house\b|\bmusicians?\b|\bband\b|\bguitarist\b|\bmusic\b$|\bamphitheat\w*\b|\bperforming arts\b|\bbowling\b|\baxe throwing\b|\bice pavilion\b|\bsteampunk festival\b'),
    ('outdoors',r'\bnational park\b|\bstate park\b|\bpark\b$|\btrail\b|\btrails\b|\bcanyon\b|\bwetlands\b|\bwildlife area\b|\bwildlife refuge\b|\bnature area\b|\bnational forest\b|\briver corridor\b|\briver confluence\b|\breservoir\b|\bpond\b|\blake\b|\bwaterfalls?\b|\bscenic byway\b|\bmountain pass\b|\bgolf\b|\bski\b|\bsnowboard\b|\bbicycles?\b|\bbike\b|\bcycling\b|\bclimbing\b|\bskydiving\b|\bcamping\b|\bguesthouse\b|\blodge\b|\bhotel\b|\brv park\b|\bbed & breakfast\b'),
    ('food',r'\bcoffee\b|\bcaf[eé]\b|\brestaurant\b|\bbakery\b|\bbread\b|\bbistro\b|\bbarbecue\b|\bbbq\b|\bbrewing\b|\bbrewery\b|\bdistilling\b|\bwinery\b|\bchocolat\w*\b|\bcheese\b|\bice cream\b|\bpizza\b|\btavern\b|\bchefs?\b|\bdeli\b|\bloaf\b|\bq shack\b|\bcreamery\b|\bdinner\b|\bbiscuit\b|\bscoops\b'),
    ('arts',r'\bpottery\b|\bceramic\w*\b|\bstained glass\b|\bglass art\b|\barts? studio\b|\bart gallery\b|\bfine art\b|\barts? center\b|\bartworks?\b|\bartists?\b|\barts\b|\bartisan\b|\bmakers?\b|\bcrafts?\b|\bjewelry\b|\bwoodwork\w*\b|\bsculpt\w*\b|\bsewing\b|\btailor\w*\b|\balterations\b|\bembroidery\b|\bscreenprint\b|\byarn\b|\bmetal works\b|\btextiles?\b|\bcreative studio\b|\bart & design\b|\bflamework\b'),
    ('farm',r'\bfarms?\b|\branch\b|\borchard\b|\bfarmers market\b|\bgrower\b|\bflower farm\b|\bflorist\b|\bapiary\b|\bdairy\b|\bseed\b|\bgrain\b|\bproduce\b'),
    ('wellness',r'\byoga\b|\bpilates\b|\bwellness\b|\bfitness\b|\bgym\b|\bmassage\b|\bspa\b|\bsalon\b|\bbarber\b|\bskin care\b|\bskincare\b|\bbeauty\b|\bdental\b|\bdentist\b|\bmedical\b|\bchiropract\w*\b|\btattoo\b|\bphysical therapy\b|\boptomet\w*\b|\bacupunct\w*\b'),
    ('shopping',r'\bretail\b|\bshopping\b|\bboutique\b|\bbookshop\b|\bbookstore\b|\bantiques?\b|\bvintage\b|\bgifts?\b|\bapparel\b|\bclothing\b|\bvinyl records\b|\bcomics?\b|\bfurniture\b|\bvendor market\b|\bhardware\b|\bgeneral store\b|\bmercantile\b|\bmarketplace\b'),
]
# Hand-reviewed ambiguous Longmont pages. Match exact slug so no other business
# inadvertently inherits an unrelated theme.
LL_OVERRIDES = {
 'penny-university-coffee-company':'food','dee-o-gee-longmont':'pets',
 'olde-towne-animal-medical-center':'pets','dirtlabs-suspension':'outdoors',
 '5280-staffing-solutions':'professional','labormax-staffing':'professional','rolinc-staffing-search':'professional',
 'amazon-flex':'professional','apprenticeship-gov':'professional','connecting-colorado':'professional',
 'flexjobs':'professional','glassdoor':'professional','indeed':'professional','workforce-boulder-county':'professional',
 'ziprecruiter':'professional','city-of-longmont-careers':'professional','lyft':'auto','uber':'auto','instacart':'shopping',
 'eliot-arts':'arts','firehouse-art-center':'arts','open-window-studio':'arts','longmont-sign-company':'arts',
 'sam-hauser-art-design':'arts','mati-metal-works':'arts','longmont-museum':'history','old-st-stephens-church':'history',
 'longmont-public-media':'community','longmont-public-library':'community','cultivate':'community',
 'longmont-area-chamber-of-commerce':'community','longmont-economic-development-partnership':'community',
 'longmont-buddhist-temple':'community','heart-of-longmont':'community','longmont-meals-on-wheels':'community',
 'longmont-senior-center':'community','st-john-the-baptist-catholic-church':'community','st-john-the-baptist-food-bank':'community',
 'longmont-food-rescue':'community','food-assistance-basic-needs':'community','our-center':'community',
 'table-of-hope-food-pantry':'community','the-round-pantry':'community','recovery-cafe-longmont':'community',
 'colorado-horse-rescue':'pets','colorado-reptile-humane-society':'pets','good-life-refuge':'pets',
 'ollin-farms':'farm','agricultural-heritage-center':'history','hover-farmstead':'history','longmont-florist':'farm',
 'dickens-farm-nature-area':'outdoors','sandstone-ranch-visitors-learning-center':'outdoors','mile-hi-skydiving-center':'outdoors',
 'longmont-recreation-center':'outdoors','longmont-climbing-collective':'outdoors','longmont-baseball-league-cages':'outdoors',
 'longmont-ice-pavilion':'events','grandudes-motorcycle-shop':'auto',
 'antonio-lopez-music':'events','jason-olson-guitarist':'events','violet-press':'arts','plume-furrow':'farm',
 'queso-ra':'food','the-art-of-cheese':'food','the-canvas-local-art-bar':'arts',
 'magic-fairy-candles':'arts','retail-therapy-vendor-market':'shopping','juniper-goods':'shopping','longmont-supply':'shopping',
 'greenfield-architects':'professional','mkt-visibility':'professional','barbed-wire-books':'shopping',
 'the-quill-candle-bookshop':'shopping','composition-shop':'arts','story-scoops-on-the-corner':'food',
 'the-royal-treatment':'wellness','the-flower-bin':'farm','open-theory-cove':'authors'
}
CO_OVERRIDES = {
 'profile-alamosa-woody-s-q-shack':'food','profile-aurora-annette':'food','profile-atwood-kuntz-pump-well-supply':'trades',
 'profile-antonito-riffle-water':'outdoors','profile-atwood-atwood-s-agricultural-landscape':'farm','profile-battlement-mesa-mountain-visual':'photography',
 'profile-bayfield-pine-river-pressworks':'arts','profile-aurora-stanley-marketplace':'shopping',
 'profile-arvada-cussler-museum':'history','profile-canon-city-royal-gorge-museum':'history','profile-broomfield-veterans-museum':'history',
 'profile-yuma-the-orphanage':'arts','profile-bailey-drive-trophies-gifts':'shopping','profile-delta-cocos-flowers':'farm',
 'profile-castle-pines-castle-pines-connection':'community','profile-eads-kiowa-county-press':'community',
 'profile-eads-kiowa-county-independent':'community','profile-cotopaxi-oswald-cattle-company':'farm',
 'profile-cotopaxi-consolidated-schools':'education','profile-cotopaxi-cotopaxi-store':'shopping'
}

def theme_for(nodes,path,town_ids,site):
    main=first(nodes,lambda n:n.tag=='main')
    title=first(nodes,lambda n:n.tag=='title')
    heading=first(nodes,lambda n:n.tag=='h1' and n.main) or first(nodes,lambda n:n.tag=='h1')
    desc=first(nodes,lambda n:n.tag=='meta' and (n.attrs.get('name') or '').lower()=='description')
    header=first(nodes,lambda n:n.tag=='header' and n.classes & HEADER)
    first_tag=first(nodes,lambda n:n.main and n.classes & {'tsw-tag','tag','profile-kicker','ey','category','profile-category'} and n.value)
    summary=first(nodes,lambda n:n.main and n.classes & {'profile-summary','summary'})
    first_p=first(nodes,lambda n:n.main and n.tag=='p' and len(n.value)>30)
    slug=clean(path.stem)
    heading_text=heading.value if heading else (title.value.split('|')[0] if title else slug)
    has_profile=bool((main and (main.classes & {'profile','author-page','community-new-profile'} or 'data-ll-profile' in main.attrs)) or path.stem.startswith('profile-') or any(n.main and n.classes & {'tsw-intro','author-intro','identity'} for n in nodes))
    if (main and 'te-home' in main.classes) or path.stem=='index' or (len(path.parts)==1 and path.stem in town_ids) or (header and header.attrs.get('data-community-town')==path.stem and not has_profile): return 'community','town-home'
    override=(LL_OVERRIDES if site=='longmont' else CO_OVERRIDES).get(path.stem)
    if override:return override,'reviewed-override'
    if not has_profile:
        route=pick(slug,ROUTE)
        if route:return route,'page-type'
        if main and main.classes & {'town-edition-directory','community-directory'}:return 'community','directory'
        title_match=pick(heading_text,NAME_RULES) or pick(heading_text)
        if title_match:return title_match,'heading'
        description=desc.attrs.get('content','') if desc else ''
        return pick(description,NAME_RULES) or pick(description) or 'community','description-or-general'
    # Specific name is most authoritative. A gallery mentioning landscapes
    # remains arts; a museum mentioning photographs remains history.
    name_theme=pick(heading_text,NAME_RULES)
    if name_theme:return name_theme,'profile-name'
    tag=first_tag.value if first_tag else ''
    tag_theme=pick(tag,NAME_RULES) or pick(tag)
    if tag_theme and tag_theme not in {'professional','community'}:return tag_theme,'explicit-profile-tag'
    # Existing directory category links are stronger than incidental prose.
    crumbs=[n for n in nodes if n.main and n.classes & {'crumb','co-crumb','tsw-breadcrumb'}]
    for c in crumbs:
        for n in nodes:
            if n.tag=='a' and (n is c or c.start<n.start<c.end):
                href=(n.attrs.get('href') or '').split('#')[0].split('?')[0]
                t=pick(clean(Path(href).stem),ROUTE)
                if t and t not in {'community','professional'}:
                    return t,'directory-category'
    description=desc.attrs.get('content','') if desc else ''
    lead=summary.value if summary else (first_p.value if first_p else '')
    # Prefer explicit descriptions over broad categories when they are present.
    specific=clean(description or lead)
    specific=re.sub(r'\blandscapes?\b|\bphotographs?\b|\bphotography exhibits?\b|\bhealth[y]? soil\b','',specific)
    # First sentence is usually the core activity, further text is context.
    specific=specific.split('. ')[0]
    primary=pick(specific,NAME_RULES) or pick(specific)
    if primary:return primary,'profile-description'
    return tag_theme or pick(heading_text) or 'professional','profile-category-or-general'

def mast(theme):
    atlas,row=THEMES[theme]; tw,th=362,271.5
    panels=[]
    for i in range(4):
        left='0px' if i==0 else f'calc({i*25}% - var(--slant) + var(--seam))'
        width='25%' if i==0 else 'calc(25% + var(--slant) - var(--seam))'
        view=' '.join(str(v).rstrip('0').rstrip('.') if isinstance(v,float) else str(v) for v in (i*tw+2,row*th+2,tw-4,th-4))
        panels.append(f'<div class="lc-theme-pane" style="--left:{left};--width:{width}"><svg viewBox="{view}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" focusable="false"><image href="/assets/headers/lc-theme-{atlas}.webp" width="1448" height="1086"/></svg></div>')
    return ('<section class="mkt-network-community-mast lc-theme-mast" data-theme="'+theme+'" aria-label="Loving Colorado — Discover the People Behind the Places">'
            '<div class="mkt-mast-copy"><a class="mkt-mast-brand colorado-communities-brand" href="https://lovingcolorado.org/" aria-label="LovingColorado.org home"><img src="/assets/loving-colorado-logo.webp" alt="LovingColorado.org" width="820" height="344"></a><div class="mkt-mast-tagline"><span>Discover the People</span><span>Behind the Places</span></div></div>'
            '<div class="mkt-mast-visual" aria-hidden="true">'+''.join(panels)+'</div></section>')

CSS_LINK=f'<link rel="stylesheet" href="/assets/headers/lc-theme-mast.css?v={VERSION}" data-lc-theme-css="true">'
def transform(source,path,site,town_ids):
    if re.search(r'<meta\b[^>]*http-equiv\s*=\s*["\']?refresh\b',source,re.I):return source,{'status':'redirect'}
    if site=='colorado' and path.as_posix()=='index.html':
        if 'meet-the-makers-source.webp' in source:return source,{'status':'approved-home-reference','theme':'general'}
    scan=Scan(source);nodes=scan.nodes
    header=first(nodes,lambda n:n.tag=='header' and bool(n.classes & HEADER) and n.end)
    masts=[n for n in nodes if n.tag in {'section','div'} and n.classes & MASTS and n.end]
    # A full-width bespoke profile hero replaces the generic community masthead.
    # Ordinary profile photos, logos, inline videos and introductions do not qualify.
    custom_classes={'skunk-concert-hero':'custom-concert','motp-showcase':'custom-video','book-hero':'custom-book','ms-book-hero':'custom-book','corhs-hero':'custom-video','lhs-hero':'custom-video'}
    custom=first(nodes,lambda n:n.tag=='section' and n.end and bool(n.classes & custom_classes.keys()))
    if custom:
        custom_theme=next(custom_classes[k] for k in custom_classes if k in custom.classes)
        outer=[n for n in masts if not any(o.start<n.start<o.end for o in masts)]
        for n in reversed(outer):
            source=source[:n.start]+source[n.end:]
        source=re.sub(r'(<body\b[^>]*)(>)',lambda m:m[0] if 'data-lc-custom-masthead=' in m[1] else m[1]+' data-lc-custom-masthead="true"'+m[2],source,count=1,flags=re.I)
        source=re.sub(r'<link\b[^>]*data-lc-theme-css=["\']true["\'][^>]*>','',source,flags=re.I)
        if 'id="lc-custom-masthead-only"' not in source and 'id="skunk-custom-masthead-only"' not in source:
            source=re.sub(r'</head>','<style id="lc-custom-masthead-only">body[data-lc-custom-masthead="true"] .mkt-network-community-mast,body[data-lc-custom-masthead="true"] .community-mast,body[data-lc-custom-masthead="true"] .ll-live-banner,body[data-lc-custom-masthead="true"] .mkt-makers-header{display:none!important}</style></head>',source,count=1,flags=re.I)
        return source,{'status':'approved-custom-masthead','theme':custom_theme}
    # Only standard community navigation is modified. Custom-branded partner
    # microsites and ordinary redirect/error documents are not community pages.
    if not header and not masts:return source,{'status':'non-community-template'}
    if not header and masts and any(not n.end for n in masts):return source,{'status':'needs-review','reason':'unclosed mast'}
    theme,reason=theme_for(nodes,path,town_ids,site)
    replacement=mast(theme)
    if masts:
        # Replace the outermost standard mast; remove duplicate siblings only.
        outer=[n for n in masts if not any(o.start<n.start<o.end for o in masts)]
        for i,n in reversed(list(enumerate(outer))):
            source=source[:n.start]+(replacement if i==0 else '')+source[n.end:]
    else:
        source=source[:header.end]+replacement+source[header.end:]
    # Replace earlier page-specific masthead styles and old photo attribution only.
    source=re.sub(r'<style\b[^>]*id=["\']lc-theme-mast-style["\'][^>]*>.*?</style>','',source,flags=re.I|re.S)
    source=re.sub(r'<link\b[^>]*data-lc-theme-css=["\']true["\'][^>]*>','',source,flags=re.I)
    source=re.sub(r'<p\b[^>]*>\s*Masthead(?: photograph| portrait and book artwork)?:.*?</p>','',source,flags=re.I|re.S)
    if '</head>' not in source.lower():return source,{'status':'needs-review','reason':'no closing head','theme':theme}
    source=re.sub(r'</head>',CSS_LINK+'</head>',source,count=1,flags=re.I)
    # Bust existing loader URLs so an old cached module cannot replace the static banner.
    source=re.sub(r'(src\s*=\s*["\'](?:[^"\']*/)?(?:network-navigation|masthead)\.js)(?:\?[^"\']*)?(["\'])',lambda m:m[1]+'?v='+VERSION+m[2],source,flags=re.I)
    # Static header must contain four independent photographic viewports and no
    # business-specific asset paths. Verify before writing it.
    verified=Scan(source)
    m=first(verified.nodes,lambda n:'lc-theme-mast' in n.classes and n.end)
    if not m:return source,{'status':'needs-review','reason':'missing static mast','theme':theme}
    final=source[m.start:m.end]
    if final.count('class="lc-theme-pane"')!=4 or final.count(f'/assets/headers/lc-theme-{THEMES[theme][0]}.webp')!=4:return source,{'status':'needs-review','reason':'panel/asset count','theme':theme}
    return source,{'status':'verified-static','theme':theme,'classification':reason}

def main():
    ap=argparse.ArgumentParser();ap.add_argument('site',choices=['colorado','longmont']);ap.add_argument('--root',default='.');ap.add_argument('--report',default='header-audit-report.json');args=ap.parse_args()
    root=Path(args.root);asset_dir=root/'assets/headers'
    for atlas,_ in set(THEMES.values()):
        if not (asset_dir/f'lc-theme-{atlas}.webp').is_file():raise SystemExit(f'Missing illustrative asset: {atlas}')
    if not (asset_dir/'lc-theme-mast.css').is_file():raise SystemExit('Missing static masthead CSS')
    town_ids=set()
    nav=root/'assets/network-navigation.js'
    if nav.exists():
        match=re.search(r'const sites=(\[.*?\]);',nav.read_text(encoding='utf8'),re.S)
        if match:
            try: town_ids={x['id'] for x in json.loads(match[1])}
            except Exception: pass
    pages={};changed=0;errors=[]
    for p in sorted(root.rglob('*.html')):
        path=p.relative_to(root)
        if any(part.lower() in {'.git','archive','archives','backup','backups','design-draft','drafts'} for part in path.parts[:-1]):
            pages[str(path)]={'status':'excluded-archive'};continue
        # Independent creative partner portfolio is not part of the community template.
        if path.parts[0] in {'grimm-fairytales'} and len(path.parts)>1:
            pages[str(path)]={'status':'excluded-partner-microsite'};continue
        try:
            source=p.read_text(encoding='utf8')
            updated,item=transform(source,path,args.site,town_ids)
            if item['status'] in {'verified-static','approved-custom-masthead','approved-home-reference'}:
                # Refresh shared navigation assets even on approved home/custom templates.
                updated=re.sub(r'(src\s*=\s*["\'](?:[^"\']*/)?(?:network-navigation|masthead)\.js)(?:\?[^"\']*)?(["\'])',lambda m:m[1]+'?v='+NAV_VERSION+m[2],updated,flags=re.I)
                updated=re.sub(r'<link\b[^>]*data-lc-section-headings=["\']true["\'][^>]*>','',updated,flags=re.I)

                if updated!=source:
                    p.write_text(updated,encoding='utf8');changed+=1
            if item['status']=='needs-review': errors.append(str(path)+': '+item.get('reason',''))
        except Exception as e:
            item={'status':'needs-review','reason':str(e)};errors.append(str(path)+': '+str(e))
        pages[str(path)]=item
    counts=Counter(x['status'] for x in pages.values())
    themes=Counter(x['theme'] for x in pages.values() if 'theme' in x)
    report={'version':VERSION,'site':args.site,'scanned':len(pages),'status_counts':dict(counts),'themes':dict(themes),'pages':pages}
    (root/args.report).write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
    print(json.dumps({'scanned':len(pages),'changed':changed,'status_counts':counts,'themes':themes,'review':errors},indent=2))
    # Publish only a consistent audit; review exceptions are listed for manual handling.
    if errors:print('Pages requiring review:',len(errors))
if __name__=='__main__': main()
