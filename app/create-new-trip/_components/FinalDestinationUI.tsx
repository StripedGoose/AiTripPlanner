'use client'
import { Button } from '@/components/ui/button'
import { MapPin, Star, Clock, DollarSign, Hotel, Calendar } from 'lucide-react'

// Create simple card components locally
const Card = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className || ''}`} {...props}>
    {children}
  </div>
)

const CardHeader = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className || ''}`} {...props}>
    {children}
  </div>
)

const CardTitle = ({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={`text-2xl font-semibold leading-none tracking-tight ${className || ''}`} {...props}>
    {children}
  </h3>
)

const CardDescription = ({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={`text-sm text-muted-foreground ${className || ''}`} {...props}>
    {children}
  </p>
)

const CardContent = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`p-6 pt-0 ${className || ''}`} {...props}>
    {children}
  </div>
)

// Create simple Badge component
interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline'
}

const Badge = ({ className, variant = 'default', children, ...props }: BadgeProps) => {
  const variantClasses = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/80',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    outline: 'text-foreground border border-input'
  }

  return (
    <div
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${variantClasses[variant]} ${className || ''}`}
      {...props}
    >
      {children}
    </div>
  )
}

interface TravelPlanProps {
  travelPlan?: any
  onSelectedOption: (value: string) => void
}

export default function FinalDestinationUI({ travelPlan, onSelectedOption }: TravelPlanProps) {
  if (!travelPlan) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Generating Your Travel Plan...
            </CardTitle>
            <CardDescription>
              Creating a personalized itinerary based on your preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-center py-8">
                <div className="animate-pulse flex flex-col items-center">
                  <div className="h-12 w-12 bg-primary/20 rounded-full mb-4"></div>
                  <div className="h-4 w-48 bg-muted rounded mb-2"></div>
                  <div className="h-4 w-32 bg-muted rounded"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const plan = travelPlan.travel_plan || travelPlan

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Travel Plan Header */}
      <Card className="border-primary/20 bg-linear-to-r from-primary/5 to-transparent">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">{plan.destination}</CardTitle>
              <CardDescription className="text-lg">
                {plan.duration} • {plan.group_size} • {plan.budget} Budget
              </CardDescription>
            </div>
            <Button onClick={() => onSelectedOption('Start new trip')} variant="outline">
              Plan New Trip
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="secondary" className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              From: {plan.origin}
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {plan.duration}
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              <DollarSign className="h-3 w-3" />
              {plan.budget} Budget
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Hotels Section */}
      {plan.hotels && plan.hotels.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hotel className="h-5 w-5" />
              Recommended Hotels
            </CardTitle>
            <CardDescription>
              {plan.hotels.length} options based on your budget and preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {plan.hotels.map((hotel: any, index: number) => (
              <Card key={index} className="border">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">{hotel.hotel_name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {hotel.hotel_address}
                      </p>
                      <p className="text-sm">{hotel.description}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          <span className="font-medium">{hotel.price_per_night}</span>
                          <span className="text-sm text-muted-foreground">/night</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-medium">{hotel.rating}</span>
                          <span className="text-sm text-muted-foreground">/5</span>
                        </div>
                      </div>
                    </div>
                    {hotel.hotel_image_url && (
                      <div className="w-32 h-32 rounded-lg overflow-hidden">
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Hotel className="h-8 w-8 text-muted-foreground" />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Itinerary Section */}
      {plan.itinerary && plan.itinerary.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Daily Itinerary
            </CardTitle>
            <CardDescription>
              Day-by-day plan with recommended timings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {plan.itinerary.map((day: any, index: number) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg">Day {day.day}: {day.day_plan}</h3>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Best time: {day.best_time_to_visit_day}
                  </Badge>
                </div>
                
                {day.activities && day.activities.map((activity: any, actIndex: number) => (
                  <div key={actIndex} className="ml-4 mb-4 last:mb-0">
                    <div className="border-l-2 border-primary pl-4 py-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold">{activity.place_name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{activity.place_details}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <Badge variant="secondary" className="text-xs">
                              <Clock className="h-3 w-3 mr-1" />
                              Travel: {activity.time_travel_each_location}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              Best visit: {activity.best_time_to_visit}
                            </Badge>
                            {activity.hotel_pricing && activity.hotel_pricing !== "N/A" && (
                              <Badge variant="secondary" className="text-xs">
                                <DollarSign className="h-3 w-3 mr-1" />
                                {activity.hotel_pricing}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm mt-2 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {activity.place_address}
                          </p>
                        </div>
                        {activity.place_image_url && (
                          <div className="w-20 h-20 rounded overflow-hidden">
                            <div className="w-full h-full bg-muted flex items-center justify-center">
                              <MapPin className="h-6 w-6 text-muted-foreground" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Interests & Requirements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(plan.interests || plan.interests !== "string") && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Travel Interests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{plan.interests}</p>
            </CardContent>
          </Card>
        )}
        
        {(plan.special_requirements && plan.special_requirements !== "None" && plan.special_requirements !== "string") && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Special Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{plan.special_requirements}</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-4 pt-4">
        <Button onClick={() => onSelectedOption('Start new trip')} variant="outline">
          Plan Another Trip
        </Button>
        <Button onClick={() => window.print()} variant="default">
          Print Itinerary
        </Button>
      </div>
    </div>
  )
}