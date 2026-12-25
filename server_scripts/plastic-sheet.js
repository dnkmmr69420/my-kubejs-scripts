ServerEvents.recipes(event => {
  event.shaped('tfmg:plastic_sheet', [
    'HH',
    'HH'
  ], {
    H: 'mekanism:hdpe_pellet'
  }).id('kubejs:plastic_sheet_from_hdpe')
})
