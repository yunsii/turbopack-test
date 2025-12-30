import React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
}

export function Button(props: ButtonProps) {
  const { children, ...rest } = props
  return <button type='button' {...rest}>{children}</button>
}


