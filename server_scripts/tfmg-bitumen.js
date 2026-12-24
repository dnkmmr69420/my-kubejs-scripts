ServerEvents.recipes(event => {
  event.custom({
    type: 'create:compacting',
    heat_requirement: 'heated',
    ingredients: [
      {
        type: 'neoforge:single',
        amount: 1000,
        fluid: 'mekanismdieselgenerators:vacuum_residue'
      }
    ],
    results: [
      {
        id: 'tfmg:bitumen'
      }
    ]
  })
})
