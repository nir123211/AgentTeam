// The pages work without this file; it fills the lower download links, puts Linux first on Linux and remembers the language.

// The second pair of download buttons takes its addresses from the first (index.html and en/index.html, "DOWNLOAD LINKS").
for (const a of document.querySelectorAll('[data-download]')) a.href = document.querySelector(a.getAttribute('href')).href

// On Linux (the line in each page's head) its button comes first for the keyboard too, and the installation steps are open.
if (document.documentElement.dataset.os === 'linux') {
  for (const g of document.querySelectorAll('.btns')) g.prepend(...g.querySelectorAll('[data-for="linux"]'))
  document.getElementById('linux').open = true
}

// The language button: the choice is remembered for the regular address (index.html reads it). Without storage the button is still a link.
for (const a of document.querySelectorAll('[data-lang]')) a.addEventListener('click', () => { try { localStorage.setItem('agentteam-lang', a.dataset.lang) } catch { /* blocked */ } })
