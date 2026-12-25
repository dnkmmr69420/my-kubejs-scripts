ServerEvents.recipes(event => {
  // Ethene only → HDPE pellet (heated + mixer)
  event.custom({
    type: 'tfmg:vat',
    heat_level: 2,
    ingredients: [
      {
        type: 'neoforge:single',
        amount: 250,
        fluid: 'mekanism:ethene'
      }
    ],
    machines: ['tfmg:mixer'],
    min_size: 1,
    processing_time: 40,
    results: [{ id: 'mekanism:hdpe_pellet' }]
  }).id('kubejs:vat/hdpe_from_ethene')
})
