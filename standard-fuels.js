ServerEvents.recipes(event => {
  event.custom({
    type: 'createaddition:liquid_burning',
    burn_time: 24000,          // 1000 mB = ~13 minutes (adjust as you like)
    superheated: false,        // normal heated only
    ingredients: [
      {
        type: 'neoforge:single',
        amount: 1000,
        fluid: 'mekanismdieselgenerators:gas_oil'
      }
    ],
    results: []
  })
})
