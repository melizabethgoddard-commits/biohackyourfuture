import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Brain,
  Clock,
  Zap,
  Shield,
  Heart,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  PlayCircle,
  Instagram,
  Mail,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set target to October 4th, 4PM Central Time
    const targetDate = new Date("2026-10-04T16:00:00-05:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center gap-4 text-center mt-8 mb-6">
      <div className="flex flex-col items-center">
        <div className="bg-card/50 backdrop-blur-sm border border-border/50 text-3xl md:text-5xl font-bold w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl text-primary shadow-[0_0_15px_rgba(243,199,177,0.2)]">
          {String(timeLeft.days).padStart(2, "0")}
        </div>
        <span className="text-xs md:text-sm text-muted-foreground mt-2 uppercase tracking-wider">
          Days
        </span>
      </div>
      <div className="text-3xl md:text-5xl font-bold text-primary/50 mt-2">
        :
      </div>
      <div className="flex flex-col items-center">
        <div className="bg-card/50 backdrop-blur-sm border border-border/50 text-3xl md:text-5xl font-bold w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl text-primary shadow-[0_0_15px_rgba(243,199,177,0.2)]">
          {String(timeLeft.hours).padStart(2, "0")}
        </div>
        <span className="text-xs md:text-sm text-muted-foreground mt-2 uppercase tracking-wider">
          Hours
        </span>
      </div>
      <div className="text-3xl md:text-5xl font-bold text-primary/50 mt-2">
        :
      </div>
      <div className="flex flex-col items-center">
        <div className="bg-card/50 backdrop-blur-sm border border-border/50 text-3xl md:text-5xl font-bold w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl text-primary shadow-[0_0_15px_rgba(243,199,177,0.2)]">
          {String(timeLeft.minutes).padStart(2, "0")}
        </div>
        <span className="text-xs md:text-sm text-muted-foreground mt-2 uppercase tracking-wider">
          Minutes
        </span>
      </div>
      <div className="text-3xl md:text-5xl font-bold text-primary/50 mt-2">
        :
      </div>
      <div className="flex flex-col items-center">
        <div className="bg-card/50 backdrop-blur-sm border border-border/50 text-3xl md:text-5xl font-bold w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl text-primary shadow-[0_0_15px_rgba(243,199,177,0.2)]">
          {String(timeLeft.seconds).padStart(2, "0")}
        </div>
        <span className="text-xs md:text-sm text-muted-foreground mt-2 uppercase tracking-wider">
          Seconds
        </span>
      </div>
    </div>
  );
};

export default function Index() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ firstName: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollToForm = () => {
    const form = document.getElementById("registration-form");
    if (form) {
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields to reserve your spot.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // CRM Tracking (fire-and-forget)
    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "June Biohacking Webinar Registration Form",
      formData: {
        first_name: formData.firstName,
        email: formData.email,
      },
      formLabels: {
        first_name: "First Name",
        email: "Email Address",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: "YOUR_TRACKING_ID_HERE", // User needs to provide this
      locationId: "CgZlovKydPjHkNMnBaW7",
      sessionId: crypto.randomUUID(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
      },
    };

    fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        version: "2021-07-28",
      },
      body: JSON.stringify(trackingPayload),
    }).catch(() => {});

    // Simulate API call for email sending
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Spot Reserved!",
      description:
        "Check your email for the webinar details and your bonus guide.",
    });

    setFormData({ firstName: "", email: "" });
    setIsSubmitting(false);
    navigate("/success");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 pb-20 md:pb-0">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">
              Revival Health Collective
            </span>
          </div>
          <Button
            variant="default"
            className="hidden md:flex gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={scrollToForm}
          >
            Reserve Your Spot <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://vibe.filesafe.space/1778557430144658923/assets/e5bd1149-3ec5-4723-86f6-8cfa98e1ba17.png"
            alt="Futuristic Longevity Aesthetic"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge
              variant="outline"
              className="mb-6 border-primary/50 text-primary bg-primary/10 px-4 py-1 text-sm"
            >
              <PlayCircle className="w-4 h-4 mr-2" /> FREE LIVE TRAINING +
              REPLAY INCLUDED
            </Badge>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
              We're Living Longer... But Most People Are Spending More Years{" "}
              <span className="text-accent">Sick, Inflamed, Exhausted</span>,
              and Dependent on Medications.
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed max-w-3xl mx-auto">
              If you're a health-conscious individual who is already working out
              and trying to stay healthy — but still struggling with fatigue,
              brain fog, inflammation, stubborn weight gain, poor recovery, or
              feeling older than you should — this training may completely
              change how you think about aging.
            </p>

            <div className="flex items-center justify-center gap-2 text-primary font-semibold mb-2">
              <Clock className="w-5 h-5" />
              <span>Live Webinar · October 4, 2026 · 4:00 PM Central Time</span>
            </div>

            <CountdownTimer />

            <div className="flex flex-col items-center gap-4 mt-8">
              <Button
                size="lg"
                className="w-full sm:w-auto text-lg px-8 py-6 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_30px_rgba(243,199,177,0.3)] transition-all hover:scale-105"
                onClick={scrollToForm}
              >
                Reserve Your Spot
              </Button>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Does this
                sound like you?
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-6 mt-16 pt-8 border-t border-white/5 opacity-70">
              <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider">
                <Activity className="w-4 h-4" /> Functional Medicine
              </div>
              <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider">
                <Clock className="w-4 h-4" /> Longevity Focused
              </div>
              <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider">
                <Shield className="w-4 h-4" /> Root-Cause Wellness
              </div>
              <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider">
                <Brain className="w-4 h-4" /> Evidence-Informed
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div className="order-2 md:order-1 h-full">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl h-full">
                <img
                  src="https://vibe.filesafe.space/1778557430144658923/attachments/5f8e7365-ec62-4396-9654-566c13e74ab1.png"
                  alt="Beth Goddard, MS, FNP-C, FMCP-M"
                  className="w-full h-full object-cover min-h-[400px]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/95 via-background/80 to-transparent p-6">
                  <p className="font-bold text-xl">Beth Goddard</p>
                  <p className="text-primary text-sm mb-3">MS, FNP-C, FMCP-M</p>
                  <a
                    href="https://www.instagram.com/beth_g9/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors group"
                  >
                    <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Follow @beth_g9
                  </a>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2 space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Why I Became Passionate About Longevity & Root-Cause Medicine
              </h2>

              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  <strong className="text-foreground">I was frustrated.</strong>{" "}
                  Frustrated with symptom-based medicine and watching people
                  normalize poor aging. We're told that feeling tired, achy, and
                  foggy is just "part of getting older."
                </p>
                <p>
                  <strong className="text-foreground">
                    You might feel it too.
                  </strong>{" "}
                  Waking up exhausted, relying on caffeine, struggling with
                  inflammation, feeling dismissed despite your symptoms, or
                  trying endless supplements and wellness trends without real
                  clarity.
                </p>
                <p>
                  <strong className="text-foreground">
                    The system is broken.
                  </strong>{" "}
                  Modern healthcare often reacts to disease instead of
                  proactively optimizing health. It waits until something is
                  severely wrong before offering a solution.
                </p>
                <div className="bg-background/50 p-6 rounded-xl border border-primary/20 relative">
                  <div className="absolute -left-3 -top-3 text-primary">
                    <Zap className="w-8 h-8 fill-primary/20" />
                  </div>
                  <p className="text-foreground font-medium">
                    The truth is... many symptoms people associate with aging
                    may actually be connected to inflammation, stress overload,
                    metabolic dysfunction, hormone shifts, poor recovery,
                    nutrient imbalances, and lifestyle factors that can often be
                    addressed proactively.
                  </p>
                </div>
                <p className="text-primary font-medium italic">
                  Can you see how this might be the missing piece?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Agitation Section */}
      <section className="py-24 bg-background relative border-y border-white/5">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            What Happens If You Ignore The{" "}
            <span className="text-accent">Early Warning Signs?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            Many people spend the final decades of life managing symptoms
            instead of thriving. The gap between healthspan (how long you live
            healthy) and lifespan (how long you live) is widening.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12 text-left">
            {[
              "Chronic Inflammation",
              "Poor Recovery",
              "Declining Energy",
              "Cognitive Decline Risk",
              "Metabolic Dysfunction",
              "Accelerated Aging",
              "Reduced Vitality",
              "Medication Dependency",
              "Loss of Independence",
            ].map((pain, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-card/30 p-4 rounded-lg border border-white/5"
              >
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <span className="font-medium text-muted-foreground">
                  {pain}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-card border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl">
            <h3 className="text-2xl font-semibold mb-4">
              Imagine what it would feel like to have more energy, resilience,
              confidence, and clarity in the decades ahead.
            </h3>
            <p className="text-muted-foreground mb-8">
              You want to stay active. You want to remain independent. You want
              to be mentally sharp and fully enjoy life and family. That
              requires proactive optimization today.
            </p>
            <Button
              size="lg"
              className="w-full sm:w-auto rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={scrollToForm}
            >
              Save My Seat Now
            </Button>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="py-24 bg-card relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              That's Why I Created The Prime Time Living™ Longevity Framework
            </h2>
            <p className="text-xl text-muted-foreground">
              A root-cause, longevity-focused system designed to help optimize
              energy, recovery, metabolism, cognitive health, and healthy aging
              using functional medicine and advanced wellness strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Zap,
                title: "Cellular Energy & Mitochondrial Support",
                desc: "Optimizing the powerhouses of your cells for sustained, all-day vitality.",
              },
              {
                icon: Brain,
                title: "Brain Health & Cognitive Optimization",
                desc: "Strategies designed to support mental clarity, focus, and long-term neuro-resilience.",
              },
              {
                icon: Activity,
                title: "Hormone & Metabolic Resilience",
                desc: "Balancing the foundational systems that dictate how you look, feel, and age.",
              },
              {
                icon: Heart,
                title: "Inflammation & Recovery Support",
                desc: "Addressing the root causes of systemic inflammation and enhancing tissue repair.",
              },
              {
                icon: Shield,
                title: "Nervous System & Stress Regulation",
                desc: "Building resilience against the modern stressors that accelerate biological aging.",
              },
              {
                icon: Clock,
                title: "Lifestyle & Longevity Habits",
                desc: "Integrating advanced biohacking tools like red light therapy, sauna, and targeted protocols.",
              },
            ].map((pillar, i) => (
              <Card
                key={i}
                className="bg-background/50 border-white/5 hover:border-primary/30 transition-colors"
              >
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <pillar.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
                  <p className="text-muted-foreground">{pillar.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-24 bg-background relative border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8">
                What You'll Learn During This Free Live Training
              </h2>
              <div className="space-y-6">
                {[
                  "Why many health-conscious individuals still feel exhausted despite exercising and trying to eat healthy",
                  "The hidden factors that may contribute to fatigue, inflammation, poor recovery, and accelerated aging",
                  "Why generic wellness advice often fails",
                  "How functional medicine approaches healthy aging differently",
                  "The role mitochondria, hormones, inflammation, and recovery play in longevity",
                  "Biohacking strategies that may support energy, resilience, and cognitive health",
                  "Why personalization matters when optimizing healthspan",
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-lg text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-6 bg-primary/5 border border-primary/20 rounded-xl inline-block">
                <p className="text-primary font-medium text-lg">
                  Imagine understanding what your body may actually need to
                  thrive.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-2xl"></div>
              <Card
                id="registration-form"
                className="relative bg-card/80 backdrop-blur border-white/10 p-8 shadow-2xl"
              >
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Reserve Your Free Spot
                </h3>
                <form className="space-y-4" onSubmit={handleRegister}>
                  <input
                    type="text"
                    placeholder="First Name"
                    required
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                  />
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-6 text-lg rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 mt-4 shadow-lg shadow-primary/20"
                  >
                    {isSubmitting
                      ? "Registering..."
                      : "Register For The Webinar"}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-4">
                    Your information is secure. Replay will be sent to this
                    email.
                  </p>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-background relative border-t border-white/5">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              You May Be Wondering...
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem
              value="item-1"
              className="bg-card border border-white/5 rounded-lg px-6"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline hover:text-primary">
                What if I already exercise and eat healthy?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Many of our most successful attendees were already doing the
                "right things" but still felt off. Exercise and diet are
                foundational, but advanced longevity optimization looks at
                hidden factors like cellular energy, hormone resilience, and
                specific recovery metrics that standard advice misses.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-2"
              className="bg-card border border-white/5 rounded-lg px-6"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline hover:text-primary">
                What if my labs are "normal"?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                "Normal" in conventional medicine often just means you don't
                have a diagnosable disease yet. Functional medicine looks for
                "optimal" ranges. We'll discuss why you might feel terrible even
                when your standard labs look perfectly fine.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-3"
              className="bg-card border border-white/5 rounded-lg px-6"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline hover:text-primary">
                What if I don't have time?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                This is designed for busy adults who want efficient, high-impact
                longevity strategies. We focus on targeted biohacks and
                protocols that deliver maximum return on your time investment.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-4"
              className="bg-card border border-white/5 rounded-lg px-6"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline hover:text-primary">
                Is this only for people with health issues?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Absolutely not. This is about proactive optimization. The best
                time to start focusing on healthspan is before major issues
                develop. It's for anyone who wants to age stronger and maintain
                high performance.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              value="item-5"
              className="bg-card border border-white/5 rounded-lg px-6"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline hover:text-primary">
                Will the replay be available?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Yes! When you register, you will automatically receive a link to
                the replay after the live session concludes, so you can watch it
                on your own schedule.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Offer Stack */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full bg-primary/5 blur-[100px] pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              What You'll Receive When You Register
            </h2>
          </div>

          <div className="max-w-4xl mx-auto bg-background border border-primary/20 rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(243,199,177,0.05)]">
            <div className="space-y-6 mb-10">
              {[
                "FREE live Biohack Your Future training",
                "Replay access sent directly to your inbox",
                "Longevity optimization education & functional medicine insights",
                "Biohacking strategies & root-cause wellness framework",
                "Prevention-focused lifestyle concepts",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 pb-6 border-b border-white/5 last:border-0 last:pb-0"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="bg-primary/10 border border-primary/30 rounded-xl p-6 mb-10 text-center">
              <Badge className="bg-primary text-primary-foreground mb-3">
                FAST ACTION BONUS
              </Badge>
              <h4 className="text-xl font-bold text-primary">
                Longevity Optimization Starter Guide PDF
              </h4>
              <p className="text-muted-foreground mt-2">
                Sent immediately upon registration.
              </p>
            </div>

            <div className="text-center">
              <Button
                size="lg"
                className="w-full sm:w-auto text-lg px-12 py-6 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_30px_rgba(243,199,177,0.3)] transition-all hover:scale-105"
                onClick={scrollToForm}
              >
                Reserve My Spot Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-background relative text-center border-t border-white/5">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            The Goal Isn't Just To Live Longer... <br />
            <span className="text-primary">It's To Live Better.</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Your future health is being shaped by the choices you make today.
            This training is designed to help you better understand the hidden
            factors influencing energy, recovery, metabolism, cognition, and
            healthy aging — and introduce proactive strategies that may support
            a stronger, healthier future.
          </p>
          <Button
            size="lg"
            className="text-lg px-10 py-6 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all hover:scale-105"
            onClick={scrollToForm}
          >
            Join The Free Live Training
          </Button>
          <p className="text-sm text-muted-foreground mt-6">
            Replay included if you cannot attend live.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-16 border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Activity className="w-6 h-6 text-primary" />
            <span className="text-lg font-bold">Revival Health Collective</span>
          </div>

          <div className="mb-12">
            <p className="text-muted-foreground mb-6">
              Connect with Beth for longevity tips and biohacking insights
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://www.instagram.com/beth_g9/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-background border border-white/10 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all hover:scale-110 shadow-lg"
                title="Follow on Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="mailto:Beth@revivalhealthco.com"
                className="w-12 h-12 rounded-full bg-background border border-white/10 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all hover:scale-110 shadow-lg"
                title="Email Beth"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground mb-8">
            <a href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a
              href="mailto:Beth@revivalhealthco.com"
              className="hover:text-primary transition-colors"
            >
              Beth@revivalhealthco.com
            </a>
          </div>

          <div className="max-w-4xl mx-auto text-xs text-muted-foreground/60 space-y-4">
            <p>
              This educational training is not intended to diagnose, treat,
              cure, or prevent any disease. Individual experiences and outcomes
              may vary. The information provided is for educational purposes
              only and should not be considered medical advice. Always consult
              with a qualified healthcare professional before making any changes
              to your diet, lifestyle, or supplement routine.
            </p>
            <p>
              © {new Date().getFullYear()} Revival Health Collective. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/80 backdrop-blur-lg border-t border-white/10 md:hidden">
        <Button
          className="w-full py-6 text-lg rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
          onClick={scrollToForm}
        >
          Reserve My Spot
        </Button>
      </div>
    </div>
  );
}
