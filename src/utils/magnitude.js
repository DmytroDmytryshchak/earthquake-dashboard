export const CATEGORIES = ['Minor', 'Light', 'Moderate', 'Strong']

export function getCategory(mag) {
    if (mag < 3) return 'Minor'
    if (mag < 5) return 'Light'
    if (mag < 6) return 'Moderate'
    return 'Strong'
}