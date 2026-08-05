(function () {
        var btn = document.getElementById('mobile-menu-btn');
        var menu = document.getElementById('mobile-menu');
        if (!btn || !menu) return;
        function setOpen(open) {
          menu.classList.toggle('hidden', !open);
          var nav = document.getElementById('navbar');
          if (nav) nav.classList.toggle('scrolled', open || window.scrollY > 50);
          btn.setAttribute('aria-expanded', String(open));
          btn.querySelector('.icon-open').classList.toggle('hidden', open);
          btn.querySelector('.icon-close').classList.toggle('hidden', !open);
        }
        btn.addEventListener('click', function () {
          setOpen(menu.classList.contains('hidden'));
        });
        menu.querySelectorAll('.mobile-link').forEach(function (el) {
          el.addEventListener('click', function () { setOpen(false); });
        });
        window.addEventListener('resize', function () {
          if (window.innerWidth >= 768) setOpen(false);
        });
      })();
