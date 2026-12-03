(function () {
  var NS = 'http://www.w3.org/2000/svg';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- faíscas douradas ---------- */
  document.querySelectorAll('[data-sparks]').forEach(function (box, b) {
    var n = parseInt(box.getAttribute('data-sparks'), 10) || 10;
    for (var i = 0; i < n; i++) {
      var s = el('span', 'sp');
      s.style.left = ((i * 37 + (b + 1) * 11) % 94 + 2) + '%';
      s.style.top = ((i * 53 + (b + 1) * 17) % 88 + 4) + '%';
      var size = 6 + ((i + b) % 4) * 4;
      s.style.width = s.style.height = size + 'px';
      s.style.animationDelay = ((i + b) % 7) * 0.55 + 's';
      s.style.animationDuration = 3 + ((i + b) % 3) + 's';
      box.appendChild(s);
    }
  });

  /* ---------- ornamentos SVG ---------- */
  function divisor() {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'orn');
    svg.setAttribute('width', '200');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 200 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML =
      '<path d="M0 8H84" stroke="#C9A02C" stroke-width="1.5"/>' +
      '<path d="M116 8H200" stroke="#C9A02C" stroke-width="1.5"/>' +
      '<path d="M100 1L107 8L100 15L93 8Z" fill="#C9A02C"/>' +
      '<circle cx="88" cy="8" r="2" fill="#C9A02C"/><circle cx="112" cy="8" r="2" fill="#C9A02C"/>';
    return svg;
  }
  function anel() {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', '56');
    svg.setAttribute('height', '56');
    svg.setAttribute('viewBox', '0 0 56 56');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', '#B8860B');
    svg.setAttribute('stroke-width', '1.4');
    svg.setAttribute('stroke-dasharray', '3 5');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<circle cx="28" cy="28" r="26"/>';
    return svg;
  }

  /* ---------- cardápio ---------- */
  var main = document.getElementById('cardapio');
  var chips = document.getElementById('chips');
  var sections = [];

  window.CARDAPIO.forEach(function (cat, idx) {
    var chip = el('a', 'chip' + (idx === 0 ? ' on' : ''), cat.nome);
    chip.href = '#' + cat.id;
    chip.setAttribute('data-id', cat.id);
    chips.appendChild(chip);

    var sec = el('section', 'cat');
    sec.id = cat.id;

    var head = el('div', 'cat-head');
    var num = el('div', 'num');
    num.appendChild(anel());
    num.appendChild(el('span', '', String(idx + 1).padStart(2, '0')));
    head.appendChild(num);
    head.appendChild(el('h2', '', cat.nome));
    head.appendChild(divisor());
    sec.appendChild(head);

    var lista = el('div', 'itens');
    cat.itens.forEach(function (it, i) {
      var row = el('div', 'item');
      row.style.setProperty('--i', i);
      var linha = el('div', 'linha');
      linha.appendChild(el('span', 'nome', it.nome));
      linha.appendChild(el('span', 'lead'));
      linha.appendChild(el('span', 'preco', it.preco));
      row.appendChild(linha);
      if (it.desc) row.appendChild(el('div', 'desc', it.desc));
      lista.appendChild(row);
    });
    sec.appendChild(lista);
    main.appendChild(sec);
    sections.push(sec);

    if (idx === 0) {
      var ph = el('div', 'photo');
      var img = el('img');
      img.src = 'img/jantar.webp';
      img.alt = 'Casal jantando no Praia Hall durante a Virada Praia';
      img.loading = 'lazy';
      img.className = 'kb';
      ph.appendChild(img);
      ph.appendChild(el('div', 'sombra'));
      ph.appendChild(el('div', 'moldura'));
      main.appendChild(ph);
    }
  });

  /* ---------- entrada animada das seções ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  sections.forEach(function (s) { io.observe(s); });

  /* ---------- scroll-spy dos chips ---------- */
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      chips.querySelectorAll('.chip').forEach(function (c) {
        var on = c.getAttribute('data-id') === e.target.id;
        c.classList.toggle('on', on);
        if (on) {
          var left = c.offsetLeft - (chips.clientWidth - c.offsetWidth) / 2;
          chips.scrollTo({ left: left, behavior: 'smooth' });
        }
      });
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  sections.forEach(function (s) { spy.observe(s); });

  /* ---------- rodapé ---------- */
  var info = window.INFO || {};
  if (info.logoPraiaClube) {
    var l = el('img');
    l.src = info.logoPraiaClube;
    l.alt = 'Praia Clube';
    document.getElementById('pcLogo').appendChild(l);
  }
  var box = document.getElementById('info');
  [info.dataLocal, info.instagram].forEach(function (t) {
    if (t) box.appendChild(el('div', '', t));
  });
})();
