# Local activity in the three environments

`game3d/src/environment-life.js` animates scenery after PLAY. It does not import
players, request textures, write gameplay state, add collisions or create a
second renderer. `environment-biomes.js` owns the pack and supplies its existing
boats and six birds. Physical sectors and the three artistic environments remain
separate concepts.

```js
const life = createEnvironmentLife({
  environmentId, group, boats: animation.boats, birds: flock, route, seaY: SEA_Y,
});
water.material.uniforms.uBoatTrails.value = life.boatTrails;
// flock exposes mesh: InstancedMesh(6), vectors: Vector3[6], optional update.
// Remove the separate boat/flock updates to avoid double animation.
life.update(time, context, coastInteractionEvents);
// Before disposing the owning pack:
life.dispose();
kit.dispose();
```

`route` contains finite `startX/endX` (and may contain `startIndex/endIndex`).
All positions are world metres in the unchanged identity parent. `context`
provides `mode`, `wind`, and optionally the actual `velocity`. Events are the
read-only output of `createCoastInteractions`: `{id,type,time,active,position}`
for real `release`, `catch`, `low`, and `water` changes. Event IDs/times/types
are deduplicated in a 32-entry window. Only eight recent events are retained.
A paused/menu update neither advances scenery nor consumes events. A backwards
run clock clears transient responses so an old splash does not repeat on RETRY.

The authored moments use the existing environment, rather than a new HUD:

- **Marina:** gulls rest on real moored decks, unfold and lift after nearby
  activity; two small sailers navigate behind the clear lane and steer away
  from a low pass or splash; occasional catches reveal a single silver leap.
- **Airshow:** six birds use higher, slower gorge loops and a rising thermal
  after selected catches; nearby low passes lift the nearest pair; two staggered
  fish breach the water instead of remaining invisible under the opaque ocean.
- **Regatta:** two small sailers navigate a wider loop and make a coordinated
  turn on every third real catch; nearby birds bank away; less frequent catches
  reveal three staggered flying-fish leaps. The large fan-sail landmark remains
  moored.

Boat positions never enter the fall corridor: moving centres stay at Z≤−12,
with all supplied anchors expected at Z≤−11. Main/moored hulls keep their X/Z.
Gentle heave, roll and actual wind affect their poses. The stable pair of
`boatTrails` vectors follows actual moving hull positions/headings and feeds the
existing ocean wake shader, adding no wake mesh. Birds keep their existing
instance batch; per-instance shader attributes animate wingbeats/glides and
fold wings along the body on the deck. Their matrices and exposed vectors agree.

The only added draw batches are three pooled fish and nine pooled short spray
droplets, hidden outside their brief event-driven arcs. There are no closed white
ripple loops, unbounded particle emitters or repeated hero factories. Owned
resources are two geometries/two materials; borrowed bird geometry, material,
boats and textures remain owned by the pack. Disposal restores the bird shader
hook and removes only the added batches.

`inspect()` reports actual boat transforms/velocities, bird vectors, fish/spray
instance positions, retained real events, signature state and pool capacities.
It is an audit surface; these counters do not certify visual composition.

Run the scoped, non-GL checks with:

```sh
node --test game3d/test/environment-life.mjs
```

Eight CPU tests cover deterministic replay, actual boat travel and wake
attachment, safe lanes and moored anchors, actual event responses, fish above
the opaque water, transformed deck perches, pause/menu, recovery and clock reset,
resource plateaus over 2,400 updates, and borrowed-resource disposal. Native
phone framing, shader compilation and legibility remain separate visual gates
on the integrated immutable build.
