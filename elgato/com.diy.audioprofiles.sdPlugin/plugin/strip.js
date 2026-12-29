// Touch strip of Stream Deck +: 200x100 SVG for Audio Profiles and Soundboard.
// Same function names and options as the key renderer, so image() draws a dial or a key with one code path.
'use strict';
module.exports = (R) => {
    const { iconSvg, strike, appBadge, withIcon } = R.internals;
    const FONT = "Inter, 'Segoe UI Variable Display', 'Segoe UI', Arial, sans-serif";
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const TEXT = '#d8d8d8', CAPTION = '#9b9b9b', RED = '#ff3b30', DIM = '#555555';
    const ART = { x: 14, y: 22, size: 56 }, X = 84, W = 102;

    const t = (y, s, size, fill) => `<text x="${X}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="start">${esc(s)}</text>`;
    const cap = (y, s, fill) => { let v = String(s || '').toUpperCase(); if (v.length > 11) v = v.slice(0, 10) + '…'; return t(y, v, 13, fill); };
    const bar = (color, v) => `<rect x="${X}" y="74" width="${W}" height="8" rx="4" fill="${color}" fill-opacity="0.22"/>` +
        (v > 0 ? `<rect x="${X}" y="74" width="${Math.max(8, W * Math.min(100, v) / 100).toFixed(1)}" height="8" rx="4" fill="${color}"/>` : '');
    function dots(d) {
        let x = X, s = '';
        for (let i = 0; i < d.n; i++) { const r = i === d.i ? 4 : 3; s += `<circle cx="${x + r}" cy="78" r="${r}" fill="${i === d.i ? '#ffffff' : DIM}"/>`; x += r * 2 + 5; }
        return s;
    }
    const frame = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="100" viewBox="0 0 200 100"><rect width="200" height="100" fill="#0a0a0a"/>${inner}</svg>`;

    function key(o) {
        const main = o.note || o.label || '', color = o.offline ? DIM : o.muted ? RED : o.color || '#3ddc5a';
        let s = iconSvg(o.icon, '#ffffff', ART, o.offline ? 0.38 : 1) + (o.muted ? strike(ART) : '');
        s += cap(o.caption ? 42 : 52, main, o.offline ? CAPTION : TEXT);
        if (o.caption) s += t(61, o.caption, 13, CAPTION);
        return frame(s + bar(color, !o.offline && (o.active || o.muted) ? 100 : 0));
    }
    function metric(o) {
        const off = o.offline, muted = o.muted && !off;
        let s = iconSvg(o.icon || 'mic', '#ffffff', ART, off ? 0.38 : 1) + (muted ? strike(ART) : '');
        s += cap(29, o.caption, CAPTION);
        s += muted ? t(61, 'MUTED', 26, RED) : t(62, Math.round(o.value) + '%', 30, off ? CAPTION : '#ffffff');
        return frame(s + bar(off ? DIM : muted ? RED : o.color || '#4ea1ff', off ? 0 : muted ? 100 : o.value));
    }
    function app(o) {
        if (!o.running) return frame(`<g opacity="0.38">${appBadge(o, ART, true)}</g>` + cap(42, o.name || 'APP', CAPTION) + t(62, o.status || 'SILENT', 16, CAPTION) + (o.dots ? dots(o.dots) : bar(DIM, 0)));
        const s = appBadge(o, ART) + (o.muted ? strike(ART) : '') + cap(29, o.name || 'APP', TEXT) + (o.muted ? t(61, 'MUTED', 26, RED) : t(62, Math.round(o.value) + '%', 30, '#ffffff'));
        return frame(s + (o.dots ? dots(o.dots) : bar(o.muted ? RED : o.color || '#3ddc5a', o.muted ? 100 : o.value)));
    }
    function playing(o) {
        const v = Math.round(100 * Math.min(1, o.at / o.len));
        return metric({ icon: o.icon, value: v, caption: o.preview ? 'ONLY ME' : o.label, color: o.color }).replace(`>${v}%<`, `>${Math.max(0, o.len - o.at).toFixed(1)} s<`);
    }
    const own = withIcon || ((f) => f); // Soundboard: a track number or the user's picture in place of an icon
    return Object.assign({}, R, { key: own(key), metric, app, playing: own(playing) });
};
