import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Aarav Sharma",
    band: "Band 7.5",
    quote:
      "The speaking rooms and targeted feedback helped me improve fluency within weeks. The mock tests felt just like the real exam.",
    avatar: "/student-portrait-1.png",
    initials: "AS",
  },
  {
    name: "Meera Kapoor",
    band: "Band 8.0",
    quote: "AI band scoring gave precise insights on where I was losing marks. The 1:1 mentoring kept me consistent.",
    avatar: "/diverse-students-studying.png",
    initials: "MK",
  },
  {
    name: "Rohan Das",
    band: "Band 7.0",
    quote: "Clear structure, realistic mocks, and supportive mentors. I felt confident on test day.",
    avatar: "/diverse-students-studying.png",
    initials: "RD",
  },
]

export function Testimonials() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t) => (
        <Card key={t.name} className="h-full">
          <CardHeader className="flex flex-row items-center gap-4">
            <Avatar>
              <AvatarImage src={t.avatar || "/placeholder.svg"} alt={`${t.name} avatar`} />
              <AvatarFallback>{t.initials}</AvatarFallback>
            </Avatar>
            <div className="space-y-0.5">
              <p className="font-medium leading-none">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.band}</p>
            </div>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">“{t.quote}”</CardContent>
        </Card>
      ))}
    </div>
  )
}
