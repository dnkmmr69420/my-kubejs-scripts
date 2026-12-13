StartupEvents.registry('potion', event => {
  event.create('waterbound')
    .effect('kubejs:waterbound', 3600, 0)
})
