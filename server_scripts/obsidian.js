ServerEvents.recipes(event => {
  event.custom({
    type: 'create:mixing',
    ingredients: [
      {
        type: 'neoforge:single',
        amount: 1000, // 1 bucket lava
        fluid: 'minecraft:lava'
      },
      {
        type: 'neoforge:single',
        amount: 1000, // 1 bucket water
        fluid: 'minecraft:water'
      }
    ],
    results: [
      {
        id: 'minecraft:obsidian'
      }
    ]
  })
})
