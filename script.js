/* ============================================
   MyDocer — Shared JavaScript
   Navigation, Animations & Utilities
   ============================================ */

// ── Immediate Theme Initialization ──
(function() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' && document.body) {
    document.body.classList.add('light-mode');
  }
})();

// ── Auto Highlight Active Page Link ──
document.addEventListener('DOMContentLoaded', () => {

  const navInner = document.querySelector('.nav-inner');
  if (navInner) {
    const themeBtn = document.createElement('button');
    themeBtn.className = 'theme-toggle-btn';
    themeBtn.id = 'themeToggle';
    themeBtn.innerHTML = document.body.classList.contains('light-mode') 
      ? '<i class="ph-bold ph-moon"></i>' 
      : '<i class="ph-bold ph-sun"></i>';
      
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const isLight = document.body.classList.contains('light-mode');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      themeBtn.innerHTML = isLight 
        ? '<i class="ph-bold ph-moon"></i>' 
        : '<i class="ph-bold ph-sun"></i>';
    });

    const navToggle = document.getElementById('navToggle') || document.querySelector('.menu-toggle');
    if (navToggle) {
      navInner.insertBefore(themeBtn, navToggle);
    } else {
      navInner.appendChild(themeBtn);
    }
  }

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

if ('IntersectionObserver' in window) {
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
} else {
  document.querySelectorAll('.animate-in').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}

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
  const searchInput = document.getElementById("toolSearch");
  if (!searchInput) return;

  const input = searchInput.value.toLowerCase();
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
   Trending & Recent Tools System
============================================ */

const toolMetadata = {
  'qr-generator.html': { name: 'QR Generator', icon: 'ph ph-qr-code' },
  'invoice.html': { name: 'Invoice Generator', icon: 'ph ph-receipt' },
  'resume-builder.html': { name: 'Resume Builder', icon: 'ph ph-identification-card' },
  'image-to-link.html': { name: 'Image to Link', icon: 'ph ph-link-simple' },
  'merge-pdf.html': { name: 'Merge PDF', icon: 'ph ph-git-merge' },
  'split-pdf.html': { name: 'Split PDF', icon: 'ph ph-scissors' },
  'compress-pdf.html': { name: 'Compress PDF', icon: 'ph ph-file-zip' },
  'image-to-pdf.html': { name: 'Image to PDF', icon: 'ph ph-image' },
  'watermark-pdf.html': { name: 'Add Watermark', icon: 'ph ph-drop' },
  'rotate-pdf.html': { name: 'Rotate PDF', icon: 'ph ph-arrows-clockwise' },
  'pdf-to-word.html': { name: 'PDF to Word', icon: 'ph ph-file-doc' },
  'word-to-pdf.html': { name: 'Word to PDF', icon: 'ph ph-file-pdf' },
  'pdf-to-image.html': { name: 'PDF to Image', icon: 'ph ph-images' },
  'edit-pdf.html': { name: 'Edit PDF', icon: 'ph ph-pencil-simple' },
  'ocr-pdf.html': { name: 'OCR PDF', icon: 'ph ph-text-aa' },
  'protect-pdf.html': { name: 'Protect PDF', icon: 'ph ph-lock-key' },
  'link-in-bio.html': { name: 'Link In Bio', icon: 'ph ph-link-simple' },
  'image-compressor.html': { name: 'Image Compressor', icon: 'ph ph-file-image' },
  'background-remover.html': { name: 'Background Remover', icon: 'ph ph-eraser' },
  'password-generator.html': { name: 'Password Generator', icon: 'ph ph-key' },
  'image-resizer.html': { name: 'Image Resizer', icon: 'ph ph-resize' },
  'image-upscaler.html': { name: 'Image Upscaler', icon: 'ph ph-magnifying-glass-plus' },
  'image-converter.html': { name: 'Image Format Converter', icon: 'ph ph-swap' },
  'barcode-generator.html': { name: 'Barcode Generator', icon: 'ph ph-barcode' }
};

const defaultTrendingTools = [
  { name: 'Compress PDF', link: 'compress-pdf.html', icon: 'ph ph-file-zip', count: 12 },
  { name: 'QR Generator', link: 'qr-generator.html', icon: 'ph ph-qr-code', count: 9 },
  { name: 'Invoice Generator', link: 'invoice.html', icon: 'ph ph-receipt', count: 7 },
  { name: 'Image Compressor', link: 'image-compressor.html', icon: 'ph ph-file-image', count: 5 }
];

const quickAccessLimit = 4;

let appMemory = {};
let currentUser = null;

// Use local storage on static hosts where no backend API is configured.
async function initMemory() {
  updateAuthUI();

  if (typeof refreshQuickAccess === 'function') {
    refreshQuickAccess();
  }
}

function updateAuthUI() {
  const navLinks = document.getElementById('navLinks') || document.getElementById('nav-links');
  if (!navLinks) return;
  
  // Remove existing auth button if any
  const existingBtn = navLinks.querySelector('.auth-nav-btn');
  if (existingBtn) existingBtn.remove();

  if (!document.querySelector('a[href="login.html"]')) return;
  
  const authBtn = document.createElement('a');
  authBtn.className = 'nav-link auth-nav-btn';
  
  if (currentUser) {
    authBtn.innerHTML = '<i class="ph ph-sign-out"></i> Logout (' + currentUser.username + ')';
    authBtn.style.color = '#ef4444';
    authBtn.href = '#';
    authBtn.onclick = async (e) => {
      e.preventDefault();
      currentUser = null;
      showToast('Logged out successfully', 'success');
      updateAuthUI();
    };
  } else {
    authBtn.href = 'login.html';
    authBtn.innerHTML = '<i class="ph ph-user"></i> Sign In / Up';
    // Style it slightly differently to stand out
    authBtn.style.border = '1px solid rgba(255,255,255,0.2)';
    authBtn.style.borderRadius = '8px';
    authBtn.style.padding = '6px 12px';
  }
  
  navLinks.appendChild(authBtn);
}

// Call initMemory as early as possible
initMemory();

function readStoredValue(key, fallback) {
  try {
    if (appMemory[key] !== undefined) {
      return appMemory[key];
    }
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStoredValue(key, value) {
  try {
    appMemory[key] = value;
    localStorage.setItem(key, JSON.stringify(value));
    
  } catch {
    // Storage can be unavailable in some private browsing contexts.
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function normalizeTool(name, link, icon, count = 0) {
  const cleanLink = String(link || '').trim();
  const metadata = toolMetadata[cleanLink] || {};

  return {
    name: String(name || metadata.name || 'Untitled Tool').trim(),
    link: cleanLink,
    icon: String(icon || metadata.icon || 'ph ph-toolbox').trim(),
    count: Number.isFinite(Number(count)) ? Number(count) : 0
  };
}

function getQuickAccessCard(tool, options = {}) {
  const safeTool = normalizeTool(tool.name, tool.link, tool.icon, tool.count);
  const rank = options.rank
    ? `<span class="trend-rank-badge">#${options.rank}</span>`
    : '';
  const meta = options.meta || '';

  return `
    <a href="${escapeHtml(safeTool.link)}"
       class="quick-access-card js-tool-track"
       data-tool-name="${escapeHtml(safeTool.name)}"
       data-tool-link="${escapeHtml(safeTool.link)}"
       data-tool-icon="${escapeHtml(safeTool.icon)}">
      <div class="quick-access-card-left">
        ${rank}
        <div class="quick-access-card-icon"><i class="${escapeHtml(safeTool.icon)}"></i></div>
        <div class="quick-access-card-info">
          <div class="quick-access-card-title">${escapeHtml(safeTool.name)}</div>
          <div class="quick-access-card-meta">${escapeHtml(meta)}</div>
        </div>
      </div>
      <div class="quick-access-card-btn"><i class="ph ph-arrow-right"></i></div>
    </a>
  `;
}

function refreshQuickAccess() {
  renderRecentTools();
  renderTrendingTools();
}

function trackToolInteraction(name, link, icon) {
  trackToolUsage(name, link, icon);
  trackRecentTool(name, link, icon);
}

// ── Track Tool Usage Count ──
function trackToolUsage(name, link, icon) {
  const tool = normalizeTool(name, link, icon);
  if (!tool.link) return;

  const toolStats = readStoredValue('toolStats', {});
  const previousTool = toolStats[tool.link] || {};
  const previousCount = Number(previousTool.count) || 0;

  toolStats[tool.link] = {
    ...previousTool,
    ...tool,
    count: previousCount + 1
  };

  writeStoredValue('toolStats', toolStats);

  if (document.getElementById('trendingToolsList')) {
    renderTrendingTools();
  }
}

// ── Track Recent Tool Visits ──
function trackRecentTool(name, link, icon) {
  const tool = normalizeTool(name, link, icon);
  if (!tool.link) return;

  let recentTools = readStoredValue('recentTools', []);
  recentTools = recentTools
    .filter(recentTool => recentTool && recentTool.link && recentTool.link !== tool.link)
    .map(recentTool => normalizeTool(recentTool.name, recentTool.link, recentTool.icon));

  recentTools.unshift(tool);
  recentTools = recentTools.slice(0, quickAccessLimit);

  writeStoredValue('recentTools', recentTools);

  if (document.getElementById('recentToolsList')) {
    renderRecentTools();
  }
}

// ── Render Recent Tools ──
function renderRecentTools() {
  const container = document.getElementById('recentToolsList');
  if (!container) return;

  const recentTools = readStoredValue('recentTools', [])
    .filter(tool => tool && tool.link)
    .map(tool => normalizeTool(tool.name, tool.link, tool.icon))
    .slice(0, quickAccessLimit);

  if (recentTools.length === 0) {
    container.innerHTML = `
      <div class="quick-access-empty">
        No recently used tools yet. Click a tool to get started!
      </div>
    `;
    return;
  }

  container.innerHTML = recentTools
    .map(tool => getQuickAccessCard(tool))
    .join('');
}

// ── Render Trending Tools ──
function renderTrendingTools() {
  const container = document.getElementById('trendingToolsList');
  if (!container) return;

  const toolStats = readStoredValue('toolStats', {});
  
  // Sort user clicked tools
  let sortedTools = Object.values(toolStats)
    .filter(tool => tool && tool.link)
    .map(tool => normalizeTool(tool.name, tool.link, tool.icon, tool.count))
    .sort((a, b) => b.count - a.count);

  // Fill up with defaults if less than 4 tracked
  let finalTrending = [...sortedTools];
  const trackedLinks = new Set(finalTrending.map(t => t.link));
  
  for (let defaultTool of defaultTrendingTools) {
    if (finalTrending.length >= quickAccessLimit) break;
    if (!trackedLinks.has(defaultTool.link)) {
      finalTrending.push(defaultTool);
      trackedLinks.add(defaultTool.link);
    }
  }

  finalTrending = finalTrending.slice(0, quickAccessLimit);

  container.innerHTML = finalTrending
    .map((tool, index) => getQuickAccessCard(tool, {
      rank: index + 1,
    }))
    .join('');
}

/* ============================================
   Auto Track Tool Clicks
============================================ */

document.addEventListener('DOMContentLoaded', () => {
  refreshQuickAccess();

  document.querySelectorAll('.tool-card a[href]').forEach(anchor => {
    const card = anchor.closest('.tool-card');
    if (!card) return;

    const link = anchor.getAttribute('href');
    const titleEl = card.querySelector('.tool-card-title');
    const iconEl = card.querySelector('i');

    if (!titleEl || !link) return;

    const name = titleEl.innerText.trim();
    const icon = iconEl ? iconEl.className : 'ph ph-toolbox';

    anchor.addEventListener('click', () => {
      trackToolInteraction(name, link, icon);
    });

  });

  document.addEventListener('click', event => {
    const trackedLink = event.target.closest('.js-tool-track');
    if (!trackedLink) return;

    trackToolInteraction(
      trackedLink.dataset.toolName,
      trackedLink.dataset.toolLink || trackedLink.getAttribute('href'),
      trackedLink.dataset.toolIcon
    );
  });

});

window.addEventListener('load', () => {
  const loader = document.getElementById('preloader');
  if (!loader) return;

  loader.classList.add('hide');

  setTimeout(() => {
    loader.remove();
  }, 500);
});
