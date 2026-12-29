'use client'
import { createContext, useContext } from 'react'
export const SiteReady = createContext(false)
export const useSiteReady = () => useContext(SiteReady)
