// Static lobby browser data (wireframe): server list + per-server player slots.
// Shaped like a future server response so a backend can replace LOBBIES
// without touching the UI. No imports.

export interface LobbyPlayer {
  username: string;
  faction: string;
  team: number;
  ping: number;
  player_id?: number;
  controller?: 'human' | 'computer';
  difficulty?: 'easy' | 'standard' | 'advanced' | 'hard';
}

export const TEAM_MODES = {
  player_set: 'Player Set Teams',
  random: 'Random Teams',
} as const;

export type TeamMode = keyof typeof TEAM_MODES;

export interface Lobby {
  team_mode?: TeamMode;
  balanceMod?: import('../balance/model.js').BalanceMod;
  balanceHash?: string;
  id?: string;
  host_id?: number;
  started?: boolean;
  name: string;
  map: string | null;
  current: number;
  total: number;
  players: LobbyPlayer[];
  slots?: Array<LobbyPlayer | null>;
}

export const LOBBIES: Lobby[] = [
  { name: 'Henry Cavill', map: 'Mortalis', current: 5, total: 6, players: [] },
  { name: 'Doom Spiral', map: null, current: 3, total: 4, players: [] },
  { name: 'Burial Grounds', map: null, current: 8, total: 8, players: [] },
];

export function capacityLabel(lobby: { current: number; total: number }): string {
  return `${lobby.current}/${lobby.total}`;
}

export function isFull(lobby: { current: number; total: number }): boolean {
  return lobby.current >= lobby.total;
}

export function hasPlayers(lobby: { players?: unknown }): boolean {
  return Array.isArray(lobby.players) && lobby.players.length > 0;
}

export function createLobby({ name, map, total, teamMode }: { name?: unknown; map?: unknown; total?: unknown; teamMode?: TeamMode } = {}): Lobby {
  const capacity = Number(total);
  return {
    name: String(name || '').trim() || 'My Game',
    map: String(map || '').trim() || 'Arena',
    current: 1,
    ...(teamMode ? { team_mode: teamMode } : {}),
    total: Number.isFinite(capacity) && capacity > 0 ? Math.floor(capacity) : 6,
    players: [{ username: 'HOST', faction: '—', team: teamMode === 'random' ? randomLobbyTeam([]) : 1, ping: 0 }],
  };
}

export function randomLobbyTeam(players: Array<LobbyPlayer | null>): number {
  const blue = players.filter(player => player?.team === 1).length;
  const red = players.filter(player => player?.team === 2).length;
  if (blue === red) return Math.random() < 0.5 ? 1 : 2;
  return blue < red ? 1 : 2;
}

// Slot indices stay stable when a middle slot is opened or closed.
export function lobbySlots(lobby: Lobby): Array<LobbyPlayer | null> {
  return Array.from({ length: lobby.total }, (_, i) => lobby.slots ? lobby.slots[i] || null : lobby.players[i] || null);
}

export function setLobbySlot(lobby: Lobby, index: number, player: LobbyPlayer | null): void {
  if (index < 0 || index >= lobby.total) throw new RangeError('Invalid lobby slot');
  lobby.slots = lobbySlots(lobby);
  lobby.slots[index] = player;
  lobby.players = lobby.slots.filter((p): p is LobbyPlayer => !!p);
  lobby.current = lobby.players.length;
}
