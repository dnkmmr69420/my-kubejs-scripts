ServerEvents.tags('fluid', event => {
  // --------------------------------------------------
  // #tfmg:flammable
  // Anything burnable from Mekanism Diesel Generators
  // --------------------------------------------------
  const flammable = [
    // Gases / light ends
    'mekanismdieselgenerators:refinery_gas',
    'mekanismdieselgenerators:methane',
    'mekanismdieselgenerators:propane',
    'mekanismdieselgenerators:butane',
    'mekanismdieselgenerators:sour_gas',
    'mekanism:ethene',
    'mekanism:hydrogen',
    'mekanismdieselgenerators:hydrogen',
    'mekanismdieselgenerators:compressed_hydrogen',

    // Light / mid fuels
    'mekanismdieselgenerators:naphtha',
    'mekanismdieselgenerators:kerosene',
    'mekanismdieselgenerators:jet_fuel',
    'mekanismdieselgenerators:gas_oil',
    'mekanismdieselgenerators:diesel',
    'mekanismdieselgenerators:heavy_fuel',

    // Heavier / residual still combustible
    'mekanismdieselgenerators:vacuum_gas_oil',
    'mekanismdieselgenerators:atmospheric_residue',
    'mekanismdieselgenerators:vacuum_residue',
    'mekanismdieselgenerators:hot_crude',
    'mekanismdieselgenerators:desalted_crude',
    'mekanismdieselgenerators:engine_oil'

  ]

  flammable.forEach(id => event.add('tfmg:flammable', id))

  // --------------------------------------------------
  // #tfmg:firebox_fuel
  // Gases + lighter fuels (gas oil and lighter)
  // --------------------------------------------------
  const firebox = [
    'mekanismdieselgenerators:refinery_gas',
    'mekanismdieselgenerators:methane',
    'mekanismdieselgenerators:propane',
    'mekanismdieselgenerators:butane',
    'mekanismdieselgenerators:sour_gas',
    'mekanism:ethene',
    'mekanism:hydrogen',

    'mekanismdieselgenerators:naphtha',
    'mekanismdieselgenerators:kerosene',
    'mekanismdieselgenerators:jet_fuel',
    'mekanismdieselgenerators:gas_oil',
    'mekanismdieselgenerators:diesel' // remove if you want strictly gas oil and lighter only
  ]

  firebox.forEach(id => event.add('tfmg:firebox_fuel', id))
})
