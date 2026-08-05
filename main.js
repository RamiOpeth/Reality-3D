gsap.registerPlugin(ScrollTrigger);

        document.addEventListener('DOMContentLoaded', () => {
            
            // --- 1. Preloader & Intro Sequence ---
            const tlLoader = gsap.timeline();
            
            tlLoader.to('.loader-logo', { opacity: 1, y: -10, duration: 1, ease: "power3.out" })
                    .to('.loader-text', { opacity: 1, duration: 0.5 }, "-=0.5")
                    .to('.loader-line-bg', { opacity: 1, duration: 0.5 }, "-=0.5")
                    .to('.loader-line', { width: "100%", duration: 1.5, ease: "power2.inOut" })
                    .to('#loader', { yPercent: -100, duration: 1, ease: "expo.inOut" })
                    .call(() => {
                        const heroTimeline = gsap.timeline();
                        heroTimeline.fromTo(".hero-badge", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
                                    .fromTo(".hero-text-reality", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.5)" }, "-=0.4")
                                    .fromTo(".hero-text-arrow", { x: -40, scale: 0, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.6, ease: "back.out(3)" }, "-=0.2")
                                    .fromTo(".hero-text-3d", { rotateX: 90, y: 40, opacity: 0 }, { rotateX: 0, y: 0, opacity: 1, duration: 1, ease: "elastic.out(1, 0.4)" }, "-=0.2")
                                    .fromTo(".hero-text-word", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power4.out" }, "-=0.6")
                                    .fromTo(".hero-desc", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.6")
                                    .fromTo(".hero-btns", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.8")
                                    .fromTo(".scroll-indicator", { opacity: 0 }, { opacity: 1, duration: 1 }, "-=0.5")
                                    .to("#navbar", { yPercent: 100, duration: 0.8, ease: "power3.out" }, "-=1.6");
                    }, [], "-=0.2");

            // --- 2. Custom Cursor & Magnetic Elements ---
            if (window.matchMedia("(pointer: fine)").matches) {
                const cursor = document.querySelector('.custom-cursor');
                const follower = document.querySelector('.cursor-follower');
                
                let mouseX = 0, mouseY = 0;
                
                window.addEventListener('mousemove', e => {
                    mouseX = e.clientX; mouseY = e.clientY;
                    gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0, ease: "none" }); 
                    gsap.to(follower, { x: mouseX, y: mouseY, duration: 0.3, ease: "power3.out" });
                });

                // Magnetic Buttons
                const magnetics = document.querySelectorAll('.magnetic-element');
                magnetics.forEach(btn => {
                    btn.addEventListener('mousemove', (e) => {
                        const rect = btn.getBoundingClientRect();
                        const x = (e.clientX - rect.left - rect.width/2) * 0.15;
                        const y = (e.clientY - rect.top - rect.height/2) * 0.15;
                        gsap.to(btn, { x: x, y: y, duration: 0.5, ease: "power3.out" });
                        document.body.classList.add('hovering');
                    });
                    btn.addEventListener('mouseleave', () => {
                        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
                        document.body.classList.remove('hovering');
                    });
                });

                // Standard interactives
                const interactives = document.querySelectorAll('.interactive:not(.magnetic-element), a, button, input');
                interactives.forEach(el => {
                    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
                    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
                });
            }

            // --- 3. 3D Card Tilt with Glare ---
            const tiltCards = document.querySelectorAll('.card-tilt');
            tiltCards.forEach(card => {
                const glare = card.querySelector('.card-glare');
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left; 
                    const y = e.clientY - rect.top;  
                    
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateX = ((y - centerY) / centerY) * -10; 
                    const rotateY = ((x - centerX) / centerX) * 10;
                    
                    gsap.to(card, { rotateX: rotateX, rotateY: rotateY, duration: 0.5, ease: "power2.out" });
                    
                    if(glare) {
                        gsap.to(glare, {
                            background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.2) 0%, transparent 60%)`,
                            opacity: 1, duration: 0.5
                        });
                    }
                });
                
                card.addEventListener('mouseleave', () => {
                    gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power2.out" });
                    if(glare) gsap.to(glare, { opacity: 0, duration: 0.8 });
                });
            });
                    
            // Scroll-driven parallax for the background container
            gsap.to("#parallax-bg", {
                yPercent: 30, scale: 1,
                ease: "none",
                scrollTrigger: { trigger: "#hero-section", start: "top top", end: "bottom top", scrub: true }
            });

            const heroSlides = gsap.utils.toArray('.hero-slide');
            if (heroSlides.length > 0) {
                let currentBg = 0;
                
                // Initialize slides
                gsap.set(heroSlides, { opacity: 0, scale: 1 });
                gsap.set(heroSlides[0], { opacity: 1 });
                
                // Start a slow zoom on the first slide
                gsap.to(heroSlides[0], { scale: 1.05, duration: 6, ease: "none" });

                function nextHeroBg() {
                    let nextBg = (currentBg + 1) % heroSlides.length;
                    
                    // Reset the next slide's scale before it fades in
                    gsap.set(heroSlides[nextBg], { scale: 1 });
                    
                    // Crossfade
                    gsap.to(heroSlides[currentBg], { opacity: 0, duration: 2, ease: "power2.inOut" });
                    gsap.to(heroSlides[nextBg], { opacity: 1, duration: 2, ease: "power2.inOut" });
                    
                    // Start slow zoom on the new slide
                    gsap.to(heroSlides[nextBg], { scale: 1.05, duration: 6, ease: "none" });
                    
                    currentBg = nextBg;
                    
                    // Loop every 5 seconds
                    gsap.delayedCall(5, nextHeroBg);
                }
                
                // Trigger the loop
                gsap.delayedCall(5, nextHeroBg);
            }

            // Section Reveals
            gsap.from(".gsap-reveal", {
                y: 50, opacity: 0, duration: 1, ease: "power3.out",
                scrollTrigger: { trigger: "#store", start: "top 80%" }
            });

            gsap.from(".gsap-card", {
                y: 100, opacity: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.2)",
                scrollTrigger: { trigger: ".gsap-card", start: "top 85%" }
            });

            gsap.from(".gsap-stagger", {
                y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out",
                scrollTrigger: { trigger: "#map", start: "top 75%" }
            });

            gsap.from(".gsap-story", {
                y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out",
                scrollTrigger: { trigger: "#about", start: "top 75%" }
            });
            
            gsap.from(".gsap-stat", {
                scale: 0.9, opacity: 0, duration: 0.6, stagger: 0.1, ease: "back.out(1.5)",
                scrollTrigger: { trigger: ".gsap-stat", start: "top 85%" }
            });
            
            gsap.from(".gsap-footer", {
                y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out",
                scrollTrigger: { trigger: "footer", start: "top 90%" }
            });

            gsap.to(".scroll-line-anim", {
                y: "100%", duration: 1.5, repeat: -1, ease: "power2.inOut"
            });

            // --- 5. Shop Interface Logic ---
            const shopInterface = document.getElementById('shop-interface');
            const openShopBtns = document.querySelectorAll('.open-shop-btn');
            const closeShopBtn = document.getElementById('close-shop-btn');
            
            if(shopInterface && closeShopBtn) {
                const shopTimeline = gsap.timeline({ paused: true, reversed: true });
                
                shopTimeline.to(shopInterface, {
                    y: "0%",
                    opacity: 1,
                    duration: 0.7,
                    ease: "power4.inOut",
                    onStart: () => {
                        shopInterface.classList.remove('pointer-events-none');
                    }
                })
                .from('.shop-item', {
                    y: 40,
                    opacity: 0,
                    stagger: 0.08,
                    duration: 0.6,
                    ease: "power3.out"
                }, "-=0.3");
                
                openShopBtns.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        if(shopTimeline.reversed()) {
                            shopTimeline.play();
                            document.body.style.overflow = 'hidden'; 
                        }
                    });
                });
                
                closeShopBtn.addEventListener('click', () => {
                    if(!shopTimeline.reversed()) {
                        shopTimeline.reverse().then(() => {
                            shopInterface.classList.add('pointer-events-none');
                            document.body.style.overflow = ''; 
                        });
                    }
                });
            }

            const filterBtns = document.querySelectorAll('.filter-btn');
            const shopItems = document.querySelectorAll('.shop-item');

            if(filterBtns.length > 0 && shopItems.length > 0) {
                filterBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        // 1. Update active button styling
                        filterBtns.forEach(b => {
                            b.classList.remove('bg-white/10', 'text-textWhite', 'shadow-sm', 'active');
                            b.classList.add('text-textSec');
                        });
                        btn.classList.add('bg-white/10', 'text-textWhite', 'shadow-sm', 'active');
                        btn.classList.remove('text-textSec');

                        // 2. Execute filter animation
                        const target = btn.dataset.filter;
                        const visibleItems = Array.from(shopItems).filter(item => item.style.display !== 'none');
                        
                        // Fade out currently visible items
                        gsap.to(visibleItems, {
                            scale: 0.9,
                            opacity: 0,
                            duration: 0.25,
                            ease: "power2.in",
                            onComplete: () => {
                                // Hide all items physically from the grid
                                shopItems.forEach(item => item.style.display = 'none');
                                
                                // Determine which items match the filter
                                const itemsToShow = Array.from(shopItems).filter(item => target === 'all' || item.dataset.category === target);
                                
                                // Show them (in DOM) but keep opacity 0 for the entrance animation
                                itemsToShow.forEach(item => {
                                    item.style.display = ''; // Resets to default CSS (flex/block)
                                    gsap.set(item, { opacity: 0, scale: 0.9 }); 
                                });
                                
                                // Animate the matched items in
                                if(itemsToShow.length > 0) {
                                    gsap.to(itemsToShow, {
                                        scale: 1,
                                        opacity: 1,
                                        duration: 0.4,
                                        stagger: 0.08,
                                        ease: "back.out(1.5)",
                                        clearProps: "transform,opacity" // Clean up inline styles so hover scales still work
                                    });
                                }
                            }
                        });
                    });
                });
            }

            // --- 6. Vlog Interface Logic ---
            const vlogInterface = document.getElementById('vlog-interface');
            const openVlogBtns = document.querySelectorAll('.open-vlog-btn');
            const closeVlogBtn = document.getElementById('close-vlog-btn');
            
            if(vlogInterface && closeVlogBtn) {
                const vlogTimeline = gsap.timeline({ paused: true, reversed: true });
                
                vlogTimeline.to(vlogInterface, {
                    y: "0%",
                    opacity: 1,
                    duration: 0.7,
                    ease: "power4.inOut",
                    onStart: () => {
                        vlogInterface.classList.remove('pointer-events-none');
                    }
                })
                .from('.vlog-item', {
                    y: 40,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 0.6,
                    ease: "power3.out"
                }, "-=0.3");
                
                openVlogBtns.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        if(vlogTimeline.reversed()) {
                            vlogTimeline.play();
                            document.body.style.overflow = 'hidden'; 
                        }
                    });
                });
                
                closeVlogBtn.addEventListener('click', () => {
                    if(!vlogTimeline.reversed()) {
                        vlogTimeline.reverse().then(() => {
                            vlogInterface.classList.add('pointer-events-none');
                            document.body.style.overflow = ''; 
                        });
                    }
                });
            }

            // Initializing Three.js
        initThreeJSGlobe();
        
        // Initialize Global Particles
        initParticles();
    });

        // --- 7. ThreeJS Logic ---
        function initThreeJSGlobe() {
            const container = document.getElementById('globe-canvas-container');
            if (!container) return;
            
            // Clear in case of hot-reload
            container.innerHTML = '';
            
            // Basic Setup
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
            camera.position.z = 15;

            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(container.clientWidth, container.clientHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            container.appendChild(renderer.domElement);

            const controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.enableZoom = false;
            controls.enablePan = false;
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.5;

            const earthGroup = new THREE.Group();
            scene.add(earthGroup);

            // Inner Solid Sphere
            const solidGeo = new THREE.IcosahedronGeometry(4.8, 6);
            const solidMat = new THREE.MeshStandardMaterial({
                color: 0x0E0E10, roughness: 0.7, metalness: 0.3
            });
            const solidSphere = new THREE.Mesh(solidGeo, solidMat);
            earthGroup.add(solidSphere);

            // Outer Wireframe (Atmosphere/Grid)
            const wireGeo = new THREE.IcosahedronGeometry(5, 3);
            const wireMat = new THREE.MeshBasicMaterial({
                color: 0x23252B, wireframe: true, transparent: true, opacity: 0.4
            });
            const wireSphere = new THREE.Mesh(wireGeo, wireMat);
            earthGroup.add(wireSphere);

            // Particles surrounding globe
            const particlesGeo = new THREE.BufferGeometry();
            const particlesCount = 300;
            const posArray = new Float32Array(particlesCount * 3);
            for(let i = 0; i < particlesCount * 3; i++) { 
                posArray[i] = (Math.random() - 0.5) * 22; 
            }
            particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            const particlesMat = new THREE.PointsMaterial({
                size: 0.04, color: 0x4DA3FF, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending
            });
            const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
            earthGroup.add(particlesMesh);

            function getVectorFromLatLon(lat, lon, radius) {
                const phi = (90 - lat) * (Math.PI / 180);
                const theta = (lon + 180) * (Math.PI / 180);
                return new THREE.Vector3(
                    -(radius * Math.sin(phi) * Math.cos(theta)),
                    (radius * Math.cos(phi)),
                    (radius * Math.sin(phi) * Math.sin(theta))
                );
            }

            const locations = [
                { name: "Brazil", lat: -14.2, lon: -51.9, color: 0x4DA3FF },
                { name: "Russia", lat: 61.5, lon: 105.3, color: 0x4DA3FF },
                { name: "France", lat: 46.2, lon: 2.2, color: 0x4DA3FF },
                { name: "Japan", lat: 36.2, lon: 138.2, color: 0x4DA3FF }
            ];

            const radius = 5.0; 
            const markerGeo = new THREE.SphereGeometry(0.12, 16, 16);
            const interactableNodes = [];

            locations.forEach(loc => {
                const pos = getVectorFromLatLon(loc.lat, loc.lon, radius);
                
                const markerMat = new THREE.MeshBasicMaterial({ color: loc.color });
                const marker = new THREE.Mesh(markerGeo, markerMat);
                marker.position.copy(pos);
                marker.userData = { name: loc.name, baseScale: 1 }; 
                
                // Outer Glow ring
                const ringGeo = new THREE.RingGeometry(0.2, 0.25, 16);
                const ringMat = new THREE.MeshBasicMaterial({ color: loc.color, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
                const ring = new THREE.Mesh(ringGeo, ringMat);
                ring.lookAt(new THREE.Vector3(0,0,0)); // face outward
                marker.add(ring);
                marker.userData.ring = ring;

                earthGroup.add(marker);
                interactableNodes.push(marker);
                
                // Connecting line to core
                const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0), pos]);
                const lineMat = new THREE.LineBasicMaterial({ color: loc.color, transparent: true, opacity: 0.15 });
                const line = new THREE.Line(lineGeo, lineMat);
                earthGroup.add(line);
            });

            // Lighting
            scene.add(new THREE.AmbientLight(0xffffff, 1.0));
            const dirLight = new THREE.DirectionalLight(0x4DA3FF, 2.5);
            dirLight.position.set(10, 10, 10);
            scene.add(dirLight);
            const purpleLight = new THREE.DirectionalLight(0x8B5CF6, 1.5);
            purpleLight.position.set(-10, -10, 10);
            scene.add(purpleLight);

            // Interaction Setup
            const raycaster = new THREE.Raycaster();
            const mouse = new THREE.Vector2();
            let hoveredNode = null;
            const listItems = document.querySelectorAll('.map-list-item');

            function highlightUIList(locationName) {
                listItems.forEach(item => {
                    if(item.dataset.loc === locationName) {
                        item.classList.add('highlighted');
                    } else {
                        item.classList.remove('highlighted');
                    }
                });
            }

            container.addEventListener('mousemove', (e) => {
                const rect = renderer.domElement.getBoundingClientRect();
                mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

                raycaster.setFromCamera(mouse, camera);
                const intersects = raycaster.intersectObjects(interactableNodes);

                if (intersects.length > 0) {
                    if (hoveredNode !== intersects[0].object) {
                        if (hoveredNode) gsap.to(hoveredNode.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
                        hoveredNode = intersects[0].object;
                        gsap.to(hoveredNode.scale, { x: 1.5, y: 1.5, z: 1.5, duration: 0.3, ease: "back.out(2)" });
                        container.style.cursor = 'pointer';
                        highlightUIList(hoveredNode.userData.name);
                    }
                } else {
                    if (hoveredNode) {
                        gsap.to(hoveredNode.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
                        hoveredNode = null;
                        container.style.cursor = 'grab';
                        highlightUIList('');
                    }
                }
            });

            // Click / tap on a node -> reveal country name
            const nodeLabel = document.createElement('div');
            nodeLabel.id = 'globe-node-label';
            nodeLabel.className = 'absolute z-30 hidden pointer-events-none -translate-x-1/2 -translate-y-[140%] px-3 py-1.5 rounded-full bg-bgBase/95 border border-accentBlue/40 text-textWhite text-xs sm:text-sm font-bold tracking-wide shadow-[0_0_20px_rgba(77,163,255,0.35)] whitespace-nowrap';
            container.appendChild(nodeLabel);
            let downPos = null;

            function pickNode(clientX, clientY) {
                const rect = renderer.domElement.getBoundingClientRect();
                mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
                mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
                raycaster.setFromCamera(mouse, camera);
                const hits = raycaster.intersectObjects(interactableNodes, true);
                if (!hits.length) return null;
                let obj = hits[0].object;
                while (obj && !obj.userData.name) obj = obj.parent;
                return obj && obj.userData.name ? obj : null;
            }

            function showNodeLabel(node, clientX, clientY) {
                if (!nodeLabel) return;
                const rect = container.getBoundingClientRect();
                nodeLabel.textContent = node.userData.name;
                nodeLabel.style.left = (clientX - rect.left) + 'px';
                nodeLabel.style.top = (clientY - rect.top) + 'px';
                nodeLabel.classList.remove('hidden');
                gsap.fromTo(nodeLabel, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)' });
            }

            container.addEventListener('pointerdown', (e) => { downPos = { x: e.clientX, y: e.clientY }; });

            container.addEventListener('pointerup', (e) => {
                if (!downPos) return;
                const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
                downPos = null;
                if (moved > 8) return; // it was a drag/rotate
                const node = pickNode(e.clientX, e.clientY);
                if (!node) {
                    if (nodeLabel) nodeLabel.classList.add('hidden');
                    return;
                }
                showNodeLabel(node, e.clientX, e.clientY);
                highlightUIList(node.userData.name);
                gsap.fromTo(node.scale, { x: 1.6, y: 1.6, z: 1.6 }, { x: 1, y: 1, z: 1, duration: 0.6, ease: 'elastic.out(1,0.5)' });
                if (typeof window.openLocModal === 'function') {
                    setTimeout(() => window.openLocModal(node.userData.name), 550);
                }
            });

            window.addEventListener('resize', () => {
                if(!container) return;
                camera.aspect = container.clientWidth / container.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(container.clientWidth, container.clientHeight);
            });

            function animate() {
                requestAnimationFrame(animate);
                controls.update();
                
                // Subtle pulse for glow rings
                const time = Date.now() * 0.003;
                interactableNodes.forEach(node => {
                    if(node.userData.ring) {
                        node.userData.ring.scale.setScalar(1 + Math.sin(time) * 0.15);
                    }
                });

                renderer.render(scene, camera);
            }
            animate();
        }

    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // --- 8. Global Ambient Particles ---
    function initParticles() {
        const canvas = document.getElementById('global-particles');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        
        // Brand colors: Blue, Purple, White
        const colors = ['77, 163, 255', '139, 92, 246', '255, 255, 255']; 

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        }
        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                // Random size between 0.5px and 2px
                this.size = Math.random() * 1.5 + 0.5;
                // Slow upward drift
                this.speedY = Math.random() * 0.3 + 0.1;
                // Subtle horizontal drift
                this.speedX = (Math.random() - 0.5) * 0.2;
                // For organic wobble and twinkle
                this.angle = Math.random() * Math.PI * 2;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.baseOpacity = Math.random() * 0.4 + 0.1;
            }
            
            update() {
                this.y -= this.speedY;
                this.x += this.speedX + Math.sin(this.angle) * 0.1;
                this.angle += 0.01;

                // Reset position if it floats off screen
                if (this.y < -10) {
                    this.y = height + 10;
                    this.x = Math.random() * width;
                }
                if (this.x < -10) this.x = width + 10;
                if (this.x > width + 10) this.x = -10;
            }
            
            draw() {
                // Gentle twinkling effect using sine wave
                const currentOpacity = this.baseOpacity + Math.sin(this.angle * 2) * 0.15;
                
                ctx.fillStyle = `rgba(${this.color}, ${Math.max(0, currentOpacity)})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Create particles (adjust number for density)
        for (let i = 0; i < 120; i++) {
            particles.push(new Particle());
        }

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            
            requestAnimationFrame(animateParticles);
        }
        
        animateParticles();
    }
