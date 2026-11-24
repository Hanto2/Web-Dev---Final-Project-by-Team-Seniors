const STORAGE_KEY = 'phishaware_flagged_reports';
const form = document.querySelector('.submission-form');
const feed = document.getElementById('flagged-feed');
const feedList = document.getElementById('flagged-list');
const countBadge = document.getElementById('flagged-count');

const el = (tag, className, text = '') => {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
};

// 1. Community Threat Feed Report
let reports = [];
try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) reports = saved;
} catch { }

function render() {
    if (!feed || !feedList || !countBadge) return;
    feedList.replaceChildren();

    reports.slice().reverse().forEach(({ category, target, details }) => {
        const li = el('li', 'flagged-item');
        const top = el('div', 'flagged-item-top');
        top.append(el('span', 'flagged-badge', category || 'Threat'));
        li.append(top);
        if (target) li.append(el('p', 'flagged-target', target));
        if (details) li.append(el('p', 'flagged-details', details));
        feedList.append(li);
    });

    feed.hidden = reports.length === 0;
    countBadge.textContent = `${reports.length} logged`;
}

function saveAndRender() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(reports)); } catch { }
    render();
}

form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const details = form['submission-details'].value.trim();
    if (!details) return form['submission-details'].focus();

    const checked = form.querySelector('input[name="submission-category"]:checked');
    reports.push({
        category: checked ? checked.parentElement.textContent.trim() : 'Phishing Link',
        target: form['submission-target'].value.trim(),
        details
    });

    saveAndRender();
    form.reset();
    feed?.scrollIntoView({ block: 'nearest' });
});

document.getElementById('btn-clear-feed')?.addEventListener('click', () => {
    reports = [];
    try { localStorage.removeItem(STORAGE_KEY); } catch { }
    render();
});

render();

// 2. Click-to-Copy Phone Numbers
async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try { await navigator.clipboard.writeText(text); return true; } catch { }
    }
    const input = document.createElement('input');
    input.value = text;
    input.readOnly = true;
    input.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.append(input);
    input.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { }
    input.remove();
    return ok;
}

document.querySelectorAll('#directory a[href^="tel:"]').forEach((link) => {
    const label = link.querySelector('.hotline-num') || link;
    const orig = label.textContent.trim();
    let timer;

    link.addEventListener('click', async (e) => {
        e.preventDefault();
        const phone = link.dataset.phone || orig;
        if (!(await copyText(phone))) return;

        link.classList.add('copied');
        label.textContent = '✓ Copied!';
        clearTimeout(timer);
        timer = setTimeout(() => {
            label.textContent = orig;
            link.classList.remove('copied');
        }, 1500);
    });
});