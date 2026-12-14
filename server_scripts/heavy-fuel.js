ServerEvents.recipes(event => {
  const fluids = [
    'mekanismdieselgenerators:gas_oil',
    'mekanismdieselgenerators:vacuum_gas_oil',
    'mekanismdieselgenerators:desalted_crude'
  ]

  // Single items → 1000 mB in / 1000 mB out
  const singleItems = [
    'minecraft:coal',
    'minecraft:charcoal',
    'mekanism:dust_coal',
    'mekanism:dust_charcoal',          // confirm in JEI
    'enderio:powdered_coal',
    'mekanismdieselgenerators:petroleum_coke'
  ]

  // Blocks that count as 9 → 9000 mB in / 9000 mB out
  const blockItems = [
    'minecraft:coal_block',
    'mekanism:block_charcoal'           // confirm in JEI (usually block_charcoal)
  ]

  // --- Single item recipes ---
  fluids.forEach(fluid => {
    singleItems.forEach(item => {
      event.custom({
        type: 'create:mixing',
        heat_requirement: 'heated',
        ingredients: [
          {
            type: 'neoforge:single',
            amount: 1000,
            fluid: fluid
          },
          {
            item: item
          }
        ],
        results: [
          {
            amount: 1000,
            id: 'mekanismdieselgenerators:heavy_fuel'
          }
        ]
      })
    })
  })

  // --- Block recipes (×9) ---
  fluids.forEach(fluid => {
    blockItems.forEach(item => {
      event.custom({
        type: 'create:mixing',
        heat_requirement: 'heated',
        ingredients: [
          {
            type: 'neoforge:single',
            amount: 9000,
            fluid: fluid
          },
          {
            item: item
          }
        ],
        results: [
          {
            amount: 9000,
            id: 'mekanismdieselgenerators:heavy_fuel'
          }
        ]
      })
    })
  })
})
