const FRACTION_ELIGIBLE_UNITS = new Set([
    'kilogram', 'liter', 'tablespoon', 'teaspoon', 'cup', 'piece', 'medium', 
    'large', 'small', 'clove', 'handful'
])


const WHOLE_NUMBER_UNITS = new Set(['gram', 'milligram', 'milliliter'])


const COMMON_FRACTIONS = [
  { value: 1 / 8, label: '⅛' },
  { value: 1 / 4, label: '¼' },
  { value: 1 / 3, label: '⅓' },
  { value: 3 / 8, label: '⅜' },
  { value: 1 / 2, label: '½' },
  { value: 5 / 8, label: '⅝' },
  { value: 2 / 3, label: '⅔' },
  { value: 3 / 4, label: '¾' },
  { value: 7 / 8, label: '⅞' },
]

function nearestFraction(decimalPart){
    if(decimalPart < 0.05) return null
    let closest = COMMON_FRACTIONS[0]
    let smalestDiff = Math.abs(decimalPart - closest.value)
    for(const frac of COMMON_FRACTIONS){
        const diff = Math.abs(decimalPart - frac.value)
        if(diff < smalestDiff){
            smalestDiff = diff
            closest = frac
        }
    }

    if(closest.value >= 0.95) return null
    return closest.label
}



export function formatQuantity(value, unitName){
    const num = Number(value)
    if(!Number.isFinite(num)) return value
    
    const normalizedUnit = (unitName || '').toLowerCase()

    if(WHOLE_NUMBER_UNITS.has(normalizedUnit)){
        return Math.round(num).toString()
    }

    if(!FRACTION_ELIGIBLE_UNITS.has(normalizedUnit)){
        return Number.isInteger(num) ? num.toString() : num.toFixed(1)
    }
    const whole = Math.floor(num)
    const decimalPart = num - whole

    const fractionLabel = nearestFraction(decimalPart)

    if(!fractionLabel){
        const rounded = Math.round(num)
        return rounded.toString()
    }
    return whole > 0 ? `${whole} ${fractionLabel}` : fractionLabel
}