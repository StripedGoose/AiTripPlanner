import { Button } from '@/components/ui/button'

interface TripDurationUIProps {
  onSelectedOption: (value: string) => void
}

export default function TripDurationUI({ onSelectedOption }: TripDurationUIProps) {
  const durations = ['3-5 days', '1 week', '2 weeks', '3+ weeks']

  return (
    <div className="flex justify-start mt-4">
      <div className="max-w-lg bg-card border border-border rounded-lg p-4">
        <p className="text-sm text-muted-foreground mb-3">Select trip duration:</p>
        <div className="flex flex-wrap gap-2">
          {durations.map((duration) => (
            <Button
              key={duration}
              variant="outline"
              size="sm"
              onClick={() => onSelectedOption(duration)}
              className="hover:bg-accent hover:text-accent-foreground"
            >
              {duration}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}