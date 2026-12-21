/* Comnt exam-language switch — the explanations stay in Egyptian Arabic, while the questions and the exam terms
 * follow the language the student will sit the exam in (Arabic or English).
 *
 *   <span class="ex-ar">…</span><span class="ex-en">…</span>     only the chosen one shows (inline or block)
 *   <span class="cl-term" data-ar="السرعة النسبية" data-en="relative velocity"></span>
 *        → the chosen term in bold, the other one small beside it; tapping says it in the chosen language
 *   <button data-exam-toggle>                                   switches (the header has one)
 *
 * Load BEFORE comnt-lesson.js (so English parts are marked ltr before the bidi fixer runs).
 * Fires `comnt:lang` on document when the language changes. */
(function () {
  'use strict';
  const KEY = 'comnt:exam-lang', root = document.documentElement;
  let cur; try { cur = localStorage.getItem(KEY); } catch (e) {}
  root.dataset.exam = cur === 'en' ? 'en' : 'ar';
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  $$('.ex-en').forEach(e => { if (!e.hasAttribute('dir')) e.dir = 'ltr'; });
  // Arabic question text gets the lesson engine's bidi fix (keeps "4.0 m s⁻¹" in reading order)
  $$('.ex-ar').forEach(e => { if (!e.closest('.ar, svg')) e.classList.add('ar'); });
  // an option that is only numbers/symbols ("3.5 m s⁻¹") reads left to right
  $$('.cl-opt').forEach(o => { if (!/[\u0600-\u06FF]/.test(o.textContent) && !o.querySelector('.ex-ar')) o.innerHTML = `<bdi dir="ltr">${o.innerHTML}</bdi>`; });
  $$('.cl-term[data-ar][data-en]').forEach(t => {
    t.innerHTML = `<b class="ex-ar">${t.dataset.ar}</b><b class="ex-en" dir="ltr">${t.dataset.en}</b><small class="ex-en">${t.dataset.ar}</small><small class="ex-ar" dir="ltr">${t.dataset.en}</small>`;
  });
  // tapping a term: say it in the exam language (runs before the lesson engine's handler)
  document.addEventListener('click', e => {
    const t = e.target.closest('.cl-term[data-ar][data-en]'); if (!t) return;
    const en = root.dataset.exam === 'en';
    t.dataset.say = en ? t.dataset.en : t.dataset.ar; t.dataset.lang = en ? 'en-US' : 'ar-EG';
  }, true);

  function set(lang) {
    root.dataset.exam = lang; try { localStorage.setItem(KEY, lang); } catch (e) {}
    $$('[data-exam-toggle]').forEach(b => { b.setAttribute('aria-pressed', lang === 'en'); b.title = lang === 'en' ? 'Questions in English' : 'الأسئلة بالعربي'; });
    document.dispatchEvent(new CustomEvent('comnt:lang', { detail: { lang } }));
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-exam-toggle]')) set(root.dataset.exam === 'en' ? 'ar' : 'en'); });

  // the lesson engine numbers options أ ب ج د; give them A B C D too
  function letters() { $$('.cl-letter').forEach((l, i) => { if (l._x) return; l._x = 1; const k = 'أبجد'.indexOf(l.textContent.trim()); if (k < 0) return; l.innerHTML = `<span class="ex-ar">${'أبجد'[k]}</span><span class="ex-en">${'ABCD'[k]}</span>`; }); }
  addEventListener('DOMContentLoaded', letters); setTimeout(letters, 0);
  set(root.dataset.exam);
})();
