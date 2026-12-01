// node js/embed.test.mjs
import assert from 'node:assert';
import { embed } from './embed.js';
const yt = 'https://www.youtube-nocookie.com/embed/', sp = 'https://open.spotify.com/embed/';
const id = 'aBcDeF-_123', sid = '5ZV2EgGGWcBfsrhSZKjO7a';
for (const [link, src] of [
  [`https://www.youtube.com/watch?v=${id}&t=10s`, yt + id],
  [`https://m.youtube.com/watch?app=desktop&v=${id}`, yt + id],
  [`https://music.youtube.com/watch?v=${id}`, yt + id],
  [`https://youtu.be/${id}?si=x`, yt + id],
  [`https://youtube.com/shorts/${id}?feature=share`, yt + id],
  [`https://www.youtube.com/playlist?list=PL123_-a`, yt + 'videoseries?list=PL123_-a'],
  [`https://open.spotify.com/track/${sid}?si=x`, sp + 'track/' + sid],
  [`https://open.spotify.com/intl-es/track/${sid}`, sp + 'track/' + sid],
  [`https://open.spotify.com/playlist/${sid}`, sp + 'playlist/' + sid],
  ['https://spotify.link/abc', undefined],
  ['https://www.youtube.com/@someone', undefined],
  ['https://open.spotify.com/', undefined],
  [`https://youtube.com.evil.com/watch?v=${id}`, undefined],
  ['https://www.youtube.com/watch?v="><script>', undefined],
  ['https://example.com', undefined],
  ['nope', undefined],
]) assert.equal(embed(link)?.src, src, link);
assert.equal(embed(`https://youtube.com/shorts/${id}`).kind, 'short');
console.log('embed ok');
