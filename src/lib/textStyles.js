// Unicode text transformation maps
const charMaps = {
  bold: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 26 ? 0x1D400 + i : 0x1D41A + (i - 26))]
    ),
  ]),
  italic: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 26 ? 0x1D434 + i : 0x1D44E + (i - 26))]
    ),
  ]),
  boldItalic: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 26 ? 0x1D468 + i : 0x1D482 + (i - 26))]
    ),
  ]),
  script: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 26 ? 0x1D49C + i : 0x1D4B6 + (i - 26))]
    ),
  ]),
  fraktur: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 26 ? 0x1D504 + i : 0x1D51E + (i - 26))]
    ),
  ]),
  boldFraktur: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 26 ? 0x1D56C + i : 0x1D586 + (i - 26))]
    ),
  ]),
  monospace: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 52 ? (i < 26 ? 0x1D670 + i : 0x1D68A + (i - 26)) : 0x1D7F6 + (i - 52))]
    ),
  ]),
  doubleStruck: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 26 ? 0x1D538 + i : 0x1D552 + (i - 26))]
    ),
  ]),
  circled: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').map((c, i) =>
      [c, String.fromCodePoint(i < 26 ? 0x24B6 + i : 0x24D0 + (i - 26))]
    ),
  ]),
  squared: Object.fromEntries([
    ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((c, i) =>
      [c, String.fromCodePoint(0x1F130 + i)]
    ),
  ]),
  smallCaps: (() => {
    const map = {};
    const smalls = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';
    'abcdefghijklmnopqrstuvwxyz'.split('').forEach((c, i) => { map[c] = smalls[i]; });
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((c, i) => { map[c] = smalls[i]; });
    return map;
  })(),
};

function applyMap(text, mapName) {
  const map = charMaps[mapName];
  if (!map) return text;
  return text.split('').map(c => map[c] || c).join('');
}

// Decorator styles
function wide(text) {
  return text.split('').map(c => {
    const code = c.charCodeAt(0);
    if (code >= 33 && code <= 126) return String.fromCodePoint(code + 0xFEE0);
    if (c === ' ') return '　';
    return c;
  }).join('');
}

function upsideDown(text) {
  const map = {
    'a':'ɐ','b':'q','c':'ɔ','d':'p','e':'ǝ','f':'ɟ','g':'ƃ','h':'ɥ','i':'ᴉ','j':'ɾ',
    'k':'ʞ','l':'l','m':'ɯ','n':'u','o':'o','p':'d','q':'b','r':'ɹ','s':'s','t':'ʇ',
    'u':'n','v':'ʌ','w':'ʍ','x':'x','y':'ʎ','z':'z',
    'A':'∀','B':'q','C':'Ɔ','D':'p','E':'Ǝ','F':'Ⅎ','G':'פ','H':'H','I':'I','J':'ſ',
    'K':'ʞ','L':'˥','M':'W','N':'N','O':'O','P':'Ԁ','Q':'Q','R':'ɹ','S':'S','T':'┴',
    'U':'∩','V':'Λ','W':'M','X':'X','Y':'⅄','Z':'Z',
    '1':'Ɩ','2':'ᄅ','3':'Ɛ','4':'ㄣ','5':'ϛ','6':'9','7':'ㄥ','8':'8','9':'6','0':'0',
    '.':'˙',',':'\'','\'':',','!':'¡','?':'¿','(':')',')':'(',
  };
  return text.split('').reverse().map(c => map[c] || c).join('');
}

function strikethrough(text) {
  return text.split('').map(c => c + '\u0336').join('');
}

function underline(text) {
  return text.split('').map(c => c + '\u0332').join('');
}

// Style definitions with categories
export const textStyles = [
  // Luxury
  { name: "Elegant Script", category: "Luxury", transform: t => applyMap(t, 'script') },
  { name: "Double Struck", category: "Luxury", transform: t => applyMap(t, 'doubleStruck') },
  { name: "Sparkle", category: "Luxury", transform: t => `✦ ${applyMap(t, 'script')} ✦` },
  { name: "Diamond", category: "Luxury", transform: t => `💎 ${applyMap(t, 'boldItalic')} 💎` },
  { name: "Crown", category: "Luxury", transform: t => `♛ ${applyMap(t, 'script')} ♛` },

  // Gaming
  { name: "Gaming Bracket", category: "Gaming", transform: t => `꧁༺${t}༻꧂` },
  { name: "Star Frame", category: "Gaming", transform: t => `★彡[${t}]彡★` },
  { name: "Sword Frame", category: "Gaming", transform: t => `⚔️ ${applyMap(t, 'boldFraktur')} ⚔️` },
  { name: "Rage", category: "Gaming", transform: t => `『${t}』` },
  { name: "Dark Elite", category: "Gaming", transform: t => `▄︻デ ${t} ═══━` },

  // Gothic
  { name: "Fraktur", category: "Gothic", transform: t => applyMap(t, 'fraktur') },
  { name: "Bold Fraktur", category: "Gothic", transform: t => applyMap(t, 'boldFraktur') },
  { name: "Dark Cross", category: "Gothic", transform: t => `☩ ${applyMap(t, 'fraktur')} ☩` },
  { name: "Gothic Rose", category: "Gothic", transform: t => `🥀 ${applyMap(t, 'boldFraktur')} 🥀` },

  // Cute
  { name: "Flower", category: "Cute", transform: t => `✿ ${t} ✿` },
  { name: "Stars", category: "Cute", transform: t => `☆ ${t} ☆` },
  { name: "Hearts", category: "Cute", transform: t => `♡ ${t} ♡` },
  { name: "Sparkles", category: "Cute", transform: t => `✨ ${t} ✨` },
  { name: "Bubble", category: "Cute", transform: t => applyMap(t, 'circled') },

  // Cyberpunk
  { name: "Wide Text", category: "Cyberpunk", transform: t => wide(t) },
  { name: "Monospace", category: "Cyberpunk", transform: t => applyMap(t, 'monospace') },
  { name: "Glitch", category: "Cyberpunk", transform: t => strikethrough(t) },
  { name: "Hack", category: "Cyberpunk", transform: t => `【${t}】` },
  { name: "Matrix", category: "Cyberpunk", transform: t => `◤ ${applyMap(t, 'monospace')} ◢` },

  // Minimal
  { name: "Small Caps", category: "Minimal", transform: t => applyMap(t, 'smallCaps') },
  { name: "Underline", category: "Minimal", transform: t => underline(t) },
  { name: "Bold", category: "Minimal", transform: t => applyMap(t, 'bold') },
  { name: "Italic", category: "Minimal", transform: t => applyMap(t, 'italic') },
  { name: "Bold Italic", category: "Minimal", transform: t => applyMap(t, 'boldItalic') },

  // Professional
  { name: "Squared", category: "Professional", transform: t => applyMap(t.toUpperCase(), 'squared') },
  { name: "Dotted", category: "Professional", transform: t => t.split('').join('·') },
  { name: "Spaced", category: "Professional", transform: t => t.split('').join(' ') },

  // Retro
  { name: "Upside Down", category: "Retro", transform: t => upsideDown(t) },
  { name: "Old English", category: "Retro", transform: t => `⸎ ${applyMap(t, 'fraktur')} ⸎` },
];

export const styleCategories = ["All", "Luxury", "Gaming", "Gothic", "Cute", "Cyberpunk", "Minimal", "Professional", "Retro"];

// Character translation functions
export const translators = {
  morse: (text) => {
    const map = {'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..',
      '0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.',
      ' ':' / '};
    return text.toUpperCase().split('').map(c => map[c] || c).join(' ');
  },
  binary: (text) => text.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' '),
  braille: (text) => {
    const map = {'a':'⠁','b':'⠃','c':'⠉','d':'⠙','e':'⠑','f':'⠋','g':'⠛','h':'⠓','i':'⠊','j':'⠚','k':'⠅','l':'⠇','m':'⠍','n':'⠝','o':'⠕','p':'⠏','q':'⠟','r':'⠗','s':'⠎','t':'⠞','u':'⠥','v':'⠧','w':'⠺','x':'⠭','y':'⠽','z':'⠵',' ':' '};
    return text.toLowerCase().split('').map(c => map[c] || c).join('');
  },
  bubbleText: (text) => {
    const map = {};
    'abcdefghijklmnopqrstuvwxyz'.split('').forEach((c, i) => { map[c] = String.fromCodePoint(0x24D0 + i); });
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((c, i) => { map[c] = String.fromCodePoint(0x24B6 + i); });
    return text.split('').map(c => map[c] || c).join('');
  },
  wideText: wide,
  smallCaps: (text) => applyMap(text, 'smallCaps'),
  upsideDown: upsideDown,
  zalgo: (text) => {
    const zalgoChars = ['\u030d','\u030e','\u0304','\u0305','\u033f','\u0311','\u0306','\u0310','\u0352','\u0357','\u0351','\u0307','\u0308','\u030a','\u0342','\u0313','\u0308','\u034a','\u034b','\u034c','\u0303','\u0302','\u030c','\u0350','\u0300','\u0301','\u030b','\u030f','\u0312','\u0313','\u0314','\u033d','\u0309','\u0363','\u0364','\u0365','\u0366','\u0367','\u0368','\u0369','\u036a','\u036b','\u036c','\u036d','\u036e','\u036f'];
    return text.split('').map(c => {
      let result = c;
      const count = Math.floor(Math.random() * 8) + 2;
      for (let i = 0; i < count; i++) result += zalgoChars[Math.floor(Math.random() * zalgoChars.length)];
      return result;
    }).join('');
  },
  strikethrough: strikethrough,
};

// Symbol database
export const symbolCategories = [
  {
    name: "Hearts", icon: "♡",
    symbols: ["❤","🧡","💛","💚","💙","💜","🖤","🤍","🤎","💕","💞","💓","💗","💖","💝","♥","♡","❣","💟","❤️‍🔥","❤️‍🩹","❥","ღ","۵","💘","💌","🫶","🫀","♥️"]
  },
  {
    name: "Stars", icon: "★",
    symbols: ["★","☆","✦","✧","⭐","🌟","💫","✨","⭑","⭒","✪","✫","✬","✭","✮","✯","✰","⍟","❋","❊","❉","✡","✶","✷","✸","✹","✺","🔯","⚝","✩"]
  },
  {
    name: "Arrows", icon: "→",
    symbols: ["→","←","↑","↓","↗","↘","↙","↖","↔","↕","➡","⬅","⬆","⬇","⤴","⤵","↩","↪","➤","➜","➝","➞","▶","◀","⏩","⏪","⇒","⇐","⇑","⇓"]
  },
  {
    name: "Currency", icon: "$",
    symbols: ["$","€","£","¥","₹","₿","¢","₩","₪","₫","₭","₮","₯","₰","₱","₲","₳","₴","₵","₸","₹","₺","₻","₼","₽","₾","₿","﷼","৳","៛"]
  },
  {
    name: "Math", icon: "∑",
    symbols: ["∞","±","×","÷","≠","≈","≤","≥","∑","∏","√","∫","∂","∆","∇","π","θ","λ","μ","σ","φ","ω","Ω","∈","∉","⊂","⊃","∩","∪","∅"]
  },
  {
    name: "Decorations", icon: "❦",
    symbols: ["꧁","꧂","༺","༻","『","』","【","】","「","」","〖","〗","〘","〙","〚","〛","«","»","‹","›","⌈","⌉","⌊","⌋","◆","◇","◈","▣","▤","▥"]
  },
  {
    name: "Zodiac", icon: "♈",
    symbols: ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓","⛎","☉","☽","☾","☿","♀","♁","♂","♃","♄","♅","♆","♇","⚷","⚸","⚹","⚺","⚻"]
  },
  {
    name: "Gaming", icon: "⚔",
    symbols: ["⚔","🗡","🛡","🏹","🎯","🎮","🕹","👾","💀","☠","⚡","🔥","💥","🌊","🌀","🎲","♠","♣","♥","♦","♤","♧","♡","♢","🃏","🂠","⚄","⚅","⚂","⚃"]
  },
  {
    name: "Nature", icon: "🌿",
    symbols: ["☀","🌙","⭐","🌈","☁","⛅","🌧","❄","🔥","💧","🌊","🌿","🍀","🌸","🌺","🌻","🌹","🍁","🍂","🌴","🌵","🌾","🦋","🐾","🌍","🌎","🌏","☘","🪻","🪷"]
  },
  {
    name: "Aesthetic", icon: "✧",
    symbols: ["⋆","✧","✦","❖","◈","◇","◆","▽","△","○","●","◐","◑","◒","◓","◔","◕","◖","◗","◉","⊙","⊚","⊛","⊜","⊝","♪","♫","♬","♩","🎵"]
  },
];