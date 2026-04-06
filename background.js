const VT_API_KEY = 'aa44940ca7842658ce0341d3e7c99f04d1a8b95d05625686bf05f3639516ce7d';

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "check_url") {
    const domain = request.domain;
    
    fetch(`https://www.virustotal.com/api/v3/domains/${domain}`, {
      headers: { 'x-apikey': VT_API_KEY }
    })
    .then(response => {
        if (!response.ok) throw new Error('API limit or error');
        return response.json();
    })
    .then(data => {
      const stats = data.data.attributes.last_analysis_stats;
      const isDangerous = stats.malicious > 0 || stats.phishing > 0;
      sendResponse({ isDangerous: isDangerous, stats: stats });
    })
    .catch(err => {
      console.error("SafeSite API Error:", err);
      sendResponse({ isDangerous: false });
    });
    
    return true; 
  }
});