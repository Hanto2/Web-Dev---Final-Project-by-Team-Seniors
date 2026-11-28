const KEY = 'phishaware_flagged_reports';
const $ = (s) => document.querySelector(s);
const el = (tag, className, ...children) => {
    const node = Object.assign(document.createElement(tag), { className });
    node.append(...children.filter(Boolean));
    return node;
};

// Toast notification
const toast = document.body.appendChild(el('div', 'copy-toast'));
toast.setAttribute('role', 'status');
toast.setAttribute('aria-live', 'polite');
let toastTimer;

const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
};

// Community Threat Feed
const form = $('.submission-form');
const feed = $('#flagged-feed');
let reports = JSON.parse(localStorage.getItem(KEY)) || [];

const render = () => {
    feed.hidden = !reports.length;
    $('#flagged-count').textContent = `${reports.length} logged`;
    $('#flagged-list').replaceChildren(...reports.map(({ category, target, details }) =>
        el('li', 'flagged-item',
            el('div', 'flagged-item-top', el('span', 'flagged-badge', category)),
            target && el('p', 'flagged-target', target),
            el('p', 'flagged-details', details)
        )
    ));
};

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const details = form['submission-details'].value.trim();
    if (!details) return form['submission-details'].focus();

    reports.unshift({
        category: form.querySelector('input:checked')?.parentElement.textContent.trim() || '',
        target: form['submission-target'].value.trim(),
        details
    });
    localStorage.setItem(KEY, JSON.stringify(reports));
    render();
    form.reset();
    feed.scrollIntoView({ block: 'nearest' });
    showToast('Threat logged to session feed');
});

$('#btn-clear-feed').addEventListener('click', () => {
    reports = [];
    localStorage.removeItem(KEY);
    render();
    showToast('Session feed cleared');
});

render();

// Click-to-Copy Phone Numbers
$('#directory').addEventListener('click', async (e) => {
    const link = e.target.closest('a[href^="tel:"]');
    if (!link) return;
    e.preventDefault();

    const phone = link.dataset.phone || (link.querySelector('.hotline-num') || link).textContent.trim();
    try {
        await navigator.clipboard.writeText(phone);
        link.classList.add('copied');
        showToast('Copied!');
        clearTimeout(link._t);
        link._t = setTimeout(() => link.classList.remove('copied'), 1000);
    } catch {
        location.href = link.href;
    }
});