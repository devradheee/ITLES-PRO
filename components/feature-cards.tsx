import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    title: "Speaking Practice",
    body: "Daily speaking rooms with expert feedback. Improve fluency, pronunciation, and coherence with live guidance.",
  },
  {
    title: "Full-Length Mock Tests",
    body: "Computer-based tests that mirror the real exam. Timed sections and detailed analytics to measure progress.",
  },
  {
    title: "AI Band Score",
    body: "Upload writing and speaking samples to get instant, AI-backed band estimates and actionable suggestions.",
  },
  {
    title: "1:1 Mentoring",
    body: "Personalized study plans and weekly check-ins to keep you focused and exam-ready.",
  },
]

export function FeatureCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((f) => (
        <Card key={f.title} className="h-full">
          <CardHeader>
            <CardTitle className="text-lg">{f.title}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground leading-relaxed">{f.body}</CardContent>
        </Card>
      ))}
    </div>
  )
}
