/* ============================================================
   YAKSHA SMRITI STUDIOS — Main JavaScript
   Smooth scroll, scroll reveals, testimonial carousel,
   magnetic buttons, mobile nav, and back-to-top.
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. LENIS SMOOTH SCROLL
     ---------------------------------------------------------- */
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Anchor click handling for smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (evt) {
      evt.preventDefault();
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        lenis.scrollTo(targetEl, { offset: -60 });
        // Close mobile nav if open
        var navLinks = document.getElementById('navLinks');
        var navToggle = document.getElementById('navToggle');
        if (navLinks && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          navToggle.classList.remove('active');
        }
      }
    });
  });

  /* ----------------------------------------------------------
     2. NAVBAR — Scroll Effect
     ---------------------------------------------------------- */
  var mainNav = document.getElementById('mainNav');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
      mainNav.classList.add('scrolled');
    } else {
      mainNav.classList.remove('scrolled');
    }
  });

  /* ----------------------------------------------------------
     3. MOBILE NAV TOGGLE
     ---------------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  /* ----------------------------------------------------------
     4. SCROLL REVEAL ANIMATIONS
     ---------------------------------------------------------- */
  var revealElements = document.querySelectorAll('.reveal');

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // Fallback: force all visible after 2.5s (iframe/small viewport safety)
  setTimeout(function () {
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }, 2500);

  /* ----------------------------------------------------------
     5. TESTIMONIAL CAROUSEL
     ---------------------------------------------------------- */
  var testimonialTrack = document.getElementById('testimonialTrack');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var dotsContainer = document.getElementById('testimonialDots');
  var allDots = dotsContainer.querySelectorAll('.testimonial-dot');
  var totalSlides = testimonialTrack.children.length;
  var currentSlide = 0;
  var autoplayInterval = null;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;
    testimonialTrack.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

    allDots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  prevBtn.addEventListener('click', function () {
    goToSlide(currentSlide - 1);
    resetAutoplay();
  });

  nextBtn.addEventListener('click', function () {
    goToSlide(currentSlide + 1);
    resetAutoplay();
  });

  allDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goToSlide(parseInt(this.dataset.index, 10));
      resetAutoplay();
    });
  });

  function startAutoplay() {
    autoplayInterval = setInterval(function () {
      goToSlide(currentSlide + 1);
    }, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  startAutoplay();

  /* ----------------------------------------------------------
     6. MAGNETIC BUTTON EFFECT
     ---------------------------------------------------------- */
  var magneticEls = document.querySelectorAll('.magnetic');

  magneticEls.forEach(function (btn) {
    btn.addEventListener('mousemove', function (evt) {
      var rect = btn.getBoundingClientRect();
      var relX = evt.clientX - rect.left - rect.width / 2;
      var relY = evt.clientY - rect.top - rect.height / 2;
      btn.style.transform = 'translate(' + (relX * 0.15) + 'px, ' + (relY * 0.15) + 'px)';
    });

    btn.addEventListener('mouseleave', function () {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  /* ----------------------------------------------------------
     7. PARALLAX — Hero subtle float
     ---------------------------------------------------------- */
  var heroContent = document.querySelector('.hero-content');

  window.addEventListener('scroll', function () {
    var scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroContent.style.transform = 'translateY(' + (scrolled * 0.25) + 'px)';
      heroContent.style.opacity = 1 - scrolled / (window.innerHeight * 0.8);
    }
  });

  /* ----------------------------------------------------------
     8. BACK TO TOP
     ---------------------------------------------------------- */
  var backToTop = document.getElementById('backToTop');

  backToTop.addEventListener('click', function () {
    lenis.scrollTo(0);
  });

  /* ----------------------------------------------------------
     9. DYNAMIC PORTFOLIO GALLERY & LIGHTBOX
     ---------------------------------------------------------- */
  var portfolioGrid = document.getElementById('portfolioGrid');
  var portfolioFilters = document.getElementById('portfolioFilters');
  var lightbox = document.getElementById('lightbox');
  var lightboxContent = document.getElementById('lightboxContent');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');
  var lightboxCategory = document.getElementById('lightboxCategory');
  var lightboxCounter = document.getElementById('lightboxCounter');

  var portfolioData = null;
  var filteredItems = [];
  var currentFilter = '';
  var lightboxIndex = 0;

  // Load data inline to prevent CORS issues on local file system
  Promise.resolve({
  "heroVideo": "hero reel.mp4",
  "logo": "Yss potfolio/YSS LOGO.png",
  "gallery": [
    {
      "category": "Ai Image generation",
      "displayName": "AI Image Generation",
      "items": [
        {
          "filename": "IMG_6969.PNG",
          "path": "Yss potfolio/Ai Image generation/IMG_6969.PNG",
          "type": "image",
          "title": "IMG 6969"
        },
        {
          "filename": "IMG_7384.PNG",
          "path": "Yss potfolio/Ai Image generation/IMG_7384.PNG",
          "type": "image",
          "title": "IMG 7384"
        },
        {
          "filename": "IMG_7393.PNG",
          "path": "Yss potfolio/Ai Image generation/IMG_7393.PNG",
          "type": "image",
          "title": "IMG 7393"
        },
        {
          "filename": "IMG_7396.PNG",
          "path": "Yss potfolio/Ai Image generation/IMG_7396.PNG",
          "type": "image",
          "title": "IMG 7396"
        },
        {
          "filename": "IMG_7420.PNG",
          "path": "Yss potfolio/Ai Image generation/IMG_7420.PNG",
          "type": "image",
          "title": "IMG 7420"
        },
        {
          "filename": "IMG_7511.PNG",
          "path": "Yss potfolio/Ai Image generation/IMG_7511.PNG",
          "type": "image",
          "title": "IMG 7511"
        }
      ]
    },
    {
      "category": "fashion shoots",
      "displayName": "Fashion Shoots",
      "items": [
        {
          "filename": "1-90c9741b-3347-43f7-b610-e6ac9b2f75c9.jpg",
          "path": "Yss potfolio/fashion shoots/1-90c9741b-3347-43f7-b610-e6ac9b2f75c9.jpg",
          "type": "image",
          "title": "Untitled Project"
        },
        {
          "filename": "10-DSC_0339.jpg",
          "path": "Yss potfolio/fashion shoots/10-DSC_0339.jpg",
          "type": "image",
          "title": "DSC 0339"
        },
        {
          "filename": "11-DSC_0191.jpg",
          "path": "Yss potfolio/fashion shoots/11-DSC_0191.jpg",
          "type": "image",
          "title": "DSC 0191"
        },
        {
          "filename": "12-DSC_0160.jpg",
          "path": "Yss potfolio/fashion shoots/12-DSC_0160.jpg",
          "type": "image",
          "title": "DSC 0160"
        },
        {
          "filename": "2-DSC06221.jpg",
          "path": "Yss potfolio/fashion shoots/2-DSC06221.jpg",
          "type": "image",
          "title": "DSC06221"
        },
        {
          "filename": "4-DSC_0473.jpg",
          "path": "Yss potfolio/fashion shoots/4-DSC_0473.jpg",
          "type": "image",
          "title": "DSC 0473"
        },
        {
          "filename": "branches of thought 1.mp4",
          "path": "Yss potfolio/fashion shoots/branches of thought 1.mp4",
          "type": "video",
          "title": "Branches Of Thought 1"
        },
        {
          "filename": "finalv2c.mp4",
          "path": "Yss potfolio/fashion shoots/finalv2c.mp4",
          "type": "video",
          "title": "Finalv2c"
        }
      ]
    },
    {
      "category": "graphic designs",
      "displayName": "Graphic Designs",
      "items": [
        {
          "filename": "Couture Clicks.png",
          "path": "Yss potfolio/graphic designs/Couture Clicks.png",
          "type": "image",
          "title": "Couture Clicks"
        },
        {
          "filename": "EASTER.png",
          "path": "Yss potfolio/graphic designs/EASTER.png",
          "type": "image",
          "title": "EASTER"
        },
        {
          "filename": "MIRCH.png",
          "path": "Yss potfolio/graphic designs/MIRCH.png",
          "type": "image",
          "title": "MIRCH"
        },
        {
          "filename": "Nirvainnnn.png",
          "path": "Yss potfolio/graphic designs/Nirvainnnn.png",
          "type": "image",
          "title": "Nirvainnnn"
        },
        {
          "filename": "rangeen retake 1.png",
          "path": "Yss potfolio/graphic designs/rangeen retake 1.png",
          "type": "image",
          "title": "Rangeen Retake 1"
        },
        {
          "filename": "SAVE_20251110_230638.jpg",
          "path": "Yss potfolio/graphic designs/SAVE_20251110_230638.jpg",
          "type": "image",
          "title": "SAVE 20251110 230638"
        }
      ]
    },
    {
      "category": "lifestyle shoots",
      "displayName": "Lifestyle Shoots",
      "items": [
        {
          "filename": "Dchica 1.mp4",
          "path": "Yss potfolio/lifestyle shoots/Dchica 1.mp4",
          "type": "video",
          "title": "Dchica 1"
        },
        {
          "filename": "Dchica 2.mp4",
          "path": "Yss potfolio/lifestyle shoots/Dchica 2.mp4",
          "type": "video",
          "title": "Dchica 2"
        },
        {
          "filename": "Dchica 3.mp4",
          "path": "Yss potfolio/lifestyle shoots/Dchica 3.mp4",
          "type": "video",
          "title": "Dchica 3"
        },
        {
          "filename": "Dchica 4.mp4",
          "path": "Yss potfolio/lifestyle shoots/Dchica 4.mp4",
          "type": "video",
          "title": "Dchica 4"
        },
        {
          "filename": "grids.mp4",
          "path": "Yss potfolio/lifestyle shoots/grids.mp4",
          "type": "video",
          "title": "Grids"
        }
      ]
    },
    {
      "category": "product photography",
      "displayName": "Product Photography",
      "items": [
        {
          "filename": "13.png",
          "path": "Yss potfolio/product photography/13.png",
          "type": "image",
          "title": "13"
        },
        {
          "filename": "4.png",
          "path": "Yss potfolio/product photography/4.png",
          "type": "image",
          "title": "4"
        },
        {
          "filename": "7.png",
          "path": "Yss potfolio/product photography/7.png",
          "type": "image",
          "title": "7"
        },
        {
          "filename": "glow toys.mp4",
          "path": "Yss potfolio/product photography/glow toys.mp4",
          "type": "video",
          "title": "Glow Toys"
        },
        {
          "filename": "IMG_1032.JPG.jpeg",
          "path": "Yss potfolio/product photography/IMG_1032.JPG.jpeg",
          "type": "image",
          "title": "IMG 1032.JPG"
        },
        {
          "filename": "IMG_1033.JPG.jpeg",
          "path": "Yss potfolio/product photography/IMG_1033.JPG.jpeg",
          "type": "image",
          "title": "IMG 1033.JPG"
        },
        {
          "filename": "IMG_1034.JPG.jpeg",
          "path": "Yss potfolio/product photography/IMG_1034.JPG.jpeg",
          "type": "image",
          "title": "IMG 1034.JPG"
        },
        {
          "filename": "IMG_1035.JPG.jpeg",
          "path": "Yss potfolio/product photography/IMG_1035.JPG.jpeg",
          "type": "image",
          "title": "IMG 1035.JPG"
        },
        {
          "filename": "IMG_1036.JPG.jpeg",
          "path": "Yss potfolio/product photography/IMG_1036.JPG.jpeg",
          "type": "image",
          "title": "IMG 1036.JPG"
        },
        {
          "filename": "IMG_1037.JPG.jpeg",
          "path": "Yss potfolio/product photography/IMG_1037.JPG.jpeg",
          "type": "image",
          "title": "IMG 1037.JPG"
        },
        {
          "filename": "Ready to turn your craftsmanship into cinematic content We’re currently booking for March and Ap.mp4",
          "path": "Yss potfolio/product photography/Ready to turn your craftsmanship into cinematic content We’re currently booking for March and Ap.mp4",
          "type": "video",
          "title": "Ready To Turn Your Craftsmanship Into Cinematic Content We’re Currently Booking For March And Ap"
        },
        {
          "filename": "soft toys.mp4",
          "path": "Yss potfolio/product photography/soft toys.mp4",
          "type": "video",
          "title": "Soft Toys"
        }
      ]
    },
    {
      "category": "Video editing",
      "displayName": "Video Editing",
      "items": [
        {
          "filename": "AQNj9af_VwyCBRhGYaAJZJ4MdKp_l6LyMEV_YN-Qm4vSbrJVnUS4CrxuMRIRixvTEuIv7dVy_uwo7WErj_sz1k7iE4e9iryHJ0mhU6Q.mp4",
          "path": "Yss potfolio/Video editing/AQNj9af_VwyCBRhGYaAJZJ4MdKp_l6LyMEV_YN-Qm4vSbrJVnUS4CrxuMRIRixvTEuIv7dVy_uwo7WErj_sz1k7iE4e9iryHJ0mhU6Q.mp4",
          "type": "video",
          "title": "AQNj9af VwyCBRhGYaAJZJ4MdKp L6LyMEV YN Qm4vSbrJVnUS4CrxuMRIRixvTEuIv7dVy Uwo7WErj Sz1k7iE4e9iryHJ0mhU6Q"
        },
        {
          "filename": "daredevil2.mp4",
          "path": "Yss potfolio/Video editing/daredevil2.mp4",
          "type": "video",
          "title": "Daredevil2"
        },
        {
          "filename": "gpus.mp4",
          "path": "Yss potfolio/Video editing/gpus.mp4",
          "type": "video",
          "title": "Gpus"
        },
        {
          "filename": "rishab.mp4",
          "path": "Yss potfolio/Video editing/rishab.mp4",
          "type": "video",
          "title": "Rishab"
        }
      ]
    }
  ]
})
    .then(function (data) {
      portfolioData = data;
      
      // Update Hero background video dynamically if found
      if (portfolioData.heroVideo) {
        var heroVideoEl = document.querySelector('.hero-video-bg');
        if (heroVideoEl) {
          var sourceEl = heroVideoEl.querySelector('source');
          if (sourceEl) {
            var currentSrc = sourceEl.getAttribute('src');
            // Extract basename to verify, or clean paths
            var cleanCurrent = currentSrc ? currentSrc.replace(/\\/g, '/').trim() : '';
            var cleanNew = portfolioData.heroVideo.replace(/\\/g, '/').trim();
            
            if (cleanCurrent !== cleanNew) {
              sourceEl.setAttribute('src', portfolioData.heroVideo);
              heroVideoEl.load();
            }
            // Always try to play to ensure it plays
            heroVideoEl.play().catch(function(err) {
              console.log("Auto-play play() call failed/prevented: ", err);
            });
          }
        }
      }

      // Initialise Filters & Grid
      buildFilters();
      
      // Default to the first category
      if (portfolioData.gallery && portfolioData.gallery.length > 0) {
        var firstCategory = portfolioData.gallery[0].category;
        filterGallery(firstCategory);
        
        // Mark first tab as active
        setTimeout(function() {
          var firstTab = portfolioFilters.querySelector('[data-filter="' + firstCategory + '"]');
          if (firstTab) firstTab.classList.add('active');
        }, 50);
      }
    })
    .catch(function (err) {
      console.error(err);
      if (portfolioGrid) {
        portfolioGrid.innerHTML = '<div style="text-align: center; color: var(--grey-muted); padding: 4rem 0;">Failed to load portfolio assets. Please run generate-portfolio.js first.</div>';
      }
    });

  // Build category filter tabs (excluding 'All')
  function buildFilters() {
    if (!portfolioData || !portfolioFilters) return;

    var categories = portfolioData.gallery;

    // Create buttons for each category
    categories.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.className = 'filter-tab';
      btn.setAttribute('data-filter', cat.category);
      btn.innerHTML = cat.displayName + ' <span class="filter-count">' + cat.items.length + '</span>';
      
      btn.addEventListener('click', function () {
        var activeTab = portfolioFilters.querySelector('.filter-tab.active');
        if (activeTab) activeTab.classList.remove('active');
        btn.classList.add('active');
        filterGallery(cat.category);
      });

      portfolioFilters.appendChild(btn);
    });
  }

  // Filter gallery items
  function filterGallery(categoryKey) {
    if (!portfolioData || !portfolioGrid) return;
    currentFilter = categoryKey;

    // Fade out current items first
    var cards = portfolioGrid.querySelectorAll('.portfolio-card');
    cards.forEach(function (card) {
      card.classList.remove('visible-item');
    });

    // Wait for fade-out transition before re-rendering
    var transitionDelay = cards.length > 0 ? 300 : 0;
    setTimeout(function () {
      var targetCat = portfolioData.gallery.find(function (cat) {
        return cat.category === categoryKey;
      });
      
      filteredItems = targetCat ? targetCat.items.map(function (item) {
        return Object.assign({}, item, {
          categoryKey: targetCat.category,
          categoryDisplayName: targetCat.displayName
        });
      }) : [];

      renderGrid();
      
      // Tell Lenis scroll heights changed
      if (typeof lenis !== 'undefined') {
        lenis.resize();
      }
    }, transitionDelay);
  }

  // Render items inside the grid (using CSS Masonry)
  function renderGrid() {
    portfolioGrid.innerHTML = '';

    if (filteredItems.length === 0) {
      portfolioGrid.innerHTML = '<div style="text-align: center; color: var(--grey-muted); padding: 4rem 0; width: 100%;">No assets found in this category.</div>';
      return;
    }

    filteredItems.forEach(function (item, index) {
      var card = document.createElement('div');
      card.className = 'portfolio-card';
      
      // Create Media Element (Image or Video)
      var mediaEl;
      if (item.type === 'video') {
        mediaEl = document.createElement('video');
        mediaEl.className = 'portfolio-video';
        mediaEl.autoplay = true;
        mediaEl.muted = true;
        mediaEl.loop = true;
        mediaEl.setAttribute('playsinline', '');
        mediaEl.src = item.path; // Set src directly for reliable JavaScript dynamic loading
      } else {
        mediaEl = document.createElement('img');
        mediaEl.className = 'portfolio-img';
        mediaEl.src = item.path;
        mediaEl.alt = item.categoryDisplayName;
        mediaEl.loading = 'lazy';
      }

      card.appendChild(mediaEl);

      // Lightbox click event
      card.addEventListener('click', function () {
        openLightbox(index);
      });

      portfolioGrid.appendChild(card);

      // Trigger fade-in stagger animation
      setTimeout(function () {
        card.classList.add('visible-item');
      }, 50 + index * 40);
    });
  }

  /* --- Lightbox / Viewer Logic --- */
  function openLightbox(index) {
    if (!lightbox || index < 0 || index >= filteredItems.length) return;
    lightboxIndex = index;
    var item = filteredItems[lightboxIndex];

    lightboxContent.innerHTML = '';
    
    var mediaEl;
    if (item.type === 'video') {
      mediaEl = document.createElement('video');
      mediaEl.src = item.path;
      mediaEl.controls = true;
      mediaEl.autoplay = true;
      mediaEl.loop = true;
      mediaEl.volume = 0.5;
      
      mediaEl.addEventListener('loadeddata', function () {
        mediaEl.classList.add('loaded');
      });
    } else {
      mediaEl = document.createElement('img');
      mediaEl.src = item.path;
      mediaEl.alt = item.categoryDisplayName;
      
      mediaEl.addEventListener('load', function () {
        mediaEl.classList.add('loaded');
      });
    }

    lightboxContent.appendChild(mediaEl);

    // Update Caption details (No photo title, just Category Name)
    if (lightboxCategory) lightboxCategory.textContent = item.categoryDisplayName;
    if (lightboxCounter) lightboxCounter.textContent = (lightboxIndex + 1) + ' of ' + filteredItems.length;

    // Show Lightbox and pause scroll
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    
    if (typeof lenis !== 'undefined') {
      lenis.stop();
    }

    // Bind keyboard nav
    window.addEventListener('keydown', handleLightboxKeydown);
  }

  function closeLightbox() {
    if (!lightbox) return;
    
    // Stop playing video if any
    var video = lightboxContent.querySelector('video');
    if (video) {
      video.pause();
      video.src = '';
      video.load();
    }

    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxContent.innerHTML = '';

    if (typeof lenis !== 'undefined') {
      lenis.start();
    }

    window.removeEventListener('keydown', handleLightboxKeydown);
  }

  function nextLightbox() {
    var nextIndex = (lightboxIndex + 1) % filteredItems.length;
    openLightbox(nextIndex);
  }

  function prevLightbox() {
    var prevIndex = (lightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    openLightbox(prevIndex);
  }

  function handleLightboxKeydown(evt) {
    if (evt.key === 'Escape') closeLightbox();
    if (evt.key === 'ArrowRight') nextLightbox();
    if (evt.key === 'ArrowLeft') prevLightbox();
  }

  // Bind close buttons and outside clicks
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (evt) {
      if (evt.target === lightbox || evt.target === lightboxContent) {
        closeLightbox();
      }
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function (evt) {
      evt.stopPropagation();
      prevLightbox();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', function (evt) {
      evt.stopPropagation();
      nextLightbox();
    });
  }

  // Autoplay fallback: play hero video on first scroll/click if paused
  var playHeroVideoOnInteraction = function () {
    var heroVideoEl = document.querySelector('.hero-video-bg');
    if (heroVideoEl && heroVideoEl.paused) {
      heroVideoEl.play().catch(function(err) {
        console.log("Interaction autoplay play() failed: ", err);
      });
    }
    // Remove listeners
    window.removeEventListener('click', playHeroVideoOnInteraction);
    window.removeEventListener('scroll', playHeroVideoOnInteraction);
    window.removeEventListener('touchstart', playHeroVideoOnInteraction);
  };
  window.addEventListener('click', playHeroVideoOnInteraction);
  window.addEventListener('scroll', playHeroVideoOnInteraction);
  window.addEventListener('touchstart', playHeroVideoOnInteraction);

})();


