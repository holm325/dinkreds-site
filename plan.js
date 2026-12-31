// A friend's plan, answered in the browser without the app (0161, docs/plan-svar-uden-appen.md). Loaded by 404.html for
// dinkreds.dk/forbind/<token>?plan=k|e:<id>. Uses the building blocks there. Everything shown comes from
// link_plan().
//   sharedPlan(token, plan, otherwise): otherwise() shows the plain invitation page, when this one can't.
function sharedPlan(token, plan, otherwise) {
  var STORE = 'svar:' + plan;
  var ua = navigator.userAgent;
  var android = /Android/i.test(ua);
  var iphone = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var here = 'https://dinkreds.dk/forbind/' + token + '?plan=' + plan;

  // Your answer's key, kept in this browser only: with it you see your answer again and can change it. A link from your
  // calendar brings it along (&svar=); it is taken out of the address, so a link you copy from here isn't yours.
  var keep = function (k) { key = k; try { localStorage.setItem(STORE, k); } catch (e) {} };
  var key = null;
  try { key = localStorage.getItem(STORE); } catch (e) {}
  var brought = (location.search.match(/[?&]svar=([0-9a-f-]{36})/i) || [])[1];
  if (brought) {
    keep(brought);
    try { history.replaceState(null, '', location.pathname + location.search.replace(/&svar=[0-9a-f-]{36}/i, '')); } catch (e) {}
  }

  // Once per browser and plan, only counted.
  function seen(what) {
    try { if (localStorage.getItem(what + ':' + plan)) return; localStorage.setItem(what + ':' + plan, '1'); } catch (e) {}
    rpc('link_seen', { p_what: what }).catch(function () {});
  }

  // ---- Building blocks ----
  function face(p, you) {
    var letter = initial(p.name, you ? 'you' : '');
    return p.face ? picture('face', DB.url + '/functions/v1/link/photo?t=' + token + '&p=' + plan + '&f=' + p.face, letter) : letter;
  }

  // Who is in: the owner first (when they are), those in Kreds, then those who answered here.
  function whoIn(c) { return c.people.filter(function (p) { return p.in; }).concat(c.web); }
  // Its photo (its own, 0166; a place's event's), else the drawing the app shows; its mark, its name and who sent it.
  function top(c, low) {
    var p = c.plan, art = drawn(p, p.text, p.place_id);
    var own = p.own_photo ? DB.url + '/functions/v1/link/photo?t=' + token + '&p=' + plan + '&f=plan' : p.photo_path ? pub(p.photo_path) : art;
    var s = new Date(p.starts_at), e = new Date(p.expires_at), kind = p.kind === 'e' ? 'place' : 'friend';
    var h = hero(own, art, whenMark(kind, s, e), p.text, sender(c));
    if (low) h.className += ' low';
    return h;
  }
  // Someone can send an event they aren't in on themselves: then it doesn't say they are coming.
  function asks(c) { return c.name + (c.owner_in ? ' vil gerne have dig med' : ' har sendt dig det her'); }
  function sender(c) {
    var owner = c.people.filter(function (p) { return p.owner; })[0] || { name: c.name };
    return el('div', 'from', null, face(owner), el('span', '', asks(c)));
  }
  function what(c, cal) {
    var p = c.plan, s = new Date(p.starts_at), e = new Date(p.expires_at), right = null;
    if (cal) { right = anchor('pill', 'Læg i kalender', calendar(c)); if (android) right.target = '_blank'; }
    var when = whenFact(s, e, right, p.meet);
    if (c.answer && c.answer.moved) when.children[1].insertBefore(el('span', 'new', 'Nyt tidspunkt'), when.children[1].firstChild);
    return facts(when, where(p.place_name, p.place, p.city), ticket(p.price, p.link));
  }
  // Faces in a row, a name under each; the rest only as a number. `you`: your answer, landing last.
  function people(all, more, you) {
    var row = el('ul', 'people'), n = 12;
    var one = function (p, name, cls) { row.appendChild(el('li', cls || '', null, face(p, cls), el('span', '', name))); };
    if (you) one(you, 'Dig', 'lands');
    all.slice(0, n).forEach(function (p) { one(p, p.name); });
    var rest = more + Math.max(0, all.length - n);
    if (rest) row.appendChild(el('li', '', null, el('span', 'face rest', '+' + rest)));
    return row;
  }
  // "Vi ses onsdag", only when the friend is in on it themselves, and not for a day you haven't said yes to.
  function seeYou(c, name) {
    var s = new Date(c.plan.starts_at), now = new Date();
    if (c.answer.moved && s > now) return 'Det er flyttet, ' + name + '.';
    if (!c.owner_in) return 'Du er med, ' + name + '.';
    if (s <= now) return 'Vi ses, ' + name + '.';
    var word = dayWord(s, now, true);
    return 'Vi ses ' + (/\d/.test(word) ? 'den ' + said(s, { day: 'numeric', month: 'long' }) : word.toLowerCase()) + ', ' + name + '.';
  }
  function openInApp(ask, text) { return el('p', 'app', null, document.createTextNode(ask), anchor('', text, 'kreds://forbind/' + token + '?plan=' + plan + (key ? '&svar=' + key : ''))); }

  // Android has Google Calendar; everyone else opens a calendar file.
  function calendar(c) {
    var p = c.plan;
    var href = DB.url + '/functions/v1/link/calendar?t=' + token + '&p=' + plan + (key ? '&k=' + key : '');
    if (android) {
      var z = function (d) { return new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); };
      href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(p.text)
        + '&dates=' + z(p.starts_at) + '/' + z(p.expires_at)
        + '&location=' + encodeURIComponent([p.place_name, p.place].filter(Boolean).join(', '))
        + '&details=' + encodeURIComponent(c.name + ' inviterede dig. Se her, om noget er ændret:\n' + here + (key ? '&svar=' + key : '') + (DEV ? '&db=dev' : ''));
    }
    return href;
  }
  // The link is copied on the way, with your answer: Kreds takes it from the clipboard the first time it opens.
  function getApp(e) {
    e.preventDefault();
    seen('get_app');
    var go = function () { location.href = APP_STORE; };
    copy(here + (key ? '&svar=' + key : '')).then(go, go);
  }

  // ---- The pages ----
  var last = null; // what link_plan said last
  function failed(b, line) { b.disabled = false; line.textContent = 'Det gik ikke igennem. Prøv igen.'; }

  function invited(c) {
    var all = whoIn(c), n = all.length + c.more;
    var act = el('form', 'bar'); act.noValidate = true;
    var line = el('p', 'line'); line.setAttribute('role', 'status');
    if (c.plan.full) {
      act.appendChild(el('p', 'line', 'Der er ikke flere pladser.'));
    } else {
      var input = el('input'); input.type = 'text'; input.maxLength = 24; input.autocomplete = 'given-name'; input.placeholder = 'Dit fornavn';
      input.setAttribute('aria-label', 'Dit fornavn'); input.setAttribute('enterkeyhint', 'done');
      var yes = el('button', 'main', 'Jeg kommer'); yes.type = 'submit';
      var field = el('div', 'name', null, input, yes);
      input.addEventListener('input', function () { field.classList.remove('missing'); line.textContent = ''; });
      act.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!input.value.trim()) { field.classList.add('missing'); line.textContent = 'Skriv dit fornavn, så ' + (n > 1 ? 'de andre ved, hvem der kommer.' : c.name + ' ved, det er dig.'); input.focus(); return; }
        answer(true, input.value, yes, line);
      });
      // Without a name nobody can be told; then it is only said here.
      var no = button('quiet', 'En anden gang', function () { if (input.value.trim()) answer(false, input.value, no, line); else anotherTime(c, false); });
      [line, field, no].forEach(function (x) { act.appendChild(x); });
    }
    show(asks(c), top(c), body(what(c), n ? el('section', 'section', null, el('h2', '', 'Hvem er med'), people(all, c.more)) : null,
      iphone ? openInApp('Har du appen Kreds? ', 'Åbn den her') : null), act);
  }

  function isIn(c) {
    var name = c.answer.name, all = whoIn(c), now = new Date();
    var past = new Date(c.plan.starts_at) <= now;
    var chat = null;
    if (!android && c.chat.length) {
      chat = el('section', 'chat'); chat.setAttribute('aria-label', 'Fra snakken i Kreds');
      c.chat.forEach(function (m) { chat.appendChild(el('div', '', null, face(m), el('span', 'says', m.text))); });
    }
    var act = el('div', 'bar');
    var line = el('p', 'line'); line.setAttribute('role', 'status');
    // Kreds is only for iPhone yet: on Android there is nothing to get, so neither the button nor the start of the chat.
    if (!android) {
      var get = anchor('main', 'Hent Kreds, og skriv med ' + (all.some(function (p) { return !p.owner; }) ? 'de andre' : c.name), APP_STORE);
      get.addEventListener('click', getApp);
      act.appendChild(get);
    } else if (!past) {
      var cal = anchor('main', 'Læg i kalender', calendar(c)); cal.target = '_blank';
      act.appendChild(cal);
    }
    var out = button('quiet', 'Jeg kan ikke alligevel', function () { answer(false, '', out, line); });
    act.appendChild(line); act.appendChild(out);
    // They can't be told here: the page is where a change is seen.
    var note = (android ? '' : 'Du er med, også uden appen. ') + (past ? '' : 'Ændrer noget sig, står det her.');
    var ticket = c.plan.kind === 'e' && !past && ticketOf(c.plan.price, c.plan.link).needed;
    show('Du er med · Kreds', top(c, true),
      body(el('section', 'section', null, el('h2', 'see', seeYou(c, name)), people(all, c.more, { name: name }), ticket ? el('p', 'soft', 'Husk billet.') : null, note ? el('p', 'soft', note.trim()) : null), what(c, !past && !android), chat), act);
  }

  function anotherTime(c, told) {
    var act = null;
    if (!c.plan.full) {
      var line = el('p', 'line'); line.setAttribute('role', 'status');
      var back = button('second', 'Jeg kommer alligevel', function () { if (told) answer(true, '', back, line); else invited(c); });
      act = el('div', 'bar', null, line, back);
    }
    // The plan stays on the page: opened again later, it says what you said no to.
    show('En anden gang · Kreds', top(c, true),
      body(el('section', 'section', null, el('h2', 'see', 'Fint. En anden gang.'), told ? el('p', 'soft', 'Vi siger det til ' + c.name + '.') : null), what(c)), act);
  }

  // Over: you had answered, so you are told what became of it.
  function over(c) {
    var why = c.why === 'cancelled' ? (c.kind === 'k' ? c.name + ' har aflyst.' : 'Det er aflyst.') : c.why === 'gone' ? 'Planen er her ikke længere.' : 'Det er slut.';
    show(why + ' · Kreds', plain(why, c.text));
  }

  function inKreds() {
    show('Kreds', plain('Planen ligger i Kreds nu.'), el('div', 'bar', null, anchor('main', 'Åbn i Kreds', 'kreds://forbind/' + token + '?plan=' + plan)));
  }

  function draw(c) {
    last = c;
    if (c.state === 'claimed') return inKreds();
    if (c.state === 'over' && c.answer) return over(c);
    if (c.state !== 'open') return otherwise();
    if (!c.answer) return invited(c);
    return c.answer.answer === 'in' ? isIn(c) : anotherTime(c, true);
  }

  function answer(yes, name, b, line) {
    b.disabled = true; line.textContent = '';
    rpc('link_answer', { p_token: token, p_plan: plan, p_name: name, p_yes: yes, p_key: key }).then(function (c) {
      if (c.key) keep(c.key);
      draw(c);
      window.scrollTo(0, 0);
    }).catch(function () { failed(b, line); });
  }

  function look() { return rpc('link_plan', { p_token: token, p_plan: plan, p_key: key }); }
  look().then(function (c) { draw(c); if (c.state === 'open') seen('opened'); })
    .catch(otherwise);
  // Back to the page after a while: the time, who is in and the chat as they are now. Not while you are answering.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible' || !last || !last.answer) return;
    look().then(draw).catch(function () {});
  });
}
