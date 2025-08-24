const form = document.getElementById('info-form');
fmtTitle.classList.add('hidden');


const res = await fetch(`/api/info?url=${encodeURIComponent(url)}`);
const data = await res.json();
if (data.error) { alert(data.error); return; }


// Meta
titleEl.textContent = data.title || 'Untitled';
uploaderEl.textContent = data.uploader || '';
if (data.thumbnail) { thumb.src = data.thumbnail; thumb.classList.remove('hidden'); }
metaCard.classList.remove('hidden');


// Formats: prefer progressive (video+audio) and common containers
const fmts = (data.formats || []).filter(f => {
// Keep only formats that have either both audio+video or are muxable
const hasVideo = f.vcodec && f.vcodec !== 'none';
const hasAudio = f.acodec && f.acodec !== 'none';
return (hasVideo && hasAudio) || (hasVideo && !hasAudio) || (!hasVideo && hasAudio);
});


// Sort by height desc, then filesize desc
fmts.sort((a, b) => (b.height || 0) - (a.height || 0) || (b.filesize || 0) - (a.filesize || 0));


fmtTitle.classList.remove('hidden');


// Add a Best button
const bestCard = document.createElement('button');
bestCard.className = 'format';
bestCard.textContent = 'Best available (auto)';
bestCard.addEventListener('click', () => {
window.location.href = `/api/download?url=${encodeURIComponent(url)}`;
});
formatsGrid.appendChild(bestCard);


fmts.slice(0, 40).forEach(f => {
const btn = document.createElement('button');
btn.className = 'format';
btn.innerHTML = `<strong>${f.height ? f.height + 'p' : (f.acodec && (!f.vcodec || f.vcodec==='none') ? 'Audio only' : 'Video')}</strong><br><small>${fmtLabel(f)}</small>`;
btn.addEventListener('click', () => {
window.location.href = `/api/download?url=${encodeURIComponent(url)}&format_id=${encodeURIComponent(f.format_id)}`;
});
formatsGrid.appendChild(btn);
});


btnMp3.onclick = () => {
const q = mp3Quality.value;
window.location.href = `/api/audio?url=${encodeURIComponent(url)}&quality=${encodeURIComponent(q)}`;
};