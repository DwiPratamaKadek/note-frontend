export const LEVEL_MAP = {
    HIGH : 1,
    MEDIUM : 2,
    EASY : 3
}

export const REVERSE_LEVEL_MAP = Object.fromEntries(
    Object.entries(LEVEL_MAP).map(([key, value]) => [value, key])
)