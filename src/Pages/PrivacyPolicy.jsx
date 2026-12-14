import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import NavBar from "../component/navbar/Navbar";
import Footer from "../component/Footer/Footer";

const PrivacyPolicy = () => {
  const [contact, setContact] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchContact = async () => {
      try {
        const snapshot = await getDoc(doc(db, "contact", "text"));
        if (snapshot.exists()) {
          setContact(snapshot.data() || {});
        }
      } catch (error) {
        console.error("Error fetching contact info:", error);
      }
    };
    fetchContact();
  }, []);

  return (
    <>
      <div className="AboutHader">
        <NavBar />
        <div className="container MainBanner">
          <div className="d-flex flex-column align-items-center" id="HADMOB">
            <h2>Privacy Policy</h2>
            <p>CDC (Computerized Dental Clinic) — Cairo, Egypt</p>
          </div>
        </div>
      </div>

      <div className="container py-5" style={{ maxWidth: "900px", lineHeight: "1.8" }}>
        <p className="text-muted mb-4">
          <strong>Effective Date:</strong> December 14, 2026
        </p>

        <section className="mb-4">
          <h4>1. Introduction</h4>
          <p>
            CDC (Computerized Dental Clinic) (&quot;CDC&quot;, &quot;we&quot;, &quot;our&quot;, or
            &quot;us&quot;) respects your privacy and is committed to protecting the personal
            information you share with us through our website (
            <a href="https://cdc-cairo.com/">https://cdc-cairo.com/</a>), our clinics in Cairo
            (Sheraton, Heliopolis and New Giza), and our sponsored advertisements and lead forms
            on Meta (Facebook / Instagram), Google, and other platforms.
          </p>
        </section>

        <section className="mb-4">
          <h4>2. Information We Collect</h4>
          <p>When you contact us, subscribe to updates, or submit an ad lead form, we may collect:</p>
          <ul>
            <li>Full name</li>
            <li>Phone number (including WhatsApp contact)</li>
            <li>Email address</li>
            <li>Preferred clinic branch (Sheraton or New Giza) and dental service inquiry</li>
            <li>Basic technical data (browser type, device, or referral source) for site performance and ad measurement</li>
          </ul>
        </section>

        <section className="mb-4">
          <h4>3. How We Use Your Information</h4>
          <p>We use the information we collect strictly to:</p>
          <ul>
            <li>Respond to your inquiries and contact you regarding dental consultations or appointments</li>
            <li>Coordinate dental tourism and treatment plans you request</li>
            <li>Send clinic updates or newsletters when you explicitly subscribe</li>
            <li>Improve our website experience and advertising relevance</li>
          </ul>
        </section>

        <section className="mb-4">
          <h4>4. Data Sharing &amp; Storage</h4>
          <p>
            We do <strong>not</strong> sell, rent, or trade your personal information to third
            parties. Your submitted information is accessed only by authorized CDC clinic staff to
            follow up on your request and may be stored securely using cloud infrastructure (such as
            Google Firebase). When you submit a lead form via Meta or Google ads, those platforms
            also handle your submission under their respective privacy policies.
          </p>
        </section>

        <section className="mb-4">
          <h4>5. Data Retention &amp; Your Rights</h4>
          <p>
            We retain your contact details only as long as necessary to fulfill your inquiry, manage
            patient communication, or comply with applicable legal obligations. You may request to
            access, update, or delete your personal information at any time by contacting us.
          </p>
        </section>

        <section className="mb-4">
          <h4>6. Contact Us</h4>
          <p>
            If you have any questions about this Privacy Policy or wish to request deletion of your
            data, please reach out to us:
          </p>
          <ul>
            <li>
              <strong>Clinic:</strong> CDC — Computerized Dental Clinic
            </li>
            <li>
              <strong>Locations:</strong> Sheraton (Heliopolis, Cairo) &amp; New Giza (Giza), Egypt
            </li>
            {contact?.email && (
              <li>
                <strong>Email:</strong> {contact.email}
              </li>
            )}
            {contact?.number && (
              <li>
                <strong>Phone:</strong> {contact.number}
              </li>
            )}
            <li>
              <strong>Website:</strong>{" "}
              <a href="https://cdc-cairo.com/">https://cdc-cairo.com/</a>
            </li>
          </ul>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
