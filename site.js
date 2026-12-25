// The page works without this file; it only fills one link.

// The second download button takes its address from the first (index.html, "DOWNLOAD LINK").
const download = document.getElementById('download').href
for (const a of document.querySelectorAll('[data-download]')) a.href = download
