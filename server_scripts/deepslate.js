ServerEvents.recipes(event => {
  const stones = [
    'minecraft:stone',
    'minecraft:cobblestone',
    'minecraft:smooth_stone',
    'minecraft:stone_bricks'
  ]

  stones.forEach(stone => {
    event.custom({
      type: 'create:mixing',
      ingredients: [
        {
          type: 'neoforge:single',
          amount: 250,
          fluid: 'minecraft:lava'
        },
        {
          item: stone
        }
      ],
      results: [
        {
          id: 'minecraft:deepslate'
        }
      ]
    })
  })
})
