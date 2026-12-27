// The pages work without this file; it fills one link and remembers the language.

// The second download button takes its address from the first (index.html and en/index.html, "DOWNLOAD LINK").
const download = document.getElementById('download')
if (download) for (const a of document.querySelectorAll('[data-download]')) a.href = download.href

// The language button: the choice is remembered for the regular address (index.html reads it). Without storage the button is still a link.
for (const a of document.querySelectorAll('[data-lang]')) a.addEventListener('click', () => { try { localStorage.setItem('agentteam-lang', a.dataset.lang) } catch { /* blocked */ } })
