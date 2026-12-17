// Neutral art for public builds. Photo Studio replaces it only in memory.
function card(index) {
 const hue = 230 + index * 18;
 const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${hue},50%,18%)"/><stop offset="1" stop-color="#ef9aac"/></linearGradient></defs><rect width="600" height="800" fill="url(#g)"/><g fill="#ffefd2"><circle cx="300" cy="330" r="114"/><path d="M0 570L185 370L345 550L470 420L600 575V800H0" fill="#251941" opacity=".8"/><text x="300" y="672" font-size="42" text-anchor="middle" font-family="serif" font-style="italic">${index===5?"Happy Birthday":"Memory 0"+index}</text></g></svg>`;
 return "data:image/svg+xml,"+encodeURIComponent(svg);
}
export const photoManifest={memory1:card(1),memory2:card(2),memory3:card(3),memory4:card(4),final:card(5)};
