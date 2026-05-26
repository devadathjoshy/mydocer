/* ============================================
   MyDocer — Shared JavaScript
   Navigation, Animations & Utilities
   ============================================ */

// ── Auto Highlight Active Page Link ──
document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('.footer');
  if (footer && footer.nextElementSibling) {
    document.body.appendChild(footer);
  }

  const toolsSection = document.getElementById('tools');
  const trustStrip = Array.from(document.querySelectorAll('section')).find(section =>
    section.textContent.includes('100% Local Execution') &&
    section.textContent.includes('No Signup Required')
  );
  if (toolsSection && trustStrip && trustStrip.previousElementSibling !== toolsSection) {
    toolsSection.insertAdjacentElement('afterend', trustStrip);
  }

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinksMap = {
    'index.html': 'nav-link-dashboard',
    'pdf-tools.html': 'nav-link-pdf',
    'qr-generator.html': 'nav-link-qr',
    'invoice.html': 'nav-link-invoice'
  };
  const activeId = navLinksMap[currentPath];
  if (activeId) {
    const activeLink = document.getElementById(activeId);
    if (activeLink) activeLink.classList.add('active');
  }
});

// ── Dashboard Suite Category Filtering ──
function filterSuite(suite) {
  // Update filter tab button active classes
  const tabButtons = document.querySelectorAll('.tabs .tab-btn');
  tabButtons.forEach(btn => {
    btn.classList.remove('active');
    // Simple matching check based on function param
    if (suite === 'all' && btn.innerText.toLowerCase().includes('all')) btn.classList.add('active');
    if (suite === 'pdf' && btn.innerText.toLowerCase().includes('pdf')) btn.classList.add('active');
    if (suite === 'image' && btn.innerText.toLowerCase().includes('media')) btn.classList.add('active');
    if (suite === 'productivity' && btn.innerText.toLowerCase().includes('prod')) btn.classList.add('active');
  });

  const cards = document.querySelectorAll('.tool-card');
  let visibleIndex = 0;

  cards.forEach(card => {
    // Check if matching suite category
    const isMatching = (suite === 'all') || card.classList.contains(`suite-${suite}`);
    
    if (isMatching) {
      card.style.display = 'flex';
      // Smooth animated scale entrance re-triggering
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px) scale(0.97)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      }, visibleIndex * 25); // staggered delay
      visibleIndex++;
    } else {
      card.style.display = 'none';
    }
  });
}

// ── Mobile Navigation Toggle ──
const navToggle = document.getElementById('navToggle') || document.getElementById('menu-toggle');
const navLinks = document.getElementById('navLinks') || document.getElementById('nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = navToggle.querySelector('i');
    if (icon) {
      icon.className = navLinks.classList.contains('active') ? 'ph ph-x' : 'ph ph-list';
    }
  });

  // Close menu on link click
  navLinks.querySelectorAll('.nav-link, a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const icon = navToggle.querySelector('i');
      if (icon) icon.className = 'ph ph-list';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && !e.target.closest('header')) {
      navLinks.classList.remove('active');
      const icon = navToggle.querySelector('i');
      if (icon) icon.className = 'ph ph-list';
    }
  });
}

// ── Scroll-triggered Animations (Intersection Observer) ──
const observerOptions = {
  threshold: 0.08,
  rootMargin: '0px 0px -40px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0) scale(1)';
      animationObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-in').forEach((el, index) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px) scale(0.97)';
  el.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.04}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.04}s`;
  animationObserver.observe(el);
});

// ── Tab System ──
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabContainer => {
    const buttons = tabContainer.querySelectorAll('.tab-btn');
    const parent = tabContainer.closest('.tool-controls') || tabContainer.parentElement;
    const panels = parent.querySelectorAll('.tab-panel');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        buttons.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetPanel = parent.querySelector(`[data-panel="${target}"]`);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });
  });
}

initTabs();

// ── Upload Zone Drag & Drop ──
function initUploadZones() {
  document.querySelectorAll('.upload-zone').forEach(zone => {
    ['dragenter', 'dragover'].forEach(evt => {
      zone.addEventListener(evt, (e) => {
        e.preventDefault();
        zone.classList.add('drag-over');
      });
    });

    ['dragleave', 'drop'].forEach(evt => {
      zone.addEventListener(evt, (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');
      });
    });
  });
}

initUploadZones();

// ── Toast Notification System ──
function showToast(message, type = 'info', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = {
    success: 'ph-fill ph-check-circle',
    error: 'ph-fill ph-x-circle',
    info: 'ph-fill ph-info'
  };

  toast.innerHTML = `<i class="${icons[type] || icons.info}" style="font-size:20px"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = '0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ── Navbar scroll effect ──
let lastScroll = window.pageYOffset || document.documentElement.scrollTop || 0;
const navbar = document.getElementById('navbar');

if (navbar) {
  navbar.classList.remove('navbar-hidden');

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop || 0;

    if (currentScroll > 100) {
      navbar.style.borderBottomColor = 'rgba(255,255,255,0.08)';
    } else {
      navbar.style.borderBottomColor = '';
    }

    if (navLinks && navLinks.classList.contains('active')) {
      navbar.classList.remove('navbar-hidden');
      lastScroll = currentScroll;
      return;
    }

    if (Math.abs(currentScroll - lastScroll) < 4) {
      return;
    }

    const scrollingDown = currentScroll > lastScroll;
    navbar.classList.toggle('navbar-hidden', scrollingDown && currentScroll > 120);

    lastScroll = currentScroll;
  }, { passive: true });
}

window.addEventListener('load', () => {
  const pageNavbar = document.getElementById('navbar');
  const pageNavLinks = document.getElementById('navLinks') || document.getElementById('nav-links');
  if (!pageNavbar || pageNavbar.dataset.hideScrollReady === 'true') return;

  pageNavbar.dataset.hideScrollReady = 'true';
  let previousY = window.pageYOffset || document.documentElement.scrollTop || 0;

  window.addEventListener('scroll', () => {
    const currentY = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (pageNavLinks && pageNavLinks.classList.contains('active')) {
      pageNavbar.classList.remove('navbar-hidden');
      previousY = currentY;
      return;
    }

    if (Math.abs(currentY - previousY) < 4) return;

    pageNavbar.classList.toggle('navbar-hidden', currentY > previousY && currentY > 80);
    previousY = currentY;
  }, { passive: true });
});

// ── Smooth scroll for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Utility: Copy to clipboard ──
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!', 'success');
  } catch {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
    showToast('Copied to clipboard!', 'success');
  }
}

// ── Utility: Format file size ──
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function searchTools() {
  const input = document.getElementById("toolSearch").value.toLowerCase();
  const cards = document.querySelectorAll(".tool-card");

  // Get active tab suite category (if any) to fall back gracefully
  const activeTabBtn = document.querySelector('.tabs .tab-btn.active');
  let activeSuite = 'all';
  if (activeTabBtn) {
    if (activeTabBtn.innerText.toLowerCase().includes('pdf')) activeSuite = 'pdf';
    else if (activeTabBtn.innerText.toLowerCase().includes('media')) activeSuite = 'image';
    else if (activeTabBtn.innerText.toLowerCase().includes('prod')) activeSuite = 'productivity';
  }

  cards.forEach(card => {
    // If search field is empty, return to standard suite tab filtering display
    if (input === '') {
      const isMatching = (activeSuite === 'all') || card.classList.contains(`suite-${activeSuite}`);
      card.style.display = isMatching ? 'flex' : 'none';
      return;
    }

    const title = card.querySelector(".tool-card-title").innerText.toLowerCase();
    const desc = card.querySelector(".tool-card-desc").innerText.toLowerCase();

    // Check if card matches query AND current tab constraints
    const matchesSearch = title.includes(input) || desc.includes(input);
    const matchesSuite = (activeSuite === 'all') || card.classList.contains(`suite-${activeSuite}`);

    if (matchesSearch && matchesSuite) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

/* ============================================
   Trending Tools System
============================================ */

function trackToolUsage(name, link, icon) {
  let toolStats = JSON.parse(localStorage.getItem('toolStats')) || {};

  if (!toolStats[link]) {
    toolStats[link] = {
      name,
      link,
      icon,
      count: 0
    };
  }

  toolStats[link].count++;

  localStorage.setItem('toolStats', JSON.stringify(toolStats));
}

function renderTrendingTools() {
  const container = document.getElementById('trendingTools');
  if (!container) return;

  const toolStats = JSON.parse(localStorage.getItem('toolStats')) || {};

  const sortedTools = Object.values(toolStats)
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  if (sortedTools.length === 0) {
    container.innerHTML = `
      <div class="trending-empty">
        Your most used tools will appear here
      </div>
    `;
    return;
  }

  container.innerHTML = sortedTools.map((tool, index) => `
    <a href="${tool.link}" class="trending-card">
      <div class="trend-rank">#${index + 1}</div>

      <div class="trend-main">
        <i class="${tool.icon}"></i>

        <div>
          <h3>${tool.name}</h3>
          <p>${tool.count} opens</p>
        </div>
      </div>
    </a>
  `).join('');
}

document.addEventListener('DOMContentLoaded', renderTrendingTools);

const cmd = document.getElementById("commandPalette");
const cmdInput = document.getElementById("cmdInput");
const cmdItems = document.querySelectorAll(".cmd-item");

// Open / Close with Ctrl + K
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key === "k") {
    e.preventDefault();
    cmd.classList.remove("hidden");
    cmdInput.focus();
  }

  if (e.key === "Escape") {
    cmd.classList.add("hidden");
  }
});

// Click outside closes
cmd.addEventListener("click", (e) => {
  if (e.target === cmd) {
    cmd.classList.add("hidden");
  }
});

// Filter tools
function filterCmd() {
  const value = cmdInput.value.toLowerCase();

  cmdItems.forEach(item => {
    const text = item.innerText.toLowerCase();
    item.style.display = text.includes(value) ? "block" : "none";
  });
}

// Click navigation
cmdItems.forEach(item => {
  item.addEventListener("click", () => {
    window.location.href = item.dataset.link;
  });
});

/* ============================================
   Auto Track Tool Clicks
============================================ */

document.addEventListener('DOMContentLoaded', () => {

  document.querySelectorAll('.tool-card').forEach(card => {

    const link = card.getAttribute('href') || card.dataset.link;
    const titleEl = card.querySelector('.tool-card-title');
    const iconEl = card.querySelector('i');

    if (!titleEl) return;

    const name = titleEl.innerText.trim();
    const icon = iconEl ? iconEl.className : 'ph ph-toolbox';

    card.addEventListener('click', () => {
      trackToolUsage(name, link, icon);
    });

  });

});