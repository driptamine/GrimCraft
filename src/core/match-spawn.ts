import * as THREE from 'three';
import { createBuildingEntity, createBuilderEntity } from '../entities/entities.js';
import type { LocalMatchSeat } from './local-match.js';
export function spawnMatchSeat(world: any, seat: LocalMatchSeat, position: {
    x: number;
    z: number;
}): void {
    world.defaultOwner = seat.owner ?? seat.slot + 1;
    const controlled = (id: number) => { if (seat.computer) world.add(id, 'computer', { slot: seat.slot }); return id; };
    const { x, z } = position;
    controlled(createBuildingEntity(world, 'hq', new THREE.Vector3(x, 0, z), seat.team, seat.faction, { completed: true }));
    controlled(createBuilderEntity(world, x + (x > 0 ? -10 : 10), z, seat.team, seat.faction));
    world.defaultOwner = null;
}
