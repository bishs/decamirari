#!/usr/bin/env python3
"""Check new stories and merge them into feed.json.   usage: add.py APP_DIR YYYY-MM-DD new.json [more.json ...]
Refuses the whole batch if any story breaks a rule. Drops stories added more than KEEP days ago."""
import datetime as dt, json, os, re, sys
KEEP, MAX_AGE = 21, 65
app, today, files = sys.argv[1], dt.date.fromisoformat(sys.argv[2]), sys.argv[3:]
topics = json.load(open(f'{app}/topics.json'))
path = f'{app}/feed.json'
items = json.load(open(path))['items'] if os.path.exists(path) else []
ids, urls, bad, new = {i['id'] for i in items}, {i['url'] for i in items}, [], []
for f in files:
    for c in json.load(open(f)):
        def no(why): bad.append(f"{c.get('id')}: {why}")
        b, _, s = c['topic'].partition('/')
        if s not in topics.get(b, {}).get('subs', {}): no('unknown topic ' + c['topic'])
        if not re.fullmatch(r'[a-z0-9-]+', c['id']): no('bad id')
        if not (isinstance(c['difficulty'], int) and 1 <= c['difficulty'] <= 10): no('difficulty')
        if not 0 <= (today - dt.date.fromisoformat(c['published'])).days <= MAX_AGE: no('published ' + c['published'])
        if not c['url'].startswith('https://'): no('url')
        for k in ('title', 'summary', 'deeper'):
            for l in ('en', 'es'):
                if not c[k].get(l, '').strip(): no(f'{k}.{l} missing')
        if c.get('image') and not (c['image']['url'].startswith('https://') and c['image'].get('credit')): no('image needs https url and credit')
        if c['id'] in ids or c['url'] in urls: print('skipped duplicate', c['id']); continue
        ids.add(c['id']); urls.add(c['url']); new.append({**c, 'added': str(today)})
if bad: sys.exit('Nothing written:\n' + '\n'.join(bad))
items = [i for i in new + items if (today - dt.date.fromisoformat(i['added'])).days <= KEEP]
json.dump({'updated': str(today), 'items': items}, open(path, 'w'), ensure_ascii=False, indent=1)
print(len(new), 'added,', len(items), 'in feed')
