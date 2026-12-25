ServerEvents.recipes(event => {
  // Vacuum gas oil + sulfur → engine oil + small oil sludge byproduct
  event.custom({
    type: 'tfmg:vat',
    heat_level: 2,
    ingredients: [
      { tag: 'c:dusts/sulfur' },
      {
        type: 'neoforge:single',
        amount: 1000,
        fluid: 'mekanismdieselgenerators:vacuum_gas_oil'
      }
    ],
    machines: ['tfmg:mixer'],
    min_size: 1,
    processing_time: 40,
    results: [
      { id: 'mekanismdieselgenerators:engine_oil', amount: 900 },
      { id: 'mekanismdieselgenerators:oil_sludge', amount: 100 } // confirm ID in JEI (may be oily_sludge)
    ]
  }).id('kubejs:vat/engine_oil_from_vgo')
})

