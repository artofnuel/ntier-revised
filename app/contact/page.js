import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/motion/PageTransition';
import SlideUp from '@/components/motion/SlideUp';
import ContactForm from '@/components/forms/ContactForm';

export const metadata = {
  title: 'Contact',
  description: 'Propose a collaboration or inquire about our services in healthcare, life sciences, and data/AI.',
};

export default function ContactPage() {
  return (
    <PageTransition>
      <Navbar />
      <main className="pt-32 pb-24 bg-cream-50 min-h-screen">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-5">
              <SlideUp>
                <h1 className="text-display-lg font-display mb-8">Let's talk.</h1>
                <p className="text-lg text-cream-800/80 font-sans leading-relaxed mb-12">
                  We partner with organizations and independent experts working on consequential problems. 
                  Share a brief summary of how we might collaborate.
                </p>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold text-cream-900 mb-4">Email</h4>
                    <a href="mailto:admin@ntiertechnology.com" className="font-display text-2xl text-accent hover:text-accent-light transition-colors underline decoration-accent/20 underline-offset-8">
                      admin@ntiertechnology.com
                    </a>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold text-cream-900 mb-4">Location</h4>
                    <p className="font-display text-2xl text-cream-900">Remote / Independent Practice</p>
                  </div>
                </div>
              </SlideUp>
            </div>

            <div className="lg:col-span-7">
              <SlideUp delay={0.2}>
                <div className="bg-cream-100 p-8 md:p-12 border border-cream-200">
                  <ContactForm />
                </div>
              </SlideUp>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
