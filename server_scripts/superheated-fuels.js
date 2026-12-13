ServerEvents.recipes(event => {
  const fuels = [
    'mekanismdieselgenerators:kerosene',
    'mekanismdieselgenerators:jet_fuel'
  ]

  fuels.forEach(fluid => {
    event.custom({
      type: 'createaddition:liquid_burning',
      burn_time: 24000,          // 1000 mB lasts 20 minutes (adjust as you like)
      superheated: true,         // this makes it superheated / seething
      ingredients: [
        {
          type: 'neoforge:single',
          amount: 1000,
          fluid: fluid
        }
      ],
      results: []
    })
  })
})
