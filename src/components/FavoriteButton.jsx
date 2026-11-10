function FavoriteButton({ isFavorite, onToggle, withLabel = false }) {
    return (
        <button type="button" onClick={onToggle}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            className={`rounded-lg px-2 py-1 text-lg leading-none hover:bg-slate-100 ${
                isFavorite ? 'text-amber-500' : 'text-slate-400'
            }`}
        >
            {isFavorite ? '★' : '☆'}
            {withLabel && (
                <span className="ml-2 text-sm">
          {isFavorite ? 'In favorites' : 'Add to favorites'}
        </span>
            )}
        </button>
    )
}

export default FavoriteButton