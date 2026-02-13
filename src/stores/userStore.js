
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const userUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      setUser: (user)=> set({ user }),
      setToken: (token)=> set({ token }),
    }),
    {
      name: "user-store"
    }
  )
)

export default userUserStore