ServerEvents.recipes(event => {
  const singles = [
    { id: 'coal', ingredient: { item: 'minecraft:coal' } },
    { id: 'charcoal', ingredient: { item: 'minecraft:charcoal' } },
    { id: 'petroleum_coke', ingredient: { item: 'mekanismdieselgenerators:petroleum_coke' } },
    { id: 'coal_coke', ingredient: { item: 'tfmg:coal_coke' } },
    { id: 'coal_coke_dust', ingredient: { item: 'tfmg:coal_coke_dust' } },
    { id: 'coal_dust', ingredient: { tag: 'c:dusts/coal' } },
    { id: 'charcoal_dust', ingredient: { item: 'mekanism:dust_charcoal' } }
  ]

  singles.forEach(c => {
    event.custom({
      type: 'tfmg:vat',
      heat_level: 2,
      ingredients: [
        c.ingredient,
        {
          type: 'neoforge:single',
          amount: 1000,
          fluid: 'mekanismdieselgenerators:desalted_crude'
        }
      ],
      machines: ['tfmg:mixer'],   // requires mixer attachment
      min_size: 1,
      processing_time: 10,
      results: [
        { id: 'mekanismdieselgenerators:heavy_fuel', amount: 1000 },
        { id: 'mekanismdieselgenerators:sour_gas', amount: 200 }
      ]
    }).id(`kubejs:vat/heavy_fuel_${c.id}`)
  })

  const blocks = [
    { id: 'coal_block', ingredient: { item: 'minecraft:coal_block' } },
    { id: 'charcoal_block', ingredient: { item: 'mekanism:block_charcoal' } },
    { id: 'coal_coke_block', ingredient: { item: 'tfmg:coal_coke_block' } }
  ]

  blocks.forEach(c => {
    event.custom({
      type: 'tfmg:vat',
      heat_level: 2,
      ingredients: [
        c.ingredient,
        {
          type: 'neoforge:single',
          amount: 9000,
          fluid: 'mekanismdieselgenerators:desalted_crude'
        }
      ],
      machines: ['tfmg:mixer'],   // requires mixer attachment
      min_size: 1,
      processing_time: 40,
      results: [
        { id: 'mekanismdieselgenerators:heavy_fuel', amount: 9000 },
        { id: 'mekanismdieselgenerators:sour_gas', amount: 1800 }
      ]
    }).id(`kubejs:vat/heavy_fuel_${c.id}`)
  })
})
