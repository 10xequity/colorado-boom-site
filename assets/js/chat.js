/* Colorado Boom FAQ chat (v2.55; answers updated v2.64).
   HOW TO ADD AN ANSWER: copy any entry in FAQ below, change t (topic), k (words or
   phrases people type, lowercase) and a (the answer, HTML). Matching scores each
   entry by the words it shares with the question; the best match wins. Anything
   that matches nothing gets the "email admin" reply with the question prefilled.
   Dated lines: wrap them in <li data-show-until="YYYY-MM-DD"> and they retire on
   their own the day after (Denver time), same rule as the rest of the site.
   Public info only: no personal emails or phone numbers (the club line is fine), no player names or ages. */
(function(){
  var EMAIL='admin@coloradoboom.com';
  // Unanswered-question log. Empty = off. To turn on: a Google Form with one
  // short-answer question; LOG_URL = its ".../formResponse" URL, LOG_FIELD = "entry.NNN".
  var LOG_URL='', LOG_FIELD='';

  var M='<a href="mailto:'+EMAIL+'">'+EMAIL+'</a>';
  var FAQ=[
    {t:'Hello',k:['hi','hello','hey','howdy','good morning','good afternoon','good evening'],
     a:'Hi! Ask me about tryouts, fees, practice times, holiday breaks, the Team Store, camps or training. If I don&rsquo;t know, I&rsquo;ll point you to the right email.'},
    {t:'Thanks',k:['thanks','thank you','thx','appreciate','awesome','great','perfect'],
     a:'You&rsquo;re welcome! Anything else, just ask.'},
    {t:'Ages we serve',k:['what ages','ages do you','age range','how old','too young','too old','who can join','who can play','ages'],
     a:'Girls club teams: <b>10U&ndash;18U</b>. Boys ages <b>13&ndash;17</b> train in the same sessions as the girls, same days and times. Younger players start in Littles (ages 6&ndash;9) and youth training (ages 10&ndash;14). <a href="parent-resources.html#new-families">New Family FAQ</a>'},
    {t:'First week free',k:['free','first week','free week','trial','try it','try out a class','free trial'],
     a:'Yes. Youth training includes a <b>free first week</b>, so your athlete can try it before you pay. <a href="https://forms.gle/yvnstZ89psTTLmux7" target="_blank" rel="noopener">Try a Free Week</a>'},
    {t:'MYSPARK',k:['myspark','my spark','spark','denver spark','voucher','scholarship card'],
     a:'Yes. <b>MYSPARK is accepted</b> for youth training. <a href="youth-volleyball-training.html#dev-training">Youth training</a>'},
    {t:'Tryouts',k:['tryout','try out','tryouts','evaluation','evaluate','join the club','join a team','make the team','sign up for club','how do i join','new player'],
     a:'The 2026&ndash;27 season is under way. Remaining roster spots are filled by <b>private evaluation</b>: email '+M+' for an appointment. All skill levels are welcome.<br>2027&ndash;28 tryouts will be announced in <b>April 2027</b>. <a href="tryouts.html">Tryouts</a>'},
    {t:'Open roster spots',k:['open spot','roster spot','open roster','recruiting','openings','spots available','need players','looking for players','which teams','positions open'],
     live:'roster',
     a:'Spots open now: <b>{roster}</b>. Join through a private evaluation: email '+M+'. Willing to try a new position? We&rsquo;ll train you.'},
    {t:'Practice schedule',k:['~practice','practice time','what time','when is practice','~schedule','monday','tuesday','wednesday','thursday','friday','how often','days a week'],
     a:'Club teams practice <b>3 days a week, 5:15&ndash;7:30 PM</b> (Mon/Wed/Fri or Tue/Thu/Fri), always at Boomtown Fieldhouse. Fridays are scrimmage and position work. Your team&rsquo;s days are on <a href="teams.html">Our Club Teams</a>.'},
    {t:'Holiday breaks & cancellations',k:['break','breaks','holiday','holidays','thanksgiving','christmas','new year','new years','cancel','cancelled','canceled','no practice','closed','time off','winter break','vacation'],
     live:'ticker',
     a:'Upcoming dates:<ul>{ticker}</ul>Full calendar: <a href="schedule.html">Club Calendar</a>.'},
    {t:'Club fees',k:['fee','fees','cost','costs','price','prices','how much','dues','tuition','expensive','pay','payment','afford'],
     a:'2026&ndash;27 girls club: <b>$4,500 base fee</b>, plus a committed travel fee by level.<ul><li>11U&ndash;14U Colorado: $4,875 &middot; 14U National: $5,500 (RYL included)</li><li>15U&ndash;18U Regional: $4,500 &middot; Colorado: $5,500 &middot; National: $6,000</li></ul>Uniforms are included. Family travel and RMR membership are separate. Boys fees: email '+M+'. <a href="club.html#fees">Full fee details</a>'},
    {t:'Deposits & payment plans',k:['deposit','payment plan','installment','installments','monthly payment','quarterly','late fee','sibling','discount','sales tax'],
     a:'A <b>$1,000 non-refundable deposit</b> is due at signing and counts toward your total. The rest is paid quarterly (Sept, Dec, March) or monthly by request. A <b>$300 sibling discount</b> applies per additional sibling. Late payments get a 3-day grace period, then a $100 fee. <a href="club.html#fees">Payment details</a>'},
    {t:'Leaving the team',k:['quit','refund','leave the team','leaving','withdraw','drop out','cancel club','injury','injured','switch clubs','release'],
     a:'Accepting a spot is a <b>season-long commitment</b>, and families are responsible for the full season&rsquo;s fees. The exception is a season-ending injury, where remaining dues may be prorated. Players can&rsquo;t switch clubs mid-season unless released. Questions: '+M+'.'},
    {t:'Financial aid',k:['financial aid','scholarship','scholarships','help paying','assistance','work study','hardship','low income','grant'],
     a:'Two options: the RMR <b>work-study program</b> (families earn toward fees by working RMR events) and need-based scholarships through <b>Chance Sports</b> or the <b>Colorado Athletics Foundation</b>. <a href="parent-resources.html#financial-aid">Financial aid options</a>'},
    {t:'Age groups',k:['age group','age groups','what age','which age','birthday','birth date','born','division','what division','how old','grade'],
     a:'USA Volleyball age groups go by <b>birth date, not grade</b>. For 2026&ndash;27, for example, 14U is born on or after July 1, 2012, and 18U on or after July 1, 2008. <a href="club.html#age-groups">Full age chart</a>'},
    {t:'Team levels',k:['level','levels','regional','national','colorado level','difference between','competitive','travel team'],
     a:'Teams play at <b>Regional, Colorado or National</b> level. Every level has the same $4,500 base fee; higher levels add committed travel tournaments. 11U&ndash;13U play Colorado; National starts at 14U. <a href="club.html#team-levels">Team levels explained</a>'},
    {t:'Teams & coaches',k:['~team','~coach','~coaching','rosters','staff','coaching staff','who coaches','my team'],
     a:'Each team&rsquo;s coaches, practice days and tournament schedule are on <a href="teams.html">Our Club Teams</a>. Meet the staff on <a href="coaching-staff.html">Coaching Staff</a>. Fall league teams are on <a href="ryl-teams.html">RYL Teams</a>.'},
    {t:'Girls club',k:['girls','girl','daughter','girls club','girls season'],
     a:'Girls club runs <b>10U&ndash;18U</b>, November through June. <a href="girls-club.html">Girls Club</a> has the season tournament schedule.'},
    {t:'Boys club',k:['boys','boy','son','boys club','boys season','boys fees'],
     a:'This season, boys ages <b>13&ndash;17</b> train in the same sessions as the girls, same days and times (youth training). Club teams are girls 10U&ndash;18U. <a href="youth-volleyball-training.html#dev-training">Youth training</a> &middot; <a href="boys-club.html">Boys Club</a> (season info)'},
    {t:'RYL youth league',k:['ryl','youth league','rocky mountain youth league','fall league'],
     a:'RYL is the RMR&rsquo;s fall league (Sept&ndash;Oct, Sundays) for 14U and under. It&rsquo;s <b>included</b> for rostered 14U-and-under club players; the RYL-only season is $500. <a href="youth-volleyball-training.html#ryl">RYL details</a> &middot; <a href="ryl-teams.html">RYL Teams</a>'},
    {t:'Team Store',k:['store','team store','club store','spirit wear','gear','merch','merchandise','shirt','shirts','hat','hoodie','apparel','buy','shop'],
     a:'Two stores:<ul><li><b>Club Store</b> (spirit wear: T-shirts, Rhone shirts, hats). Order online, <b>pickup only</b> at Boomtown Fieldhouse. <a href="store/" target="_blank" rel="noopener">Shop &amp; pick up</a></li><li><b>Adidas uniform store</b> (BSN Sports), shipped to your home. <a href="https://bsnteamsports.com/shop/2026Boom" target="_blank" rel="noopener">Shop online</a> &middot; access code <b>2026Boom</b></li></ul><a href="parent-resources.html#team-store">Team Store page</a>'},
    {t:'Uniforms',k:['uniform','uniforms','jersey','jerseys','adidas','replacement','sizing','size','fitting','access code','warmup','warm-ups'],
     a:'The Adidas uniform package (both jerseys, shorts, warm-ups) is <b>included</b> in club fees. For a replacement or extra piece, order from the <a href="https://bsnteamsports.com/shop/2026Boom" target="_blank" rel="noopener">Adidas uniform store</a>, access code <b>2026Boom</b>. New players: email '+M+' to schedule a uniform fitting.'},
    {t:'Camps',k:['camp','camps','clinic','clinics','winter camp','summer camp','break camp','day camp'],
     a:'Full-day camps at Boomtown Fieldhouse, ages 8&ndash;16, grouped by age and skill:<ul><li data-show-until="2026-12-23">Winter Session 1: Dec 21&ndash;23</li><li data-show-until="2026-12-30">Winter Session 2: Dec 28&ndash;30</li><li data-show-until="2027-07-22">Summer: Jun 14&ndash;17, Jul 5&ndash;8, Jul 19&ndash;22, 2027 (email to register)</li></ul>Break camps: $240 for 3 days, $120 half days. <a href="volleyball-camps.html#camps">Camp details &amp; registration</a>'},
    {t:'Youth training & Littles',k:['training','skills','skills training','youth','little','littles','little spikers','developmental','beginner','beginners','young','kids','6 year','7 year','8 year','membership','never played','first time','new to volleyball','myspark'],
     a:'One <b>Skills Training Membership</b> covers every session:<ul><li>Littles, ages 6&ndash;9: Tue/Thu, 5:00&ndash;6:30 PM</li><li>Developmental, ages 8&ndash;16: Tue/Thu, 5:00&ndash;6:30 PM</li><li>Advanced Training (Advanced Skills 14+ and Advanced Club Training): Monday&ndash;Thursday, 5:00&ndash;7:00 PM</li></ul>Boys ages 13&ndash;17 train in the same sessions as the girls. $295/month (2x a week) or $150/month (1x a week, and the club-member rate). First week free; cancel anytime; MYSPARK accepted. <a href="youth-volleyball-training.html#dev-training">Programs</a>'},
    {t:'Advanced Training',k:['advanced training','open gym','open gyms','drop in','drop-in','pickup','walk in'],
     a:'<b>Advanced Training</b> runs <b>Monday&ndash;Thursday, 5:00&ndash;7:00 PM</b> at Boomtown Fieldhouse in Aurora. $150 per month for club girls.<ul><li data-show-until="2026-12-30">Holiday exception: <b>club members only</b> open gym, <b>4&ndash;7 PM</b> on <b>Dec 21&ndash;23</b> and <b>Dec 28&ndash;30</b>.</li></ul>We no longer run regular open gyms. Questions or to join: email '+M+'. <a href="youth-volleyball-training.html#advanced-training">Advanced Training</a>'},
    {t:'Private lessons',k:['private','lesson','lessons','one on one','1 on 1','1-on-1','group training','personal coach'],
     a:'<b>Private 1-on-1</b> from $80 per session; <b>group training</b> $50 per player (2 or more). Email '+M+' with the player&rsquo;s age, experience and goals, and we&rsquo;ll match a coach and times. <a href="youth-volleyball-training.html#private-lessons">Lessons</a>'},
    {t:'Girls League',k:['girls league','league','fall','high school season'],
     a:'Girls League: girls 14U&ndash;18U, August to October, <b>$80 for 8 weeks</b> of match play and skill work at Boomtown Fieldhouse. <a href="youth-volleyball-training.html#girls-league">Girls League</a>'},
    {t:'Outdoor & beach',k:['beach','sand','grass','outdoor','summer','doubles'],
     a:'Summer grass and sand play runs through our partner Boomtown Athletics, and the summer grass league is included with club membership. <a href="youth-volleyball-training.html#outdoor">Outdoor programs</a>'},
    {t:'Location',k:['where','location','address','directions','located','facility','gym','fieldhouse','boomtown','parking','aurora','map'],
     a:'All practices are at <b>Boomtown Fieldhouse</b>, 14200 E Alameda Ave, Aurora, CO 80012 (15 volleyball courts). <a href="https://www.google.com/maps/search/?api=1&amp;query=14200+E+Alameda+Ave+Aurora+CO+80012" target="_blank" rel="noopener">Get directions</a>'},
    {t:'Contact',k:['contact','email','phone','call','talk to','reach','question for','speak','someone','human','person','director'],
     a:'Email is the fastest way to reach the club: '+M+'. Club phone: <a href="tel:+17207730069">(720) 773-0069</a>. You can also find us on Instagram, <a href="https://www.instagram.com/coboomvb" target="_blank" rel="noopener">@coboomvb</a>.'},
    {t:'RMR / USAV membership',k:['membership','usav','usa volleyball','rmr','rocky mountain region','sportsengine','register with rmr','tryout membership'],
     a:'Every player needs a <b>USA Volleyball / RMR membership</b>, bought through the RMR. New players can start with the $20 tryout/RYL membership ($15 applies toward the full one). Memberships run Sept 1 to Aug 31. <a href="https://www.rmrvolleyball.org/page/show/6822049-membership" target="_blank" rel="noopener">RMR membership</a>'},
    {t:'Offers (OCS)',k:['offer','offers','ocs','portal','commit','commitment','accept','accepted'],
     a:'Club offers come through the RMR <b>Online Commitment System</b>, by email from offers@rmr.vstarvolleyball.com (add it to your contacts). You have <b>48 hours</b> to accept, and accepting commits you to the club for the season. <a href="tryouts.html#ocs">How offers work</a>'},
    {t:'What to bring',k:['bring','what to bring','should i bring','wear','equipment','shoes','knee pads','kneepads','need to buy','what do i need','gear list'],
     a:'Bring <b>court shoes</b> (no running shoes), <b>knee pads</b>, a water bottle and athletic clothes. Club players also want a ball for reps at home. Uniforms are provided.'},
    {t:'Playing time',k:['playing time','play time','court time','bench','sit','starter','starting','equal time'],
     a:'Match playing time isn&rsquo;t guaranteed or split evenly. Coaches weigh skill, matchup, position, attitude and practice attendance. Every player gets heavy reps: three practices a week plus Boomtown drop-in. <a href="parent-resources.html#commitment">More on commitment</a>'},
    {t:'Missed practice & other sports',k:['miss','missed','missing','absent','makeup','make up','other sports','multi sport','multi-sport','conflict','school sport'],
     a:'Colorado Boom supports multi-sport athletes. Makeup practices are available on alternate days, and players can practice with another team group to work around conflicts. Let your coach know ahead of time.'},
    {t:'Tournaments',k:['tournament','tournaments','power','powers','game','games','match','matches','compete','competition','gate fee','spectator','scores','tm2','aes','weekend'],
     a:'RMR Power tournaments are one-day Sunday events across Colorado; schedules post on TM2/AES by the Wednesday before, and play usually starts at 8 AM. Most events charge about $10 per spectator per day. Your team&rsquo;s slate is on <a href="teams.html">Our Club Teams</a>.'},
    {t:'Travel',k:['travel','out of state','hotel','hotels','trip','away','qualifier','qualifiers','nationals'],
     a:'Regional teams stay in state. Colorado (15U&ndash;18U) adds 2 committed travel events and National adds 3; 11U&ndash;14U Colorado has 1. The travel fee covers coaches&rsquo; travel and entry fees; family travel is separate. <a href="club.html#team-levels">Team levels</a>'},
    {t:'Club calendar',k:['calendar','events','upcoming','whats happening','what is happening','dates'],
     a:'Advanced Training and events are on the live <a href="schedule.html">Club Calendar</a>. Members manage bookings in the <a href="https://colorado-boom.gymdesk.com/login" target="_blank" rel="noopener">Club Login</a>.'},
    {t:'Holiday party',k:['party','holiday party','celebration','christmas party','cobo'],
     a:'<ul><li data-show-until="2026-12-11">Practice &amp; Holiday Party: <b>Fri, Dec 11, 5:15&ndash;8 PM</b>, all teams.</li></ul>Other events are on the <a href="schedule.html">Club Calendar</a>.'},
    {t:'Picture day',k:['picture','pictures','photo','photos','team photo','picture day'],
     a:'<ul><li data-show-until="2027-01-15">Picture Day &amp; Team Bonding: <b>Fri, Jan 15 at 5:15 PM</b>, all teams.</li></ul>Watch the <a href="schedule.html">Club Calendar</a> for updates.'},
    {t:'Club login',k:['login','log in','account','~password','gymdesk','booking','bookings','my account'],
     a:'Members manage bookings and payments in the <a href="https://colorado-boom.gymdesk.com/login" target="_blank" rel="noopener">Club Login</a> portal. Trouble signing in? Email '+M+'.'},
    {t:'Coaching jobs',k:['job','hiring','hire','hiring coaches','coaching job','be a coach','work for','coach for','apply','application','employment','career','volunteer coach'],
     a:'We&rsquo;re hiring paid head coaches, assistants and trainers. Practices are 5:15&ndash;7:30 PM on weekdays. <a href="join-our-staff.html">Hiring page</a>, or send your coaching background to '+M+'.'},
    {t:'Team parent volunteer',k:['volunteer','team parent','help out','parent volunteer'],
     a:'Team parents help with communication, tournament logistics and team spirit. Interested? <a href="mailto:'+EMAIL+'?subject=Team%20Parent%20Volunteer">Email to volunteer</a>.'},
    {t:'SafeSport',k:['safesport','safe sport','background check','safety'],
     a:'All coaches and directors are SafeSport-trained and background-checked. Players who are 18, or turn 18 before Aug 31, must complete USAV SafeSport certification.'},
    {t:'College recruiting',k:['college','recruit','recruiting','recruited','scholarship to play','ncaa','eligibility'],
     a:'Club is the main path to college volleyball. D1/D2 coaches can contact athletes from June 15 after sophomore year. Talk to your club coach early about goals. <a href="club.html#faq">Recruiting FAQ</a>'},
    {t:'Rules & positions',k:['rule','rules','scoring','score','positions','position','libero','setter','rotation','rotations','net height','fault'],
     a:'New to the sport? See <a href="volleyball-rules.html">Volleyball Rules Explained</a> and <a href="volleyball-positions.html">Volleyball Positions</a>.'},
    {t:'Concerns',k:['concern','complaint','problem','issue','upset','24 hour','sideline','behavior'],
     a:'Start with an email to '+M+'; we follow a clear chain of communication. After an emotional match, please wait 24 hours before contacting a coach. <a href="parent-resources.html#sideline">Sideline guide</a>'},
    {t:'Playing up',k:['play up','playing up','older team','older age group'],
     a:'Players can play up an age group through the RMR process. Talk with your director before committing: email '+M+'.'}
  ];

  var SUGGEST=['Tryouts','Club fees','Practice schedule','Holiday breaks & cancellations','Team Store','Camps','Contact'];

  function today(){
    try{ return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Denver'}).format(new Date()); }
    catch(e){ return new Date().toISOString().slice(0,10); }
  }
  function norm(s){ return ' '+s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9+]+/g,' ').trim()+' '; }

  // Score: phrase 3, word 2, "~word" (too common to decide alone) 1. Plurals/-ing count.
  // A question needs 2+ points to get an answer, so one common word is not enough.
  function score(q,e){
    var s=0;
    e.k.forEach(function(k){
      var weak=k.charAt(0)==='~', n=norm(weak?k.slice(1):k).trim();
      if(new RegExp(' '+n+(n.length>3?'(s|es|ing)?':'')+' ').test(q)) s+=weak?1:(n.indexOf(' ')>0?3:2);
    });
    return s;
  }
  function best(text){
    var q=norm(text), top=null, hi=0;
    FAQ.forEach(function(e){ var s=score(q,e)+(norm(e.t)===q?5:0); if(s>hi){hi=s;top=e;} });
    return hi>=2?top:null;
  }

  // Live bits read from the page itself so the bot never disagrees with the banners.
  function live(kind){
    var t=today();
    if(kind==='roster'){
      var a=document.querySelector('.announcement');
      var txt=(a?a.textContent:'').split('Now Recruiting:')[1]||'';
      txt=txt.split(/Join through/)[0].replace(/\s+/g,' ').replace(/\s*•\s*/g,' · ').trim();
      return txt?esc(txt):'12s any position (2&ndash;3) · 15 Colorado middle · 16 Colorado pin &amp; setter';
    }
    var items=[].slice.call(document.querySelectorAll('.rb-list:not([aria-hidden]) li')).filter(function(li){
      var d=li.getAttribute('data-show-until'); return !(d&&t>d);
    }).map(function(li){ return '<li>'+li.innerHTML+'</li>'; });
    return items.length?items.join(''):'<li>No breaks or cancellations posted right now.</li>';
  }
  function esc(s){ var d=document.createElement('div'); d.textContent=s; return d.innerHTML; }

  function answerHTML(e){
    var h=e.a;
    if(e.live) h=h.replace('{'+e.live+'}',live(e.live));
    return h;
  }
  function fallbackHTML(q){
    var href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Website question')+'&body='+encodeURIComponent('My question: '+q+'\n\n');
    return 'I don&rsquo;t have an answer for that yet. Please email <a href="'+href+'">'+EMAIL+'</a> and the club will get back to you. Your question is filled in for you.';
  }
  function logUnanswered(q){
    if(!LOG_URL||!LOG_FIELD) return;
    try{
      var b=new URLSearchParams(); b.append(LOG_FIELD,q.slice(0,500));
      fetch(LOG_URL,{method:'POST',mode:'no-cors',body:b});
    }catch(e){}
  }

  // ---------- UI ----------
  var btn=document.createElement('button');
  btn.type='button'; btn.className='cb-chat-btn';
  btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-controls','cb-chat');
  btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><span>Questions?</span>';
  btn.setAttribute('aria-label','Open club questions chat');

  var box=document.createElement('div');
  box.id='cb-chat'; box.className='cb-chat'; box.hidden=true;
  box.setAttribute('role','dialog'); box.setAttribute('aria-labelledby','cb-chat-title');
  box.innerHTML=
    '<div class="cb-chat-head"><h2 id="cb-chat-title">Colorado Boom Help</h2>'+
    '<button type="button" class="cb-chat-x" aria-label="Close chat">&times;</button></div>'+
    '<div class="cb-chat-log" role="log" aria-live="polite" aria-label="Chat messages" tabindex="0"></div>'+
    '<form class="cb-chat-form"><label for="cb-chat-q" class="cb-sr">Type your question</label>'+
    '<input id="cb-chat-q" type="text" autocomplete="off" maxlength="300" placeholder="Ask a question…">'+
    '<button type="submit">Send</button></form>';
  document.body.appendChild(btn); document.body.appendChild(box);

  var log=box.querySelector('.cb-chat-log'), input=box.querySelector('input'), started=false;

  function say(html,who){
    var m=document.createElement('div'); m.className='cb-msg cb-'+who;
    if(who==='user') m.textContent=html; else m.innerHTML=html;
    var t=today();
    [].slice.call(m.querySelectorAll('[data-show-until]')).forEach(function(el){ if(t>el.getAttribute('data-show-until')) el.remove(); });
    log.appendChild(m); log.scrollTop=log.scrollHeight; return m;
  }
  function chips(list){
    var w=document.createElement('div'); w.className='cb-chips';
    list.forEach(function(t){
      var b=document.createElement('button'); b.type='button'; b.textContent=t;
      b.addEventListener('click',function(){ ask(t); });
      w.appendChild(b);
    });
    log.appendChild(w); log.scrollTop=log.scrollHeight;
  }
  function ask(q){
    q=q.trim(); if(!q) return;
    say(q,'user');
    var e=best(q);
    if(e){ say(answerHTML(e),'bot'); }
    else { say(fallbackHTML(q),'bot'); logUnanswered(q); }
  }
  function open(){
    box.hidden=false; btn.setAttribute('aria-expanded','true'); btn.classList.add('cb-open');
    if(!started){ started=true; say('Hi! I can answer common questions about Colorado Boom. Pick a topic or type your own.','bot'); chips(SUGGEST); }
    input.focus();
  }
  function close(){
    box.hidden=true; btn.setAttribute('aria-expanded','false'); btn.classList.remove('cb-open'); btn.focus();
  }
  btn.addEventListener('click',function(){ box.hidden?open():close(); });
  box.querySelector('.cb-chat-x').addEventListener('click',close);
  box.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  box.querySelector('form').addEventListener('submit',function(e){ e.preventDefault(); ask(input.value); input.value=''; });

  // Test hook for the offline check script; harmless in the browser.
  window.__cbChat={best:best,FAQ:FAQ};
})();
