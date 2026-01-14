'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SignInButton, useUser } from '@clerk/nextjs'
import { ModeToggle } from './mode-toggle'

const menuItems = [
  {
    label: 'Home',
    href: '/'
  },
  {
    label: 'Pricing',
    href: '/pricing'
  },
  {
    label: 'About',
    href: '/about'
  },
  {
    label: 'Contact',
    href: '/contact'
  }
]

export default function Header() {

  const { user }=useUser();

  return (
    <div className='flex items-center justify-between pl-5 pr-5 py-4 border-b border-border bg-background'>
      <div className='flex items-center gap-2'>
        <Image src="/logo.svg" alt="logo" width={30} height={30} />
        <h2 className='text-2xl font-bold text-foreground'>AI Trip Planner</h2>
      </div>

      <div className='flex items-center gap-2'>
        {menuItems.map((item, index) => (
          <Link href={item.href} key={item.label}>
            <h2 className='text-sm font-medium hover:scale-105 transition-all duration-200 hover:text-primary cursor-pointer text-foreground' key={index}>{item.label}</h2>
          </Link>
        ))}
      </div>  

      <div className='flex items-center gap-2'>
        <ModeToggle />
        {!user ? <SignInButton mode='modal'>
          <Button className='cursor-pointer'>Get started</Button>
        </SignInButton> :
          <Link href={'/create-new-trip'}>
            <Button>Create New Trip</Button>
          </Link>}
      </div>
    </div>
  );
}