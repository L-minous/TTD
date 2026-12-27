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
    toggleDrawer(true);
    return `Camp Wawanakwa panel opened (${state.activeTab || 'map'} tab).`;
  }
  if (token === 'close' || token === 'hide') {
    toggleDrawer(false);
    return 'Camp Wawanakwa panel closed.';
  }
  if (TAB_ALIASES[token]) {
    const targetTab = TAB_ALIASES[token];
    setTab(targetTab);
    toggleDrawer(true);
    return `Camp Wawanakwa opened to ${targetTab} tab.`;
  }
  const usage = 'Usage: /tdi [map|cast|team|challenges|open|close|toggle]';
  toggleDrawer(true);
  showToast(usage);
  return usage;
};

let tdiSlashRegistered = false;

function dispatchTdiSlashCommand(_args, value) {
  let controller = window.__TDI_ACTIVE_CONTROLLER__;
  if (!controller || typeof controller.isMounted !== 'function' || !controller.isMounted()) {
    controller = initTdiExtension({ autoOpen: false });
  }
  return controller.handleCommand(value);
}

async function resolveSlashCommandApi() {
  const ctx = getSTContext();
  if (ctx && ctx.SlashCommandParser && ctx.SlashCommand) {
    return {
      SlashCommandParser: ctx.SlashCommandParser,
      SlashCommand: ctx.SlashCommand,
      SlashCommandArgument: ctx.SlashCommandArgument || null,
      ARGUMENT_TYPE: ctx.ARGUMENT_TYPE || null
    };
  }
  if (window.SlashCommandParser && window.SlashCommand) {
    return {
      SlashCommandParser: window.SlashCommandParser,
      SlashCommand: window.SlashCommand,
      SlashCommandArgument: window.SlashCommandArgument || null,
      ARGUMENT_TYPE: window.ARGUMENT_TYPE || null
    };
  }
  try {
    const [parserMod, cmdMod, argMod] = await Promise.all([
      import('../../../slash-commands/SlashCommandParser.js'),
      import('../../../slash-commands/SlashCommand.js'),
      import('../../../slash-commands/SlashCommandArgument.js').catch(() => ({}))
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
    // Safe fallback outside a SillyTavern directory tree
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
          helpString: 'Open, toggle, or jump to a tab in the Total Drama Island (Camp Wawanakwa) panel.'
        })
      );
      tdiSlashRegistered = true;
      return true;
    }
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
