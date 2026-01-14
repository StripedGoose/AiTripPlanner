'use client'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import axios from 'axios'
import { Send } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import GroupSizeUI from './GroupSizeUI'
import BudgetUI from './BudgetUI'
import TripDurationUI from './TripDurationUI'
import FinalDestinationUI from './FinalDestinationUI'
import { ModeToggle } from '@/app/_components/mode-toggle'
import { useMutation } from 'convex/react'
import { useUserDetail } from '@/app/provider'
import { v4 as uuidv4 } from 'uuid'
import { api } from '@/convex/_generated/api';

type Message = {
  role: string
  content: string
  ui?: string
}

type TravelDetails = {
  origin?: string
  destination?: string
  groupSize?: string
  budget?: string
  duration?: string
  interests?: string
  specialRequirements?: string
}

type ApiStatus = 'checking' | 'connected' | 'failed'

const initialMessages: Message[] = [
  {
    role: 'assistant',
    content: 'Hello! Where will your trip be starting from? (City or location)',
  }
]

const quickSuggestions = [
  "I'm traveling from New York",
  "Going to Paris",
  "Family vacation",
  "Medium budget"
]

export default function ChatBox() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking')
  const [connectionTested, setConnectionTested] = useState(false)
  const [currentUI, setCurrentUI] = useState<string>()
  const [travelDetails, setTravelDetails] = useState<TravelDetails>({})
  const [travelPlan, setTravelPlan] = useState<any>(null)
  
  const saveTripDetail = useMutation((api as any).tripDetail?.CreateTripDetail);
  
  const { userDetail, setUserDetail } = useUserDetail();

  useEffect(() => {
    testAPIConnection()
  }, [])

  const testAPIConnection = async () => {
    try {
      const testPayload = {
        messages: [{ role: 'user', content: 'Say hello' }]
      }

      await axios.post('/api/aimodel', testPayload, { timeout: 5000 })
      setApiStatus('connected')
    } catch {
      setApiStatus('failed')
    } finally {
      setConnectionTested(true)
    }
  }

  const extractTravelDetails = (userMessage: string, currentMessages: Message[]) => {
    const details = { ...travelDetails };
    
    if (!details.origin && currentMessages.length <= 2) {
      details.origin = userMessage;
    }
    
    if (userMessage.toLowerCase().includes('going to') || 
        userMessage.toLowerCase().includes('travel to') ||
        userMessage.toLowerCase().includes('destination')) {
      const destMatch = userMessage.match(/going to\s+([^,.]+)|travel to\s+([^,.]+)|to\s+([^,.]+)/i);
      if (destMatch) {
        details.destination = destMatch[1] || destMatch[2] || destMatch[3];
      }
    }
    
    currentMessages.forEach(msg => {
      if (msg.role === 'user') {
        if (msg.content.includes('Solo') || msg.content.includes('Couple') || 
            msg.content.includes('Family') || msg.content.includes('Friends')) {
          details.groupSize = msg.content;
        } else if (msg.content.includes('Low') || msg.content.includes('Medium') || 
                   msg.content.includes('High') || msg.content.includes('budget')) {
          details.budget = msg.content;
        } else if (msg.content.match(/\d+\s+days?/) || msg.content.match(/\d+\s+nights?/)) {
          details.duration = msg.content;
        } else if (msg.content.includes('adventure') || msg.content.includes('sightseeing') ||
                   msg.content.includes('cultural') || msg.content.includes('food') ||
                   msg.content.includes('nightlife') || msg.content.includes('relaxation')) {
          details.interests = msg.content;
        } else if (msg.content.includes('special') || msg.content.includes('requirement') ||
                   msg.content.includes('preference') || msg.content.includes('need')) {
          details.specialRequirements = msg.content;
        }
      }
    });
    
    setTravelDetails(details);
    return details;
  }

  // Function to save trip details to Convex
  const saveTripToConvex = async (plan: any) => {
    try {
      if (!userDetail?.uid) {
        console.log('No user ID found, skipping save to Convex');
        return;
      }

      const tripData = {
        tripId: uuidv4(),
        tripDetail: plan,
        uid: userDetail.uid
      };

      console.log('Saving trip to Convex:', tripData);
      
      await saveTripDetail(tripData);
      console.log('Trip saved successfully to Convex');
      
    } catch (error) {
      console.error('Error saving trip to Convex:', error);
    }
  };

  return (
    <div className="h-[85vh] flex flex-col bg-background">
      {/* ... all your JSX */}
    </div>
  )
}