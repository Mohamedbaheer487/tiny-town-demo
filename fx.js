(() => {
const AR = S.AR, X = (e, a) => AR ? a : e, L = S.L;
const mk = h => { const s = document.createElement('section'); s.id = 'fx'; s.innerHTML = `<div class="wrap">${h}</div>`; document.getElementById('book').before(s); return s; };
const chips = (el, opts, cur) => el.innerHTML = opts.map(o => `<button type="button" data-v="${o[0]}" class="${o[0] === cur ? 'on' : ''}">${o[1]}</button>`).join('');
const MSG = [['08:05', X('Malak arrived happy and said good morning to her teacher.', 'ملك وصلت مبسوطة وقالت صباح الخير لمدرستها.'), ''], ['10:20', X('Painting time! Today we learned the colour green.', 'وقت الرسم! النهارده اتعلمنا اللون الأخضر.'), 'media/st_paint.jpg'], ['12:30', X('Lunch: ate all her rice and half the fruit.', 'الغدا: كلت الرز كله ونص الفاكهة.'), ''], ['13:15', X('Nap: slept for 1 hour 10 minutes.', 'القيلولة: نامت ساعة وعشر دقايق.'), ''], ['15:40', X('Playing in the ball pit with her friends.', 'بتلعب في حمام الكور مع صحابها.'), 'media/g1.jpg']];
const s = mk(`<div class="fxw"><div><span class="kick">${X('For parents', 'لأولياء الأمور')}</span><h2>${X('Your child\'s day, <em>on your phone.</em>', 'يوم طفلك <em>على موبايلك.</em>')}</h2><p class="sub">${X('With the new system, teachers tap a few buttons and parents get a short update: arrival, meals, nap, activities and a photo. Press play to see a sample day.', 'مع النظام الجديد، المدرسة تضغط كام زرار والأهل يوصلهم تحديث قصير: الوصول والأكل والنوم والأنشطة وصورة. اضغط تشغيل وشوف يوم كمثال.')}</p>
<div class="fq" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn bp" id="ttgo">${X('Play a sample day', 'شغّل يوم كمثال')}</button><button class="btn bo" id="ttbk">${X('Book a visit', 'احجز زيارة')}</button></div><p class="fine">${X('Sample update with a sample child, for the demo.', 'تحديث تجريبي لطفل افتراضي، للعرض فقط.')}</p></div>
<div class="stage"><div class="phone"><div class="screen"><div class="ph-top">Tiny Town <small>${X('Daily update', 'التحديث اليومي')}</small></div><div id="ttfeed"></div></div></div></div></div>`);
let tm = [];
function play() { tm.forEach(clearTimeout); ttfeed.innerHTML = ''; MSG.forEach((m, i) => tm.push(setTimeout(() => ttfeed.insertAdjacentHTML('beforeend', `<div class="bub">${m[2] ? `<img src="${m[2]}" alt="">` : ''}${m[1]}<time>${S.t12(m[0])}</time></div>`), i * 900))); }
ttgo.onclick = play; ttbk.onclick = () => window.BOOK.pick(['tour'], '');
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { play(); o.disconnect(); } }), { threshold: .4 }).observe(s);
})();
