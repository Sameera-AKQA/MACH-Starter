export const isLoading = (status: string): boolean => status === 'loading'
export const isSearching = (status: string): boolean => isLoading(status) || status === 'stalled'
