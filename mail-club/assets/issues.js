/* ------------------------------------------------------------------
   Other than Works Mail Club — one shared set of rules for issues.

   Every public page (archive / about / subscribe) and /admin use these
   functions, so "이번 호 / 지난 호" is decided in exactly one place:

     · a letter is 이번 호 (current) when its publish date is today or
       later — "today" is the date in Seoul (Asia/Seoul), not the
       visitor's own time zone;
     · a letter is 지난 호 (past) when that date has already gone by;
     · Soreng can override either way from /admin (status_override).

   Data written before this file existed has `dispatch` instead of
   `publish_date`, and a month without any date at all — both are read
   here without touching the stored data.

   Plain ES5 on purpose: it runs in an iPhone in-app viewer as well.
-------------------------------------------------------------------*/
(function (w) {
  'use strict';

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* YYYY-MM-DD in Seoul, whatever the device says its time zone is. */
  function todaySeoul() {
    try {
      var f = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
      });
      var s = f.format(new Date());
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) { return s; }
    } catch (e) { /* older browser — fall through */ }
    var d = new Date(Date.now() + 9 * 60 * 60 * 1000);
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  }

  /* 2026-12-26 · 2026.12.26 · 2026/12/26 → 2026-12-26 (anything else → '') */
  function isoDay(v) {
    var m = String(v || '').trim().match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/);
    if (!m) { return ''; }
    var y = +m[1], mo = +m[2], da = +m[3];
    if (mo < 1 || mo > 12 || da < 1 || da > 31) { return ''; }
    return y + '-' + pad(mo) + '-' + pad(da);
  }

  function monthOf(it) {
    var m = String((it && it.month) || '').trim().match(/^(\d{4})[-\/.](\d{1,2})$/);
    return m ? m[1] + '-' + pad(+m[2]) : '';
  }

  /* The date a letter goes to the post office. Missing date → the club's
     own rule, the 26th of its month; missing everything → ''. */
  function publishDate(it) {
    if (!it) { return ''; }
    return isoDay(it.publish_date) || isoDay(it.dispatch) ||
      (monthOf(it) ? monthOf(it) + '-26' : '');
  }

  /* 'current' | 'past' */
  function statusOf(it, today) {
    if (!it) { return 'past'; }
    if (it.status_override === 'current') { return 'current'; }
    if (it.status_override === 'past') { return 'past'; }
    var d = publishDate(it);
    if (!d) { return 'past'; }
    return d >= (today || todaySeoul()) ? 'current' : 'past';
  }

  var EN_MON = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  var EN_MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* "12월 26일" | "26 December 2026" */
  function dateLong(d, lang) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || '');
    if (!m) { return ''; }
    var y = +m[1], mo = +m[2], da = +m[3];
    if (lang === 'ko') { return y + '년 ' + mo + '월 ' + da + '일'; }
    return da + ' ' + EN_MON[mo - 1] + ' ' + y;
  }

  /* "12월 26일" | "26 Dec" — for badges and cards */
  function dateShort(d, lang) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || '');
    if (!m) { return ''; }
    var mo = +m[2], da = +m[3];
    if (lang === 'ko') { return mo + '월 ' + da + '일'; }
    return da + ' ' + EN_MON3[mo - 1];
  }

  /* Status badge, both languages — one string each. */
  function badge(it, today) {
    var d = publishDate(it);
    var cur = statusOf(it, today) === 'current';
    if (!d) {
      return cur ? { en: 'This issue', ko: '이번 호' } : { en: 'Past issue', ko: '지난 호' };
    }
    if (cur) {
      return {
        en: 'This issue · posts ' + dateShort(d, 'en'),
        ko: '이번 호 · ' + dateShort(d, 'ko') + ' 발송 예정'
      };
    }
    return {
      en: 'Past issue · posted ' + dateLong(d, 'en'),
      ko: '지난 호 · ' + dateLong(d, 'ko') + ' 발송'
    };
  }

  /* Blocks in reading order. An issue written before the block editor
     existed has only note + photos — turned into the same blocks here so
     the detail page needs one renderer, and the stored data stays as is. */
  function blocksOf(it) {
    var out = [];
    if (!it) { return out; }
    var b = it.blocks;
    if (Object.prototype.toString.call(b) === '[object Array]' && b.length) {
      b.forEach(function (x) {
        if (!x || !x.type) { return; }
        if (x.type === 'image') {
          if (x.src) { out.push(x); }
        } else if (x.type === 'heading' || x.type === 'text') {
          out.push(x);
        }
      });
      return out;
    }
    var ko = String(it.note_ko || '').trim(), en = String(it.note_en || '').trim();
    if (ko || en) { out.push({ type: 'text', text_ko: ko, text_en: en }); }
    var imgs = [];
    if (it.cover) { imgs.push(it.cover); }
    (it.images || []).forEach(function (s) { if (s && imgs.indexOf(s) < 0) { imgs.push(s); } });
    imgs.forEach(function (s) { out.push({ type: 'image', src: s }); });
    return out;
  }

  /* Every photo of an issue, cover first, no repeats. */
  function photosOf(it) {
    var out = [];
    if (!it) { return out; }
    if (it.cover) { out.push(it.cover); }
    (it.images || []).forEach(function (s) { if (s && out.indexOf(s) < 0) { out.push(s); } });
    blocksOf(it).forEach(function (b) {
      if (b.type === 'image' && b.src && out.indexOf(b.src) < 0) { out.push(b.src); }
    });
    return out;
  }

  function byDateDesc(a, b) {
    var da = publishDate(a), db = publishDate(b);
    if (da !== db) { return da < db ? 1 : -1; }
    return String(b.month || '').localeCompare(String(a.month || ''));
  }
  function byDateAsc(a, b) { return -byDateDesc(a, b); }

  /* { current: [soonest first], past: [newest first] } */
  function split(list, today) {
    var t = today || todaySeoul();
    var cur = [], past = [];
    (list || []).forEach(function (it) {
      if (!it) { return; }
      if (statusOf(it, t) === 'current') { cur.push(it); } else { past.push(it); }
    });
    cur.sort(byDateAsc);
    past.sort(byDateDesc);
    return { current: cur, past: past };
  }

  /* One line of summary for cards: the note, or the item list. */
  function summary(it, lang) {
    if (!it) { return ''; }
    var ko = String(it.note_ko || '').trim(), en = String(it.note_en || '').trim();
    if (lang === 'ko') {
      return ko || en || (it.items_ko || []).join(' · ') || (it.items_en || []).join(' · ') || '';
    }
    return en || ko || (it.items_en || []).join(' · ') || (it.items_ko || []).join(' · ') || '';
  }

  function title(it, lang) {
    if (!it) { return ''; }
    var ko = String(it.title_ko || '').trim(), en = String(it.title_en || '').trim();
    if (lang === 'ko') { return ko || en || (it.month || 'Issue'); }
    return en || ko || (it.month || 'Issue');
  }

  /* Items, one list, both languages side by side by position. */
  function itemsPaired(it) {
    var en = (it && it.items_en) || [], ko = (it && it.items_ko) || [];
    var n = Math.max(en.length, ko.length), out = [];
    for (var i = 0; i < n; i++) { out.push({ en: en[i] || ko[i] || '', ko: ko[i] || en[i] || '' }); }
    return out.filter(function (x) { return x.en || x.ko; });
  }

  function find(list, id) {
    var hit = null;
    (list || []).forEach(function (it) { if (it && it.id === id) { hit = it; } });
    return hit;
  }

  /* URL for the detail page — id is enough, the page reads the JSON. */
  function issueHref(it) {
    return 'issue.html?id=' + encodeURIComponent((it && it.id) || '');
  }

  /* 후기 메뉴 — reviews.json 에 후기가 하나라도 있으면 상단 메뉴의
     '후기' 링크를 보여 주고, 비어 있으면 감춘 채로 둔다. 링크는 페이지에
     hidden 으로 적혀 있고(스크립트가 없어도 빈 후기 화면을 권하지 않음),
     푸터 링크와 주소는 그대로 남겨 두어 reviews.html 로는 언제든 갈 수 있다. */
  function revealReviews() {
    var nodes = document.querySelectorAll('[data-nav="reviews"]');
    if (!nodes.length) { return; }
    try {
      fetch('data/reviews.json', { cache: 'no-store' }).then(function (r) {
        return r.ok ? r.json() : null;
      }).then(function (list) {
        if (Object.prototype.toString.call(list) !== '[object Array]' || !list.length) { return; }
        for (var i = 0; i < nodes.length; i++) { nodes[i].removeAttribute('hidden'); }
      }).catch(function () {});
    } catch (e) { /* no fetch — the link simply stays as written */ }
  }

  /* 결제 링크가 아직 비어 있을 때(data/config.json 의 patreon_url·gumroad_url·paypal_url·payhip_url 이
     모두 없음) 상단·히어로 버튼의 문구를 지금 모드에 맞춘다.
       · mode 'beta'     — 페이지에 적힌 그대로 둔다(선착순 50명 무료 신년 레터).
       · mode 'waitlist' — 오픈 알림 문구로 바꾼다(무료 시범이 끝난 뒤).
     결제 링크가 채워지면 손대지 않고 'Subscribe' 문구로 돌아온다. */
  function applyWaitlistCta() {
    var nodes = document.querySelectorAll('[data-waitlist-cta]');
    if (!nodes.length) { return; }
    try {
      fetch('data/config.json', { cache: 'no-store' }).then(function (r) {
        return r.ok ? r.json() : {};
      }).then(function (cfg) {
        cfg = cfg || {};
        if (cfg.patreon_url || cfg.gumroad_url || cfg.paypal_url || cfg.payhip_url) { return; }
        if ((cfg.mode || 'beta') === 'beta') { return; }
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          var en = n.querySelector('.t-en'), ko = n.querySelector('.t-ko');
          if (en) { en.textContent = n.getAttribute('data-waitlist-en') || 'Join waitlist'; }
          if (ko) { ko.textContent = n.getAttribute('data-waitlist-ko') || '오픈 알림 받기'; }
          var h = n.getAttribute('href') || '';
          if (h.charAt(0) !== '#') { n.setAttribute('href', 'subscribe.html#join'); }
        }
      }).catch(function () {});
    } catch (e) { /* no fetch — the button keeps the wording in the page */ }
  }

  /* ------------------------------------------------------------------
     신년 레터 시범(테스트 멤버 무료 신청) 접수 마감.

     마감은 둘 중 먼저 오는 쪽입니다. 소형 님 기준 그대로입니다.
       · 50자리가 차면 — data/config.json 의 beta_closed 를 true 로
         (관리자 설정 탭에서 한 번 누르면 됩니다)
       · 2026-12-25 23:59:59(서울)이 지나면 — beta_deadline

     마감이면 페이지 위쪽 버튼은 '구독하기'(정회원)로 바뀌고,
     subscribe.html 은 테스트 멤버 탭과 신청서를 내리고 정회원을 먼저 엽니다.

     설정을 못 읽으면(파일 없음·옛 설정) 마감이 아닌 것으로 봅니다 —
     지금처럼 무료 신청 창이 그대로 보이는 쪽이 방문자에게 덜 놀랍습니다.
  ------------------------------------------------------------------ */
  function betaClosed(cfg, now) {
    cfg = cfg || {};
    if (cfg.beta_closed === true) { return true; }
    var t = Date.parse(String(cfg.beta_deadline || ''));
    if (isNaN(t)) { return false; }
    return (typeof now === 'number' ? now : Date.now()) > t;
  }

  /* data-beta-cta 가 적힌 버튼만 문구를 바꿉니다. */
  function applyBetaCta() {
    var nodes = document.querySelectorAll('[data-beta-cta]');
    if (!nodes.length) { return; }
    try {
      fetch('data/config.json', { cache: 'no-store' }).then(function (r) {
        return r.ok ? r.json() : {};
      }).then(function (cfg) {
        if (!betaClosed(cfg)) { return; }
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          var en = n.querySelector('.t-en'), ko = n.querySelector('.t-ko');
          if (en) { en.textContent = n.getAttribute('data-beta-closed-en') || 'Subscribe'; }
          if (ko) { ko.textContent = n.getAttribute('data-beta-closed-ko') || '구독하기'; }
          var h = n.getAttribute('href');
          if (h && h.charAt(0) !== '#') { n.setAttribute('href', 'subscribe.html#join'); }
        }
      }).catch(function () {});
    } catch (e) { /* no fetch — the button keeps the wording in the page */ }
  }

  /* 사진 설명(alt) — 화면 언어를 따라간다. data-alt-ko 가 적힌 사진만
     대상이고, JavaScript 가 없으면 페이지에 적힌 alt 그대로 남는다. */
  function applyLangAlt() {
    var ko = document.getElementById('lang-ko');
    var isKo = !!(ko && ko.checked);
    var list = document.querySelectorAll('img[data-alt-ko]');
    for (var i = 0; i < list.length; i++) {
      var img = list[i];
      if (!img.getAttribute('data-alt-en')) {
        img.setAttribute('data-alt-en', img.getAttribute('alt') || '');
      }
      var en = img.getAttribute('data-alt-en') || '';
      img.setAttribute('alt', isKo ? (img.getAttribute('data-alt-ko') || en) : en);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { revealReviews(); applyWaitlistCta(); applyBetaCta(); applyLangAlt(); });
  } else {
    revealReviews();
    applyWaitlistCta();
    applyBetaCta();
    applyLangAlt();
  }
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t && t.name === 'lang') { applyLangAlt(); }
  });

  w.OTWMC = {
    todaySeoul: todaySeoul,
    isoDay: isoDay,
    monthOf: monthOf,
    publishDate: publishDate,
    statusOf: statusOf,
    dateLong: dateLong,
    dateShort: dateShort,
    badge: badge,
    blocksOf: blocksOf,
    photosOf: photosOf,
    split: split,
    summary: summary,
    title: title,
    itemsPaired: itemsPaired,
    find: find,
    issueHref: issueHref,
    betaClosed: betaClosed,
    applyBetaCta: applyBetaCta,
    revealReviews: revealReviews,
    applyLangAlt: applyLangAlt
  };
})(window);
