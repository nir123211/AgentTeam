// The page works without this file; it only adds small comforts.

// The second download button takes its address from the first (index.html, "DOWNLOAD LINK").
const download = document.getElementById('download').href
for (const a of document.querySelectorAll('[data-download]')) a.href = download

// On a phone: send the page's address to yourself, to open on the computer.
const share = document.querySelector('.share')
if (navigator.share) {
  share.hidden = false
  share.addEventListener('click', () => navigator.share({ title: document.title, url: location.href.split('#')[0] }).catch(() => {}))
}
