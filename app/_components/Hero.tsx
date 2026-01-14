'use client'
import { Button } from '@/components/ui/button'
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog'
import { Textarea } from '@/components/ui/textarea'
import { useUser } from '@clerk/nextjs'
import { Globe2, Icon, Landmark, Plane, Send } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

const suggestions = [
  {
    title: 'Create New Trip',
    icon: <Globe2 className='h-5 w-5'/>
  },
  {
    title: 'Inspire me where to go',
    icon: <Plane className='h-5 w-5'/>
  },
  {
    title: 'Discover Hidden Gems',
    icon: <Landmark className='h-5 w-5'/>
  },
  {
    title: 'Adventure Destination',
    icon: <Globe2 className='h-5 w-5'/>
  },
]

function Hero() {
  const { user } = useUser();
  const router = useRouter();
  
  const onSend = () => {
    if (!user) {
      router.push('/sign-in');
      return;
    }
    router.push('/create-new-trip')
  }

  return (
    <div className='mt-24 flex items-center justify-center'>
      <div className='max-w-3xl w-full text-center space-y-5'>
        <h1 className='text-xl md:text-3xl font-bold text-foreground'>Hello, I'm your personal <span className='text-primary'>Trip Planner!</span></h1>
        <p className='text-lg text-muted-foreground'>Describe what you want for your trip and I will do the rest!</p>

        <div>
          <div className='border border-border rounded-2xl p-4 relative bg-card'>
            <Textarea 
              placeholder='Create your own dream trip' 
              className='w-full h-24 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none text-foreground placeholder:text-muted-foreground' 
            />
            <Button 
              size={'icon'} 
              className='absolute bottom-6 right-6 cursor-pointer' 
              onClick={onSend}
            >
              <Send className='h-4 w-4'/>
            </Button>
          </div>
        </div>

        <div className='flex gap-5 flex-wrap justify-center'>
          {suggestions.map((suggestion, index) => ( 
            <div 
              key={index} 
              className='flex items-center gap-2 p-2 border border-border rounded-full cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors bg-card text-foreground'
            >
              {suggestion.icon}
              <h2 className='text-sm'>{suggestion.title}</h2>
            </div>
          ))}
        </div>	

        <div className='flex items-center justify-center flex-col'>
          <h2 className='my-7 mt-14 flex gap-2 text-center text-foreground'>How it works?</h2>
          <HeroVideoDialog
            className="block dark:hidden"
            animationStyle="from-center"
            videoSrc="https://www.example.com/dummy-video"
            thumbnailSrc="https://www.example.com/dummy-thumbnail.png"
            thumbnailAlt="Dummy Video Thumbnail"
          />
        </div>
      </div>
    </div> 
  )
}

export default Hero