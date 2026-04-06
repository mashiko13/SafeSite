function startCheck() {
    const domain = window.location.hostname.replace('www.', '');
    
    // Не перевіряємо порожні сторінки або локальні файли
    if (!domain || domain.includes('.') === false) return;

    chrome.runtime.sendMessage({ action: "check_url", domain: domain }, (response) => {
        if (response && response.isDangerous) {
            showSecurityAlert(domain, response.stats);
        }
    });
}

function showSecurityAlert(domain, stats) {
    if (document.getElementById('safesite-alert-pro')) return;

    const banner = document.createElement('div');
    banner.id = 'safesite-alert-pro';
    banner.style.all = 'initial'; 
    
    banner.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 20px; background-color: #c0392b; color: white; padding: 20px; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.6); font-family: 'Segoe UI', sans-serif; min-width: 400px; position: fixed; top: 25px; right: 25px; z-index: 2147483647; border: 2px solid rgba(255,255,255,0.3);">
            <div style="font-size: 32px;">🚨</div>
            <div style="flex-grow: 1; line-height: 1.4;">
                <b style="display: block; font-size: 16px; text-transform: uppercase;">Небезпечний сайт виявлено!</b>
                <span style="font-size: 13px;">${stats.malicious} антивірусів (VirusTotal) позначили <b>${domain}</b> як загрозу.</span>
            </div>
            <button id="close-safesite-btn" style="background: white; color: #c0392b; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 12px;">ЗАКРИТИ</button>
        </div>
    `;

    document.body.appendChild(banner);
    document.getElementById('close-safesite-btn').onclick = () => banner.remove();
}

// Запуск
if (document.readyState === 'complete') {
    startCheck();
} else {
    window.addEventListener('load', startCheck);
}