(function () {
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var glyphs = ['✦', '✧', '★', '☆', '✨', '♡'], cols = ['#8fd3ff', '#ffd84d', '#8ff0d0', '#4a5cf0'];
    // twinkling sky
    var sky = document.getElementById('sky');
    for (var i = 0; i < 26; i++) {
        var s = document.createElement('span'); s.className = 'tw'; s.textContent = glyphs[i % 3];
        s.style.cssText = 'left:' + Math.random() * 100 + '%;top:' + Math.random() * 100 + '%;font-size:' + (10 + Math.random() * 18) + 'px;animation-delay:' + Math.random() * 3 + 's'; sky.appendChild(s)
    }
    // burst of sparkles
    function burst(x, y, n) {
        if (calm) return; for (var i = 0; i < n; i++) {
            var e = document.createElement('span'); e.className = 'spark'; e.textContent = glyphs[i % glyphs.length];
            var a = Math.random() * 6.28, d = 40 + Math.random() * 90;
            e.style.cssText = 'left:' + x + 'px;top:' + y + 'px;color:' + cols[i % 4] + ';--x:' + Math.cos(a) * d + 'px;--y:' + (Math.sin(a) * d + 30) + 'px;--r:' + (Math.random() * 360) + 'deg';
            document.body.appendChild(e); setTimeout(function (el) { el.remove() }, 950, e)
        }
    }
    // cursor trail
    var last = 0; addEventListener('pointermove', function (e) { var t = Date.now(); if (t - last > 70 && e.pointerType === 'mouse') { last = t; burst(e.clientX, e.clientY, 1) } });
    // tilt image toward pointer
    var blob = document.getElementById('blob');
    addEventListener('pointermove', function (e) {
        if (calm) return; var r = blob.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        blob.style.setProperty('--ry', (x * 14) + 'deg'); blob.style.setProperty('--rx', (-y * 14) + 'deg')
    });
    // catch stars
    var out = document.getElementById('count'), n = 0, msgs = { 5: 'Star collector!', 15: 'Sky ranger!', 30: 'Constellation maker!' };
    function pop(e) { var x = e.clientX || innerWidth / 2, y = e.clientY || innerHeight / 2; burst(x, y, 8); n++; out.textContent = n + (msgs[n] ? ' – ' + msgs[n] : '') }
    blob.addEventListener('click', pop);
    blob.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); var r = blob.getBoundingClientRect(); pop({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }) } });
    // bouncy letters in the name
    var h = document.getElementById('name'); h.innerHTML = h.textContent.split(' ').map(function (w) { return '<span class="w">' + w.split('').map(function (c) { return '<em>' + c + '</em>' }).join('') + '</span>' }).join(' ');
    // form: confetti, then open email
    document.getElementById('brief').addEventListener('submit', function (e) {
        e.preventDefault(); var f = e.target, r = f.querySelector('button').getBoundingClientRect();
        burst(r.left + r.width / 2, r.top, 24);
        var url = 'mailto:hello@soramimi.in?subject=' + encodeURIComponent('Portfolio website: ' + f.type.value) + '&body=' + encodeURIComponent(f.msg.value + '\n\nFrom: ' + f.name.value + ' (' + f.email.value + ')');
        setTimeout(function () { location.href = url }, calm ? 0 : 700)
    });
})();
// live domain preview
(function () {
    var inp = document.getElementById('dname'), out = document.getElementById('addr'), tld = '.in', btns = document.querySelectorAll('.tlds button');
    function show() { var s = inp.value.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourname'; out.textContent = 'https://www.' + s + tld }
    inp.addEventListener('input', show);
    btns.forEach(function (b) { b.addEventListener('click', function () { tld = b.dataset.t; btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b) }); show() }) }); show()
})();