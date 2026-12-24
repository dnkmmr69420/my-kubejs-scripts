ServerEvents.recipes(event => {
  event.custom({
    type: 'tfmg:vat',
    heat_level: 2,
    ingredients: [
      { tag: 'c:dusts/sulfur' },
      {
        type: 'neoforge:single',
        amount: 250,
        fluid: 'mekanismdieselgenerators:vacuum_residue'
      }
    ],
    machines: ['tfmg:mixer'],
    min_size: 1,
    processing_time: 40,
    results: [{ id: 'tfmg:rubber_sheet' }]
  }).id('kubejs:vat/rubber_vacuum_residue')
})
