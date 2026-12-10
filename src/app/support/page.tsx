
 import { MdOutlineHeadsetMic } from 'react-icons/md'
import PageHeader from '../_components/PageHeader/PageHeader'
import Link from "next/link";
import {
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaLocationDot,
  FaPhone,
  FaTwitter,
  FaCircleQuestion,
} from "react-icons/fa6";
import ContactForm from '../_components/ContactForm/ContactForm';


const infoCards = [
  { icon: FaPhone, title: "Phone", lines: ["Mon-Fri from 8am to 6pm"], link: "+1 (800) 123-4567" },
  { icon: FaEnvelope, title: "Email", lines: ["We'll respond within 24 hours"], link: "support@freshcart.com" },
  { icon: FaLocationDot, title: "Office", lines: ["123 Commerce Street", "New York, NY 10001", "United States"] },
  { icon: FaClock, title: "Business Hours", lines: ["Monday - Friday: 8am - 6pm", "Saturday: 9am - 4pm", "Sunday: Closed"] },
];

const socials = [FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn];

export default function SupportPage() {
  return (<>
    <PageHeader
       title="Contact Us"
       description="We'd love to hear from you. Get in touch with our team."
       icon={MdOutlineHeadsetMic}
       breadcrumbs={[
         { name: "Home", href: "/" },
         { name: "Contact Us", href: "" },
       ]}
     />
    <main className="bg-gray-50 py-10">
      <div className="mx-auto flex w-[85%] flex-col gap-6 lg:flex-row lg:items-start">
        
        <aside className="w-full space-y-5 lg:w-2/5">
          {infoCards.map(({ icon: Icon, title, lines, link }) => (
            <div key={title} className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600">
                <Icon />
              </span>
              <div>
                <h2 className="font-semibold text-gray-900">{title}</h2>
                {lines.map((line) => (
                  <p key={line} className="text-sm text-gray-500">{line}</p>
                ))}
                {link && <p className="mt-2 text-lg text-green-600">{link}</p>}
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <h2 className="font-semibold text-gray-900">Follow Us</h2>
            <div className="mt-4 flex gap-3">
              {socials.map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label="social link"
                  className="grid size-10 place-items-center rounded-full bg-gray-100 text-gray-600 hover:bg-green-600 hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </aside>

       
        <section className="w-full space-y-6 lg:w-3/5">
          <ContactForm />

          <div className="flex items-start gap-4 rounded-2xl bg-green-50 p-6 ring-1 ring-green-100">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-xl text-green-600">
              <FaCircleQuestion />
            </span>
            <div>
              <h2 className="font-semibold text-gray-900">Looking for quick answers?</h2>
              <p className="mt-1 text-sm text-gray-600">
                Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.
              </p>
              <Link href="/not-found" className="mt-3 inline-block text-sm font-medium text-green-600 hover:underline">
                Visit Help Center →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
    </>
  );
}