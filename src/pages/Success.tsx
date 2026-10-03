import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Calendar, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 flex items-center justify-center p-4">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full bg-primary/5 blur-[120px] pointer-events-none"></div>
      </div>

      <Card className="relative z-10 max-w-2xl w-full bg-card/80 backdrop-blur border-white/10 shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-accent to-primary"></div>
        <CardContent className="p-8 md:p-12 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(243,199,177,0.2)]">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            You're Registered!
          </h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            Success! Your spot for the{" "}
            <strong className="text-primary">Biohack Your Future</strong> live
            training is secured. We've sent a confirmation email with your join
            link and your bonus guide.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <div className="bg-background/50 p-6 rounded-xl border border-white/5 text-left">
              <Mail className="w-6 h-6 text-primary mb-3" />
              <h3 className="font-bold mb-1">Check Your Inbox</h3>
              <p className="text-sm text-muted-foreground">
                Look for an email from Revival Health Collective. Check your
                spam folder if you don't see it.
              </p>
            </div>
            <div className="bg-background/50 p-6 rounded-xl border border-white/5 text-left">
              <Calendar className="w-6 h-6 text-primary mb-3" />
              <h3 className="font-bold mb-1">Mark Your Calendar</h3>
              <p className="text-sm text-muted-foreground mb-2">
                October 4th at 4PM Central Time. We recommend joining 5 minutes
                early.
              </p>
              <div className="bg-background border border-primary/20 p-3 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  Zoom Meeting ID
                </p>
                <p className="font-mono font-bold text-primary">
                  865 9947 2313
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link to="/">Return to Home</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-white/10 hover:bg-white/5 gap-2"
            >
              Add to Calendar <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
