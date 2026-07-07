"use client"

import { useId, useState, type FormEvent } from "react"
import { Mail, MessageSquare, Send } from "lucide-react"
import { toast } from "sonner"

import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { PageHero } from "@/components/shared/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { SOCIAL_LINKS } from "@/constants/site"

export default function ContactPage() {
  const nameId = useId()
  const emailId = useId()
  const messageId = useId()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    // Demo project has no backend — simulate the round trip so the form still gives real feedback.
    await new Promise((resolve) => setTimeout(resolve, 700))
    setIsSubmitting(false)
    toast.success("Message sent", { description: "Thanks for reaching out — we'll get back to you soon." })
    event.currentTarget.reset()
  }

  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <PageHero
          eyebrow="Contact"
          title="Get in touch"
          description="Questions, feedback, or bug reports — we'd love to hear from you."
        />

        <section className="pb-24">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
            <Card>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-1.5">
                    <label htmlFor={nameId} className="text-sm font-medium text-foreground">
                      Name
                    </label>
                    <Input id={nameId} name="name" required placeholder="Your name" autoComplete="name" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor={emailId} className="text-sm font-medium text-foreground">
                      Email
                    </label>
                    <Input
                      id={emailId}
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor={messageId} className="text-sm font-medium text-foreground">
                      Message
                    </label>
                    <Textarea
                      id={messageId}
                      name="message"
                      required
                      placeholder="How can we help?"
                      rows={5}
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                    <Send className="size-4" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardContent className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-foreground">Email us</p>
                    <p className="text-sm text-muted-foreground">support@vaultly.app</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MessageSquare className="size-5" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-foreground">Response time</p>
                    <p className="text-sm text-muted-foreground">We typically reply within 1-2 business days.</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <p className="mb-3 font-heading text-sm font-semibold text-foreground">Follow along</p>
                  <div className="flex items-center gap-2">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        <social.icon className="size-4" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
