ServerEvents.recipes(event => {
    const items = [
        'mekanismdieselgenerators:sulfur',
        'mekanismdieselgenerators:sulfur_granules',
        'mekanism:dust_sulfur',
        'mekanism:dust_coal',
        'enderio:powdered_coal',
        'minecraft:redstone'
    ]

    items.forEach(item => {
        event.custom({
            type: 'create:mixing',
            heat_requirement: 'heated',
            ingredients: [
                {
                    type: 'neoforge:single',
                    amount: 200,
                    fluid: 'mekanismdieselgenerators:naphtha'
                },
                {
                    item: item
                }
            ],
            results: [
                {
                    id: 'mekanism:hdpe_pellet'               // Guaranteed
                },
                {
                    id: 'mekanismdieselgenerators:oily_sludge',
                    chance: 0.33                             // 33% chance
                }
            ]
        })
    })
})
