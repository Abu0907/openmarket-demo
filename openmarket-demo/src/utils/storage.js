export const setCurrentUser = (user) => {
  localStorage.setItem('openmarket_current', JSON.stringify(user))
}

export const getCurrentUser = ()=>{
  return JSON.parse(localStorage.getItem('openmarket_current') || 'null')
}

export const clearCurrentUser = ()=>{
  localStorage.removeItem('openmarket_current')
}
