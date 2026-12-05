# v2.66 page-specific edits: Open Gym removed (owner 2026-12-04)
def edit(p, pairs):
    s = open(p, encoding='utf-8', newline='').read()
    for a, b in pairs:
        if a not in s:
            raise SystemExit('MISSING in %s: %s' % (p, a[:70]))
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8', newline='').write(s)

def rd(p): return open(p, encoding='utf-8', newline='').read()
def wr(p, s): open(p, 'w', encoding='utf-8', newline='').write(s)

TM = '<span class="nw">Mon&ndash;Thu</span> &middot; <span class="nw">5:00&ndash;7:00 PM</span>'

# ---- tryouts.html
s = rd('tryouts.html')
a = s.index('  <!-- ===== [TO-04b]'); b = s.index('  <!-- ===== [TO-07]')
s = s[:a] + s[b:]
a = s.index('  <!-- ===== [TO-02] OPEN GYM (first) ====='); b = s.index('  <!-- ===== [TO-06]')
new = '''  <!-- ===== [TO-02] ADVANCED TRAINING (v2.66: Open Gym removed, owner 2026-12-04; old #open-gyms / #open-gym-tryouts / #advanced-skills links land here) ===== -->
  <section id="advanced-training" data-section="TO-02" class="bg-white">
    <span id="open-gyms"></span><span id="open-gym-tryouts"></span><span id="advanced-skills"></span>
    <div class="container narrow" style="text-align:center;">
      <h2 class="section-title">Advanced Training</h2>
      <p class="section-subtitle">Advanced volleyball training for Denver-metro players at Boomtown Fieldhouse, Aurora.</p>
      <div class="times-callout">
        <span class="big">Monday&ndash;Thursday &middot; 5:00&ndash;7:00 PM</span>
        <span class="sub">Advanced Training is not a tryout. Want a roster spot this season? Private evaluations: <a class="ulink" href="mailto:admin@coloradoboom.com?subject=Tryout%20appointment">admin@coloradoboom.com</a></span>
      </div>
      <div class="cta-inline"><a href="https://forms.gle/yvnstZ89psTTLmux7" target="_blank" rel="noopener" class="btn btn-teal">Try a Free Week</a></div>
    </div>
  </section>
'''
s = s[:a] + new + s[b:]
for x, y in [
    ('<a href="#open-gyms">Open Gym</a>\n      <a href="#advanced-skills">Advanced Skills</a>', '<a href="#advanced-training">Advanced Training</a>'),
    ('plus open gym dates on the club calendar.', 'plus Advanced Training Monday&ndash;Thursday, 5&ndash;7 PM.'),
    ('"name":"Tryouts & Open Gyms"', '"name":"Tryouts"'),
    ('<h1>Tryouts &amp; Open Gyms</h1>', '<h1>Tryouts &amp; Advanced Training</h1>'),
    ('come to tryouts / open gym instead', 'email for a private evaluation instead')]:
    if x not in s: print('tryouts miss', x)
    s = s.replace(x, y)
wr('tryouts.html', s)

# ---- youth page
s = rd('youth-volleyball-training.html')
a = s.index('  <!-- ===== [PG-05] Open Gym'); b = s.index('  <!-- ===== [PG-02g]')
new = '''  <!-- ===== [PG-05] Advanced Training (v2.66: Open Gym removed, owner 2026-12-04; Advanced Training runs Mon-Thu 5-7 PM; old #open-gym link lands here) ===== -->
  <section id="advanced-training" data-section="PG-05" class="bg-teal-d">
    <span id="open-gym"></span>
    <div class="container narrow" style="text-align:center;">
      <h2 class="section-title">Advanced Training</h2>
      <p class="section-subtitle" style="margin-bottom:18px;">Advanced volleyball training for Denver-metro players, at Boomtown Fieldhouse in Aurora.</p>
      <div class="times-callout">
        <span class="big">Advanced Training</span>
        <span class="sub">Every week &middot; <span class="nw">Mon&ndash;Thu</span> &middot; <span class="nw">5:00&ndash;7:00 PM</span></span>
        <span class="sub">Boomtown Fieldhouse</span>
      </div>
      <p class="prose">Questions or not sure it fits? Email <a class="ulink" href="mailto:zhu@coloradoboom.com?subject=Advanced%20Training">zhu@coloradoboom.com</a>.</p>
      <div class="cta-inline"><a href="mailto:zhu@coloradoboom.com?subject=Advanced%20Training" class="btn btn-gold">Email Zhu to Join</a></div>
    </div>
  </section>
'''
s = s[:a] + new + s[b:]
s = s.replace('<a href="#open-gym">Open Gym</a>', '<a href="#advanced-training">Advanced Training</a>')
old = '<span class="nw">Tues / Thurs</span> &middot; <span class="nw">5:00&ndash;7:00 PM</span>'
print('youth adv time reps', s.count(old))
s = s.replace(old, TM)
s = s.replace('one membership, every Tue/Thu session', 'one membership, every session')
s = s.replace('private lessons, open gym and leagues.', 'private lessons and leagues.')
wr('youth-volleyball-training.html', s)

# ---- programs
edit('programs.html', [
    ('lessons, open gym and leagues. First week free.', 'advanced training Mon&ndash;Thu 5&ndash;7 PM, lessons and leagues. First week free.'),
    ('camps, clinics and open gym for', 'camps, clinics and advanced training for'),
    ('#open-gym .ulink', '#advanced-training .ulink')])

# ---- fees
s = rd('fees-schedule.html')
s = s.replace('lesson, open gym, league and club fees', 'lesson, league and club fees').replace('#open-gym .ulink', '#advanced-training .ulink')
s = s.replace('          <tr><td>Open gym</td><td>$20 per session</td></tr>\n', '')
s = s.replace('          <tr><td>Advanced Mechanics</td><td>Club girls only</td><td>Wednesday</td></tr>\n', '')
s = s.replace('          <tr><td>Open gym</td><td>Boys &amp; girls 10+, any club</td><td>Dates on the <a class="ulink" href="schedule.html#calendar">club calendar</a></td></tr>\n', '')
s = s.replace('<td>Tues / Thurs &middot; 5:00&ndash;7:00 PM</td>', '<td>Mon&ndash;Thu &middot; 5:00&ndash;7:00 PM</td>')
s = s.replace('Skills Training Membership (every Tue/Thu session)', 'Skills Training Membership (every session)')
wr('fees-schedule.html', s)

# ---- schedule
s = rd('schedule.html')
s = s.replace('live schedule of open gyms, training sessions, and tryouts', 'live schedule of advanced training sessions and tryouts')
s = s.replace('Live schedule of open gyms, training sessions, and tryouts', 'Live schedule of advanced training sessions and tryouts')
s = s.replace('<p>Open gyms, training, and tryouts at', '<p>Advanced training and tryouts at')
a = s.index('          <tr><td>Open Gym, ages 10+'); b = s.index('\n', a) + 1
s = s[:a] + s[b:]
adv = '<td>Tues / Thurs</td><td>5:00&ndash;7:00 PM</td>'
print('sched adv reps', s.count(adv))
s = s.replace('<tr><td>14+ Advanced Skills &amp; Mechanics</td>' + adv, '<tr><td>Advanced Training (14+ Advanced Skills &amp; Mechanics)</td><td>Mon&ndash;Thu</td><td>5:00&ndash;7:00 PM</td>')
s = s.replace('<tr><td>Advanced Club Training</td>' + adv, '<tr><td>Advanced Club Training</td><td>Mon&ndash;Thu</td><td>5:00&ndash;7:00 PM</td>')
wr('schedule.html', s)

# ---- girls / boys
for p in ('girls-club.html', 'boys-club.html'):
    edit(p, [('Summer Open Gyms (dates on the <a class="ulink" href="schedule.html#calendar">calendar</a>) &amp; Group Training (T/Th)',
              'Advanced Training (Mon&ndash;Thu, 5&ndash;7 PM; see the <a class="ulink" href="schedule.html#weekly">schedule</a>)')])

# ---- club
edit('club.html', [('Start at an open gym, come to tryouts,', 'Start with Advanced Training, come to tryouts,')])

# ---- index
edit('index.html', [
    ('open gyms posted on the club calendar, and tournament-ready', 'advanced training Monday&ndash;Thursday, and tournament-ready'),
    ('Open gyms, training, and tryouts at Boomtown Fieldhouse: live', 'Advanced training and tryouts at Boomtown Fieldhouse: live'),
    ('Open gym dates are posted on the <a class="ulink" href="schedule.html#calendar">club calendar</a>.', 'Advanced Training runs Monday&ndash;Thursday, 5&ndash;7 PM.'),
    ('<dt>Open Gym</dt><dd>Dates posted on the <a href="schedule.html#calendar" style="text-decoration:underline;">club calendar</a></dd>', '<dt>Advanced Training</dt><dd>Mon&ndash;Thu, 5&ndash;7 PM</dd>'),
    ('Drop in to open gym, sign up', 'Try Advanced Training, sign up'),
    ('Open Gyms & Tryouts (drop)', 'Tryouts & Training (drop)')])

# ---- legal
edit('legal.html', [('register for tryouts, open gyms, training,', 'register for tryouts, training,')])

# ---- llms
edit('llms.txt', [
    ('Open gym dates are posted on the club calendar.', 'Advanced Training runs Monday to Thursday, 5 to 7 PM.'),
    ('[Tryouts and Open Gyms]', '[Tryouts]'),
    ('how to try out, open gym, and how RMR', 'how to try out (private evaluations by appointment) and how RMR'),
    ('live calendar of open gyms, training sessions and tryouts', 'live calendar of advanced training sessions and tryouts')])
