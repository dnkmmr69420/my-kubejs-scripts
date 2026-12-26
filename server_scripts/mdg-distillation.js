ServerEvents.recipes(event => {
  // ============================================
  // 1. Standard / Atmospheric column (5 outputs)
  // Bottom → Top
  // ============================================
  event.recipes.tfmg.distillation(
    Fluid.of('mekanismdieselgenerators:desalted_crude', 1000),
    [
      Fluid.of('mekanismdieselgenerators:atmospheric_residue', 450), // bottom
      Fluid.of('mekanismdieselgenerators:gas_oil', 220),
      Fluid.of('mekanismdieselgenerators:kerosene', 180),
      Fluid.of('mekanismdieselgenerators:naphtha', 150),
      Fluid.of('mekanismdieselgenerators:refinery_gas', 500)         // top (increased)
    ]
  )

  // ============================================
  // 2. Gas column (4 outputs) - unchanged
  // Bottom → Top: butane, propane, ethene, methane
  // ============================================
  event.recipes.tfmg.distillation(
    Fluid.of('mekanismdieselgenerators:refinery_gas', 1000),
    [
      Fluid.of('mekanismdieselgenerators:butane', 150),
      Fluid.of('mekanismdieselgenerators:propane', 250),
      Fluid.of('mekanism:ethene', 200),
      Fluid.of('mekanismdieselgenerators:methane', 400)
    ]
  )

  // ============================================
  // 3. Vacuum column (4 outputs now)
  // Bottom → Top: vacuum_residue, heavy_fuel, vacuum_gas_oil, sour_gas
  // ============================================
  event.recipes.tfmg.distillation(
    Fluid.of('mekanismdieselgenerators:atmospheric_residue', 1000),
    [
      Fluid.of('mekanismdieselgenerators:vacuum_residue', 150), // bottom
      Fluid.of('mekanismdieselgenerators:heavy_fuel', 450),
      Fluid.of('mekanismdieselgenerators:vacuum_gas_oil', 350),
      Fluid.of('mekanismdieselgenerators:sour_gas', 500)        // top-ish / light byproduct
    ]
  )
})
