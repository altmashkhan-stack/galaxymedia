/**
 * Galaxy Media — Main Interaction Engine
 * We Build The Brands · Orai, Uttar Pradesh
 */

(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= 1. Scroll Progress & Sticky Nav ================= */
  var prog = document.getElementById('prog');
  var nav = document.querySelector('header.nav');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (prog) prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('stuck', h.scrollTop > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ================= 2. Mobile Menu Toggle ================= */
  var burger = document.querySelector('.burger');
  var navLinks = document.getElementById('nl');
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  /* ================= 3. Scroll Reveal System ================= */
  var rv = document.querySelectorAll('.rv');
  if (reduce || !('IntersectionObserver' in window)) {
    rv.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    rv.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      rv.forEach(function (el) { el.classList.add('in'); });
    }, 3000);
  }

  /* ================= 4. Timeline & Stepper Rails ================= */
  var rails = document.querySelectorAll('.flow, .steps');
  if (rails.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      rails.forEach(function (el) { el.classList.add('in'); });
    } else {
      var ioRails = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            ioRails.unobserve(e.target);
          }
        });
      }, { threshold: 0.15 });
      rails.forEach(function (el) { ioRails.observe(el); });
    }
  }

  /* ================= 5. Headline Word Animation ================= */
  document.querySelectorAll('.words').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.textContent = w;
      s.style.animationDelay = (reduce ? 0 : 0.05 * i + 0.1) + 's';
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  });

  /* ================= 6. Count-up Numbers ================= */
  function countUp(el) {
    var raw = el.getAttribute('data-count');
    var target = parseFloat(raw);
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1600, t0 = null;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.floor(target * eased);
      el.textContent = val.toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = target.toLocaleString('en-IN') + suffix;
    }
    requestAnimationFrame(frame);
  }
  var nums = document.querySelectorAll('[data-count]');
  if (reduce || !('IntersectionObserver' in window)) {
    nums.forEach(function (el) {
      el.textContent = parseFloat(el.getAttribute('data-count')).toLocaleString('en-IN') + (el.getAttribute('data-suffix') || '');
    });
  } else {
    var ioNums = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          countUp(e.target);
          ioNums.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    nums.forEach(function (el) { ioNums.observe(el); });
  }

  /* ================= 7. Card Mouse Spotlight ================= */
  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    document.addEventListener('mousemove', function (e) {
      var card = e.target.closest ? e.target.closest('.card, .w-card') : null;
      if (card) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      }
    });
  }

  /* ================= 8. Interactive Galaxy AI Chat Simulator ================= */
  var chatBox = document.getElementById('galaxy-chat');
  var promptBtns = document.querySelectorAll('.chat-btn');
  if (chatBox && promptBtns.length) {
    var replies = {
      reels: {
        q: "How much for Instagram Reels?",
        a: "Namaste! Our Reels packages in Orai start from ₹9,999/month including professional shooting on-location, scripting, editing, and sound strategy. Would you like a custom quote for your business?"
      },
      audit: {
        q: "I want a free audit",
        a: "Awesome! Share your business name & category here or on WhatsApp (+91 9569367009), and we will send a 100% free audit report within 2 hours. ✅"
      },
      office: {
        q: "Where is your office in Orai?",
        a: "We are located at Station Road, Orai, Uttar Pradesh. Chai is on us — feel free to drop by anytime between 10 AM to 8 PM!"
      },
      leads: {
        q: "Can you guarantee leads?",
        a: "Yes! We run hyper-local Meta & Google Ads targeted strictly at Orai, Jalaun & surrounding towns so every rupee spent turns into phone calls & store footfalls."
      }
    };

    function getTime() {
      var d = new Date();
      var h = d.getHours();
      var m = d.getMinutes();
      var ampm = h >= 12 ? 'pm' : 'am';
      h = h % 12;
      h = h ? h : 12;
      return h + ':' + (m < 10 ? '0' + m : m) + ' ' + ampm;
    }

    promptBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-reply');
        if (!replies[key]) return;
        var item = replies[key];

        // Append user bubble
        var userBub = document.createElement('div');
        userBub.className = 'bub them';
        userBub.innerHTML = item.q + '<span class="tm">' + getTime() + '</span>';
        chatBox.appendChild(userBub);

        // Append typing indicator
        var typing = document.createElement('div');
        typing.className = 'bub us typing';
        typing.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
        chatBox.appendChild(typing);
        chatBox.scrollTop = chatBox.scrollHeight;

        setTimeout(function () {
          typing.remove();
          var botBub = document.createElement('div');
          botBub.className = 'bub us';
          botBub.innerHTML = item.a + '<span class="tm">' + getTime() + '</span>';
          chatBox.appendChild(botBub);
          chatBox.scrollTop = chatBox.scrollHeight;
        }, 700);
      });
    });
  }

  /* ================= 9. Video Modal Lightbox ================= */
  var modal = document.getElementById('video-modal');
  var modalContent = document.getElementById('modal-frame-holder');
  var modalClose = document.querySelector('.modal-close');

  function openVideoModal(url, title) {
    if (!modal || !modalContent) return;
    modalContent.innerHTML = '<iframe src="' + url + '" title="' + (title || 'Video') + '" style="width:100%;height:520px;border:none;" allowfullscreen></iframe>';
    modal.classList.add('open');
  }

  if (modalClose) {
    modalClose.addEventListener('click', function () {
      modal.classList.remove('open');
      if (modalContent) modalContent.innerHTML = '';
    });
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        modal.classList.remove('open');
        if (modalContent) modalContent.innerHTML = '';
      }
    });
  }

  // Bind to cards with data-video
  document.querySelectorAll('[data-video]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var vidUrl = el.getAttribute('data-video');
      var vidTitle = el.getAttribute('data-title') || 'Galaxy Media Reel';
      openVideoModal(vidUrl, vidTitle);
    });
  });

  /* ================= 10. Portfolio / Work Filters ================= */
  var filterBtns = document.querySelectorAll('.v-f');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('on'); });
        btn.classList.add('on');
        var cat = btn.getAttribute('data-cat');
        var items = document.querySelectorAll('.v-client, .w-card-filter');
        items.forEach(function (item) {
          if (cat === 'all' || item.getAttribute('data-cat') === cat) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ================= 11. Toast Notifications ================= */
  window.showToast = function (msg, duration) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(function () {
      toast.style.display = 'none';
    }, duration || 4000);
  };

  /* ================= 12. Contact Form Handling ================= */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-name').value.trim();
      var biz = document.getElementById('cf-biz').value.trim();
      var phone = document.getElementById('cf-phone').value.trim();
      var msg = document.getElementById('cf-msg').value.trim();

      if (!name || !phone) {
        window.showToast("Please enter your name and phone number.");
        return;
      }

      // Format WhatsApp message
      var waText = "Hello Galaxy Media! I want a free audit.\nName: " + name + "\nBusiness: " + (biz || "N/A") + "\nPhone: " + phone + (msg ? "\nNote: " + msg : "");
      var waUrl = "https://wa.me/919569367009?text=" + encodeURIComponent(waText);

      window.showToast("Audit request submitted! Redirecting to WhatsApp...");
      setTimeout(function () {
        window.open(waUrl, '_blank');
      }, 1000);
      contactForm.reset();
    });
  }

})();

