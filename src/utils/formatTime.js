export function formatTime(timestamp) {
    return new Date(timestamp).toLocaleString('uk-UA', {
        dateStyle: 'short',
        timeStyle: 'short',
    })
}