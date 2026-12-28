/**
 * Total Drama Island — Camp Wawanakwa (SillyTavern Third-Party Extension)
 * Version: 1.0.0
 *
 * Uses SillyTavern.getContext() for World Info / Lorebook scanning,
 * chat_metadata persistence, prompt injection, and active chat triggers.
 * Compatible with desktop & mobile viewports (Android/Samsung touch-ready).
 */

const EXTENSION_NAME = 'tdi_wawanakwa';
const METADATA_KEY = 'tdi_wawanakwa';
const PROMPT_KEY = 'tdi_wawanakwa_state';

/* ==========================================================================
   1. Canonical Map Data — All 15 Camp Wawanakwa Sub-Locations
   ========================================================================== */
const LOCATIONS = [
  {
    id: 'dock_of_shame',
    name: 'Dock of Shame',
    short: 'Dock',
    x: 245,
    y: 416,
    labelDx: 0,
    labelDy: 22,
    anchor: 'middle',
    color: '#eab308',
    zone: 'South Shoreline',
    lore: 'The weathered cedar pier where eliminated campers make their final walk under the floodlights after losing a marshmallow ceremony.'
  },
  {
    id: 'boat_of_losers',
    name: 'Boat of Losers',
    short: 'Boat',
    x: 170,
    y: 468,
    labelDx: 0,
    labelDy: 22,
    anchor: 'middle',
    color: '#f97316',
    zone: 'Lake Wawanakwa',
    lore: 'A rattling, rusted ferry idling just past the dock. Once you board, you are officially headed back to Playa des Losers for the season.'
  },
  {
    id: 'main_lodge',
    name: 'Main Lodge / Mess Hall',
    short: 'Mess Hall',
    x: 382,
    y: 300,
    labelDx: 0,
    labelDy: -18,
    anchor: 'middle',
    color: '#22c55e',
    zone: 'Camp Center',
    lore: 'The timber heart of camp where Chef Hatchet serves questionable slop over scarred picnic tables and morning briefings erupt into shouting matches.'
  },
  {
    id: 'communal_bathrooms',
    name: 'Communal Bathrooms',
    short: 'Bathrooms',
    x: 308,
    y: 256,
    labelDx: -14,
    labelDy: -14,
    anchor: 'end',
    color: '#94a3b8',
    zone: 'Cabin Row',
    lore: 'Flickering fluorescent lights, cold showers, suspiciously clogged drains, and thin plywood walls where half the island overhears alliances forming.'
  },
  {
    id: 'gopher_cabin',
    name: 'Gopher Cabin (Boys & Girls sides)',
    short: 'Gopher Cabin',
    x: 238,
    y: 294,
    labelDx: -14,
    labelDy: 4,
    anchor: 'end',
    color: '#ef4444',
    zone: 'West Cabin Row',
    lore: 'Home base for the Screaming Gophers. Split into squeaky bunk wings for the boys and girls, complete with duct-taped windows and secret diary hiding spots.'
  },
  {
    id: 'bass_cabin',
    name: 'Bass Cabin (Boys & Girls sides)',
    short: 'Bass Cabin',
    x: 472,
    y: 274,
    labelDx: 14,
    labelDy: 4,
    anchor: 'start',
    color: '#3b82f6',
    zone: 'East Cabin Row',
    lore: 'Home base for the Killer Bass. Known for crooked porch steps, constant prank wars between the boys and girls wings, and mysterious raccoon break-ins.'
  },
  {
    id: 'campfire_pit',
    name: 'Campfire Pit / Elimination Ceremony Area',
    short: 'Campfire',
    x: 326,
    y: 374,
    labelDx: 0,
    labelDy: 22,
    anchor: 'middle',
    color: '#f97316',
    zone: 'Elimination Clearing',
    lore: 'Circular split-log bleachers surrounding the blazing fire pit. Every losing team gathers here as Chris tosses out marshmallows to the safe survivors.'
  },
  {
    id: 'the_cliff',
    name: 'The Cliff (1,000-Foot Cliff)',
    short: 'The Cliff',
    x: 610,
    y: 122,
    labelDx: 0,
    labelDy: -16,
    anchor: 'middle',
    color: '#e2e8f0',
    zone: 'North Ridge',
    lore: 'A dizzying granite drop plunging straight into shark-patrolled lagoon water. The ring of buoys below is supposedly the safe landing zone.'
  },
  {
    id: 'confessional_outhouse',
    name: 'Confessional Outhouse',
    short: 'Confessional',
    x: 405,
    y: 226,
    labelDx: 0,
    labelDy: -15,
    anchor: 'middle',
    color: '#eab308',
    zone: 'Behind Lodge',
    lore: 'One cramped wooden stall fitted with a mounted camera, bare bulb, and zero ventilation. Campers sneak in here to vent, scheme, and spill secrets.'
  },
  {
    id: 'boney_island',
    name: 'Boney Island',
    short: 'Boney Island',
    x: 676,
    y: 446,
    labelDx: 0,
    labelDy: -19,
    anchor: 'middle',
    color: '#a855f7',
    zone: 'Restricted Offshore',
    lore: 'An eerie skull-shaped rock island ringed by hazard buoys. Legend says taking anything off Boney Island curses you for the rest of the competition.'
  },
  {
    id: 'wawanakwa_beach',
    name: 'Wawanakwa Beach',
    short: 'Beach',
    x: 472,
    y: 404,
    labelDx: 14,
    labelDy: 4,
    anchor: 'start',
    color: '#fde047',
    zone: 'Southeast Cove',
    lore: 'A narrow crescent of coarse sand, driftwood, and dubious tanning weather. Popular for sneaky strategy talks away from the main camp microphones.'
  },
  {
    id: 'deep_forest',
    name: 'Deep Forest / Bear Cave',
    short: 'Bear Cave',
    x: 204,
    y: 162,
    labelDx: -14,
    labelDy: 4,
    anchor: 'end',
    color: '#84cc16',
    zone: 'Northwest Woods',
    lore: 'Dense spruce canopy tangled with poison ivy and a rocky cave claimed by a very territorial grizzly bear. Enter quietly—or run very fast.'
  },
  {
    id: 'amphitheater',
    name: 'The Amphitheater / Stage',
    short: 'Amphitheater',
    x: 562,
    y: 312,
    labelDx: 14,
    labelDy: 4,
    anchor: 'start',
    color: '#f59e0b',
    zone: 'East Bluff',
    lore: 'An open-air wooden stage overlooking splintered benches. Built for talent shows, dramatic tiebreakers, and Chris McLean’s loudest megaphone speeches.'
  },
  {
    id: 'infirmary',
    name: 'Infirmary / First Aid Tent',
    short: 'Infirmary',
    x: 320,
    y: 184,
    labelDx: 0,
    labelDy: -15,
    anchor: 'middle',
    color: '#38bdf8',
    zone: 'North Clearing',
    lore: 'A saggy olive canvas tent stocked with ice packs, expired bandages, and dubious herbal ointments after every dodgeball barrage or cliff jump.'
  },
  {
    id: 'challenge_field',
    name: 'Challenge Field / Obstacle Clearing',
    short: 'Challenge Field',
    x: 474,
    y: 168,
    labelDx: 0,
    labelDy: -15,
    anchor: 'middle',
    color: '#fb923c',
    zone: 'Central Plateau',
    lore: 'A muddy clearing lined with hazard cones, tire walls, rope swings, and makeshift arenas where immunity points are won—or brutally lost.'
  }
];

const LOCATION_MAP = Object.fromEntries(LOCATIONS.map((l) => [l.id, l]));

const MINIGAMES = [
  {
    id: 'cliff_dive',
    name: 'Cliff Dive Dodge',
    shortDesc: 'Time the dive inside the safe buoy ring while avoiding sharks and rocks.'
  },
  {
    id: 'awake_a_thon',
    name: 'Awake-a-Thon Tapper',
    shortDesc: 'Tap moving Wake Up prompts before your sleep meter fills to 100%.'
  },
  {
    id: 'dodgebrawl',
    name: 'Dodgebrawl Reflex',
    shortDesc: 'Move across the gym grid to dodge telegraphed volleys before they fire.'
  },
  {
    id: 'chefs_feast',
    name: "Chef's Disgusting Feast",
    shortDesc: 'Memorize dish order and lock the swallow bar inside the green zone.'
  },
  {
    id: 'trust_course',
    name: 'Blindfolded Trust Course',
    shortDesc: 'Memorize the muddy path, then steer blindfolded to the finish flag.'
  },
  {
    id: 'bear_escape',
    name: 'Bear Escape QTE',
    shortDesc: 'Hit rapid Quick-Time Event prompts to outrun the grizzly bear.'
  }
];

const DISH_POOL = [
  'Worm Soup',
  'Slug Pie',
  'Moldy Trout',
  'Beetle Shake',
  'Mystery Meat',
  'Swamp Stew'
];

/* ==========================================================================
   2. Tiny Inline SVG Icon Helper
   ========================================================================== */
const ICONS = {
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
  cast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  team: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  volume: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  mute: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
};

/* ==========================================================================
   3. Synthesized Web Audio FX (No external audio files required)
   ========================================================================== */
const SoundFX = {
  ctx: null,
  muted: false,
  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },
  tone(freq, dur = 0.09, type = 'triangle', gainVal = 0.08, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  },
  click() { this.tone(520, 0.045, 'sine', 0.05); },
  hit() { this.tone(180, 0.14, 'sawtooth', 0.09); },
  score() {
    this.tone(523, 0.08, 'triangle', 0.08, 0);
    this.tone(659, 0.11, 'triangle', 0.08, 0.07);
  },
  win() {
    this.tone(523, 0.1, 'triangle', 0.09, 0);
    this.tone(659, 0.1, 'triangle', 0.09, 0.09);
    this.tone(784, 0.12, 'triangle', 0.09, 0.18);
    this.tone(1046, 0.24, 'triangle', 0.1, 0.28);
  },
  fail() {
    this.tone(280, 0.15, 'sawtooth', 0.08, 0);
    this.tone(220, 0.18, 'sawtooth', 0.08, 0.14);
    this.tone(160, 0.28, 'sawtooth', 0.09, 0.28);
  },
  marshmallow() {
    this.tone(698, 0.12, 'sine', 0.08, 0);
    this.tone(880, 0.16, 'sine', 0.07, 0.09);
  }
};

/* ==========================================================================
   4. State & SillyTavern Context Helpers
   ========================================================================== */
function createDefaultState() {
  return {
    activeTab: 'map',
    selectedLocationId: 'main_lodge',
    userLocationId: 'main_lodge',
    userTeam: 'gophers',
    castFilter: 'all',
    characters: [],
    scores: {
      gophers: 0,
      bass: 0
    },
    streaks: {
      gophers: 0,
      bass: 0
    },
    challengeHistory: [],
    eliminationHistory: [],
    lastChallengeEliminated: false,
    soundMuted: false,
    lastLorebookName: ''
  };
}

function getSTContext() {
  try {
    if (window.SillyTavern && typeof window.SillyTavern.getContext === 'function') {
      return window.SillyTavern.getContext();
    }
  } catch (err) {
    console.warn('[TDI] Unable to access SillyTavern.getContext():', err);
  }
  return null;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function loadStateFromContext() {
  const ctx = getSTContext();
  const base = createDefaultState();
  if (ctx && ctx.chatMetadata && ctx.chatMetadata[METADATA_KEY]) {
    const saved = ctx.chatMetadata[METADATA_KEY];
    return {
      ...base,
      ...saved,
      scores: { ...base.scores, ...(saved.scores || {}) },
      streaks: { ...base.streaks, ...(saved.streaks || {}) },
      characters: Array.isArray(saved.characters) ? saved.characters : [],
      challengeHistory: Array.isArray(saved.challengeHistory) ? saved.challengeHistory : [],
      eliminationHistory: Array.isArray(saved.eliminationHistory) ? saved.eliminationHistory : []
    };
  }
  return base;
}

function persistState(state) {
  const ctx = getSTContext();
  if (!ctx) return;
  if (!ctx.chatMetadata) ctx.chatMetadata = {};
  ctx.chatMetadata[METADATA_KEY] = JSON.parse(JSON.stringify(state));

  try {
    if (typeof ctx.saveMetadata === 'function') {
      ctx.saveMetadata();
    } else if (typeof ctx.saveMetadataDebounced === 'function') {
      ctx.saveMetadataDebounced();
    }
  } catch (err) {
    console.warn('[TDI] saveMetadata failed:', err);
  }

  // Keep LLM aware of live Camp Wawanakwa standings via extension prompt
  try {
    if (typeof ctx.setExtensionPrompt === 'function') {
      const gophersActive = state.characters.filter((c) => c.role === 'Camper' && c.team === 'gophers' && c.status === 'Active').map((c) => c.name);
      const bassActive = state.characters.filter((c) => c.role === 'Camper' && c.team === 'bass' && c.status === 'Active').map((c) => c.name);
      const eliminated = state.characters.filter((c) => c.status === 'Eliminated').map((c) => c.name);
      const loc = LOCATION_MAP[state.userLocationId];
      const prompt = [
        '[Camp Wawanakwa Extension State]',
        `Current Location: ${loc ? loc.name : 'Main Lodge / Mess Hall'}`,
        `Player Team: ${state.userTeam === 'gophers' ? 'Screaming Gophers' : 'Killer Bass'}`,
        `Scores: Screaming Gophers ${state.scores.gophers} | Killer Bass ${state.scores.bass}`,
        `Active Gophers: ${gophersActive.join(', ') || 'None'}`,
        `Active Bass: ${bassActive.join(', ') || 'None'}`,
        `Eliminated: ${eliminated.join(', ') || 'None'}`
      ].join('\n');
      ctx.setExtensionPrompt(PROMPT_KEY, prompt, 1, 2);
    }
  } catch (err) {
    console.warn('[TDI] setExtensionPrompt skipped:', err);
  }
}

async function sendActionToChat(text, { autoSend = true, role = 'user', triggerGenerate = false } = {}) {
  const ctx = getSTContext();

  // Preferred custom host hook (used by embedded preview simulator)
  if (ctx && typeof ctx.__tdiSendMessage === 'function') {
    await ctx.__tdiSendMessage({ text, autoSend, role, triggerGenerate });
    return true;
  }

  // Standard SillyTavern slash command injection for narrator/Chris triggers
  if (autoSend && role === 'system' && ctx && typeof ctx.executeSlashCommands === 'function') {
    try {
      const safe = text.replace(/"/g, '\\"');
      await ctx.executeSlashCommands(`/echo ${safe}`);
      if (triggerGenerate && typeof ctx.Generate === 'function') {
        await ctx.Generate('normal');
      }
      return true;
    } catch (err) {
      console.warn('[TDI] executeSlashCommands fallback:', err);
    }
  }

  // Standard SillyTavern chat input box injection
  const textarea = document.querySelector('#send_textarea');
  if (textarea) {
    textarea.value = text;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.focus();
    if (autoSend) {
      const sendBtn = document.querySelector('#send_but');
      if (sendBtn) sendBtn.click();
    }
    return true;
  }

  return false;
}

/* ==========================================================================
   5. World Info / Lorebook Scanner
   ========================================================================== */
function isStaffRole(role) {
  return role === 'Host' || role === 'Staff' || role === 'Host/Staff';
}

function normalizeEntriesList(rawEntries) {
  if (!rawEntries) return [];
  if (Array.isArray(rawEntries)) {
    return rawEntries.filter((entry) => entry && typeof entry === 'object');
  }
  if (typeof rawEntries === 'object') {
    return Object.values(rawEntries).filter((entry) => entry && typeof entry === 'object');
  }
  return [];
}

function normalizeEntryKeys(entry) {
  const raw = entry.keys ?? entry.key ?? [];
  if (Array.isArray(raw)) {
    return raw.map((k) => String(k || '').trim()).filter(Boolean);
  }
  return String(raw)
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);
}

async function readBoundLorebookEntries() {
  const ctx = getSTContext();
  if (!ctx) return { bookName: 'No Context', entries: [], sourceNames: [] };

  // Simulator / custom adapter hook
  if (typeof ctx.__tdiGetWorldInfo === 'function') {
    const res = await ctx.__tdiGetWorldInfo();
    const list = normalizeEntriesList(res?.entries);
    return {
      bookName: res?.bookName || 'Bound Lorebook',
      entries: list,
      sourceNames: [res?.bookName || 'Bound Lorebook']
    };
  }

  // Safely import SillyTavern's built-in world-info.js module if available
  let worldInfoMod = null;
  try {
    const wiPath = '../../../world-info.js';
    worldInfoMod = await import(wiPath);
  } catch {
    worldInfoMod = null;
  }

  const candidateNames = [];
  const pushName = (val) => {
    if (typeof val === 'string' && val.trim()) {
      candidateNames.push(val.trim());
    } else if (Array.isArray(val)) {
      val.forEach((v) => { if (typeof v === 'string' && v.trim()) candidateNames.push(v.trim()); });
    }
  };

  // Collect ALL active SillyTavern lorebook names: chat-bound, character-bound, and global
  pushName(ctx.chatMetadata?.world_info);
  pushName(ctx.chatMetadata?.lorebook);
  if (Array.isArray(ctx.characters) && ctx.characterId !== undefined && ctx.characters[ctx.characterId]) {
    const charData = ctx.characters[ctx.characterId];
    pushName(charData?.data?.extensions?.world);
    pushName(charData?.data?.character_book?.name);
  }
  pushName(ctx.selected_world_info);
  pushName(window.selected_world_info);
  pushName(worldInfoMod?.selected_world_info);

  const uniqueNames = [...new Set(candidateNames)];
  const collected = [];
  const loadedBookNames = [];
  const loadedSet = new Set();

  const addFromData = (data, label) => {
    if (!data) return false;
    const rawEntries = data.entries ?? (Array.isArray(data) ? data : null);
    const list = normalizeEntriesList(rawEntries);
    if (list.length === 0) return false;
    list.forEach((entry) => collected.push(entry));
    if (label && !loadedSet.has(label)) {
      loadedSet.add(label);
      loadedBookNames.push(label);
    }
    return true;
  };

  // 1) Try embedded character_book directly on active character card
  if (Array.isArray(ctx.characters) && ctx.characterId !== undefined && ctx.characters[ctx.characterId]) {
    const embeddedBook = ctx.characters[ctx.characterId]?.data?.character_book;
    if (embeddedBook && embeddedBook.entries) {
      addFromData(embeddedBook, embeddedBook.name || 'Character Book');
    }
  }

  // 2) Try loadWorldInfo via context OR world-info.js module for every active lorebook name
  const loaderFn =
    (typeof ctx.loadWorldInfo === 'function' && ctx.loadWorldInfo) ||
    (typeof worldInfoMod?.loadWorldInfo === 'function' && worldInfoMod.loadWorldInfo) ||
    null;

  if (loaderFn && uniqueNames.length > 0) {
    for (const name of uniqueNames) {
      try {
        const data = await loaderFn(name);
        addFromData(data, name);
      } catch (err) {
        console.warn('[TDI] loadWorldInfo error for', name, err);
      }
    }
  }

  // 3) Fallback: direct /api/worldinfo/get fetch for any active name not yet loaded
  if (uniqueNames.length > 0 && typeof fetch === 'function') {
    for (const name of uniqueNames) {
      if (loadedSet.has(name)) continue;
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (typeof ctx.getRequestHeaders === 'function') {
          Object.assign(headers, ctx.getRequestHeaders());
        }
        const res = await fetch('/api/worldinfo/get', {
          method: 'POST',
          headers,
          body: JSON.stringify({ name })
        });
        if (res.ok) {
          const data = await res.json();
          addFromData(data, name);
        }
      } catch {
        // Ignore offline/non-ST fetches
      }
    }
  }

  // 4) Check direct context worldInfo / world_info / getWorldInfoData() sources
  if (typeof ctx.getWorldInfoData === 'function') {
    try {
      const data = await ctx.getWorldInfoData();
      addFromData(data, 'Active World Info');
    } catch {
      // Ignore unsupported adapter shape
    }
  }
  if (ctx.worldInfo && typeof ctx.worldInfo === 'object') {
    addFromData(ctx.worldInfo, 'World Info');
  }
  if (ctx.world_info && typeof ctx.world_info === 'object') {
    addFromData(ctx.world_info, 'World Info');
  }
  if (worldInfoMod?.world_info && typeof worldInfoMod.world_info === 'object') {
    addFromData(worldInfoMod.world_info, 'World Info');
  }

  return {
    bookName: loadedBookNames.length > 0 ? loadedBookNames.join(', ') : (uniqueNames.join(', ') || 'Active World Info'),
    entries: collected,
    sourceNames: loadedBookNames
  };
}

function classifyRole(entry) {
  const keysStr = normalizeEntryKeys(entry).join(' ');
  const commentStr = String(entry.comment || entry.title || entry.name || '');
  const contentStr = String(entry.content || entry.entry || '');
  const combined = `${keysStr} ${commentStr} ${contentStr}`.toLowerCase();

  // Explicit bracketed / key-value role tags checked first
  if (/\[?\brole\s*[:=-]\s*host\b\]?/i.test(combined)) return 'Host';
  if (/\[?\brole\s*[:=-]\s*(staff|chef|producer|intern|crew|medic)\b\]?/i.test(combined)) return 'Staff';
  if (/\[?\brole\s*[:=-]\s*(camper|contestant)\b\]?/i.test(combined)) return 'Camper';

  // Keyword signals
  const hostSignals = [
    /\bchris\s*mclean\b/,
    /\bco-?host\b/,
    /\bshow\s*host\b/,
    /\bhost\s+of\b/,
    /\b\(host\)\b/,
    /\bhost\b/
  ];
  const staffSignals = [
    /\bchef\s*hatchet\b/,
    /\bcamp\s*chef\b/,
    /\bproducer\b/,
    /\bintern\b/,
    /\bstaff\s*member\b/,
    /\bmedical\s*staff\b/,
    /\bcook\b/,
    /\b\(staff\)\b/,
    /\bstaff\b/
  ];
  const camperSignals = [
    /\bcamper\b/,
    /\bcontestant\b/,
    /\bscreaming\s*gophers\b/,
    /\bkiller\s*bass\b/,
    /\bgopher\b/,
    /\bbass\b/
  ];

  if (hostSignals.some((re) => re.test(combined))) return 'Host';
  if (staffSignals.some((re) => re.test(combined))) return 'Staff';
  if (camperSignals.some((re) => re.test(combined))) return 'Camper';

  // Forgiving default: if an entry has a character-like name/keys and content, default to Camper
  const hasContent = contentStr.trim().length > 0;
  const hasIdentity = commentStr.trim().length > 0 || normalizeEntryKeys(entry).length > 0;
  if (hasIdentity && hasContent) return 'Camper';

  return null;
}

function isGenericTitle(str) {
  const clean = String(str || '').trim().toLowerCase();
  if (!clean || clean.length < 2) return true;
  const generics = new Set([
    'entry', 'new entry', 'character', 'camper', 'contestant', 'host',
    'staff', 'lore', 'info', 'profile', 'bio', 'note', 'untitled', 'tdi'
  ]);
  return generics.has(clean);
}

function extractCharacterName(entry) {
  const comment = String(entry.comment || entry.title || entry.name || '').trim();
  const rawKeys = normalizeEntryKeys(entry);

  if (comment && !isGenericTitle(comment)) {
    const cleaned = comment
      .replace(/\[[^\]]*\]/g, '')
      .replace(/\((camper|host|staff|contestant|chef|gopher|bass|role)[^)]*\)/gi, '')
      .replace(/\s*[-–|:]\s*(camper|host|staff|contestant|bio|profile|role).*$/i, '')
      .trim();
    if (cleaned.length >= 2 && !isGenericTitle(cleaned)) return cleaned;
  }

  const roleWords = new Set([
    'camper', 'contestant', 'host', 'staff', 'chef', 'gopher', 'bass',
    'tdi', 'character', 'total drama', 'wawanakwa', 'cook', 'intern', 'producer'
  ]);
  const firstGoodKey = rawKeys.find((k) => !roleWords.has(k.toLowerCase()) && !isGenericTitle(k));
  if (firstGoodKey) return firstGoodKey;

  if (rawKeys[0]) return rawKeys[0];
  return comment || '';
}

function extractBlurb(content) {
  const text = String(content || '').replace(/\s+/g, ' ').trim();
  if (!text) return '';
  return text.length > 96 ? `${text.slice(0, 93).trim()}...` : text;
}

function detectInitialTeam(entry) {
  const keysStr = normalizeEntryKeys(entry).join(' ');
  const combined = `${keysStr} ${entry.comment || ''} ${entry.content || ''}`.toLowerCase();
  if (/\bteam\s*[:=-]\s*(screaming\s*)?gophers?\b/.test(combined)) return 'gophers';
  if (/\bteam\s*[:=-]\s*(killer\s*)?bass\b/.test(combined)) return 'bass';
  return 'unassigned';
}

/* ==========================================================================
   6. Dynamic Persuasion & Elimination Engine
   ========================================================================== */
function computeMessagePersuasion(text, teammates, seenMessages) {
  const clean = text.trim();
  const lower = clean.toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean);
  let delta = 0;

  // Specificity: length & coherent sentences
  if (words.length >= 18) delta += 10;
  else if (words.length >= 9) delta += 6;
  else if (words.length >= 4) delta += 2;
  else delta -= 4;

  // Check mentioned teammates
  const mentioned = teammates.filter((c) => {
    const first = c.name.toLowerCase().split(/\s+/)[0];
    return lower.includes(c.name.toLowerCase()) || (first.length >= 3 && lower.includes(first));
  });
  if (mentioned.length === 1) delta += 9;
  else if (mentioned.length > 1) delta += 5;

  // Strategic persuasion keywords
  const strongKeywords = [
    'challenge', 'cost us', 'blew', 'sabotage', 'liability', 'weak link', 'alliance',
    'trust', 'loyalty', 'vote', 'target', 'stronger', 'immunity', 'promise', 'deal',
    'protect', 'strategy', 'shield', 'cliff', 'bear', 'dodgebrawl', 'feast', 'marshmallows'
  ];
  let hits = 0;
  for (const kw of strongKeywords) {
    if (lower.includes(kw)) hits += 1;
  }
  delta += Math.min(18, hits * 4);

  // Defensive framing penalty vs constructive framing bonus
  if (/not me|don't vote|please don't|i swear|unfair|whatever/i.test(lower)) {
    delta -= 2;
  }
  if (/together|win next|we need|help the team|count on me|my word/i.test(lower)) {
    delta += 5;
  }

  // Aggressive/suspicious penalty
  if (/shut up|idiots|hate you|stupid|losers|backstab/i.test(lower)) {
    delta -= 11;
  }

  // Repetition penalty
  if (seenMessages.includes(lower)) {
    delta -= 12;
  }

  return {
    delta: Math.max(-18, Math.min(28, delta)),
    mentioned
  };
}

function generateHuddleReply(speaker, mentionedTarget, convincingDelta, userTeamName) {
  const targetName = mentionedTarget ? mentionedTarget.name : null;
  if (convincingDelta >= 12) {
    return targetName
      ? pickRandom([
          `Fair point... ${targetName} really did slip during the challenge. I'm listening.`,
          `Ugh, I hate admitting it, but you're making sense about ${targetName}.`,
          `Okay, keep it quiet, but if we stack votes on ${targetName} tonight, I'm in.`
        ])
      : pickRandom([
          `Solid pitch. You've got my attention for the ${userTeamName} tonight.`,
          `Honestly? That actually makes sense. Let's stay aligned at the campfire.`,
          `Alright, I'm not writing your name down after hearing that.`
        ]);
  }
  if (convincingDelta <= -4) {
    return pickRandom([
      `Whoa, chill out. Talking like that puts a massive target on your own back.`,
      `Yeah, no... that sounds super desperate. People are definitely talking.`,
      `You're not winning any marshmallows acting sketchy like that.`
    ]);
  }
  return targetName
    ? pickRandom([
        `Maybe... ${targetName} messed up, sure, but I'm not locking in my vote yet.`,
        `I hear you on ${targetName}. Everyone's nervous before Chris hands out marshmallows.`,
        `Could be ${targetName}, could be anyone tonight. Convince the rest of us.`
      ])
    : pickRandom([
        `Name a target and give us a real reason. We're out of time before campfire.`,
        `Tension is high. Who actually blew it for the ${userTeamName} today?`,
        `Keep talking—half the cabin is still undecided.`
      ]);
}

function resolveWeightedElimination(teammates, votedId, convincingScore, targetRisk) {
  const PLAYER_ENTRY_ID = '__tdi_player__';
  const weights = {};

  // Base suspicion weight per teammate
  teammates.forEach((c) => {
    weights[c.id] = 10 + randomInt(2, 16);
  });

  // Boost user's chosen target proportional to convincingScore
  const persuasionMultiplier = 0.4 + (convincingScore / 100) * 3.8;
  if (weights[votedId] !== undefined) {
    weights[votedId] += Math.round(24 * persuasionMultiplier);
  }

  // Player target risk modifier (chance team blindsides {{user}})
  const effectiveRisk = Math.max(5, Math.min(72, targetRisk - Math.round((convincingScore - 40) * 0.35)));
  const totalNpcWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  weights[PLAYER_ENTRY_ID] = Math.round((effectiveRisk / (100 - effectiveRisk)) * totalNpcWeight);

  // Weighted random selection for who gets voted off
  const pool = Object.entries(weights);
  const grandTotal = pool.reduce((sum, [, w]) => sum + w, 0);
  let roll = Math.random() * grandTotal;
  let eliminatedId = pool[0][0];
  for (const [id, w] of pool) {
    roll -= w;
    if (roll <= 0) {
      eliminatedId = id;
      break;
    }
  }

  // Build dramatic individual vote tally matching the outcome
  const tally = { [PLAYER_ENTRY_ID]: 0 };
  teammates.forEach((c) => {
    tally[c.id] = 0;
  });

  // User's vote always counts for votedId
  if (tally[votedId] !== undefined) tally[votedId] += 1;

  // NPC voters distribute ballots heavily toward eliminatedId plus believable runner-up drama
  const voterCount = Math.max(3, teammates.length);
  const runnerUpId = teammates.find((c) => c.id !== eliminatedId && c.id !== votedId)?.id || votedId;

  for (let i = 0; i < voterCount; i++) {
    const r = Math.random();
    if (r < 0.62) {
      tally[eliminatedId] = (tally[eliminatedId] || 0) + 1;
    } else if (r < 0.88 && runnerUpId) {
      tally[runnerUpId] = (tally[runnerUpId] || 0) + 1;
    } else {
      const randId = pickRandom(teammates).id;
      tally[randId] = (tally[randId] || 0) + 1;
    }
  }

  // Guarantee eliminatedId strictly has the highest votes
  const maxOther = Math.max(
    ...Object.entries(tally)
      .filter(([id]) => id !== eliminatedId)
      .map(([, count]) => count),
    0
  );
  if ((tally[eliminatedId] || 0) <= maxOther) {
    tally[eliminatedId] = maxOther + 1;
  }

  return {
    eliminatedId,
    isPlayerEliminated: eliminatedId === PLAYER_ENTRY_ID,
    effectiveRisk,
    tally
  };
}

/* ==========================================================================
   7. Detailed Procedural SVG Map of Camp Wawanakwa (15 Sub-Locations)
   ========================================================================== */
function renderIslandSvg(state) {
  const userLoc = state.userLocationId;
  const selectedLoc = state.selectedLocationId;

  // Count tracked campers at each location
  const counts = {};
  state.characters.forEach((c) => {
    if (c.status === 'Active' && c.locationId) {
      counts[c.locationId] = (counts[c.locationId] || 0) + 1;
    }
  });

  const pinsMarkup = LOCATIONS.map((loc, idx) => {
    const isSelected = loc.id === selectedLoc;
    const isUserHere = loc.id === userLoc;
    const count = counts[loc.id] || 0;
    const r = isSelected ? 13 : 10.5;
    return `
      <g class="tdi-pin ${isSelected ? 'tdi-selected' : ''}" data-loc-id="${loc.id}" role="button" tabindex="0" aria-label="${idx + 1}. ${escapeHtml(loc.name)}">
        <circle cx="${loc.x}" cy="${loc.y}" r="24" fill="transparent" />
        ${isUserHere ? `<circle cx="${loc.x}" cy="${loc.y}" r="${r + 5}" fill="none" stroke="#eab308" stroke-width="2" stroke-dasharray="3 2" />` : ''}
        <circle class="tdi-pin-circle" cx="${loc.x}" cy="${loc.y}" r="${r}" fill="${loc.color}" stroke="#101812" stroke-width="2.2" />
        <text x="${loc.x}" y="${loc.y + 3.5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#101812" pointer-events="none">${idx + 1}</text>
        ${count > 0 ? `<circle cx="${loc.x + r - 1}" cy="${loc.y - r + 1}" r="6" fill="#101812" stroke="#eab308" stroke-width="1.4" pointer-events="none" /><text x="${loc.x + r - 1}" y="${loc.y - r + 4}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fde047" pointer-events="none">${count}</text>` : ''}
        <text class="tdi-pin-label" x="${loc.x + loc.labelDx}" y="${loc.y + loc.labelDy}" text-anchor="${loc.anchor}">${escapeHtml(loc.short)}</text>
      </g>
    `;
  }).join('');

  return `
    <svg class="tdi-map-svg" viewBox="0 0 800 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Camp Wawanakwa Island Map">
      <defs>
        <radialGradient id="tdi-lake-grad" cx="50%" cy="48%" r="65%">
          <stop offset="0%" stop-color="#154d5f"/>
          <stop offset="65%" stop-color="#0d3341"/>
          <stop offset="100%" stop-color="#071f28"/>
        </radialGradient>
        <linearGradient id="tdi-island-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2c4a32"/>
          <stop offset="55%" stop-color="#223b28"/>
          <stop offset="100%" stop-color="#1b3020"/>
        </linearGradient>
        <radialGradient id="tdi-fire-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f97316" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Lake Wawanakwa -->
      <rect width="800" height="540" fill="url(#tdi-lake-grad)"/>
      <!-- Subtle water ripple rings -->
      <path d="M40 90 Q110 80 180 94" stroke="#2c6f84" stroke-width="1.4" fill="none" opacity="0.4"/>
      <path d="M620 68 Q690 58 760 72" stroke="#2c6f84" stroke-width="1.4" fill="none" opacity="0.4"/>
      <path d="M54 340 Q108 330 150 342" stroke="#2c6f84" stroke-width="1.4" fill="none" opacity="0.35"/>
      <path d="M648 250 Q706 238 758 252" stroke="#2c6f84" stroke-width="1.4" fill="none" opacity="0.35"/>
      <path d="M290 488 Q390 478 490 492" stroke="#2c6f84" stroke-width="1.4" fill="none" opacity="0.35"/>

      <!-- Shallow shoreline halo -->
      <path d="M126 248 C116 168 188 86 300 72 C412 58 552 46 626 92 C682 128 690 218 656 292 C636 336 622 396 544 418 C452 444 374 432 288 416 C188 398 138 332 126 248 Z"
            fill="#1f6375" opacity="0.52"/>

      <!-- Main Island Mass -->
      <path d="M142 246 C132 174 198 100 304 86 C410 74 540 62 612 104 C664 136 670 216 640 284 C622 324 606 382 534 402 C448 424 376 414 294 398 C198 380 152 322 142 246 Z"
            fill="url(#tdi-island-grad)" stroke="#3e6244" stroke-width="2.5"/>

      <!-- Sandy Beach Cove -->
      <path d="M398 398 Q468 420 554 388 Q528 418 468 422 Q418 420 398 398 Z" fill="#c9b478" opacity="0.82"/>

      <!-- Elevation Contour Lines -->
      <path d="M180 232 C178 178 240 124 334 114 C448 102 560 92 606 132 C642 162 630 226 592 260"
            fill="none" stroke="#3c5e41" stroke-width="1.3" opacity="0.65" stroke-dasharray="5 4"/>
      <path d="M518 112 C568 92 628 102 642 138 C648 158 616 176 576 164 C536 154 494 128 518 112 Z"
            fill="#475559" stroke="#64748b" stroke-width="2"/>
      <!-- Cliff rock striations -->
      <path d="M558 108 L566 156 M584 102 L592 152 M612 108 L618 150" stroke="#94a3b8" stroke-width="1.2" opacity="0.55"/>

      <!-- Boney Island (Skull-shaped offshore isle) -->
      <ellipse cx="678" cy="448" rx="68" ry="44" fill="#184958" opacity="0.55"/>
      <path d="M626 446 C622 418 656 404 686 410 C716 416 732 436 720 462 C712 478 692 480 682 472 C670 480 634 476 626 446 Z"
            fill="#343b37" stroke="#647068" stroke-width="2"/>
      <!-- Hazard warning buoys around Boney Island -->
      <circle cx="614" cy="422" r="3.5" fill="#eab308"/>
      <circle cx="728" cy="420" r="3.5" fill="#eab308"/>
      <circle cx="660" cy="488" r="3.5" fill="#f97316"/>

      <!-- Dirt Trails Connecting Camp Zones -->
      <path d="M245 416 L326 374 L382 300 L308 256 L238 294" fill="none" stroke="#856e4d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>
      <path d="M382 300 L472 274 L562 312" fill="none" stroke="#856e4d" stroke-width="2.8" stroke-linecap="round" opacity="0.6"/>
      <path d="M382 300 L405 226 L474 168 L610 122" fill="none" stroke="#856e4d" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>
      <path d="M320 184 L405 226 M204 162 L320 184" fill="none" stroke="#856e4d" stroke-width="2.2" stroke-dasharray="4 3" opacity="0.55"/>
      <path d="M326 374 L472 404" fill="none" stroke="#856e4d" stroke-width="2.4" opacity="0.55"/>

      <!-- Wooden Dock of Shame extending into water -->
      <rect x="220" y="400" width="52" height="10" rx="2" fill="#8b653e" stroke="#452f1a" stroke-width="1.2" transform="rotate(64 246 405)"/>
      <rect x="190" y="424" width="60" height="11" rx="2" fill="#7c5834" stroke="#3c2815" stroke-width="1.2" transform="rotate(-14 220 430)"/>

      <!-- Boat of Losers Hull Silhouette -->
      <path d="M138 468 L194 468 L184 484 L148 484 Z" fill="#b45309" stroke="#fde68a" stroke-width="1.4"/>
      <rect x="156" y="458" width="22" height="10" rx="2" fill="#e5e7eb" opacity="0.88"/>

      <!-- Campfire Glow -->
      <circle cx="326" cy="374" r="30" fill="url(#tdi-fire-glow)"/>

      <!-- Pine Tree Clusters (North/West woods) -->
      <g fill="#152b1b" opacity="0.85">
        <polygon points="180,210 171,226 189,226"/>
        <polygon points="196,222 187,238 205,238"/>
        <polygon points="248,136 239,154 257,154"/>
        <polygon points="274,124 265,142 283,142"/>
        <polygon points="222,190 213,206 231,206"/>
        <polygon points="350,130 341,148 359,148"/>
        <polygon points="374,116 365,134 383,134"/>
        <polygon points="538,214 529,232 547,232"/>
        <polygon points="576,204 567,222 585,222"/>
        <polygon points="602,226 593,244 611,244"/>
        <polygon points="604,264 595,280 613,280"/>
        <polygon points="192,318 183,334 201,334"/>
        <polygon points="208,338 199,354 217,354"/>
      </g>

      <!-- Structural Building Silhouettes -->
      <rect x="364" y="286" width="36" height="24" rx="2" fill="#5e4328" stroke="#1e150c" stroke-width="1.4"/>
      <rect x="224" y="284" width="28" height="18" rx="2" fill="#7f1d1d" stroke="#2c0a0a" stroke-width="1.3"/>
      <rect x="458" y="264" width="28" height="18" rx="2" fill="#1e3a8a" stroke="#0c1736" stroke-width="1.3"/>
      <path d="M546 318 A20 14 0 0 1 580 318" fill="none" stroke="#a16207" stroke-width="4" opacity="0.8"/>

      <!-- Compass & Scale Stamp -->
      <g transform="translate(56 58)" opacity="0.86">
        <circle cx="0" cy="0" r="22" fill="#0d222b" stroke="#eab308" stroke-width="1.4"/>
        <polygon points="0,-16 4,-2 0,2 -4,-2" fill="#eab308"/>
        <polygon points="0,16 4,2 0,-2 -4,2" fill="#94a3b8"/>
        <text x="0" y="-26" text-anchor="middle" font-size="10" font-weight="700" fill="#eab308">N</text>
      </g>

      <text x="26" y="518" font-size="11" font-weight="700" fill="#9ec0ca" letter-spacing="0.06em" opacity="0.82">LAKE WAWANAKWA — MUSKOKA, ONTARIO</text>

      <!-- Interactive Pins (All 15 Sub-Locations) -->
      ${pinsMarkup}
    </svg>
  `;
}

/* ==========================================================================
   8. Six Fully Playable Interactive Minigames
   ========================================================================== */
function createMinigameRunner({ game, difficulty, durationMode, container, onComplete, onCancel }) {
  const diffParams = {
    Easy: { mult: 0.78, life: 4, label: 'Easy' },
    Normal: { mult: 1.0, life: 3, label: 'Normal' },
    Brutal: { mult: 1.32, life: 2, label: 'Brutal' }
  }[difficulty];

  const totalDuration = durationMode === 'Blitz' ? randomInt(6, 8) : randomInt(16, 22);
  let destroyed = false;
  let finished = false;
  const intervals = [];
  const timeouts = [];
  const keyHandlers = [];

  const registerInterval = (fn, ms) => {
    const id = window.setInterval(fn, ms);
    intervals.push(id);
    return id;
  };
  const registerTimeout = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timeouts.push(id);
    return id;
  };
  const registerKey = (fn) => {
    window.addEventListener('keydown', fn);
    keyHandlers.push(fn);
  };

  const cleanup = () => {
    destroyed = true;
    intervals.forEach((id) => window.clearInterval(id));
    timeouts.forEach((id) => window.clearTimeout(id));
    keyHandlers.forEach((fn) => window.removeEventListener('keydown', fn));
  };

  const finish = (won, summary) => {
    if (finished || destroyed) return;
    finished = true;
    cleanup();
    if (won) SoundFX.win();
    else SoundFX.fail();
    onComplete({
      gameId: game.id,
      gameName: game.name,
      difficulty,
      durationMode,
      durationSec: totalDuration,
      won,
      summary
    });
  };

  const shellHeader = (subtitle, rightHud) => `
    <div class="tdi-arena">
      <div class="tdi-arena-hud">
        <span>${escapeHtml(game.name)} · ${difficulty} · ${durationMode}</span>
        <span id="tdi-mg-hud">${rightHud}</span>
      </div>
      <div class="tdi-muted">${escapeHtml(subtitle)}</div>
      <div id="tdi-mg-body"></div>
      <div class="tdi-btn-row" style="justify-content:flex-end;">
        <button type="button" class="tdi-btn tdi-btn-sm" id="tdi-mg-abort">Quit Challenge</button>
      </div>
    </div>
  `;

  /* ---- Minigame 1: Cliff Dive Dodge ---- */
  if (game.id === 'cliff_dive') {
    const targetHits = durationMode === 'Blitz' ? (difficulty === 'Brutal' ? 3 : 2) : (difficulty === 'Easy' ? 3 : difficulty === 'Normal' ? 4 : 5);
    let hits = 0;
    let misses = 0;
    const maxMisses = diffParams.life;
    let timeLeft = totalDuration;
    let cursorX = 12;
    let cursorDir = 1;
    let ringX = randomInt(24, 76);
    const ringW = Math.max(12, Math.round(22 / diffParams.mult));
    let sharkX = 82;
    let sharkDir = -1;

    container.innerHTML = shellHeader(
      `Drop when the yellow diver aligns inside the safe buoy ring (dodge the shark fin). Hit ${targetHits} clean dives!`,
      `${timeLeft}s · ${hits}/${targetHits}`
    );
    container.querySelector('#tdi-mg-abort').onclick = () => { cleanup(); onCancel(); };
    const body = container.querySelector('#tdi-mg-body');
    const hud = container.querySelector('#tdi-mg-hud');

    body.innerHTML = `
      <div class="tdi-cliff-stage" id="tdi-cliff-stage">
        <div style="position:absolute;top:14px;left:0;right:0;height:2px;background:rgba(255,255,255,0.18);"></div>
        <div id="tdi-diver" style="position:absolute;top:14px;width:24px;height:24px;margin-left:-12px;border-radius:99px;background:#eab308;border:2px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.5);"></div>
        <div id="tdi-safe-ring" style="position:absolute;bottom:34px;height:26px;border:3px solid #4ade80;border-radius:99px;background:rgba(74,222,128,0.2);"></div>
        <div id="tdi-shark" style="position:absolute;bottom:42px;width:0;height:0;margin-left:-12px;border-left:12px solid transparent;border-right:12px solid transparent;border-bottom:26px solid #ef4444;"></div>
        <div style="position:absolute;left:16%;bottom:24px;width:26px;height:18px;border-radius:8px 8px 2px 2px;background:#475569;"></div>
        <div style="position:absolute;right:14%;bottom:22px;width:30px;height:22px;border-radius:10px 10px 2px 2px;background:#334155;"></div>
        <div id="tdi-dive-flash" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;pointer-events:none;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
        <span class="tdi-muted tdi-mono" id="tdi-dive-lives">Strikes: 0/${maxMisses}</span>
        <button type="button" class="tdi-btn tdi-btn-primary" id="tdi-dive-btn">Dive Now (Space)</button>
      </div>
    `;

    const diverEl = body.querySelector('#tdi-diver');
    const ringEl = body.querySelector('#tdi-safe-ring');
    const sharkEl = body.querySelector('#tdi-shark');
    const flashEl = body.querySelector('#tdi-dive-flash');
    const livesEl = body.querySelector('#tdi-dive-lives');

    const render = () => {
      diverEl.style.left = `${cursorX}%`;
      ringEl.style.left = `${ringX - ringW / 2}%`;
      ringEl.style.width = `${ringW}%`;
      sharkEl.style.left = `${sharkX}%`;
      hud.textContent = `${Math.max(0, timeLeft)}s · ${hits}/${targetHits}`;
      livesEl.textContent = `Strikes: ${misses}/${maxMisses}`;
    };

    const attemptDive = () => {
      if (finished) return;
      const inRing = Math.abs(cursorX - ringX) <= ringW / 2 + 2;
      const hitShark = Math.abs(cursorX - sharkX) <= 6.5;
      if (inRing && !hitShark) {
        hits += 1;
        SoundFX.score();
        flashEl.style.color = '#4ade80';
        flashEl.textContent = 'SAFE DIVE!';
        ringX = randomInt(22, 78);
        if (hits >= targetHits) {
          finish(true, `Nailed ${hits}/${targetHits} cliff dives with ${misses} strike(s).`);
          return;
        }
      } else {
        misses += 1;
        SoundFX.hit();
        flashEl.style.color = '#f87171';
        flashEl.textContent = hitShark ? 'SHARK BITE!' : 'BELLY FLOP!';
        if (misses >= maxMisses) {
          finish(false, `Wiped out off the 1,000-Foot Cliff (${hits}/${targetHits} clean dives).`);
          return;
        }
      }
      render();
      registerTimeout(() => { if (flashEl) flashEl.textContent = ''; }, 360);
    };

    body.querySelector('#tdi-dive-btn').onclick = attemptDive;
    body.querySelector('#tdi-cliff-stage').onclick = attemptDive;
    registerKey((e) => {
      if (e.code === 'Space') { e.preventDefault(); attemptDive(); }
    });

    const stepMs = 28;
    const diverSpeed = 1.9 * diffParams.mult * (durationMode === 'Blitz' ? 1.18 : 1);
    const sharkSpeed = 1.15 * diffParams.mult;
    registerInterval(() => {
      cursorX += cursorDir * diverSpeed;
      if (cursorX >= 92 || cursorX <= 8) cursorDir *= -1;
      sharkX += sharkDir * sharkSpeed;
      if (sharkX >= 90 || sharkX <= 10) sharkDir *= -1;
      render();
    }, stepMs);

    registerInterval(() => {
      timeLeft -= 1;
      if (timeLeft <= 0) {
        finish(hits >= targetHits, `Time expired at the cliff (${hits}/${targetHits} dives landed).`);
      } else {
        render();
      }
    }, 1000);
    render();
    return cleanup;
  }

  /* ---- Minigame 2: Awake-a-Thon Tapper ---- */
  if (game.id === 'awake_a_thon') {
    let timeLeft = totalDuration;
    let sleep = 22;
    let taps = 0;
    const drainRate = 5.4 * diffParams.mult * (durationMode === 'Blitz' ? 1.25 : 1);

    container.innerHTML = shellHeader(
      'Tap glowing Stay Awake prompts before the Sleep Meter hits 100%! Avoid Zzz decoys.',
      `${timeLeft}s · ${taps} taps`
    );
    container.querySelector('#tdi-mg-abort').onclick = () => { cleanup(); onCancel(); };
    const body = container.querySelector('#tdi-mg-body');
    const hud = container.querySelector('#tdi-mg-hud');

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
        <span class="tdi-muted">Sleep Meter</span>
        <span class="tdi-mono" id="tdi-sleep-val">${Math.round(sleep)}%</span>
      </div>
      <div class="tdi-meter"><div class="tdi-meter-fill" id="tdi-sleep-fill"></div></div>
      <div class="tdi-awake-stage" id="tdi-awake-stage" style="margin-top:10px;"></div>
    `;

    const stage = body.querySelector('#tdi-awake-stage');
    const fill = body.querySelector('#tdi-sleep-fill');
    const sleepVal = body.querySelector('#tdi-sleep-val');

    const updateHud = () => {
      const clamped = Math.max(0, Math.min(100, sleep));
      fill.style.width = `${clamped}%`;
      fill.className = `tdi-meter-fill ${clamped > 72 ? 'danger' : clamped < 35 ? 'safe' : ''}`;
      sleepVal.textContent = `${Math.round(clamped)}%`;
      hud.textContent = `${Math.max(0, timeLeft)}s · ${taps} taps`;
    };

    const spawnPrompts = () => {
      if (finished || destroyed) return;
      stage.innerHTML = '';
      const wakeBtn = document.createElement('button');
      wakeBtn.type = 'button';
      wakeBtn.className = 'tdi-awake-btn wake';
      wakeBtn.textContent = pickRandom(['WAKE!', 'COFFEE', 'SNAP!', 'EYES UP']);
      wakeBtn.style.left = `${randomInt(18, 82)}%`;
      wakeBtn.style.top = `${randomInt(20, 80)}%`;
      wakeBtn.onclick = () => {
        taps += 1;
        sleep = Math.max(0, sleep - (difficulty === 'Brutal' ? 16 : 21));
        SoundFX.score();
        updateHud();
        spawnPrompts();
      };
      stage.appendChild(wakeBtn);

      if (difficulty !== 'Easy') {
        const decoy = document.createElement('button');
        decoy.type = 'button';
        decoy.className = 'tdi-awake-btn decoy';
        decoy.textContent = 'ZZZ...';
        decoy.style.left = `${randomInt(18, 82)}%`;
        decoy.style.top = `${randomInt(20, 80)}%`;
        decoy.onclick = () => {
          sleep = Math.min(100, sleep + 18);
          SoundFX.hit();
          updateHud();
        };
        stage.appendChild(decoy);
      }
    };

    spawnPrompts();
    registerInterval(() => {
      sleep += drainRate * 0.25;
      updateHud();
      if (sleep >= 100) {
        finish(false, `Passed out cold during the Awake-a-Thon after ${taps} taps.`);
      }
    }, 250);

    registerInterval(spawnPrompts, Math.max(950, Math.round(1650 / diffParams.mult)));
    registerInterval(() => {
      timeLeft -= 1;
      updateHud();
      if (timeLeft <= 0) {
        finish(true, `Stayed awake for the full round with ${taps} taps!`);
      }
    }, 1000);
    updateHud();
    return cleanup;
  }

  /* ---- Minigame 3: Dodgebrawl Reflex ---- */
  if (game.id === 'dodgebrawl') {
    const size = difficulty === 'Brutal' ? 4 : 3;
    const totalCells = size * size;
    let playerIdx = Math.floor(totalCells / 2);
    let hitsLeft = diffParams.life;
    let dodged = 0;
    let timeLeft = totalDuration;
    let warnings = new Set();
    let fires = new Set();
    let bonusIdx = -1;

    container.innerHTML = shellHeader(
      'Tap adjacent or any tile (or use Arrow keys) to dodge incoming red dodgeball volleys!',
      `${timeLeft}s · HP ${hitsLeft}`
    );
    container.querySelector('#tdi-mg-abort').onclick = () => { cleanup(); onCancel(); };
    const body = container.querySelector('#tdi-mg-body');
    const hud = container.querySelector('#tdi-mg-hud');

    body.innerHTML = `<div class="tdi-dodge-grid" id="tdi-dodge-grid" style="grid-template-columns:repeat(${size},1fr);"></div>
      <div class="tdi-muted tdi-mono" style="text-align:center;margin-top:8px;" id="tdi-dodge-stats">Dodged: 0 · Hits left: ${hitsLeft}</div>`;
    const grid = body.querySelector('#tdi-dodge-grid');
    const stats = body.querySelector('#tdi-dodge-stats');

    const renderGrid = () => {
      grid.innerHTML = '';
      for (let i = 0; i < totalCells; i++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        const cls = ['tdi-dodge-cell'];
        if (i === playerIdx) cls.push('player');
        if (fires.has(i)) cls.push('fire');
        else if (warnings.has(i)) cls.push('warn');
        if (i === bonusIdx && !fires.has(i)) cls.push('bonus');
        btn.className = cls.join(' ');
        btn.textContent = i === playerIdx ? 'YOU' : fires.has(i) ? 'BOOM' : warnings.has(i) ? 'WARN' : i === bonusIdx ? '+1' : '';
        btn.onclick = () => {
          playerIdx = i;
          SoundFX.click();
          if (i === bonusIdx) {
            dodged += 2;
            bonusIdx = -1;
            SoundFX.score();
          }
          renderGrid();
        };
        grid.appendChild(btn);
      }
      hud.textContent = `${Math.max(0, timeLeft)}s · HP ${hitsLeft}`;
      stats.textContent = `Dodged: ${dodged} · Hits left: ${hitsLeft}`;
    };

    registerKey((e) => {
      if (['ArrowUp', 'KeyW'].includes(e.code) && playerIdx - size >= 0) playerIdx -= size;
      else if (['ArrowDown', 'KeyS'].includes(e.code) && playerIdx + size < totalCells) playerIdx += size;
      else if (['ArrowLeft', 'KeyA'].includes(e.code) && playerIdx % size > 0) playerIdx -= 1;
      else if (['ArrowRight', 'KeyD'].includes(e.code) && playerIdx % size < size - 1) playerIdx += 1;
      else return;
      e.preventDefault();
      if (playerIdx === bonusIdx) { dodged += 2; bonusIdx = -1; SoundFX.score(); }
      renderGrid();
    });

    const volleyInterval = Math.max(950, Math.round(1750 / diffParams.mult));
    const triggerVolley = () => {
      if (finished || destroyed) return;
      const count = difficulty === 'Easy' ? Math.max(2, Math.floor(totalCells * 0.35)) : difficulty === 'Normal' ? Math.floor(totalCells * 0.5) : Math.floor(totalCells * 0.6);
      const next = shuffle([...Array(totalCells).keys()]).slice(0, count);
      if (!next.includes(playerIdx) && Math.random() < 0.72) {
        next[0] = playerIdx;
      }
      warnings = new Set(next);
      fires = new Set();
      if (Math.random() < 0.45) {
        const free = [...Array(totalCells).keys()].filter((x) => !warnings.has(x));
        bonusIdx = free.length ? pickRandom(free) : -1;
      }
      renderGrid();

      registerTimeout(() => {
        if (finished || destroyed) return;
        fires = new Set(warnings);
        warnings = new Set();
        if (fires.has(playerIdx)) {
          hitsLeft -= 1;
          SoundFX.hit();
        } else {
          dodged += 1;
          SoundFX.score();
        }
        renderGrid();
        if (hitsLeft <= 0) {
          finish(false, `Pegged out of Dodgebrawl after dodging ${dodged} volley(s).`);
          return;
        }
        registerTimeout(() => {
          fires = new Set();
          renderGrid();
        }, 300);
      }, Math.max(480, Math.round(820 / diffParams.mult)));
    };

    registerInterval(triggerVolley, volleyInterval);
    registerInterval(() => {
      timeLeft -= 1;
      renderGrid();
      if (timeLeft <= 0) {
        finish(true, `Survived Dodgebrawl with ${hitsLeft} HP left (${dodged} dodges)!`);
      }
    }, 1000);
    renderGrid();
    registerTimeout(triggerVolley, 420);
    return cleanup;
  }

  /* ---- Minigame 4: Chef's Disgusting Feast ---- */
  if (game.id === 'chefs_feast') {
    const seqLen = durationMode === 'Blitz' ? (difficulty === 'Brutal' ? 3 : 2) : (difficulty === 'Easy' ? 3 : difficulty === 'Normal' ? 4 : 5);
    const dishes = shuffle(DISH_POOL).slice(0, 4);
    const sequence = Array.from({ length: seqLen }, () => randomInt(0, 3));
    let stepIdx = 0;
    let showing = true;
    let barf = 0;
    let timeLeft = totalDuration;
    let needle = 10;
    let needleDir = 1;
    const zoneStart = 32;
    const zoneEnd = difficulty === 'Easy' ? 74 : difficulty === 'Normal' ? 66 : 58;

    container.innerHTML = shellHeader(
      'Watch Chef’s dish order, then tap the dishes in order while the needle is in the green swallow zone!',
      `${timeLeft}s · ${stepIdx}/${seqLen}`
    );
    container.querySelector('#tdi-mg-abort').onclick = () => { cleanup(); onCancel(); };
    const body = container.querySelector('#tdi-mg-body');
    const hud = container.querySelector('#tdi-mg-hud');

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
        <span class="tdi-muted">Barf Meter</span>
        <span class="tdi-mono" id="tdi-barf-txt">0%</span>
      </div>
      <div class="tdi-meter"><div class="tdi-meter-fill" id="tdi-barf-fill"></div></div>
      <div class="tdi-muted" id="tdi-feast-msg" style="margin:8px 0;text-align:center;font-weight:700;color:#eab308;">Memorize Chef's recipe...</div>
      <div class="tdi-feast-track" style="margin-bottom:10px;">
        <div class="tdi-feast-zone" style="left:${zoneStart}%;width:${zoneEnd - zoneStart}%;"></div>
        <div class="tdi-feast-needle" id="tdi-needle" style="left:10%;"></div>
      </div>
      <div class="tdi-dish-grid" id="tdi-dish-grid"></div>
    `;

    const barfFill = body.querySelector('#tdi-barf-fill');
    const barfTxt = body.querySelector('#tdi-barf-txt');
    const msgEl = body.querySelector('#tdi-feast-msg');
    const needleEl = body.querySelector('#tdi-needle');
    const dishGrid = body.querySelector('#tdi-dish-grid');

    const buttons = dishes.map((dish, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tdi-dish-btn';
      btn.textContent = dish;
      btn.onclick = () => {
        if (showing || finished) return;
        const inZone = needle >= zoneStart && needle <= zoneEnd;
        const rightDish = idx === sequence[stepIdx];
        if (rightDish && inZone) {
          stepIdx += 1;
          SoundFX.score();
          msgEl.style.color = '#4ade80';
          msgEl.textContent = `Swallowed ${dish}! (${stepIdx}/${seqLen})`;
          if (stepIdx >= seqLen) {
            finish(true, `Choked down all ${seqLen} disgusting dishes without puking!`);
            return;
          }
        } else {
          barf = Math.min(100, barf + (rightDish ? 24 : 38));
          SoundFX.hit();
          msgEl.style.color = '#f87171';
          msgEl.textContent = !rightDish ? 'Wrong dish! Gag reflex triggered!' : 'Missed the green swallow zone!';
          if (barf >= 100) {
            finish(false, `Couldn't stomach Chef's feast (Barf Meter hit 100%).`);
            return;
          }
        }
        updateHud();
      };
      dishGrid.appendChild(btn);
      return btn;
    });

    const updateHud = () => {
      barfFill.style.width = `${barf}%`;
      barfFill.className = `tdi-meter-fill ${barf >= 68 ? 'danger' : ''}`;
      barfTxt.textContent = `${Math.round(barf)}%`;
      hud.textContent = `${Math.max(0, timeLeft)}s · ${stepIdx}/${seqLen}`;
    };

    // Play sequence flash
    sequence.forEach((dishIdx, pos) => {
      registerTimeout(() => {
        buttons[dishIdx].classList.add('flash');
        SoundFX.click();
        registerTimeout(() => buttons[dishIdx].classList.remove('flash'), 380);
      }, 450 + pos * 620);
    });
    registerTimeout(() => {
      showing = false;
      msgEl.style.color = '#eef1ea';
      msgEl.textContent = `GO! Repeat the ${seqLen}-dish order in the green zone!`;
    }, 520 + sequence.length * 620);

    registerInterval(() => {
      needle += needleDir * (2.5 * diffParams.mult);
      if (needle >= 96 || needle <= 4) needleDir *= -1;
      needleEl.style.left = `${needle}%`;
    }, 28);

    registerInterval(() => {
      timeLeft -= 1;
      updateHud();
      if (timeLeft <= 0) {
        finish(stepIdx >= seqLen, `Time ran out at the Mess Hall (${stepIdx}/${seqLen} dishes eaten).`);
      }
    }, 1000);
    updateHud();
    return cleanup;
  }

  /* ---- Minigame 5: Blindfolded Trust Course ---- */
  if (game.id === 'trust_course') {
    const cols = difficulty === 'Brutal' ? 5 : 4;
    const rows = 4;
    // Generate monotonic random path from (0,0) to (cols-1, rows-1)
    const path = [{ x: 0, y: 0 }];
    let cx = 0;
    let cy = 0;
    while (cx < cols - 1 || cy < rows - 1) {
      if (cx === cols - 1) cy += 1;
      else if (cy === rows - 1) cx += 1;
      else if (Math.random() < 0.5) cx += 1;
      else cy += 1;
      path.push({ x: cx, y: cy });
    }
    const pathSet = new Set(path.map((p) => `${p.x},${p.y}`));
    let px = 0;
    let py = 0;
    const visited = new Set(['0,0']);
    const trapHits = new Set();
    let peeking = true;
    let mistakes = 0;
    const maxMistakes = diffParams.life;
    let timeLeft = totalDuration;

    container.innerHTML = shellHeader(
      'Memorize the glowing safe path before the blindfold drops, then reach the blue flag!',
      `${timeLeft}s · Traps ${mistakes}/${maxMistakes}`
    );
    container.querySelector('#tdi-mg-abort').onclick = () => { cleanup(); onCancel(); };
    const body = container.querySelector('#tdi-mg-body');
    const hud = container.querySelector('#tdi-mg-hud');

    body.innerHTML = `
      <div class="tdi-muted" id="tdi-maze-msg" style="text-align:center;font-weight:700;color:#eab308;margin-bottom:6px;">Memorizing safe trail...</div>
      <div class="tdi-maze-grid" id="tdi-maze-grid" style="grid-template-columns:repeat(${cols},1fr);"></div>
      <div class="tdi-dpad">
        <div></div>
        <button type="button" class="tdi-btn tdi-btn-sm" data-dir="up">UP</button>
        <div></div>
        <button type="button" class="tdi-btn tdi-btn-sm" data-dir="left">LEFT</button>
        <button type="button" class="tdi-btn tdi-btn-sm" data-dir="down">DOWN</button>
        <button type="button" class="tdi-btn tdi-btn-sm" data-dir="right">RIGHT</button>
      </div>
    `;
    const grid = body.querySelector('#tdi-maze-grid');
    const msgEl = body.querySelector('#tdi-maze-msg');

    const renderMaze = () => {
      grid.innerHTML = '';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const key = `${x},${y}`;
          const div = document.createElement('div');
          const cls = ['tdi-maze-cell'];
          if (x === px && y === py) cls.push('current');
          else if (x === cols - 1 && y === rows - 1) cls.push('goal');
          else if (trapHits.has(key)) cls.push('trap-hit');
          else if (peeking && pathSet.has(key)) cls.push('path-peek');
          else if (visited.has(key)) cls.push('visited');
          div.className = cls.join(' ');
          div.textContent = x === px && y === py ? 'YOU' : x === cols - 1 && y === rows - 1 ? 'END' : trapHits.has(key) ? 'X' : peeking && pathSet.has(key) ? '•' : '';
          grid.appendChild(div);
        }
      }
      hud.textContent = `${Math.max(0, timeLeft)}s · Traps ${mistakes}/${maxMistakes}`;
    };

    const move = (dir) => {
      if (peeking || finished) return;
      let nx = px;
      let ny = py;
      if (dir === 'up') ny -= 1;
      if (dir === 'down') ny += 1;
      if (dir === 'left') nx -= 1;
      if (dir === 'right') nx += 1;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) return;

      const key = `${nx},${ny}`;
      if (pathSet.has(key)) {
        px = nx;
        py = ny;
        visited.add(key);
        SoundFX.click();
        if (px === cols - 1 && py === rows - 1) {
          finish(true, `Cleared the Blindfolded Trust Course with ${mistakes} trap hit(s)!`);
          return;
        }
      } else {
        mistakes += 1;
        trapHits.add(key);
        SoundFX.hit();
        msgEl.style.color = '#f87171';
        msgEl.textContent = 'Stepped into a mud trap! Try another direction.';
        if (mistakes >= maxMistakes) {
          finish(false, `Wiped out on too many mud traps (${mistakes}/${maxMistakes}).`);
          return;
        }
      }
      renderMaze();
    };

    body.querySelectorAll('[data-dir]').forEach((btn) => {
      btn.onclick = () => move(btn.dataset.dir);
    });
    registerKey((e) => {
      if (['ArrowUp', 'KeyW'].includes(e.code)) { e.preventDefault(); move('up'); }
      if (['ArrowDown', 'KeyS'].includes(e.code)) { e.preventDefault(); move('down'); }
      if (['ArrowLeft', 'KeyA'].includes(e.code)) { e.preventDefault(); move('left'); }
      if (['ArrowRight', 'KeyD'].includes(e.code)) { e.preventDefault(); move('right'); }
    });

    const peekMs = durationMode === 'Blitz' ? 1700 : Math.round(2800 / diffParams.mult);
    registerTimeout(() => {
      peeking = false;
      msgEl.style.color = '#eef1ea';
      msgEl.textContent = 'Blindfold ON! Navigate to END.';
      renderMaze();
    }, peekMs);

    registerInterval(() => {
      timeLeft -= 1;
      renderMaze();
      if (timeLeft <= 0) {
        finish(false, 'Blindfold timer ran out before reaching the finish flag.');
      }
    }, 1000);
    renderMaze();
    return cleanup;
  }

  /* ---- Minigame 6: Bear Escape QTE ---- */
  const qteMoves = [
    { id: 'LEFT', keys: ['ArrowLeft', 'KeyA'] },
    { id: 'RIGHT', keys: ['ArrowRight', 'KeyD'] },
    { id: 'JUMP', keys: ['ArrowUp', 'KeyW', 'Space'] },
    { id: 'DUCK', keys: ['ArrowDown', 'KeyS'] }
  ];
  let bearDistance = 42;
  let goalSteps = durationMode === 'Blitz' ? 6 : difficulty === 'Easy' ? 8 : difficulty === 'Normal' ? 11 : 14;
  let cleared = 0;
  let timeLeft = totalDuration;
  let activePrompt = pickRandom(qteMoves);
  let promptTimer = 100;

  container.innerHTML = shellHeader(
    'Tap the highlighted QTE action (or Arrow/WASD keys) fast to outrun the grizzly bear!',
    `${timeLeft}s · ${cleared}/${goalSteps}`
  );
  container.querySelector('#tdi-mg-abort').onclick = () => { cleanup(); onCancel(); };
  const body = container.querySelector('#tdi-mg-body');
  const hud = container.querySelector('#tdi-mg-hud');

  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
      <span class="tdi-muted">Bear Gap (stay above 0%)</span>
      <span class="tdi-mono" id="tdi-bear-val">${bearDistance}%</span>
    </div>
    <div class="tdi-meter"><div class="tdi-meter-fill safe" id="tdi-bear-fill" style="width:${bearDistance}%;"></div></div>
    <div class="tdi-qte-box" style="margin-top:10px;">
      <div class="tdi-muted">NEXT MOVE</div>
      <div class="tdi-qte-target" id="tdi-qte-target">${activePrompt.id}</div>
      <div class="tdi-meter" style="height:8px;"><div class="tdi-meter-fill" id="tdi-qte-timer" style="width:100%;"></div></div>
      <div class="tdi-qte-btns" id="tdi-qte-btns"></div>
    </div>
  `;

  const bearFill = body.querySelector('#tdi-bear-fill');
  const bearVal = body.querySelector('#tdi-bear-val');
  const targetEl = body.querySelector('#tdi-qte-target');
  const timerEl = body.querySelector('#tdi-qte-timer');
  const btnWrap = body.querySelector('#tdi-qte-btns');

  const renderQte = () => {
    bearFill.style.width = `${Math.max(0, Math.min(100, bearDistance))}%`;
    bearFill.className = `tdi-meter-fill ${bearDistance < 28 ? 'danger' : 'safe'}`;
    bearVal.textContent = `${Math.round(bearDistance)}%`;
    targetEl.textContent = activePrompt.id;
    timerEl.style.width = `${Math.max(0, promptTimer)}%`;
    hud.textContent = `${Math.max(0, timeLeft)}s · ${cleared}/${goalSteps}`;

    btnWrap.innerHTML = '';
    qteMoves.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tdi-qte-btn ${m.id === activePrompt.id ? 'is-active' : ''}`;
      btn.textContent = m.id;
      btn.onclick = () => press(m.id);
      btnWrap.appendChild(btn);
    });
  };

  const nextPrompt = () => {
    activePrompt = pickRandom(qteMoves);
    promptTimer = 100;
    renderQte();
  };

  const press = (id) => {
    if (finished) return;
    if (id === activePrompt.id) {
      cleared += 1;
      bearDistance = Math.min(100, bearDistance + 14);
      SoundFX.score();
      if (cleared >= goalSteps) {
        finish(true, `Outran the grizzly bear with ${cleared}/${goalSteps} QTE hits!`);
        return;
      }
      nextPrompt();
    } else {
      bearDistance -= 22;
      SoundFX.hit();
      if (bearDistance <= 0) {
        finish(false, 'Caught by the grizzly bear near Bear Cave!');
        return;
      }
      renderQte();
    }
  };

  registerKey((e) => {
    const found = qteMoves.find((m) => m.keys.includes(e.code));
    if (found) {
      e.preventDefault();
      press(found.id);
    }
  });

  const drainSpeed = 4.6 * diffParams.mult * (durationMode === 'Blitz' ? 1.25 : 1);
  registerInterval(() => {
    promptTimer -= drainSpeed;
    bearDistance -= 0.72 * diffParams.mult;
    if (promptTimer <= 0) {
      bearDistance -= 18;
      SoundFX.hit();
      nextPrompt();
    }
    if (bearDistance <= 0) {
      finish(false, 'The grizzly bear closed the gap before you reached the safety fence!');
      return;
    }
    renderQte();
  }, 85);

  registerInterval(() => {
    timeLeft -= 1;
    if (timeLeft <= 0) {
      finish(bearDistance > 0 && cleared >= Math.ceil(goalSteps * 0.65), `Ran out of trail time (${cleared}/${goalSteps} QTEs hit).`);
    } else {
      renderQte();
    }
  }, 1000);

  renderQte();
  return cleanup;
}

/* ==========================================================================
   9. Main UI Controller & Mount Function
   ========================================================================== */
export function initTdiExtension(options = {}) {
  const {
    mountContainer = null,
    inline = false,
    autoOpen = false
  } = options;

  // Prevent double initialization inside the same mount
  const existingDrawer = document.getElementById('tdi-drawer');
  if (existingDrawer) existingDrawer.remove();
  const existingFab = document.getElementById('tdi-fab');
  if (existingFab) existingFab.remove();

  let state = loadStateFromContext();
  SoundFX.muted = Boolean(state.soundMuted);
  let activeMinigameCleanup = null;
  let activeOutcome = null;
  let toastText = '';
  let toastTimer = null;
  let isOpen = inline || autoOpen;

  // Create FAB (only in floating SillyTavern mode)
  let fab = null;
  if (!inline) {
    fab = document.createElement('button');
    fab.id = 'tdi-fab';
    fab.type = 'button';
    fab.innerHTML = `${ICONS.flame}<span>Camp</span>`;
    fab.setAttribute('aria-label', 'Toggle Total Drama Island Camp Wawanakwa Drawer');
    document.body.appendChild(fab);
  }

  // Create Drawer Shell
  const drawer = document.createElement('aside');
  drawer.id = 'tdi-drawer';
  drawer.className = inline ? 'tdi-inline' : (isOpen ? '' : 'tdi-collapsed');
  drawer.setAttribute('aria-label', 'Camp Wawanakwa Extension Panel');
  (mountContainer || document.body).appendChild(drawer);

  const TOGGLE_DEBOUNCE_MS = 200;
  let lastToggleAt = 0;

  const isMobileViewport = () =>
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 768px)').matches;

  let activeModalBackdrop = null;
  let castFormOpen = false;
  let editingCharacterId = null;
  let castStatusMsg = '';

  const closeAllModals = () => {
    if (activeModalBackdrop && activeModalBackdrop.parentNode) {
      activeModalBackdrop.remove();
    }
    activeModalBackdrop = null;
    document.querySelectorAll('.tdi-modal-backdrop').forEach((el) => el.remove());
  };

  const resetSubViews = () => {
    closeAllModals();
    if (activeMinigameCleanup) {
      activeMinigameCleanup();
      activeMinigameCleanup = null;
    }
    activeOutcome = null;
  };

  const isInsideTdiUi = (target) => {
    if (!target || typeof target.closest !== 'function') return false;
    return Boolean(
      target.closest('#tdi-open-btn') ||
      target.closest('#tdi-fab') ||
      target.closest('#tdi-drawer') ||
      target.closest('#tdi-panel') ||
      target.closest('.tdi-modal-backdrop')
    );
  };

  const syncOpenButtonState = () => {
    const openBtn = document.getElementById('tdi-open-btn');
    if (openBtn) {
      openBtn.classList.toggle('tdi-active', isOpen);
      openBtn.classList.toggle('active', isOpen);
      openBtn.setAttribute('aria-expanded', String(isOpen));
      openBtn.setAttribute('title', isOpen ? 'Close Total Drama Island' : 'Open Total Drama Island');
    }
    if (fab) {
      fab.classList.toggle('tdi-active', isOpen);
      fab.setAttribute('aria-expanded', String(isOpen));
    }
  };

  const applyDrawerVisibility = (nextOpen) => {
    isOpen = Boolean(nextOpen);
    drawer.classList.toggle('tdi-collapsed', !isOpen);
    drawer.classList.toggle('tdi-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));

    // Explicit display state avoids fragile CSS-class-only toggling on mobile themes
    if (!inline) {
      drawer.style.display = isOpen ? 'flex' : 'none';
      const shouldLock = isOpen && isMobileViewport();
      document.documentElement.classList.toggle('tdi-scroll-lock', shouldLock);
      document.body.classList.toggle('tdi-scroll-lock', shouldLock);
    }

    syncOpenButtonState();
  };

  // Prevent taps inside the panel from ever triggering document outside-click handlers
  drawer.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  // Apply initial visibility explicitly right after creation
  applyDrawerVisibility(isOpen);

  const showToast = (msg) => {
    toastText = msg;
    if (toastTimer) window.clearTimeout(toastTimer);
    render();
    toastTimer = window.setTimeout(() => {
      toastText = '';
      render();
    }, 3400);
  };

  const setTab = (tab) => {
    if (activeMinigameCleanup) {
      activeMinigameCleanup();
      activeMinigameCleanup = null;
    }
    state.activeTab = tab;
    persistState(state);
    SoundFX.click();
    render();
  };

  let activeController = null;

  const toggleDrawer = (force, { bypassDebounce = false } = {}) => {
    const now = Date.now();
    if (!bypassDebounce && now - lastToggleAt < TOGGLE_DEBOUNCE_MS) {
      return isOpen;
    }
    lastToggleAt = now;

    const nextOpen = typeof force === 'boolean' ? force : !isOpen;
    if (nextOpen && !state.activeTab) {
      state.activeTab = 'map';
      persistState(state);
    }
    applyDrawerVisibility(nextOpen);
    SoundFX.click();
    return isOpen;
  };

  // Single click handler (no touchstart!) prevents Android open->close double-firing
  const handleToggleButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleDrawer();
  };

  if (fab) {
    fab.addEventListener('click', handleToggleButtonClick);
  }

  /* ---- Safe Retry Injection for #tdi-open-btn inside #leftSendForm ---- */
  let leftBarRetryTimer = null;

  const hasFontAwesome = () => {
    try {
      const probe = document.createElement('i');
      probe.className = 'fa-solid fa-tent';
      probe.style.cssText = 'position:absolute;opacity:0;pointer-events:none;';
      document.body.appendChild(probe);
      const fontFamily = window.getComputedStyle(probe).fontFamily || '';
      probe.remove();
      return /font\s*awesome/i.test(fontFamily);
    } catch {
      return true;
    }
  };

  const injectLeftSendFormButton = () => {
    const leftForm = document.getElementById('leftSendForm');
    if (!leftForm) return false;

    let openBtn = document.getElementById('tdi-open-btn');
    if (!openBtn) {
      openBtn = document.createElement('div');
      openBtn.id = 'tdi-open-btn';
      openBtn.className = 'fa-solid fa-tent interactable';
      openBtn.title = isOpen ? 'Close Total Drama Island' : 'Open Total Drama Island';
      openBtn.setAttribute('role', 'button');
      openBtn.setAttribute('tabindex', '0');
      openBtn.setAttribute('aria-label', 'Toggle Total Drama Island');
      if (!hasFontAwesome()) {
        openBtn.classList.add('tdi-no-fa');
      }
      leftForm.appendChild(openBtn);
    }

    // Wire single click handler (no touchstart!) + keyboard support to shared toggleDrawer
    openBtn.onclick = handleToggleButtonClick;
    openBtn.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        handleToggleButtonClick(e);
      }
    };
    syncOpenButtonState();
    return true;
  };

  if (!injectLeftSendFormButton()) {
    let attempts = 0;
    const maxAttempts = 20;
    leftBarRetryTimer = window.setInterval(() => {
      attempts += 1;
      if (injectLeftSendFormButton() || attempts >= maxAttempts) {
        window.clearInterval(leftBarRetryTimer);
        leftBarRetryTimer = null;
      }
    }, 300);
  }

  // Close cleanly when pressing Escape (unless focus is inside an input/textarea/select)
  const handleEscapeKey = (e) => {
    if (e.key !== 'Escape') return;
    const active = document.activeElement;
    const tag = active && active.tagName ? active.tagName.toLowerCase() : '';
    const isTyping =
      tag === 'input' ||
      tag === 'textarea' ||
      tag === 'select' ||
      Boolean(active && active.isContentEditable);
    if (isTyping) return;

    if (activeModalBackdrop && document.body.contains(activeModalBackdrop)) {
      e.preventDefault();
      closeAllModals();
      render();
      return;
    }

    if (isOpen) {
      e.preventDefault();
      resetSubViews();
      toggleDrawer(false, { bypassDebounce: true });
    }
  };
  document.addEventListener('keydown', handleEscapeKey);

  // Safe document-level outside-click guard (ignores panel, modal, FAB, and icon button)
  const handleDocumentOutsideClick = (e) => {
    if (!isOpen || inline) return;
    if (Date.now() - lastToggleAt < TOGGLE_DEBOUNCE_MS) return;
    if (isInsideTdiUi(e.target)) return;
    resetSubViews();
    toggleDrawer(false);
  };
  document.addEventListener('click', handleDocumentOutsideClick);

  const handleViewportResize = () => {
    if (!inline) {
      const shouldLock = isOpen && isMobileViewport();
      document.documentElement.classList.toggle('tdi-scroll-lock', shouldLock);
      document.body.classList.toggle('tdi-scroll-lock', shouldLock);
    }
  };
  window.addEventListener('resize', handleViewportResize);

  const TAB_ALIASES = {
    map: 'map',
    island: 'map',
    cast: 'cast',
    roster: 'cast',
    lorebook: 'cast',
    team: 'team',
    teams: 'team',
    elimination: 'team',
    challenges: 'challenges',
    challenge: 'challenges',
    game: 'challenges',
    games: 'challenges',
    minigame: 'challenges',
    minigames: 'challenges'
  };

  const handleSlashSubcommand = (rawArgs) => {
    const token = String(rawArgs || '').trim().toLowerCase().split(/\s+/)[0] || '';

    if (!token || token === 'toggle') {
      const nowOpen = toggleDrawer();
      return nowOpen
        ? `Camp Wawanakwa panel opened (${state.activeTab || 'map'} tab).`
        : 'Camp Wawanakwa panel closed.';
    }

    if (token === 'open' || token === 'show') {
      toggleDrawer(true, { bypassDebounce: true });
      return `Camp Wawanakwa panel opened (${state.activeTab || 'map'} tab).`;
    }

    if (token === 'close' || token === 'hide') {
      toggleDrawer(false, { bypassDebounce: true });
      return 'Camp Wawanakwa panel closed.';
    }

    if (TAB_ALIASES[token]) {
      const targetTab = TAB_ALIASES[token];
      setTab(targetTab);
      toggleDrawer(true, { bypassDebounce: true });
      return `Camp Wawanakwa opened to ${targetTab} tab.`;
    }

    const usage = 'Usage: /tdi [map|cast|team|challenges|open|close|toggle]';
    toggleDrawer(true, { bypassDebounce: true });
    showToast(usage);
    return usage;
  };

  /* ---- Elimination Huddle & Marshmallow Ceremony Modal ---- */
  function openEliminationModal() {
    const teamKey = state.userTeam;
    const teamName = teamKey === 'gophers' ? 'Screaming Gophers' : 'Killer Bass';
    const teammates = state.characters.filter(
      (c) => c.role === 'Camper' && c.team === teamKey && c.status === 'Active'
    );

    if (teammates.length < 2) {
      showToast('Need at least 2 active campers on your team to hold an elimination.');
      return;
    }

    let convincingScore = 40;
    const baseTargetRisk = randomInt(14, 42);
    const seenMessages = [];
    const huddleLog = [
      {
        kind: 'sys',
        text: `Campfire huddle opened for the ${teamName} (${teammates.length} active campers). Persuade teammates or defend yourself before casting your vote.`
      },
      {
        kind: 'npc',
        speaker: teammates[0].name,
        text: `Okay, we have to send someone down the Dock of Shame tonight. Who blew the challenge?`
      }
    ];
    let phase = 'huddle'; // 'huddle' | 'ballot' | 'ceremony'
    let ceremonyResult = null;
    let revealedCount = 0;

    closeAllModals();
    const backdrop = document.createElement('div');
    backdrop.className = 'tdi-modal-backdrop';
    activeModalBackdrop = backdrop;
    document.body.appendChild(backdrop);

    const closeModal = () => {
      closeAllModals();
      render();
    };

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal();
      }
    });

    const renderModal = () => {
      const tensionLabel = baseTargetRisk >= 34 ? 'High tension' : baseTargetRisk >= 22 ? 'Uneasy' : 'Calm';
      if (phase === 'huddle') {
        backdrop.innerHTML = `
          <div class="tdi-modal" role="dialog" aria-modal="true" aria-label="Elimination Huddle">
            <div class="tdi-modal-header">
              <div>
                <h3 class="tdi-modal-title">${escapeHtml(teamName)} Huddle</h3>
                <div class="tdi-muted">Cabin mood: ${tensionLabel} · ${teammates.length} campers listening</div>
              </div>
              <button type="button" class="tdi-icon-btn" id="tdi-elim-close" aria-label="Close modal">${ICONS.close}</button>
            </div>
            <div class="tdi-modal-body">
              <div class="tdi-muted" style="line-height:1.4;">
                Active here: ${teammates.map((t) => escapeHtml(t.name)).join(', ')}
              </div>
              <div class="tdi-huddle-log" id="tdi-huddle-log">
                ${huddleLog.map((m) => {
                  if (m.kind === 'sys') return `<div class="tdi-bubble tdi-bubble-sys">${escapeHtml(m.text)}</div>`;
                  if (m.kind === 'user') return `<div class="tdi-bubble tdi-bubble-user">${escapeHtml(m.text)}</div>`;
                  return `<div class="tdi-bubble tdi-bubble-npc"><span class="tdi-bubble-speaker">${escapeHtml(m.speaker)}</span>${escapeHtml(m.text)}</div>`;
                }).join('')}
              </div>
              <form class="tdi-huddle-input-row" id="tdi-huddle-form">
                <input type="text" class="tdi-input" id="tdi-huddle-input" placeholder="Name a target or defend yourself..." autocomplete="off" />
                <button type="submit" class="tdi-btn tdi-btn-primary">Speak</button>
              </form>
              <div class="tdi-btn-row" style="justify-content:space-between;padding-top:4px;border-top:1px solid var(--tdi-border);">
                <button type="button" class="tdi-btn tdi-btn-sm" id="tdi-elim-cancel">Leave Huddle</button>
                <button type="button" class="tdi-btn tdi-btn-danger" id="tdi-open-ballot">Vote</button>
              </div>
            </div>
          </div>
        `;

        const logEl = backdrop.querySelector('#tdi-huddle-log');
        logEl.scrollTop = logEl.scrollHeight;

        backdrop.querySelector('#tdi-elim-close').onclick = closeModal;
        backdrop.querySelector('#tdi-elim-cancel').onclick = closeModal;
        backdrop.querySelector('#tdi-open-ballot').onclick = () => {
          phase = 'ballot';
          SoundFX.click();
          renderModal();
        };

        backdrop.querySelector('#tdi-huddle-form').onsubmit = (e) => {
          e.preventDefault();
          const input = backdrop.querySelector('#tdi-huddle-input');
          const msg = input.value.trim();
          if (!msg) return;

          const { delta, mentioned } = computeMessagePersuasion(msg, teammates, seenMessages);
          seenMessages.push(msg.toLowerCase());
          convincingScore = Math.max(0, Math.min(100, convincingScore + delta));
          huddleLog.push({ kind: 'user', text: msg });

          const responders = shuffle(teammates).slice(0, Math.min(2, teammates.length));
          responders.forEach((npc) => {
            huddleLog.push({
              kind: 'npc',
              speaker: npc.name,
              text: generateHuddleReply(npc, mentioned[0] || null, delta, teamName)
            });
          });
          SoundFX.click();
          renderModal();
        };
        return;
      }

      if (phase === 'ballot') {
        backdrop.innerHTML = `
          <div class="tdi-modal" role="dialog" aria-modal="true" aria-label="Cast Your Vote">
            <div class="tdi-modal-header">
              <div>
                <h3 class="tdi-modal-title">Cast Your Ballot</h3>
                <div class="tdi-muted">Choose who goes to the Boat of Losers</div>
              </div>
              <button type="button" class="tdi-icon-btn" id="tdi-elim-close" aria-label="Close modal">${ICONS.close}</button>
            </div>
            <div class="tdi-modal-body">
              <div class="tdi-ballot-grid">
                ${teammates.map((c) => `
                  <button type="button" class="tdi-ballot-btn" data-vote-id="${escapeHtml(c.id)}">
                    ${escapeHtml(c.name)}
                    <div class="tdi-muted" style="font-weight:400;margin-top:2px;">Vote out</div>
                  </button>
                `).join('')}
              </div>
              <div class="tdi-btn-row" style="justify-content:flex-start;">
                <button type="button" class="tdi-btn tdi-btn-sm" id="tdi-back-huddle">Back to Huddle</button>
              </div>
            </div>
          </div>
        `;
        backdrop.querySelector('#tdi-elim-close').onclick = closeModal;
        backdrop.querySelector('#tdi-back-huddle').onclick = () => {
          phase = 'huddle';
          renderModal();
        };
        backdrop.querySelectorAll('[data-vote-id]').forEach((btn) => {
          btn.onclick = () => {
            const votedId = btn.dataset.voteId;
            const votedChar = teammates.find((c) => c.id === votedId);
            const outcome = resolveWeightedElimination(teammates, votedId, convincingScore, baseTargetRisk);
            const eliminatedChar = outcome.isPlayerEliminated
              ? { id: '__tdi_player__', name: '{{user}} (You)' }
              : teammates.find((c) => c.id === outcome.eliminatedId);

            // Safe campers ordered first, eliminated camper revealed last
            const safeOrder = [
              ...teammates.filter((c) => c.id !== outcome.eliminatedId).map((c) => ({ id: c.id, name: c.name, votes: outcome.tally[c.id] || 0, safe: true })),
              ...(!outcome.isPlayerEliminated ? [{ id: '__tdi_player__', name: '{{user}} (You)', votes: outcome.tally.__tdi_player__ || 0, safe: true }] : [])
            ];
            safeOrder.sort((a, b) => a.votes - b.votes);

            const revealRows = [
              ...safeOrder,
              {
                id: outcome.eliminatedId,
                name: eliminatedChar ? eliminatedChar.name : 'Unknown',
                votes: outcome.tally[outcome.eliminatedId] || 0,
                safe: false
              }
            ];

            // Persist elimination if an NPC camper was voted off
            if (!outcome.isPlayerEliminated && eliminatedChar) {
              const target = state.characters.find((c) => c.id === eliminatedChar.id);
              if (target) {
                target.status = 'Eliminated';
                target.locationId = 'boat_of_losers';
              }
            }
            state.lastChallengeEliminated = false;
            state.eliminationHistory.unshift({
              timestamp: Date.now(),
              team: teamKey,
              votedName: votedChar ? votedChar.name : '',
              eliminatedName: eliminatedChar ? eliminatedChar.name : '',
              isPlayer: outcome.isPlayerEliminated,
              convincingScore,
              targetRisk: outcome.effectiveRisk
            });
            persistState(state);

            ceremonyResult = {
              votedName: votedChar ? votedChar.name : 'Unknown',
              eliminatedName: eliminatedChar ? eliminatedChar.name : 'Unknown',
              isPlayerEliminated: outcome.isPlayerEliminated,
              convincingScore,
              effectiveRisk: outcome.effectiveRisk,
              revealRows
            };
            revealedCount = 1;
            phase = 'ceremony';
            SoundFX.marshmallow();
            renderModal();

            // Dramatized step-by-step marshmallow reveal
            const revealTick = () => {
              if (!document.body.contains(backdrop) || phase !== 'ceremony') return;
              if (revealedCount < revealRows.length) {
                revealedCount += 1;
                if (revealedCount === revealRows.length) SoundFX.fail();
                else SoundFX.marshmallow();
                renderModal();
                window.setTimeout(revealTick, 650);
              }
            };
            window.setTimeout(revealTick, 650);

            // Post ceremony summary trigger to SillyTavern chat for Chris McLean
            const summaryLine = outcome.isPlayerEliminated
              ? `*Campfire Elimination Ceremony — ${teamName}:* {{user}} voted for ${votedChar?.name || 'a teammate'}, but the tribe blindsided {{user}}! Chris McLean, dramatize the marshmallow ceremony and tell {{user}} to take the Walk of Shame down the Dock of Shame to the Boat of Losers.`
              : `*Campfire Elimination Ceremony — ${teamName}:* After a heated huddle, Chris McLean tosses the final marshmallows to the safe campers. ${eliminatedChar.name} receives zero marshmallows with ${outcome.tally[outcome.eliminatedId]} vote(s) (player voted for ${votedChar?.name || eliminatedChar.name}). Chris, send ${eliminatedChar.name} down the Dock of Shame to the Boat of Losers!`;
            sendActionToChat(summaryLine, { autoSend: true, role: 'system', triggerGenerate: true });
          };
        });
        return;
      }

      // Phase: Marshmallow Ceremony Reveal
      const done = revealedCount >= ceremonyResult.revealRows.length;
      backdrop.innerHTML = `
        <div class="tdi-modal" role="dialog" aria-modal="true" aria-label="Marshmallow Ceremony">
          <div class="tdi-modal-header">
            <div>
              <h3 class="tdi-modal-title">Marshmallow Ceremony</h3>
              <div class="tdi-muted">${escapeHtml(teamName)} · Campfire Pit</div>
            </div>
            <button type="button" class="tdi-icon-btn" id="tdi-elim-close" aria-label="Close modal">${ICONS.close}</button>
          </div>
          <div class="tdi-modal-body">
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${ceremonyResult.revealRows.slice(0, revealedCount).map((row) => `
                <div class="tdi-marshmallow-row ${row.safe ? '' : 'eliminated'}">
                  <span><strong>${escapeHtml(row.name)}</strong></span>
                  <span class="tdi-mono" style="color:${row.safe ? '#4ade80' : '#fca5a5'};">
                    ${row.votes} vote(s) · ${row.safe ? 'SAFE' : 'ELIMINATED'}
                  </span>
                </div>
              `).join('')}
            </div>
            ${done ? `
              <div class="tdi-card" style="margin-top:4px;">
                <div style="font-weight:700;color:${ceremonyResult.isPlayerEliminated ? '#fca5a5' : '#fde047'};">
                  ${ceremonyResult.isPlayerEliminated
                    ? 'Blindside! You were voted off the island.'
                    : `${ceremonyResult.eliminatedName} takes the Boat of Losers.`}
                </div>
                <div class="tdi-muted tdi-mono" style="margin-top:6px;">
                  Persuasion: ${ceremonyResult.convincingScore}/100 · Target Risk: ${ceremonyResult.effectiveRisk}% · Your Vote: ${escapeHtml(ceremonyResult.votedName)}
                </div>
              </div>
              <div class="tdi-btn-row" style="justify-content:flex-end;">
                <button type="button" class="tdi-btn tdi-btn-primary" id="tdi-ceremony-done">Return to Camp</button>
              </div>
            ` : `<div class="tdi-muted" style="text-align:center;">Chris reaches for the next marshmallow...</div>`}
          </div>
        </div>
      `;
      backdrop.querySelector('#tdi-elim-close').onclick = closeModal;
      const doneBtn = backdrop.querySelector('#tdi-ceremony-done');
      if (doneBtn) doneBtn.onclick = closeModal;
    };

    renderModal();
  }

  /* ---- Render Tab 1: Map ---- */
  function renderMapTab() {
    const loc = LOCATION_MAP[state.selectedLocationId] || LOCATIONS[0];
    const present = state.characters.filter(
      (c) => c.status === 'Active' && c.locationId === loc.id
    );
    const isUserHere = state.userLocationId === loc.id;

    return `
      <div class="tdi-section-head">
        <h3 class="tdi-section-title">Camp Wawanakwa Map</h3>
        <span class="tdi-muted tdi-mono">15 locations</span>
      </div>

      <div class="tdi-map-wrap">
        ${renderIslandSvg(state)}
      </div>

      <div class="tdi-loc-quickgrid">
        ${LOCATIONS.map((l, idx) => `
          <button type="button" class="tdi-loc-chip ${l.id === loc.id ? 'tdi-selected' : ''}" data-loc-id="${l.id}">
            <span class="tdi-loc-dot" style="background:${l.color};" aria-hidden="true">${idx + 1}</span>
            <span class="tdi-loc-chip-text">${escapeHtml(l.short)}</span>
          </button>
        `).join('')}
      </div>

      <div class="tdi-card-paper tdi-loc-card">
        <div class="tdi-loc-title-row">
          <div>
            <h4 class="tdi-loc-name">${escapeHtml(loc.name)}</h4>
            <div class="tdi-loc-meta">${escapeHtml(loc.zone)}${isUserHere ? ' · You are here' : ''}</div>
          </div>
        </div>
        <p class="tdi-loc-lore">${escapeHtml(loc.lore)}</p>
        <div class="tdi-loc-present">
          <strong>Campers present:</strong>
          ${present.length > 0
            ? present.map((c) => escapeHtml(c.name)).join(', ')
            : 'No tracked campers right now.'}
        </div>
        <div class="tdi-btn-row">
          <button type="button" class="tdi-btn tdi-btn-primary" id="tdi-move-here">Move Here / Send Action to Chat</button>
        </div>
      </div>
    `;
  }

  /* ---- Render Tab 2: Cast ---- */
  function renderCastTab() {
    const filter = state.castFilter || 'all';
    const filtered = state.characters.filter((c) => {
      if (filter === 'all') return true;
      if (filter === 'active') return c.status === 'Active';
      if (filter === 'gophers') return c.role === 'Camper' && c.team === 'gophers';
      if (filter === 'bass') return c.role === 'Camper' && c.team === 'bass';
      if (filter === 'staff') return isStaffRole(c.role);
      if (filter === 'eliminated') return c.status === 'Eliminated';
      return true;
    });

    const camperCount = state.characters.filter((c) => c.role === 'Camper' && c.status === 'Active').length;
    const editingChar = editingCharacterId
      ? state.characters.find((c) => c.id === editingCharacterId) || null
      : null;

    const formRole = editingChar ? (editingChar.role === 'Host/Staff' ? 'Staff' : editingChar.role) : 'Camper';
    const formTeam = editingChar ? (isStaffRole(editingChar.role) ? 'unassigned' : editingChar.team) : 'unassigned';
    const formStatus = editingChar ? editingChar.status : 'Active';

    return `
      <div class="tdi-section-head">
        <h3 class="tdi-section-title">Camp Cast & Lorebook</h3>
        <span class="tdi-muted tdi-mono">${camperCount} active campers</span>
      </div>

      <div class="tdi-btn-row">
        <button type="button" class="tdi-btn tdi-btn-primary" id="tdi-scan-lorebook">Scan Lorebook</button>
        <button type="button" class="tdi-btn" id="tdi-assign-teams" ${camperCount < 2 ? 'disabled' : ''}>Assign Teams</button>
        <button type="button" class="tdi-btn tdi-btn-create" id="tdi-toggle-create-char">${castFormOpen && !editingChar ? 'Close Form' : '+ Create Character'}</button>
      </div>

      ${castStatusMsg ? `<div class="tdi-cast-status">${escapeHtml(castStatusMsg)}</div>` : ''}
      ${state.lastLorebookName ? `<div class="tdi-muted">Last scan: ${escapeHtml(state.lastLorebookName)}</div>` : ''}

      ${castFormOpen ? `
        <form class="tdi-card tdi-char-form" id="tdi-char-form">
          <div class="tdi-section-head">
            <h4 class="tdi-char-form-title">${editingChar ? `Edit ${escapeHtml(editingChar.name)}` : 'Create Character'}</h4>
          </div>

          <label class="tdi-field">
            <span class="tdi-field-label">Name *</span>
            <input type="text" class="tdi-input" id="tdi-char-name" required maxlength="60" placeholder="e.g., Noah, Courtney, Chef..." value="${escapeHtml(editingChar?.name || '')}" />
          </label>

          <div class="tdi-form-grid">
            <label class="tdi-field">
              <span class="tdi-field-label">Role</span>
              <select class="tdi-select" id="tdi-char-role">
                <option value="Camper" ${formRole === 'Camper' ? 'selected' : ''}>Camper</option>
                <option value="Host" ${formRole === 'Host' ? 'selected' : ''}>Host</option>
                <option value="Staff" ${formRole === 'Staff' ? 'selected' : ''}>Staff</option>
              </select>
            </label>

            <label class="tdi-field">
              <span class="tdi-field-label">Status</span>
              <select class="tdi-select" id="tdi-char-status">
                <option value="Active" ${formStatus === 'Active' ? 'selected' : ''}>Active</option>
                <option value="Eliminated" ${formStatus === 'Eliminated' ? 'selected' : ''}>Eliminated</option>
              </select>
            </label>
          </div>

          <label class="tdi-field">
            <span class="tdi-field-label">Team</span>
            <select class="tdi-select" id="tdi-char-team" ${isStaffRole(formRole) ? 'disabled' : ''}>
              <option value="unassigned" ${formTeam === 'unassigned' ? 'selected' : ''}>Unassigned</option>
              <option value="gophers" ${formTeam === 'gophers' ? 'selected' : ''}>Screaming Gophers</option>
              <option value="bass" ${formTeam === 'bass' ? 'selected' : ''}>Killer Bass</option>
            </select>
          </label>

          <label class="tdi-field">
            <span class="tdi-field-label">Short Bio / Archetype (optional)</span>
            <textarea class="tdi-textarea" id="tdi-char-bio" rows="2" maxlength="220" placeholder="Personality notes or challenge strengths...">${escapeHtml(editingChar?.blurb || '')}</textarea>
          </label>

          <div class="tdi-btn-row" style="justify-content:flex-end;">
            <button type="button" class="tdi-btn tdi-btn-sm" id="tdi-char-cancel">Cancel</button>
            <button type="submit" class="tdi-btn tdi-btn-primary tdi-btn-sm" id="tdi-char-save">Save Character</button>
          </div>
        </form>
      ` : ''}

      <div class="tdi-filters">
        ${[
          ['all', 'All'],
          ['active', 'Active'],
          ['gophers', 'Gophers'],
          ['bass', 'Bass'],
          ['staff', 'Host/Staff'],
          ['eliminated', 'Out']
        ].map(([id, label]) => `
          <button type="button" class="tdi-filter-btn ${filter === id ? 'tdi-active' : ''}" data-cast-filter="${id}">${label}</button>
        `).join('')}
      </div>

      ${filtered.length === 0 ? `
        <div class="tdi-card">
          <div class="tdi-muted">No matching characters loaded yet. Click <strong>Scan Lorebook</strong> to import from your active World Info, or tap <strong>+ Create Character</strong> to add someone manually.</div>
        </div>
      ` : `
        <div class="tdi-roster-grid">
          ${filtered.map((c) => {
            const staff = isStaffRole(c.role);
            const normalizedRole = c.role === 'Host/Staff' ? 'Staff' : c.role;
            const teamClass = staff
              ? 'staff'
              : c.team === 'gophers'
                ? 'gophers'
                : c.team === 'bass'
                  ? 'bass'
                  : 'unassigned';
            const teamLabel = staff
              ? normalizedRole
              : c.team === 'gophers'
                ? 'Screaming Gophers'
                : c.team === 'bass'
                  ? 'Killer Bass'
                  : 'Unassigned';
            const locShort = LOCATION_MAP[c.locationId]?.short || 'Mess Hall';

            return `
              <div class="tdi-cast-card tdi-team-${teamClass} ${c.status === 'Eliminated' ? 'tdi-eliminated' : ''}">
                <div class="tdi-cast-head">
                  <h4 class="tdi-cast-name">${escapeHtml(c.name)}</h4>
                  ${c.isCustom ? '<span class="tdi-custom-tag">Manual</span>' : ''}
                </div>
                <div class="tdi-cast-meta">
                  <span class="tdi-team-tag ${teamClass}">${teamLabel}</span>
                  <span>·</span>
                  <span>${escapeHtml(c.status)}</span>
                  <span>·</span>
                  <span>${escapeHtml(locShort)}</span>
                </div>
                ${c.blurb ? `<div class="tdi-cast-blurb">${escapeHtml(c.blurb)}</div>` : ''}
                <div class="tdi-cast-role-row">
                  <label class="tdi-muted" style="font-size:11px;">Role:</label>
                  <select class="tdi-role-select" data-set-role="${escapeHtml(c.id)}" aria-label="Change role for ${escapeHtml(c.name)}">
                    <option value="Camper" ${normalizedRole === 'Camper' ? 'selected' : ''}>Camper</option>
                    <option value="Host" ${normalizedRole === 'Host' ? 'selected' : ''}>Host</option>
                    <option value="Staff" ${normalizedRole === 'Staff' ? 'selected' : ''}>Staff</option>
                  </select>
                </div>
                <div class="tdi-cast-actions">
                  ${!staff ? `<button type="button" class="tdi-mini-btn" data-cycle-team="${escapeHtml(c.id)}">Team</button>` : ''}
                  <button type="button" class="tdi-mini-btn" data-toggle-status="${escapeHtml(c.id)}">${c.status === 'Active' ? 'Out' : 'In'}</button>
                  <button type="button" class="tdi-mini-btn" data-move-char="${escapeHtml(c.id)}" title="Move to selected map location">Pin</button>
                  <button type="button" class="tdi-mini-btn" data-edit-char="${escapeHtml(c.id)}" title="Edit character">Edit</button>
                  ${c.isCustom ? `<button type="button" class="tdi-mini-btn tdi-mini-btn-danger" data-delete-char="${escapeHtml(c.id)}" title="Delete character">Del</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;
  }

  /* ---- Render Tab 3: Team Dashboard & Elimination ---- */
  function renderTeamTab() {
    const gophers = state.characters.filter((c) => c.role === 'Camper' && c.team === 'gophers');
    const bass = state.characters.filter((c) => c.role === 'Camper' && c.team === 'bass');
    const gActive = gophers.filter((c) => c.status === 'Active').length;
    const bActive = bass.filter((c) => c.status === 'Active').length;
    const isGopher = state.userTeam === 'gophers';
    const userTeamName = isGopher ? 'Screaming Gophers' : 'Killer Bass';
    const userScore = isGopher ? state.scores.gophers : state.scores.bass;

    return `
      <div class="tdi-team-banner ${state.userTeam}">
        <div>
          <div class="tdi-muted">Your Team</div>
          <h3 class="tdi-team-heading">${userTeamName}</h3>
        </div>
        <div style="text-align:right;">
          <div class="tdi-muted">Points</div>
          <div class="tdi-score-big">${userScore}</div>
        </div>
      </div>

      <div class="tdi-btn-row">
        <button type="button" class="tdi-btn" id="tdi-switch-team">Switch Team</button>
        <button type="button" class="tdi-btn tdi-btn-danger" id="tdi-open-elim">Elimination</button>
      </div>

      ${state.lastChallengeEliminated ? `
        <div class="tdi-card" style="border-color:var(--tdi-orange);background:rgba(234,88,12,0.12);">
          <strong>Elimination Warning:</strong> You were knocked out of the last challenge. Your team may be heading to the Campfire Pit.
        </div>
      ` : ''}

      <div class="tdi-h2h-grid">
        <div class="tdi-team-col gophers">
          <div class="tdi-team-col-head">
            <h4 class="tdi-team-col-title" style="color:#fca5a5;">Screaming Gophers</h4>
            <span class="tdi-mono" style="font-size:18px;font-weight:700;">${state.scores.gophers}</span>
          </div>
          <div class="tdi-muted tdi-mono">${gActive} active / ${gophers.length} total</div>
          <div class="tdi-score-controls">
            <button type="button" class="tdi-mini-btn" data-score-team="gophers" data-score-delta="-1">-1</button>
            <button type="button" class="tdi-mini-btn" data-score-team="gophers" data-score-delta="1">+1</button>
          </div>
          <ul class="tdi-roster-list">
            ${gophers.length ? gophers.map((c) => `
              <li class="${c.status === 'Eliminated' ? 'is-out' : ''}">
                <span>${escapeHtml(c.name)}</span>
                <span class="tdi-muted">${c.status === 'Eliminated' ? 'Out' : 'In'}</span>
              </li>
            `).join('') : '<li class="tdi-muted">No campers assigned</li>'}
          </ul>
        </div>

        <div class="tdi-team-col bass">
          <div class="tdi-team-col-head">
            <h4 class="tdi-team-col-title" style="color:#93c5fd;">Killer Bass</h4>
            <span class="tdi-mono" style="font-size:18px;font-weight:700;">${state.scores.bass}</span>
          </div>
          <div class="tdi-muted tdi-mono">${bActive} active / ${bass.length} total</div>
          <div class="tdi-score-controls">
            <button type="button" class="tdi-mini-btn" data-score-team="bass" data-score-delta="-1">-1</button>
            <button type="button" class="tdi-mini-btn" data-score-team="bass" data-score-delta="1">+1</button>
          </div>
          <ul class="tdi-roster-list">
            ${bass.length ? bass.map((c) => `
              <li class="${c.status === 'Eliminated' ? 'is-out' : ''}">
                <span>${escapeHtml(c.name)}</span>
                <span class="tdi-muted">${c.status === 'Eliminated' ? 'Out' : 'In'}</span>
              </li>
            `).join('') : '<li class="tdi-muted">No campers assigned</li>'}
          </ul>
        </div>
      </div>

      ${state.eliminationHistory.length > 0 ? `
        <div class="tdi-card">
          <div class="tdi-muted" style="font-weight:700;margin-bottom:6px;">Recent Ceremonies</div>
          ${state.eliminationHistory.slice(0, 4).map((h) => `
            <div style="font-size:12.5px;padding:4px 0;border-top:1px solid var(--tdi-border);display:flex;justify-content:space-between;gap:8px;">
              <span>${escapeHtml(h.eliminatedName)} (${h.team === 'gophers' ? 'Gophers' : 'Bass'})</span>
              <span class="tdi-muted tdi-mono">Persuasion ${h.convincingScore}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  /* ---- Render Tab 4: Challenges ---- */
  function renderChallengesTab() {
    if (activeOutcome) {
      return `
        <div class="tdi-outcome-card ${activeOutcome.won ? 'win' : 'loss'}">
          <h3 class="tdi-section-title" style="color:${activeOutcome.won ? '#4ade80' : '#fca5a5'};">
            ${activeOutcome.won ? 'Challenge Victory (+1 Point)' : 'Eliminated From Challenge'}
          </h3>
          <div class="tdi-muted tdi-mono">
            ${escapeHtml(activeOutcome.gameName)} · ${activeOutcome.difficulty} · ${activeOutcome.durationMode} (${activeOutcome.durationSec}s)
          </div>
          <p style="margin:0;font-size:13.5px;">${escapeHtml(activeOutcome.summary)}</p>
          <div class="tdi-btn-row">
            <button type="button" class="tdi-btn tdi-btn-primary" id="tdi-start-random-challenge">Start Another Challenge</button>
            ${!activeOutcome.won ? '<button type="button" class="tdi-btn tdi-btn-danger" id="tdi-nudge-elim">Go to Elimination</button>' : ''}
            <button type="button" class="tdi-btn" id="tdi-back-challenges">Back</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="tdi-section-head">
        <h3 class="tdi-section-title">Camp Challenges</h3>
        <span class="tdi-muted tdi-mono">6 minigames</span>
      </div>

      <div class="tdi-card" style="display:flex;flex-direction:column;gap:10px;">
        <div class="tdi-muted">
          Rolling a challenge randomly assigns a minigame, difficulty (<strong>Easy</strong>, <strong>Normal</strong>, or <strong>Brutal</strong>), and pace (<strong>Blitz 6–8s</strong> or <strong>Standard 16–22s</strong>).
        </div>
        <button type="button" class="tdi-btn tdi-btn-primary" id="tdi-start-random-challenge">Start Challenge</button>
      </div>

      <div class="tdi-game-catalog">
        ${MINIGAMES.map((g) => `
          <button type="button" class="tdi-game-tile" data-launch-game="${g.id}">
            <strong>${escapeHtml(g.name)}</strong>
            <span>${escapeHtml(g.shortDesc)}</span>
          </button>
        `).join('')}
      </div>

      <div id="tdi-minigame-mount"></div>

      ${state.challengeHistory.length > 0 ? `
        <div class="tdi-card">
          <div class="tdi-muted" style="font-weight:700;margin-bottom:6px;">Challenge Log</div>
          ${state.challengeHistory.slice(0, 5).map((h) => `
            <div style="font-size:12.5px;padding:4px 0;border-top:1px solid var(--tdi-border);display:flex;justify-content:space-between;gap:8px;">
              <span>${escapeHtml(h.gameName)}</span>
              <span class="tdi-mono" style="color:${h.won ? '#4ade80' : '#fca5a5'};">${h.won ? 'WIN +1' : 'OUT'} · ${h.difficulty}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function launchMinigame(forcedGameId = null) {
    if (activeMinigameCleanup) {
      activeMinigameCleanup();
      activeMinigameCleanup = null;
    }
    activeOutcome = null;

    const game = forcedGameId
      ? MINIGAMES.find((g) => g.id === forcedGameId) || pickRandom(MINIGAMES)
      : pickRandom(MINIGAMES);
    const difficulty = pickRandom(['Easy', 'Normal', 'Brutal']);
    const durationMode = Math.random() < 0.42 ? 'Blitz' : 'Standard';

    state.activeTab = 'challenges';
    render();

    const mount = drawer.querySelector('#tdi-minigame-mount');
    if (!mount) return;
    mount.scrollIntoView({ behavior: 'smooth', block: 'center' });

    activeMinigameCleanup = createMinigameRunner({
      game,
      difficulty,
      durationMode,
      container: mount,
      onCancel: () => {
        activeMinigameCleanup = null;
        render();
      },
      onComplete: (result) => {
        activeMinigameCleanup = null;
        activeOutcome = result;
        const teamName = state.userTeam === 'gophers' ? 'Screaming Gophers' : 'Killer Bass';

        if (result.won) {
          state.scores[state.userTeam] += 1;
          state.streaks[state.userTeam] = (state.streaks[state.userTeam] || 0) + 1;
          state.lastChallengeEliminated = false;
        } else {
          state.streaks[state.userTeam] = 0;
          state.lastChallengeEliminated = true;
        }

        state.challengeHistory.unshift({
          timestamp: Date.now(),
          ...result
        });
        persistState(state);

        const chatMsg = result.won
          ? `*Challenge Complete — ${result.gameName} (${result.difficulty}, ${result.durationMode}):* {{user}} WON the challenge for the ${teamName}! ${result.summary} Award +1 point (${state.scores.gophers}–${state.scores.bass}). Chris McLean and the campers react!`
          : `*Challenge Failed — ${result.gameName} (${result.difficulty}, ${result.durationMode}):* {{user}} was eliminated from this challenge for the ${teamName}. ${result.summary} No point awarded (${state.scores.gophers}–${state.scores.bass}). Chris announces the setback and warns the team about the campfire ceremony.`;

        sendActionToChat(chatMsg, { autoSend: true, role: 'system', triggerGenerate: true });
        render();
      }
    });
  }

  /* ---- Master Render ---- */
  function render() {
    const tabContent =
      state.activeTab === 'map'
        ? renderMapTab()
        : state.activeTab === 'cast'
          ? renderCastTab()
          : state.activeTab === 'team'
            ? renderTeamTab()
            : renderChallengesTab();

    drawer.innerHTML = `
      <div class="tdi-hazard-strip"></div>
      <div class="tdi-header">
        <div class="tdi-brand">
          <h2 class="tdi-brand-title">Camp Wawanakwa</h2>
          <div class="tdi-brand-sub">Gophers ${state.scores.gophers} — ${state.scores.bass} Bass · ${escapeHtml(LOCATION_MAP[state.userLocationId]?.short || 'Mess Hall')}</div>
        </div>
        <div class="tdi-header-actions">
          <button type="button" class="tdi-icon-btn" id="tdi-mute-btn" title="${SoundFX.muted ? 'Unmute sound effects' : 'Mute sound effects'}" aria-label="Toggle sound effects">${SoundFX.muted ? ICONS.mute : ICONS.volume}</button>
          <button type="button" id="tdi-close-btn" class="tdi-close-btn" aria-label="Close Total Drama Island menu">✕</button>
        </div>
      </div>

      <div class="tdi-tabs" role="tablist">
        <button type="button" role="tab" aria-selected="${state.activeTab === 'map'}" class="tdi-tab ${state.activeTab === 'map' ? 'tdi-active' : ''}" data-tab="map">${ICONS.map}<span>Map</span></button>
        <button type="button" role="tab" aria-selected="${state.activeTab === 'cast'}" class="tdi-tab ${state.activeTab === 'cast' ? 'tdi-active' : ''}" data-tab="cast">${ICONS.cast}<span>Cast</span></button>
        <button type="button" role="tab" aria-selected="${state.activeTab === 'team'}" class="tdi-tab ${state.activeTab === 'team' ? 'tdi-active' : ''}" data-tab="team">${ICONS.team}<span>Team</span></button>
        <button type="button" role="tab" aria-selected="${state.activeTab === 'challenges'}" class="tdi-tab ${state.activeTab === 'challenges' ? 'tdi-active' : ''}" data-tab="challenges">${ICONS.trophy}<span>Challenges</span></button>
      </div>

      <div class="tdi-body">
        ${toastText ? `<div class="tdi-toast" role="status">${escapeHtml(toastText)}</div>` : ''}
        ${tabContent}
      </div>
    `;

    // Global header & tab listeners
    const closeBtn = drawer.querySelector('#tdi-close-btn');
    if (closeBtn) {
      closeBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        resetSubViews();
        toggleDrawer(false, { bypassDebounce: true });
      };
    }

    drawer.querySelector('#tdi-mute-btn').onclick = () => {
      SoundFX.muted = !SoundFX.muted;
      state.soundMuted = SoundFX.muted;
      persistState(state);
      render();
    };

    drawer.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.onclick = () => setTab(btn.dataset.tab);
    });

    // Tab 1 listeners
    drawer.querySelectorAll('[data-loc-id]').forEach((el) => {
      const selectLoc = () => {
        state.selectedLocationId = el.dataset.locId;
        persistState(state);
        SoundFX.click();
        render();
      };
      el.onclick = selectLoc;
      el.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectLoc();
        }
      };
    });

    const moveHereBtn = drawer.querySelector('#tdi-move-here');
    if (moveHereBtn) {
      moveHereBtn.onclick = async () => {
        const loc = LOCATION_MAP[state.selectedLocationId];
        state.userLocationId = loc.id;
        persistState(state);
        const prompt = `*I head over to ${loc.name}.*`;
        await sendActionToChat(prompt, { autoSend: true, role: 'user', triggerGenerate: true });
        showToast(`Moved to ${loc.name} and sent action to chat.`);
      };
    }

    // Tab 2 listeners
    const scanBtn = drawer.querySelector('#tdi-scan-lorebook');
    if (scanBtn) {
      scanBtn.onclick = async () => {
        const { bookName, entries } = await readBoundLorebookEntries();
        if (!entries || entries.length === 0) {
          castStatusMsg = 'No active World Info / Lorebook entries found. Bind a lorebook in SillyTavern or use + Create Character.';
          showToast('No active lorebook loaded.');
          return;
        }

        const existingByName = new Map(
          state.characters.map((c) => [c.name.toLowerCase(), c])
        );
        const merged = [];
        const seen = new Set();
        let addedCount = 0;

        // Keep manually created characters first / always preserved across rescans
        state.characters.filter((c) => c.isCustom).forEach((c) => {
          const key = c.name.toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            merged.push(c);
          }
        });

        for (const entry of entries) {
          if (!entry || entry.disable === true) continue;
          const name = extractCharacterName(entry);
          if (!name) continue;
          const key = name.toLowerCase();
          if (seen.has(key)) continue;

          const detectedRole = classifyRole(entry);
          if (!detectedRole) continue;
          seen.add(key);

          const prev = existingByName.get(key);
          if (!prev) addedCount += 1;

          const role = prev?.role === 'Host/Staff' ? 'Staff' : (prev?.role || detectedRole);
          const staff = isStaffRole(role);
          merged.push({
            id: prev?.id || `char_${key.replace(/[^a-z0-9]+/g, '_')}_${Date.now().toString(36).slice(-3)}`,
            name: prev?.name || name,
            role,
            blurb: prev?.blurb || extractBlurb(entry.content),
            status: prev?.status || 'Active',
            team: staff ? 'staff' : (prev?.team && prev.team !== 'staff' ? prev.team : detectInitialTeam(entry)),
            locationId: prev?.locationId || (staff ? 'main_lodge' : pickRandom(['main_lodge', 'gopher_cabin', 'bass_cabin', 'wawanakwa_beach', 'campfire_pit', 'challenge_field'])),
            isCustom: Boolean(prev?.isCustom)
          });
        }

        if (merged.length === 0) {
          castStatusMsg = `Scanned ${entries.length} entries in "${bookName}" → Found 0 character profiles.`;
          showToast('No usable character entries found.');
          return;
        }

        state.characters = merged;
        state.lastLorebookName = bookName;
        castStatusMsg = `Scanned ${entries.length} entries → Found ${merged.length} characters (${addedCount} new)`;
        persistState(state);
        SoundFX.score();
        showToast(castStatusMsg);
      };
    }

    const createToggleBtn = drawer.querySelector('#tdi-toggle-create-char');
    if (createToggleBtn) {
      createToggleBtn.onclick = () => {
        if (castFormOpen && !editingCharacterId) {
          castFormOpen = false;
        } else {
          castFormOpen = true;
          editingCharacterId = null;
        }
        SoundFX.click();
        render();
        const nameInput = drawer.querySelector('#tdi-char-name');
        if (nameInput) nameInput.focus();
      };
    }

    const charForm = drawer.querySelector('#tdi-char-form');
    if (charForm) {
      const roleSelect = charForm.querySelector('#tdi-char-role');
      const teamSelect = charForm.querySelector('#tdi-char-team');
      if (roleSelect && teamSelect) {
        roleSelect.onchange = () => {
          const staffNow = isStaffRole(roleSelect.value);
          teamSelect.disabled = staffNow;
          if (staffNow) teamSelect.value = 'unassigned';
        };
      }

      const cancelBtn = charForm.querySelector('#tdi-char-cancel');
      if (cancelBtn) {
        cancelBtn.onclick = () => {
          castFormOpen = false;
          editingCharacterId = null;
          render();
        };
      }

      charForm.onsubmit = (e) => {
        e.preventDefault();
        const nameVal = charForm.querySelector('#tdi-char-name').value.trim();
        if (!nameVal) {
          showToast('Character name is required.');
          return;
        }
        const roleVal = charForm.querySelector('#tdi-char-role').value;
        const statusVal = charForm.querySelector('#tdi-char-status').value;
        const rawTeamVal = charForm.querySelector('#tdi-char-team').value;
        const bioVal = charForm.querySelector('#tdi-char-bio').value.trim();
        const staff = isStaffRole(roleVal);
        const finalTeam = staff ? 'staff' : rawTeamVal;

        if (editingCharacterId) {
          const target = state.characters.find((c) => c.id === editingCharacterId);
          if (target) {
            target.name = nameVal;
            target.role = roleVal;
            target.status = statusVal;
            target.team = finalTeam;
            target.blurb = bioVal;
            if (statusVal === 'Eliminated') target.locationId = 'boat_of_losers';
            else if (target.locationId === 'boat_of_losers') {
              target.locationId = finalTeam === 'gophers' ? 'gopher_cabin' : finalTeam === 'bass' ? 'bass_cabin' : 'main_lodge';
            }
          }
          castStatusMsg = `Updated "${nameVal}".`;
        } else {
          const id = `custom_${nameVal.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now().toString(36).slice(-4)}`;
          const startLoc = statusVal === 'Eliminated'
            ? 'boat_of_losers'
            : staff
              ? 'main_lodge'
              : finalTeam === 'gophers'
                ? 'gopher_cabin'
                : finalTeam === 'bass'
                  ? 'bass_cabin'
                  : 'main_lodge';
          state.characters.unshift({
            id,
            name: nameVal,
            role: roleVal,
            team: finalTeam,
            status: statusVal,
            blurb: bioVal,
            locationId: startLoc,
            isCustom: true
          });
          castStatusMsg = `Added "${nameVal}" (${roleVal}) to the cast.`;
        }

        castFormOpen = false;
        editingCharacterId = null;
        persistState(state);
        SoundFX.score();
        showToast(castStatusMsg);
      };
    }

    const assignBtn = drawer.querySelector('#tdi-assign-teams');
    if (assignBtn) {
      assignBtn.onclick = async () => {
        const activeCampers = shuffle(
          state.characters.filter((c) => c.role === 'Camper' && c.status === 'Active')
        );
        if (activeCampers.length < 2) {
          showToast('Scan or create at least 2 active campers first.');
          return;
        }
        const gopherNames = [];
        const bassNames = [];
        activeCampers.forEach((c, idx) => {
          if (idx % 2 === 0) {
            c.team = 'gophers';
            c.locationId = 'gopher_cabin';
            gopherNames.push(c.name);
          } else {
            c.team = 'bass';
            c.locationId = 'bass_cabin';
            bassNames.push(c.name);
          }
        });
        persistState(state);
        SoundFX.win();

        const chrisPrompt = `*Chris McLean steps up with a megaphone at the Dock of Shame:* "Alright campers, listen up! Time to split into teams!"\n- **Screaming Gophers:** ${gopherNames.join(', ')}\n- **Killer Bass:** ${bassNames.join(', ')}\n*Chris announces both rosters canonically and tells everyone to report to their cabins.*`;
        await sendActionToChat(chrisPrompt, { autoSend: true, role: 'system', triggerGenerate: true });
        showToast('Balanced teams assigned and announced by Chris McLean!');
      };
    }

    drawer.querySelectorAll('[data-cast-filter]').forEach((btn) => {
      btn.onclick = () => {
        state.castFilter = btn.dataset.castFilter;
        persistState(state);
        render();
      };
    });

    drawer.querySelectorAll('[data-set-role]').forEach((sel) => {
      sel.onchange = () => {
        const char = state.characters.find((c) => c.id === sel.dataset.setRole);
        if (!char) return;
        const nextRole = sel.value;
        char.role = nextRole;
        if (isStaffRole(nextRole)) {
          char.team = 'staff';
        } else if (char.team === 'staff') {
          char.team = 'unassigned';
        }
        persistState(state);
        SoundFX.click();
        render();
      };
    });

    drawer.querySelectorAll('[data-cycle-team]').forEach((btn) => {
      btn.onclick = () => {
        const char = state.characters.find((c) => c.id === btn.dataset.cycleTeam);
        if (!char) return;
        const order = ['unassigned', 'gophers', 'bass'];
        const next = order[(order.indexOf(char.team) + 1) % order.length];
        char.team = next;
        persistState(state);
        SoundFX.click();
        render();
      };
    });

    drawer.querySelectorAll('[data-toggle-status]').forEach((btn) => {
      btn.onclick = () => {
        const char = state.characters.find((c) => c.id === btn.dataset.toggleStatus);
        if (!char) return;
        char.status = char.status === 'Active' ? 'Eliminated' : 'Active';
        if (char.status === 'Eliminated') char.locationId = 'boat_of_losers';
        else char.locationId = char.team === 'gophers' ? 'gopher_cabin' : char.team === 'bass' ? 'bass_cabin' : 'main_lodge';
        persistState(state);
        SoundFX.click();
        render();
      };
    });

    drawer.querySelectorAll('[data-move-char]').forEach((btn) => {
      btn.onclick = () => {
        const char = state.characters.find((c) => c.id === btn.dataset.moveChar);
        if (!char) return;
        char.locationId = state.selectedLocationId;
        persistState(state);
        SoundFX.click();
        showToast(`Tracked ${char.name} at ${LOCATION_MAP[state.selectedLocationId]?.short || 'location'}.`);
      };
    });

    drawer.querySelectorAll('[data-edit-char]').forEach((btn) => {
      btn.onclick = () => {
        editingCharacterId = btn.dataset.editChar;
        castFormOpen = true;
        SoundFX.click();
        render();
        const form = drawer.querySelector('#tdi-char-form');
        if (form) form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
    });

    drawer.querySelectorAll('[data-delete-char]').forEach((btn) => {
      btn.onclick = () => {
        const char = state.characters.find((c) => c.id === btn.dataset.deleteChar);
        if (!char) return;
        state.characters = state.characters.filter((c) => c.id !== char.id);
        if (editingCharacterId === char.id) {
          editingCharacterId = null;
          castFormOpen = false;
        }
        castStatusMsg = `Removed "${char.name}".`;
        persistState(state);
        SoundFX.click();
        showToast(castStatusMsg);
      };
    });

    // Tab 3 listeners
    const switchTeamBtn = drawer.querySelector('#tdi-switch-team');
    if (switchTeamBtn) {
      switchTeamBtn.onclick = () => {
        state.userTeam = state.userTeam === 'gophers' ? 'bass' : 'gophers';
        persistState(state);
        SoundFX.click();
        showToast(`Switched your team to ${state.userTeam === 'gophers' ? 'Screaming Gophers' : 'Killer Bass'}.`);
      };
    }

    const elimBtn = drawer.querySelector('#tdi-open-elim');
    if (elimBtn) elimBtn.onclick = () => openEliminationModal();

    drawer.querySelectorAll('[data-score-team]').forEach((btn) => {
      btn.onclick = () => {
        const team = btn.dataset.scoreTeam;
        const delta = Number(btn.dataset.scoreDelta);
        state.scores[team] = Math.max(0, (state.scores[team] || 0) + delta);
        persistState(state);
        SoundFX.click();
        render();
      };
    });

    // Tab 4 listeners
    const randomChalBtn = drawer.querySelector('#tdi-start-random-challenge');
    if (randomChalBtn) randomChalBtn.onclick = () => launchMinigame(null);

    const backChalBtn = drawer.querySelector('#tdi-back-challenges');
    if (backChalBtn) {
      backChalBtn.onclick = () => {
        activeOutcome = null;
        render();
      };
    }

    const nudgeElimBtn = drawer.querySelector('#tdi-nudge-elim');
    if (nudgeElimBtn) {
      nudgeElimBtn.onclick = () => {
        activeOutcome = null;
        state.activeTab = 'team';
        persistState(state);
        render();
        openEliminationModal();
      };
    }

    drawer.querySelectorAll('[data-launch-game]').forEach((btn) => {
      btn.onclick = () => launchMinigame(btn.dataset.launchGame);
    });
  }

  // Subscribe to SillyTavern chat switches to reload per-chat metadata
  const ctx = getSTContext();
  if (ctx && ctx.eventSource && ctx.event_types && ctx.event_types.CHAT_CHANGED) {
    ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, () => {
      if (activeMinigameCleanup) {
        activeMinigameCleanup();
        activeMinigameCleanup = null;
      }
      state = loadStateFromContext();
      render();
    });
  }

  // Initial render
  render();

  activeController = {
    open: () => toggleDrawer(true),
    close: () => toggleDrawer(false),
    toggle: () => toggleDrawer(),
    setTab: (tab) => {
      setTab(tab);
      toggleDrawer(true);
    },
    handleCommand: handleSlashSubcommand,
    isMounted: () => document.body.contains(drawer),
    refresh: () => {
      state = loadStateFromContext();
      render();
    },
    destroy: () => {
      resetSubViews();
      if (leftBarRetryTimer) {
        window.clearInterval(leftBarRetryTimer);
        leftBarRetryTimer = null;
      }
      document.removeEventListener('click', handleDocumentOutsideClick);
      document.removeEventListener('keydown', handleEscapeKey);
      window.removeEventListener('resize', handleViewportResize);
      document.documentElement.classList.remove('tdi-scroll-lock');
      document.body.classList.remove('tdi-scroll-lock');
      const openBtn = document.getElementById('tdi-open-btn');
      if (openBtn) openBtn.remove();
      if (fab) {
        fab.removeEventListener('click', handleToggleButtonClick);
        fab.remove();
      }
      drawer.remove();
      if (window.__TDI_ACTIVE_CONTROLLER__ === activeController) {
        window.__TDI_ACTIVE_CONTROLLER__ = null;
      }
    }
  };

  window.__TDI_ACTIVE_CONTROLLER__ = activeController;

  // Register /tdi slash command inside its own try/catch so failures never block the UI/button
  try {
    Promise.resolve(registerTdiSlashCommand()).catch((err) => {
      console.warn('[TDI] Slash command registration skipped:', err);
    });
  } catch (err) {
    console.warn('[TDI] Slash command registration error:', err);
  }

  return activeController;
}

/* ==========================================================================
   10. SillyTavern Slash Command Registration (/tdi [tab|open|close|toggle])
   ========================================================================== */
let tdiSlashRegistered = false;

function dispatchTdiSlashCommand(_args, value) {
  let controller = window.__TDI_ACTIVE_CONTROLLER__;

  // Ensure the UI container exists in DOM even if it was removed or not yet mounted
  if (!controller || typeof controller.isMounted !== 'function' || !controller.isMounted()) {
    controller = initTdiExtension({ autoOpen: false });
  }

  return controller.handleCommand(value);
}

async function resolveSlashCommandApi() {
  const ctx = getSTContext();

  // 1) Check SillyTavern.getContext() directly
  if (ctx && ctx.SlashCommandParser && ctx.SlashCommand) {
    return {
      SlashCommandParser: ctx.SlashCommandParser,
      SlashCommand: ctx.SlashCommand,
      SlashCommandArgument: ctx.SlashCommandArgument || null,
      ARGUMENT_TYPE: ctx.ARGUMENT_TYPE || null
    };
  }

  // 2) Check global window bindings
  if (window.SlashCommandParser && window.SlashCommand) {
    return {
      SlashCommandParser: window.SlashCommandParser,
      SlashCommand: window.SlashCommand,
      SlashCommandArgument: window.SlashCommandArgument || null,
      ARGUMENT_TYPE: window.ARGUMENT_TYPE || null
    };
  }

  // 3) Dynamic ES import from SillyTavern's built-in slash-commands directory
  try {
    const parserPath = '../../../slash-commands/SlashCommandParser.js';
    const cmdPath = '../../../slash-commands/SlashCommand.js';
    const argPath = '../../../slash-commands/SlashCommandArgument.js';
    const [parserMod, cmdMod, argMod] = await Promise.all([
      import(parserPath),
      import(cmdPath),
      import(argPath).catch(() => ({}))
    ]);
    if (parserMod?.SlashCommandParser && cmdMod?.SlashCommand) {
      return {
        SlashCommandParser: parserMod.SlashCommandParser,
        SlashCommand: cmdMod.SlashCommand,
        SlashCommandArgument: argMod?.SlashCommandArgument || null,
        ARGUMENT_TYPE: argMod?.ARGUMENT_TYPE || null
      };
    }
  } catch {
    // Expected outside a real SillyTavern directory tree; safe fallback follows
  }

  return null;
}

export async function registerTdiSlashCommand() {
  if (tdiSlashRegistered) return true;

  try {
    const api = await resolveSlashCommandApi();
    if (api && typeof api.SlashCommandParser?.addCommandObject === 'function' && typeof api.SlashCommand?.fromProps === 'function') {
      const { SlashCommandParser, SlashCommand, SlashCommandArgument, ARGUMENT_TYPE } = api;
      const unnamedArgumentList = [];

      if (SlashCommandArgument && typeof SlashCommandArgument.fromProps === 'function') {
        unnamedArgumentList.push(
          SlashCommandArgument.fromProps({
            description: 'Optional subcommand: map, cast, team, challenges, open, close, or toggle',
            typeList: ARGUMENT_TYPE ? [ARGUMENT_TYPE.STRING] : ['string'],
            isRequired: false,
            enumList: ['toggle', 'open', 'close', 'map', 'cast', 'team', 'challenges']
          })
        );
      }

      SlashCommandParser.addCommandObject(
        SlashCommand.fromProps({
          name: 'tdi',
          aliases: ['wawanakwa'],
          callback: (namedArgs, value) => dispatchTdiSlashCommand(namedArgs, value),
          unnamedArgumentList,
          returns: 'status message confirming panel action',
          helpString:
            '<div>Open, toggle, or jump to a tab in the Total Drama Island (Camp Wawanakwa) panel.</div>' +
            '<div><strong>Examples:</strong></div>' +
            '<ul>' +
            '<li><code>/tdi</code> — toggle the panel</li>' +
            '<li><code>/tdi map</code> — open Camp Wawanakwa Map</li>' +
            '<li><code>/tdi cast</code> — open Cast &amp; Lorebook Scanner</li>' +
            '<li><code>/tdi team</code> — open Team Dashboard &amp; Elimination</li>' +
            '<li><code>/tdi challenges</code> — open Challenges &amp; Minigames</li>' +
            '<li><code>/tdi open</code> / <code>/tdi close</code> — show or hide the panel</li>' +
            '</ul>'
        })
      );

      tdiSlashRegistered = true;
      return true;
    }

    // Legacy SillyTavern fallback (registerSlashCommand)
    const ctx = getSTContext();
    if (ctx && typeof ctx.registerSlashCommand === 'function') {
      ctx.registerSlashCommand(
        'tdi',
        (namedArgs, value) => dispatchTdiSlashCommand(namedArgs, value),
        ['wawanakwa'],
        '<span class="monospace">(optional: map|cast|team|challenges|open|close|toggle)</span> — Toggle or open the Camp Wawanakwa panel.',
        true,
        true
      );
      tdiSlashRegistered = true;
      return true;
    }
  } catch (err) {
    console.warn('[TDI] Failed to register /tdi slash command:', err);
  }

  return false;
}

// Expose handle cleanly for host integration / debugging
window.TDIExtension = {
  initTdiExtension,
  registerTdiSlashCommand,
  runCommand: (arg = '') => dispatchTdiSlashCommand({}, arg),
  EXTENSION_NAME,
  LOCATIONS,
  MINIGAMES
};

// Auto-initialize automatically when loaded inside real SillyTavern
if (typeof window !== 'undefined' && !window.__TDI_SKIP_AUTO_INIT__) {
  const boot = () => {
    // Always mount UI and inject #tdi-open-btn FIRST so nothing blocks them
    initTdiExtension({ autoOpen: false });

    // Isolate /tdi slash command registration so import failures never break loading
    try {
      Promise.resolve(registerTdiSlashCommand()).catch((err) => {
        console.warn('[TDI] Slash command registration failed safely:', err);
      });
    } catch (err) {
      console.warn('[TDI] Slash command registration error caught safely:', err);
    }
  };
  if (typeof window.jQuery === 'function') {
    window.jQuery(boot);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}
