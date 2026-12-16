from pathlib import Path
from html.parser import HTMLParser
from html import escape
from urllib.parse import urlsplit
import re, sys

ROOT = Path(sys.argv[1])
DOMAIN = sys.argv[2].lower().removeprefix("www.")
BASE_PATH = sys.argv[3]
SCRIPT_URL = BASE_PATH.rstrip("/") + "/assets/external-links.js"
SKIP = {"archive", "archives", "draft", "drafts", "design-draft", "node_modules", "vendor", ".github", ".git", "admin", "downloads"}
def is_external(href):
    try:
        u = urlsplit(href.strip())
        if u.scheme.lower() not in ("", "http", "https") or not u.netloc:
            return False
        host = (u.hostname or "").lower().removeprefix("www.")
        if host != DOMAIN:
            return True
        return BASE_PATH != "/" and not (u.path == BASE_PATH.rstrip("/") or u.path.startswith(BASE_PATH))
    except ValueError:
        return False

ATTR = re.compile(r'''(?is)(\s+)([^\s"'<>/=]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'=<>\x60]+))?''')
def set_attr(tag, name, value):
    for m in ATTR.finditer(tag):
        if m.group(2).lower() == name:
            return tag[:m.start()] + m.group(1) + name + '="' + escape(value, quote=True) + '"' + tag[m.end():]
    suffix = '/>' if tag.endswith('/>') else '>'
    return tag[:-len(suffix)] + ' ' + name + '="' + escape(value, quote=True) + '"' + suffix

class Rewriter(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.source = source
        self.starts = [0]
        self.starts.extend(m.end() for m in re.finditer('\n', source))
        self.edits = []
    def handle_starttag(self, tag, attrs):
        if tag != 'a':
            return
        values = dict(attrs)
        if not values.get('href') or not is_external(values['href']):
            return
        raw = self.get_starttag_text()
        result = raw
        if values.get('target') != '_blank':
            result = set_attr(result, 'target', '_blank')
        rel = (values.get('rel') or '').split()
        if 'noopener' not in [x.lower() for x in rel]:
            result = set_attr(result, 'rel', ' '.join(rel + ['noopener']))
        if result != raw:
            line, col = self.getpos()
            pos = self.starts[line-1] + col
            self.edits.append((pos, pos+len(raw), result))
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
    def result(self):
        result = self.source
        for a,b,v in reversed(self.edits):
            result = result[:a] + v + result[b:]
        return result

def process(path):
    raw = path.read_bytes()
    try:
        source = raw.decode('utf-8')
    except UnicodeDecodeError:
        print(f'Skip non-UTF-8 page: {path}')
        return 0, 0
    parser = Rewriter(source)
    parser.feed(source)
    parser.close()
    updated = parser.result()
    # Only full website documents need the runtime helper; do not inject scripts into templates or inert asset previews.
    relpath = path.relative_to(ROOT)
    if ('assets' not in relpath.parts and re.search(r'<html(?:\s|>)', updated, re.I)
            and re.search(r'</body\s*>', updated, re.I) and SCRIPT_URL not in updated):
        last = list(re.finditer(r'</body\s*>', updated, re.I))[-1]
        updated = updated[:last.start()] + '<script defer src="' + SCRIPT_URL + '"></script>' + updated[last.start():]
    if updated != source:
        path.write_bytes(updated.encode('utf-8'))
        return 1, len(parser.edits)
    return 0, 0

pages = links = 0
for path in ROOT.rglob('*.html'):
    if any(part.lower() in SKIP for part in path.relative_to(ROOT).parts[:-1]):
        continue
    p,l=process(path);pages+=p;links+=l
print(f'External-link policy: updated {pages} pages and {links} external anchor tags')
