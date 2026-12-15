import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import NavBar from "../component/navbar/Navbar";
import Footer from "../component/Footer/Footer";

const PrivacyPolicy = () => {
  const [contact, setContact] = useState({});
  const effectiveDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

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
          <strong>Effective Date:</strong> {effectiveDate}
        </p>

        <section className="mb-4">
          <h4>1. Who We Are</h4>
          <p>
            CDC (Computerized Dental Clinic) (&quot;CDC&quot;, &quot;we&quot;, &quot;our&quot;, or
            &quot;us&quot;) operates the website{" "}
            <a href="https://cdc-cairo.com/">https://cdc-cairo.com/</a> and dental clinics in
            Sheraton (Heliopolis, Cairo) and New Giza (Giza), Egypt. For the purposes of
            Egypt&apos;s Personal Data Protection Law (Law No. 151 of 2020), CDC is the data
            controller responsible for your personal data.
          </p>
          <p>
            This policy explains what personal data we collect, why we collect it, how we protect
            it, and the rights and choices you have.
          </p>
        </section>

        <section className="mb-4">
          <h4>2. Data We Collect</h4>
          <p>
            <strong>When you contact us or submit a form or ad lead form (website, WhatsApp, Meta, Google):</strong>
          </p>
          <ul>
            <li>Full name</li>
            <li>Phone number (including WhatsApp)</li>
            <li>Email address</li>
            <li>Preferred clinic branch (Sheraton or New Giza) and the dental service you are asking about</li>
            <li>Any message you choose to send us</li>
          </ul>
          <p>
            <strong>When you become a patient:</strong>
          </p>
          <ul>
            <li>Identification and contact details</li>
            <li>Medical and dental history, examinations, X-rays, treatment plans, and clinical notes</li>
            <li>Appointment and payment records</li>
          </ul>
          <p>
            Health information is sensitive personal data. We collect it only with your explicit
            consent or where permitted by law, and we handle it under strict confidentiality.
          </p>
          <p>
            <strong>Collected automatically when you visit our website:</strong>
          </p>
          <ul>
            <li>Browser type, device, pages visited, and referral source</li>
            <li>Cookie and similar-technology data (see Section 6)</li>
          </ul>
        </section>

        <section className="mb-4">
          <h4>3. Why We Use Your Data</h4>
          <ul>
            <li>To respond to your inquiries and arrange consultations and appointments</li>
            <li>To provide dental care and maintain the medical records required by law</li>
            <li>To coordinate treatment plans for patients travelling for dental tourism</li>
            <li>To send clinic updates or newsletters, only if you have opted in</li>
            <li>To measure and improve our website performance and advertising relevance</li>
            <li>To meet applicable legal and regulatory obligations</li>
          </ul>
          <p>We do not use your data for any other purpose without asking you first.</p>
        </section>

        <section className="mb-4">
          <h4>4. Sharing and Storage</h4>
          <p>
            We do <strong>not</strong> sell, rent, or trade your personal data. Your data is
            accessed only by authorized CDC staff who need it for their work. We share it only with:
          </p>
          <ul>
            <li>
              Service providers that host or process data on our behalf, such as cloud infrastructure
              (for example, Google Firebase) and messaging tools, under confidentiality and security
              obligations
            </li>
            <li>
              Advertising platforms (such as Meta and Google) that receive and process your
              lead-form submission under their own privacy policies
            </li>
            <li>Relevant authorities, where required by law</li>
          </ul>
          <p>
            Some of these providers may store data outside Egypt. Where that happens, we transfer
            data only as permitted by Egyptian law and with appropriate safeguards. We protect your
            data with access controls, encryption in transit, and secure storage.
          </p>
        </section>

        <section className="mb-4">
          <h4>5. How Long We Keep Your Data</h4>
          <ul>
            <li>
              <strong>Inquiries and leads who do not become patients:</strong> up to 12 months after
              our last contact, then deleted or anonymized
            </li>
            <li>
              <strong>Patient records:</strong> for the retention period required by applicable
              Egyptian health regulations
            </li>
            <li>
              <strong>Newsletter subscriptions:</strong> until you unsubscribe
            </li>
            <li>
              <strong>Website analytics data:</strong> up to 14 months
            </li>
          </ul>
        </section>

        <section className="mb-4">
          <h4>6. Cookies and Advertising Technologies</h4>
          <p>
            Our website may use cookies and similar technologies (such as Meta Pixel, Google
            Analytics, or Google Ads tags) to understand how the site is used and to measure and
            improve our ads. You can block or delete cookies at any time through your browser
            settings; doing so will not stop you from using the site or contacting us.
          </p>
        </section>

        <section className="mb-4">
          <h4>7. Your Rights</h4>
          <p>Under Egypt&apos;s Personal Data Protection Law (Law No. 151 of 2020), you have the right to:</p>
          <ul>
            <li>Know what data we hold about you and request access to it</li>
            <li>Correct or update inaccurate personal data</li>
            <li>Request deletion of your data, subject to medical or legal records we must keep by law</li>
            <li>Restrict or object to certain uses of your data</li>
            <li>Withdraw your consent at any time, without affecting processing done before withdrawal</li>
            <li>Opt out of marketing messages at any time, using the unsubscribe link or by contacting us</li>
          </ul>
          <p>
            To exercise any of these rights, contact us using the details below. We will respond
            within 30 days. You also have the right to lodge a complaint with Egypt&apos;s Personal
            Data Protection Center.
          </p>
        </section>

        <section className="mb-4">
          <h4>8. Children</h4>
          <p>
            We treat the data of patients under 18 with extra care and process it only with the
            consent of a parent or legal guardian.
          </p>
        </section>

        <section className="mb-4">
          <h4>9. Changes to This Policy</h4>
          <p>
            We may update this policy from time to time. The effective date above reflects the
            latest version, and we will notify you of significant changes through our website.
          </p>
        </section>

        <section className="mb-4">
          <h4>10. Contact Us</h4>
          <p>For questions about this policy or to exercise your rights, please contact us:</p>
          <ul>
            <li>
              <strong>Clinic:</strong> CDC (Computerized Dental Clinic)
            </li>
            <li>
              <strong>Locations:</strong> Sheraton (Heliopolis, Cairo) and New Giza (Giza), Egypt
            </li>
            <li>
              <strong>Email:</strong> {contact?.email || "Info@cdccairo.com"}
            </li>
            <li>
              <strong>Phone / WhatsApp:</strong> {contact?.number || "+20 102 222 8284"}
            </li>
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
