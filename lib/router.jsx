'use client'
/* Next.js router + purana curtain transition: Shell `setNavigator` se apna handler lagata hai */
import { forwardRef } from 'react'
import NextLink from 'next/link'

let nav = null
export const setNavigator = (fn) => { nav = fn }
export const navigate = (to) => nav?.(to)

export const Link = forwardRef(function Link({ to, children, onClick, ...rest }, ref) {
  const click = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <NextLink href={to} onClick={click} ref={ref} {...rest}>{children}</NextLink>
})
