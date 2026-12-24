ServerEvents.recipes(event => {
  const catalysts = [
    { id: 'sulfur', ingredient: { tag: 'c:dusts/sulfur' } },
    { id: 'coal_dust', ingredient: { tag: 'c:dusts/coal' } },
    { id: 'charcoal_dust', ingredient: { item: 'mekanism:dust_charcoal' } },
    { id: 'redstone', ingredient: { item: 'minecraft:redstone' } }
  ]

  catalysts.forEach(c => {
    event.custom({
      type: 'tfmg:vat',
      heat_level: 2,
      ingredients: [
        c.ingredient,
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
    }).id(`kubejs:vat/hdpe_${c.id}`)
  })
})
