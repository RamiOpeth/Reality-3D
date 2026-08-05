(function () {
        var DATA = {
          Japan: {
            ep: "Episode 04", vlogTitle: "Rebuilding Japan", duration: "42:15",
            poster: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200&q=80",
            desc: "Two weeks through Shinjuku, Shibuya and ancient temples, gathering references, photogrammetry scans and neon studies for the largest environment pack yet.",
            packImg: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
            packName: "Japan Environment Pack", price: "$39",
            packDesc: "Modular Japanese streets, neon signs, traditional temples and stylized flora.",
            feat: ["180+ assets", "4K textures", "Unreal + Unity"]
          },
          France: {
            ep: "Episode 03", vlogTitle: "Rebuilding France", duration: "28:40",
            poster: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&q=80",
            desc: "Exploring the narrow cobblestone streets of Paris to craft the perfect cafe, balcony and boulevard asset set.",
            packImg: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80",
            packName: "France Environment Pack", price: "$29",
            packDesc: "Parisian facades, cafe terraces, wrought iron balconies and street props.",
            feat: ["140+ assets", "4K textures", "Unreal + Unity"]
          },
          Russia: {
            ep: "Episode 02", vlogTitle: "Rebuilding Russia", duration: "35:12",
            poster: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=1200&q=80",
            desc: "Brutalist blocks, snow-covered courtyards and onion domes, captured across a winter expedition.",
            packImg: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=800&q=80",
            packName: "Russia Environment Pack", price: "$24",
            packDesc: "Soviet-era blocks, snowy props, orthodox domes and winter foliage.",
            feat: ["120+ assets", "4K textures", "Unreal + Unity"]
          }
        };

        var modal = document.getElementById('loc-modal');
        if (!modal) return;
        var panel = document.getElementById('loc-modal-panel');
        var lastFocus = null;

        function set(id, val) { var el = document.getElementById(id); if (el) el.textContent = val; }

        function open(name) {
          var d = DATA[name];
          if (!d) return;
          lastFocus = document.activeElement;
          set('lm-ep', d.ep); set('lm-vlogtitle', d.vlogTitle); set('lm-duration', d.duration);
          set('lm-desc', d.desc); set('lm-packname', d.packName); set('lm-packdesc', d.packDesc);
          set('lm-price', d.price);
          var poster = document.getElementById('lm-poster');
          poster.src = d.poster; poster.alt = d.vlogTitle + ' vlog';
          var pimg = document.getElementById('lm-packimg');
          pimg.src = d.packImg; pimg.alt = d.packName;
          var feat = document.getElementById('lm-packfeat');
          feat.innerHTML = '';
          d.feat.forEach(function (f) {
            var li = document.createElement('li');
            li.className = 'text-xs text-textSec bg-white/5 border border-white/10 px-3 py-1 rounded-full';
            li.textContent = f;
            feat.appendChild(li);
          });
          modal.classList.remove('hidden');
          document.body.style.overflow = 'hidden';
          requestAnimationFrame(function () {
            panel.classList.remove('opacity-0', 'translate-y-6');
          });
        }

        function close() {
          panel.classList.add('opacity-0', 'translate-y-6');
          document.body.style.overflow = '';
          setTimeout(function () { modal.classList.add('hidden'); }, 250);
          if (lastFocus && lastFocus.focus) lastFocus.focus();
        }

        document.querySelectorAll('.map-list-item').forEach(function (item) {
          item.setAttribute('role', 'button');
          item.setAttribute('tabindex', '0');
          item.addEventListener('click', function () { open(item.dataset.loc); });
          item.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item.dataset.loc); }
          });
        });

        window.openLocModal = open;
        document.getElementById('loc-modal-close').addEventListener('click', close);
        document.getElementById('loc-modal-backdrop').addEventListener('click', close);
        modal.querySelectorAll('a[href^="#"]').forEach(function (a) {
          a.addEventListener('click', close);
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && !modal.classList.contains('hidden')) close();
        });
      })();
