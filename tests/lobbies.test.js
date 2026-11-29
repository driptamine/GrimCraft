import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { LOBBIES, capacityLabel, isFull, hasPlayers, createLobby, randomLobbyTeam } from '../src/net/lobbies.js';

describe('lobby browser data', () => {
  it('lists the remaining example lobbies in order', () => {
    assert.deepEqual(
      LOBBIES.map((lobby) => lobby.name),
      ['Henry Cavill', 'Doom Spiral', 'Burial Grounds'],
    );
  });

  it('matches the requested server rows', () => {
    const byName = (name) => LOBBIES.find((lobby) => lobby.name === name);
    assert.equal(byName('Henry Cavill').map, 'Mortalis');
    assert.equal(capacityLabel(byName('Henry Cavill')), '5/6');
    assert.equal(capacityLabel(byName('Doom Spiral')), '3/4');
    assert.equal(capacityLabel(byName('Burial Grounds')), '8/8');
  });

  it('keeps player counts within capacity', () => {
    for (const lobby of LOBBIES) {
      assert.ok(lobby.current <= lobby.total, `${lobby.name} fits capacity`);
      assert.equal(isFull(lobby), lobby.current >= lobby.total);
    }
    assert.ok(isFull(LOBBIES[2]));
    assert.ok(!isFull(LOBBIES[0]));
  });

  it('assigns local random teams to the side with fewer players', () => {
    const lobby = createLobby({teamMode: 'random'});
    assert.equal(lobby.team_mode, 'random');
    assert.ok(hasPlayers(lobby));
    assert.ok([1, 2].includes(lobby.players[0].team));
    assert.notEqual(randomLobbyTeam(lobby.players), lobby.players[0].team);
  });

  it('createLobby builds a hosted lobby with sane fallbacks', () => {
    assert.deepEqual(createLobby({ name: 'Evening ', map: 'Alvarus', total: '4' }), {
      name: 'Evening',
      map: 'Alvarus',
      current: 1,
      total: 4,
      players: [{ username: 'HOST', faction: '—', team: 1, ping: 0 }],
    });
    const fallback = createLobby({ name: '   ', map: '', total: 'bogus' });
    assert.equal(fallback.name, 'My Game');
    assert.equal(fallback.map, 'Arena');
    assert.equal(fallback.total, 6);
    assert.equal(capacityLabel(fallback), '1/6');
  });
});
