// Player for a YouTube or Spotify link: { kind, src }, or null when it can't be embedded (the button still works).
// Only ids that match a strict pattern reach the iframe address.
export function embed(link) {
  let u;
  try { u = new URL(link); } catch { return null; }
  const host = u.hostname.replace(/^(www|m|music)\./, '');
  const path = u.pathname.split('/').filter(Boolean);

  if (host === 'youtube.com' || host === 'youtu.be') {
    const id = host === 'youtu.be' ? path[0] : ['shorts', 'live', 'embed'].includes(path[0]) ? path[1] : u.searchParams.get('v');
    if (/^[\w-]{11}$/.test(id || '')) return { kind: path[0] === 'shorts' ? 'short' : 'video', src: `https://www.youtube-nocookie.com/embed/${id}` };
    const list = u.searchParams.get('list');
    if (/^[\w-]+$/.test(list || '')) return { kind: 'video', src: `https://www.youtube-nocookie.com/embed/videoseries?list=${list}` };
  }
  if (host === 'open.spotify.com') {
    if (/^intl-/.test(path[0])) path.shift();
    const [type, id] = path;
    if (/^(track|album|playlist|artist|episode|show)$/.test(type) && /^[A-Za-z0-9]{22}$/.test(id || '')) {
      return { kind: ['album', 'playlist', 'artist'].includes(type) ? 'list' : 'song', src: `https://open.spotify.com/embed/${type}/${id}` };
    }
  }
  return null;
}
