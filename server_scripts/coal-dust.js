ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:crushing',
        input: {
            item: 'mekanismdieselgenerators:petroleum_coke'
        },
        output: {
            id: 'mekanism:dust_coal'
        }
    })
})
