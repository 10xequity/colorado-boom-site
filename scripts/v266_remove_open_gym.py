# v2.66: remove Open Gym; only offering is Advanced Training Mon-Thu 5-7 PM (owner 2026-12-04)
import glob,io
def rw(p,f):
    s=open(p,encoding='utf-8',newline='').read(); n=f(s)
    if n!=s: open(p,'w',encoding='utf-8',newline='').write(n); print('edited',p)
SH=[('Open Gyms &amp;<br>Tryouts &#9662;','Tryouts &amp;<br>Training &#9662;'),
('<a href="tryouts.html#open-gyms" role="menuitem">Open Gyms</a>','<a href="youth-volleyball-training.html#advanced-training" role="menuitem">Advanced Training</a>'),
('<li><a href="tryouts.html">Open Gyms &amp; Tryouts</a></li>','<li><a href="tryouts.html">Tryouts</a></li>'),
('<li><a href="tryouts.html">Open Gym</a></li>','<li><a href="youth-volleyball-training.html#advanced-training">Advanced Training</a></li>'),
('<a href="tryouts.html">Tryouts &amp; Open Gyms</a>','<a href="tryouts.html">Tryouts</a>'),
('Open Gyms &amp; Tryouts','Tryouts'),
('v2.65 · 2026-12-03','v2.66 · 2026-12-04'),('chat.js?v=2.65','chat.js?v=2.66')]
for p in glob.glob('*.html'):
    rw(p,lambda s:[s:=s.replace(a,b) for a,b in SH][-1])
rw('scripts/gen_v7.js',lambda s:s.replace('<span>Open Gyms &amp; Tryouts</span>','<span>Tryouts &amp; Training</span>'))
rw('assets/css/styles.css',lambda s:s.replace('"Open Gyms & Tryouts"','"Tryouts & Training"'))
