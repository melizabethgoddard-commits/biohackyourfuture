import { Activity } from "lucide-react";
import { Link } from "react-router-dom";

export default function Terms() {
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
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Terms of Service
        </h1>
        <p className="text-muted-foreground mb-12">
          Last Updated: May 20, 2026
        </p>

        <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
          <p>
            By registering for this event, accessing this website, or using our
            services, you agree to the following Terms of Service.
          </p>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              1. Use of This Website
            </h2>
            <p>
              This website and its content are intended for informational and
              educational purposes only. By using this site, you agree to use it
              lawfully and respectfully.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              2. Registration and Communication Consent
            </h2>
            <p className="mb-4">
              By registering through our landing page or forms, you consent to
              receive communications from us, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>webinar confirmations</li>
              <li>reminder emails</li>
              <li>Zoom access links</li>
              <li>customer support communications</li>
              <li>occasional marketing updates</li>
            </ul>
            <p>
              You may unsubscribe from marketing communications at any time.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              3. Accuracy of Information
            </h2>
            <p>
              You agree to provide accurate and complete information when
              registering for our events or services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              4. Intellectual Property
            </h2>
            <p>
              All content, materials, branding, videos, presentations, and
              resources provided are owned by us and may not be copied,
              distributed, or reproduced without written permission.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              5. No Guarantees
            </h2>
            <p>
              We do not guarantee specific business, financial, or personal
              results from participating in our webinar, training, or services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              6. Limitation of Liability
            </h2>
            <p>
              We are not liable for any damages, losses, or interruptions
              resulting from the use of this website, webinar platform, or
              related services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              7. Third-Party Services
            </h2>
            <p>
              Our services may integrate with third-party platforms including
              Zoom, email providers, payment processors, and CRM systems. We are
              not responsible for outages or issues caused by third-party
              services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              8. Privacy
            </h2>
            <p>
              Your information will be handled in accordance with our Privacy
              Policy.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              9. Changes to Terms
            </h2>
            <p>
              We reserve the right to update or modify these Terms of Service at
              any time without prior notice.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              10. Contact Information
            </h2>
            <p>
              If you have questions regarding these Terms, please contact us at:{" "}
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
