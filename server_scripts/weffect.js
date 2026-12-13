// kubejs/server_scripts/waterbound.js

const wb = {} // uuid -> { out: number, dmg: number }

PlayerEvents.tick(event => {
  const player = event.player
  if (!player) return

  const id = String(player.uuid)

  // Effect not active
  if (!player.hasEffect('kubejs:waterbound')) {
    if (wb[id]) delete wb[id]
    return
  }

  if (!wb[id]) {
    wb[id] = { out: 0, dmg: 0 }
  }

  const data = wb[id]

  // In water: reset
  if (player.isInWater()) {
    data.out = 0
    data.dmg = 0
    return
  }

  // Out of water: grace period (300 ticks = 15s)
  if (data.out < 300) {
    data.out += 1
    return
  }

  // After grace: damage 1 heart / second
  data.dmg += 1
  if (data.dmg >= 20) {
    data.dmg = 0
    player.attack('minecraft:drown', 2)
  }
})

PlayerEvents.loggedOut(event => {
  const id = String(event.player.uuid)
  if (wb[id]) delete wb[id]
})
