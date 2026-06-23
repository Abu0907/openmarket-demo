import { getUsers, saveUsers } from '../data/sampleData'
import { setCurrentUser, clearCurrentUser, getCurrentUser } from './storage'

export function register({name, email, password}){
  const users = getUsers()
  if(users.find(u=>u.email===email)){
    throw new Error('Email already in use')
  }
  const user = { id: Math.random().toString(36).slice(2,9), name, email, password, role: 'user' }
  users.push(user)
  saveUsers(users)
  setCurrentUser({id: user.id, name: user.name, email: user.email, role: user.role})
  return user
}

export function login({email, password}){
  const users = getUsers()
  const user = users.find(u=>u.email===email && u.password===password)
  if(!user) throw new Error('Invalid credentials')
  setCurrentUser({id: user.id, name: user.name, email: user.email, role: user.role})
  return user
}

export function logout(){
  clearCurrentUser()
}

export { getCurrentUser }
