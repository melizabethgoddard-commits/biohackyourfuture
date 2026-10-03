import { Activity } from "lucide-react";
import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Activity className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">
              Revival Health Collective
            </span>
          </Link>
          <Link
            to="/"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-20 container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">
          Last Updated: May 20, 2026
        </p>

        <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
          <p>
            We value your privacy and are committed to protecting your personal
            information.
          </p>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              1. Information We Collect
            </h2>
            <p className="mb-4">
              When you register on our website, submit a form, or communicate
              with us, we may collect information including:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>your name</li>
              <li>email address</li>
              <li>phone number</li>
              <li>webinar registration details</li>
              <li>communication preferences</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              2. How We Use Your Information
            </h2>
            <p className="mb-4">We may use your information to:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>send webinar confirmations and reminders</li>
              <li>provide Zoom access links</li>
              <li>communicate important updates</li>
              <li>deliver customer support</li>
              <li>send occasional marketing communications</li>
              <li>improve our services and website experience</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              3. Email and Marketing Communications
            </h2>
            <p className="mb-4">
              By registering on our website, you consent to receive emails and
              communications related to our services and events.
            </p>
            <p>
              You may unsubscribe from marketing emails at any time by clicking
              the unsubscribe link included in our emails.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              4. Third-Party Services
            </h2>
            <p className="mb-4">
              We may use trusted third-party platforms including:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>CRM and automation platforms</li>
              <li>Zoom</li>
              <li>email delivery providers</li>
              <li>analytics and advertising tools</li>
            </ul>
            <p>
              These providers may process your information solely for business
              operations and service delivery.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              5. Data Protection
            </h2>
            <p>
              We take reasonable measures to protect your personal information
              from unauthorized access, disclosure, or misuse.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              6. Cookies and Tracking Technologies
            </h2>
            <p>
              Our website may use cookies and tracking technologies to improve
              user experience, analyze website traffic, and support marketing
              efforts.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              7. Sharing of Information
            </h2>
            <p>
              We do not sell, rent, or trade your personal information to third
              parties.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              8. Your Rights
            </h2>
            <p>
              You may request access, correction, or deletion of your personal
              information by contacting us directly.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              9. Changes to This Policy
            </h2>
            <p>
              We reserve the right to update this Privacy Policy at any time.
              Changes will be posted on this page with an updated revision date.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              10. Contact Information
            </h2>
            <p>
              If you have questions regarding this Privacy Policy, please
              contact:{" "}
              <a
                href="mailto:Bethrevivalhealthco@gmail.com"
                className="text-primary hover:underline"
              >
                Bethrevivalhealthco@gmail.com
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
