/* 아더댄웍스 예약 웹앱 공통 모듈 (index.html / admin.html 공용)
   - config.json 의 appsScriptUrl 이 비어 있으면 데모 모드로 동작합니다.
   - 개인정보는 index.html/admin.html 에 넣지 않습니다(가명 데모 데이터만).
*/
(function () {
  'use strict';

  var OTW = {};
  var CFG = { url: '', adminKey: '' };
  var LS_USER = 'otw_booking_user';
  var LS_DEMO = 'otw_booking_demo_v3';

  /* ---------- 날짜 ---------- */
  function p2(n) { n = String(n); return n.length < 2 ? '0' + n : n; }
  function fmtDate(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function todayStr() { return fmtDate(new Date()); }
  function nowStr() { var d = new Date(); return fmtDate(d) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function addDays(dateStr, n) {
    var a = dateStr.split('-').map(Number);
    var d = new Date(a[0], a[1] - 1, a[2] + n);
    return fmtDate(d);
  }
  function dowOf(dateStr) {
    var a = dateStr.split('-').map(Number);
    return ['일', '월', '화', '수', '목', '금', '토'][new Date(a[0], a[1] - 1, a[2]).getDay()];
  }
  function md(dateStr) { var a = dateStr.split('-').map(Number); return a[1] + '.' + a[2]; }
  function dtStr(date, time) { return date + ' ' + time; }

  OTW.todayStr = todayStr; OTW.nowStr = nowStr; OTW.addDays = addDays;
  OTW.dowOf = dowOf; OTW.md = md; OTW.dtStr = dtStr; OTW.p2 = p2;

  /* ---------- 설정 ---------- */
  OTW.loadConfig = function () {
    return fetch('./config.json?ts=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .then(function (j) {
        if (j && j.appsScriptUrl) CFG.url = String(j.appsScriptUrl).trim();
        if (j && j.adminKey) CFG.adminKey = String(j.adminKey);
        OTW.url = CFG.url;
        OTW.mode = CFG.url ? 'live' : 'demo';
        OTW.adminKey = CFG.adminKey;
        return { mode: OTW.mode, url: OTW.url };
      });
  };

  /* ---------- 서버 호출 (JSONP → 실패 시 POST) ---------- */
  function jsonp(p) {
    return new Promise(function (resolve, reject) {
      var name = 'otw_cb_' + Math.random().toString(36).slice(2);
      var s = document.createElement('script');
      var qs = Object.keys(p).map(function (k) {
        return encodeURIComponent(k) + '=' + encodeURIComponent(p[k]);
      }).join('&');
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; clean(); reject(new Error('timeout')); } }, 15000);
      function clean() { clearTimeout(timer); delete window[name]; if (s.parentNode) s.parentNode.removeChild(s); }
      window[name] = function (data) { if (done) return; done = true; clean(); resolve(data); };
      s.onerror = function () { if (done) return; done = true; clean(); reject(new Error('network')); };
      s.src = OTW.url + (OTW.url.indexOf('?') >= 0 ? '&' : '?') + qs + '&callback=' + name;
      document.head.appendChild(s);
    });
  }

  function post(p) {
    return fetch(OTW.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(p),
      redirect: 'follow'
    }).then(function (r) { return r.text(); }).then(function (t) {
      try { return JSON.parse(t); } catch (e) { throw new Error('bad_response'); }
    });
  }

  OTW.call = function (action, params) {
    var p = Object.assign({ action: action }, params || {});
    if (OTW.mode === 'demo') {
      return new Promise(function (res) {
        setTimeout(function () { res(DEMO.handle(p)); }, 120);
      });
    }
    return jsonp(p).then(function (r) {
      if (r && r.ok === false && r.error === 'unknown_action') return post(p);
      return r;
    }).catch(function () { return post(p); });
  };

  /* ---------- 로그인 기억 ---------- */
  OTW.getUser = function () {
    try { return JSON.parse(localStorage.getItem(LS_USER) || 'null'); } catch (e) { return null; }
  };
  OTW.setUser = function (u) {
    try { if (u) localStorage.setItem(LS_USER, JSON.stringify(u)); else localStorage.removeItem(LS_USER); } catch (e) {}
  };

  /* ================= 데모 저장소 ================= */
  var DEMO = {};
  var STATUS = { booked: '예약완료', attend: '출석', absent: '결석', cancel: '취소', moved: '변경' };
  var OCCUPY = [STATUS.booked, STATUS.attend, STATUS.absent];

  function demoSeed() {
    var base = todayStr();
    var classes = [];
    var i, d;
    // 오늘부터 8주: 목 10:00 · 목 19:30 · 토 10:00 · 수 10:00
    for (i = 0; i < 57; i++) {
      d = addDays(base, i);
      var w = dowOf(d);
      if (w === '목') {
        classes.push(mkClass('D' + d.replace(/-/g, '') + '1000', d, '10:00', '정규반 · 목 오전', 6));
        classes.push(mkClass('D' + d.replace(/-/g, '') + '1930', d, '19:30', '정규반 · 목 저녁', 6));
      } else if (w === '토') {
        classes.push(mkClass('D' + d.replace(/-/g, '') + '1000', d, '10:00', '정규반 · 토 오전', 6));
      } else if (w === '수') {
        if (d.slice(0, 7) > '2026-12') classes.push(mkClass('D' + d.replace(/-/g, '') + '1000', d, '10:00', '정규반 · 수 오전 (신규)', 6));
        if (i < 22) classes.push(mkClass('D' + d.replace(/-/g, '') + '2030', d, '20:30', '12월 빈티지 온라인반', 10));
      }
    }
    // 데모 예약 2건
    var b1 = null, b2 = null;
    var firstVintage = classes.filter(function (c) { return c.time === '20:30'; })[0];
    var todayDinner = classes.filter(function (c) { return c.date === base && c.time === '19:30'; })[0];
    var bookings = [];
    if (firstVintage) {
      bookings.push({ bookingId: 'B' + 'DEMO0001', at: nowStr(), classId: firstVintage.classId, date: firstVintage.date, time: firstVintage.time, className: firstVintage.name, name: '김하늘', pin: '1234', status: STATUS.booked, memo: '데모 예약' });
      firstVintage.booked = 1;
    }
    if (todayDinner) {
      bookings.push({ bookingId: 'B' + 'DEMO0002', at: nowStr(), classId: todayDinner.classId, date: todayDinner.date, time: todayDinner.time, className: todayDinner.name, name: '박도윤', pin: '3456', status: STATUS.booked, memo: '데모 예약' });
      todayDinner.booked = 1;
    }
    return {
      builtFor: base,
      students: [
        { name: '김하늘', pin: '1234', group: '빈티지반', ticket: '12월 빈티지 온라인반 (4주)', start: '2026-12-02', end: '2026-12-23', total: 4, remain: 3, status: '사용중', memo: '데모 계정', defaultSlot: '수 20:30' },
        { name: '이서연', pin: '2345', group: '빈티지반', ticket: '12월 빈티지 온라인반 (4주)', start: '2026-12-02', end: '2026-12-23', total: 4, remain: 4, status: '사용중', memo: '데모 계정', defaultSlot: '수 20:30' },
        { name: '박도윤', pin: '3456', group: '정규반', ticket: '정규반 4회', start: '2026-12-01', end: '2026-12-31', total: 4, remain: 3, status: '사용중', memo: '데모 계정', defaultSlot: '목 19:30' },
        { name: '정만료', pin: '4567', group: '정규반', ticket: '정규반 4회', start: '2026-11-01', end: '2026-11-30', total: 4, remain: 0, status: '만료', memo: '데모 계정 (만료 화면 확인용)', defaultSlot: '토 10:00' }
      ],
      classes: classes,
      bookings: bookings
    };
  }

  function mkClass(id, date, time, name, cap) {
    return { classId: id, date: date, dow: dowOf(date), time: time, name: name, cap: cap, booked: 0, status: '모집중' };
  }

  function demoLoad() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(LS_DEMO) || 'null'); } catch (e) { raw = null; }
    if (!raw || raw.builtFor !== todayStr()) {
      raw = demoSeed();
      demoSave(raw);
    }
    return raw;
  }
  function demoSave(st) {
    try { localStorage.setItem(LS_DEMO, JSON.stringify(st)); } catch (e) {}
  }

  function stuJson(s) {
    var expired = !!(s.end && s.end < todayStr());
    return {
      name: s.name, group: s.group, ticket: s.ticket, start: s.start, end: s.end,
      total: s.total, remain: s.remain, status: expired ? '만료' : (s.status || '사용중'),
      expired: expired, unlimited: s.total === null, memo: s.memo,
      defaultSlot: s.defaultSlot, canBook: !expired && s.status !== '정지'
    };
  }

  function myBookings(st, s) {
    var now = nowStr();
    return st.bookings.filter(function (b) {
      return b.name === s.name && b.pin === s.pin && b.status !== STATUS.cancel && b.status !== STATUS.moved;
    }).map(function (b) {
      var k = st.classes.filter(function (c) { return c.classId === b.classId; })[0];
      var start = dtStr(b.date, b.time);
      return {
        bookingId: b.bookingId, classId: b.classId, date: b.date, time: b.time,
        dow: k ? k.dow : dowOf(b.date), className: b.className,
        status: b.status, past: start < now,
        canCancel: b.status === STATUS.booked && start > now,
        canReschedule: b.status === STATUS.booked && start > now,
        canAbsent: b.status === STATUS.booked && b.date === todayStr(),
        memo: b.memo
      };
    }).sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? -1 : 1; });
  }

  function findClass(st, id) {
    return st.classes.filter(function (c) { return c.classId === String(id); })[0] || null;
  }
  function occ(st, classId) {
    return st.bookings.filter(function (b) { return b.classId === classId && OCCUPY.indexOf(b.status) >= 0; }).length;
  }
  function sync(st, classId) {
    var k = findClass(st, classId);
    if (!k) return null;
    k.booked = occ(st, k.classId);
    if (k.status !== '휴강') k.status = (k.cap > 0 && k.booked >= k.cap) ? '마감' : '모집중';
    return k;
  }
  function newId() {
    return 'B' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 90 + 10);
  }
  function fail(code, message) { return { ok: false, error: code, message: message }; }
  function sameTrack(group, className) {
    group = String(group || ''); className = String(className || '');
    if (group.indexOf('정규') >= 0) return className.indexOf('정규') >= 0;
    if (group.indexOf('빈티지') >= 0) return className.indexOf('빈티지') >= 0;
    return true;
  }
  function findStudent(st, name, pin) {
    name = String(name || '').trim();
    pin = String(pin || '').replace(/\D/g, '');
    return st.students.filter(function (s) { return s.name === name && s.pin === pin; })[0] || null;
  }

  DEMO.handle = function (p) {
    var st = demoLoad();
    var action = p.action;
    var s, k, b, sj, i;

    if (action === 'ping') return { ok: true, action: 'ping', serverTime: nowStr(), demo: true };

    if (action === 'login') {
      s = findStudent(st, p.name, p.pin);
      if (!s) return fail('not_found', '이름과 전화번호 뒷 4자리가 맞는 수강생을 찾지 못했어요. 다시 확인해 주세요.');
      return { ok: true, student: stuJson(s), bookings: myBookings(st, s) };
    }

    if (action === 'schedule') {
      var now = nowStr(), from = p.from || todayStr(), out = [];
      for (i = 0; i < st.classes.length; i++) {
        k = st.classes[i];
        if (k.status === '휴강') continue;
        if (k.date < from) continue;
        out.push({
          classId: k.classId, date: k.date, dow: k.dow, time: k.time, name: k.name,
          cap: k.cap, booked: k.booked, remain: Math.max(0, k.cap - k.booked),
          status: k.booked >= k.cap ? '마감' : '모집중',
          started: dtStr(k.date, k.time) <= now,
          bookable: dtStr(k.date, k.time) > now && k.booked < k.cap
        });
      }
      return { ok: true, today: todayStr(), serverTime: now, classes: out };
    }

    if (action === 'book') {
      s = findStudent(st, p.name, p.pin);
      if (!s) return fail('not_found', '수강생 정보를 찾지 못했어요.');
      sj = stuJson(s);
      if (sj.expired) return fail('expired', '수강권 기간이 끝나 예약할 수 없어요. 원장님께 문의해 주세요.');
      if (!sj.unlimited && !(s.remain > 0)) return fail('no_credit', '남은 횟수가 없어 예약할 수 없어요.');
      k = findClass(st, p.classId);
      if (!k) return fail('no_class', '수업을 찾지 못했어요.');
      if (dtStr(k.date, k.time) <= nowStr()) return fail('past', '이미 지난 수업이에요.');
      for (i = 0; i < st.bookings.length; i++) {
        b = st.bookings[i];
        if (b.name !== s.name || b.pin !== s.pin || OCCUPY.indexOf(b.status) < 0) continue;
        if (b.classId === k.classId) return fail('duplicate', '이미 예약한 수업이에요.');
        if (b.date === k.date && b.time === k.time) return fail('time_conflict', b.date + ' ' + b.time + '에 이미 예약이 있어요.');
      }
      sync(st, k.classId);
      if (k.booked >= k.cap) return fail('full', '이 수업은 정원이 마감됐어요.');
      var nb = { bookingId: newId(), at: nowStr(), classId: k.classId, date: k.date, time: k.time, className: k.name, name: s.name, pin: s.pin, status: STATUS.booked, memo: '웹앱 예약' };
      st.bookings.push(nb);
      if (!sj.unlimited) s.remain = s.remain - 1;
      sync(st, k.classId);
      demoSave(st);
      return {
        ok: true, message: '예약 완료',
        booking: { bookingId: nb.bookingId, classId: k.classId, date: k.date, time: k.time, dow: k.dow, className: k.name, status: STATUS.booked },
        student: { remain: s.remain, total: s.total, unlimited: sj.unlimited },
        class: { classId: k.classId, booked: k.booked, remain: Math.max(0, k.cap - k.booked), status: k.status }
      };
    }

    if (action === 'cancel' || action === 'absent') {
      s = findStudent(st, p.name, p.pin);
      if (!s) return fail('not_found', '수강생 정보를 찾지 못했어요.');
      b = st.bookings.filter(function (x) { return x.bookingId === p.bookingId; })[0];
      if (!b) return fail('no_booking', '예약을 찾지 못했어요.');
      if (b.name !== s.name || b.pin !== s.pin) return fail('forbidden', '본인 예약만 처리할 수 있어요.');
      if (b.status !== STATUS.booked) return fail('not_changeable', '이미 처리된 예약이에요.');
      if (action === 'cancel') {
        if (dtStr(b.date, b.time) <= nowStr()) return fail('started', '수업이 시작된 뒤에는 취소할 수 없어요. 결석으로 처리해 주세요.');
        b.status = STATUS.cancel; b.memo = '수강생 취소 ' + nowStr();
        if (s.total !== null) s.remain = Math.min(s.total, (s.remain || 0) + 1);
        sync(st, b.classId); demoSave(st);
        return { ok: true, message: '예약을 취소했어요', student: { remain: s.remain, total: s.total, unlimited: s.total === null },
          'class': { classId: b.classId, booked: findClass(st, b.classId).booked, remain: Math.max(0, findClass(st, b.classId).cap - findClass(st, b.classId).booked), status: findClass(st, b.classId).status } };
      }
      if (b.date !== todayStr()) return fail('not_today', '결석 신고는 수업 당일에만 할 수 있어요.');
      b.status = STATUS.absent; b.memo = '수강생 결석 신고 ' + nowStr();
      sync(st, b.classId); demoSave(st);
      return { ok: true, message: '결석으로 접수했어요', student: { remain: s.remain, total: s.total, unlimited: s.total === null },
        'class': { classId: b.classId, booked: findClass(st, b.classId).booked, remain: Math.max(0, findClass(st, b.classId).cap - findClass(st, b.classId).booked), status: findClass(st, b.classId).status } };
    }

    if (action === 'reschedule') {
      s = findStudent(st, p.name, p.pin);
      if (!s) return fail('not_found', '수강생 정보를 찾지 못했어요.');
      b = st.bookings.filter(function (x) { return x.bookingId === p.bookingId; })[0];
      if (!b) return fail('no_booking', '예약을 찾지 못했어요.');
      if (b.name !== s.name || b.pin !== s.pin) return fail('forbidden', '본인 예약만 변경할 수 있어요.');
      if (b.status !== STATUS.booked) return fail('not_changeable', '이미 처리된 예약은 옮길 수 없어요.');
      if (dtStr(b.date, b.time) <= nowStr()) return fail('started', '수업이 시작된 뒤에는 날짜를 바꿀 수 없어요.');
      k = findClass(st, p.targetClassId);
      if (!k) return fail('no_class', '옮겨갈 수업을 찾지 못했어요.');
      if (k.classId === b.classId) return fail('same_class', '지금 예약한 수업이에요.');
      if (dtStr(k.date, k.time) <= nowStr()) return fail('past', '이미 지난 수업으로는 옮길 수 없어요.');
      if (!sameTrack(s.group, k.name)) return fail('wrong_class', '날짜 변경은 같은 과정(반)의 수업끼리만 할 수 있어요.');
      for (i = 0; i < st.bookings.length; i++) {
        var o = st.bookings[i];
        if (o.name !== s.name || o.pin !== s.pin || OCCUPY.indexOf(o.status) < 0) continue;
        if (o.classId === k.classId) return fail('duplicate', '이미 예약한 수업이에요.');
        if (o.date === k.date && o.time === k.time) return fail('time_conflict', k.date + ' ' + k.time + '에 이미 다른 예약이 있어요.');
      }
      sync(st, k.classId);
      if (k.booked >= k.cap) return fail('full', '옮기려는 수업이 정원 마감이에요.');
      var fromInfo = { classId: b.classId, date: b.date, time: b.time };
      b.status = STATUS.moved;
      b.memo = k.date + ' ' + k.time + ' (' + k.name + ') 으로 날짜 변경 ' + nowStr();
      sync(st, b.classId);
      var nid = newId();
      st.bookings.push({ bookingId: nid, at: nowStr(), classId: k.classId, date: k.date, time: k.time, className: k.name, name: s.name, pin: s.pin, status: STATUS.booked, memo: '날짜 변경 (' + fromInfo.date + ' ' + fromInfo.time + ' → ' + k.date + ' ' + k.time + ')' });
      sync(st, k.classId);
      demoSave(st);
      return {
        ok: true, message: fromInfo.date + ' ' + fromInfo.time + ' → ' + k.date + ' ' + k.time + ' 으로 옮겼어요',
        booking: { bookingId: nid, classId: k.classId, date: k.date, time: k.time, dow: k.dow, className: k.name, status: STATUS.booked },
        student: { remain: s.remain, total: s.total, unlimited: s.total === null },
        from: fromInfo,
        'class': { classId: k.classId, booked: k.booked, remain: Math.max(0, k.cap - k.booked), status: k.status }
      };
    }

    if (action === 'admin_list') {
      var date = p.date || todayStr();
      var res = [];
      st.classes.filter(function (c) { return c.date === date; }).forEach(function (c) {
        var roster = st.bookings.filter(function (x) { return x.classId === c.classId; }).map(function (x) {
          return { bookingId: x.bookingId, name: x.name, pin: x.pin, status: x.status, memo: x.memo, dim: (x.status === STATUS.cancel || x.status === STATUS.moved) };
        }).sort(function (a, b2) { return a.name < b2.name ? -1 : 1; });
        res.push({ classId: c.classId, date: c.date, dow: c.dow, time: c.time, name: c.name, cap: c.cap, booked: c.booked, remain: Math.max(0, c.cap - c.booked), status: c.status, roster: roster });
      });
      return { ok: true, date: date, classes: res, serverTime: nowStr() };
    }

    if (action === 'admin_mark') {
      var to = p.status;
      if ([STATUS.attend, STATUS.absent, STATUS.booked].indexOf(to) < 0) return fail('bad_status', '출석/결석만 처리할 수 있어요.');
      b = st.bookings.filter(function (x) { return x.bookingId === p.bookingId; })[0];
      if (!b) return fail('no_booking', '예약을 찾지 못했어요.');
      if (b.status === STATUS.cancel || b.status === STATUS.moved) return fail('not_changeable', '취소·변경된 예약은 처리할 수 없어요.');
      b.status = to; b.memo = '원장 처리: ' + to + ' ' + nowStr();
      var kk = sync(st, b.classId); demoSave(st);
      return { ok: true, message: b.name + ' → ' + to, bookingId: b.bookingId, status: to,
        'class': { classId: kk.classId, booked: kk.booked, remain: Math.max(0, kk.cap - kk.booked), status: kk.status } };
    }

    return fail('unknown_action', '알 수 없는 요청입니다: ' + action);
  };

  OTW.resetDemo = function () { try { localStorage.removeItem(LS_DEMO); } catch (e) {} };
  OTW.STATUS = STATUS;

  window.OTW = OTW;
})();
