StartupEvents.registry('creative_mode_tab', event => {
  event.create('villager_workstations')
    .icon(() => 'minecraft:emerald')
    .displayName('Villager Workstations')
    .content(() => [
      'minecraft:composter',
      'minecraft:barrel',
      'minecraft:loom',
      'minecraft:smoker',
      'minecraft:blast_furnace',
      'minecraft:cartography_table',
      'minecraft:brewing_stand',
      'minecraft:fletching_table',
      'minecraft:cauldron',
      'minecraft:lectern',
      'minecraft:stonecutter',
      'minecraft:smithing_table',
      'minecraft:grindstone',
      'morevillagers:purpur_altar',
      'morevillagers:blueprint_table',
      'minecraft:decorated_pot',
      'morevillagers:gardening_table',
      'morevillagers:hunting_post',
      'morevillagers:chiller',
      'morevillagers:mining_bench',
      'morevillagers:decayed_workbench',
      'morevillagers:oceanography_table',
      'morevillagers:woodworking_table',
      'mekanismdieselgenerators:mechanic_workbench',
      'mekanismdieselgenerators:control_desk',
      'vampirism:altar_cleansing'
    ])
})
