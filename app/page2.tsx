"use client";

import { useState } from "react";

const payments = [
  { title: "فودافون كاش", value: "01001196796", owner: "هشام ج***", mark: "V" },
  { title: "InstaPay", value: "01001196796", owner: "هشام ج***", mark: "IP" },
  { title: "البنك الأهلي المصري", value: "0305001661047700014", owner: "هشام جمعه السيد", mark: "NBE" },
];

// Replace these with the factory's real public URLs:
const facebookUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL || "#";
const googleMapsUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "#";

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      alert("تعذر النسخ تلقائيًا. حدّد الرقم وانسخه.");
    }
  }

  return (
    <button className={`copy ${copied ? "copied" : ""}`} onClick={copy}>
      {copied ? "تم النسخ ✓" : "نسخ الرقم"}
    </button>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#" aria-label="Hesham Steel home">
          <img src="/hesham-logo.webp" alt="Hesham Steel" className="brandLogo" />
        </a>

        <div className="navlinks">
          <a href="#products">مجالاتنا</a>
          <a href="#payments">طرق الدفع</a>
          <a href="#contact">تواصل معنا</a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroShade" />
        <div className="heroContent wrap">
          <p className="eyebrow">INDUSTRIAL MANUFACTURING</p>
          <h1>هشام <em>ستيل</em></h1>
          <h2>حلول تصنيع ومعدات صناعية</h2>
          <p className="lead">خبرة صناعية • جودة في التصنيع • شراكة تعتمد عليها</p>
          <a className="primary" href="#contact">
            تواصل مع فريقنا <span>↙</span>
          </a>
        </div>
        <div className="heroLabel">ENGINEERING · PRODUCTION · QUALITY</div>
      </section>

      <section id="products" className="section wrap">
        <div className="sectionTitle">
          <span>01 / WHAT WE DO</span>
          <h2>مجالاتنا الصناعية</h2>
          <p>معدات وحلول تصنيع تخدم احتياجات المصانع</p>
        </div>

        <div className="featureGrid">
          <article className="feature">
            <div className="featureIcon">⚙</div>
            <h3>معدات صناعية</h3>
            <p>حلول ومعدات مخصصة لبيئات الإنتاج.</p>
          </article>
          <article className="feature">
            <div className="featureIcon">▤</div>
            <h3>تصنيع وتجهيز</h3>
            <p>تصميم وتنفيذ حسب متطلبات التشغيل.</p>
          </article>
          <article className="feature">
            <div className="featureIcon">⌁</div>
            <h3>خدمة المصانع</h3>
            <p>تواصل مباشر للاستفسارات وطلبات التوريد.</p>
          </article>
        </div>
      </section>

      <section id="contact" className="contactBand">
        <div className="wrap contactGrid">
          <div>
            <span className="mini">MANAGEMENT</span>
            <h3>الإدارة</h3>
            <a href="tel:01001196796" dir="ltr">01001196796</a>
          </div>
          <div>
            <span className="mini">SALES</span>
            <h3>المبيعات</h3>
            <a href="tel:01009925641" dir="ltr">01009925641</a>
          </div>
        </div>
      </section>

      <section className="section wrap" id="social">
        <div className="sectionTitle">
          <span>02 / FIND US</span>
          <h2>تواصل معنا واعرف موقعنا</h2>
          <p>تابعنا على فيسبوك أو افتح موقع المصنع على الخريطة</p>
        </div>

        <div className="socialGrid">
          <a
            className="socialCard"
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="socialIcon" aria-hidden="true">f</span>
            <div>
              <h3>Facebook</h3>
              <p>تابع منتجاتنا وأحدث أخبار المصنع</p>
            </div>
            <span className="socialArrow" aria-hidden="true">↗</span>
          </a>

          <a
            className="socialCard"
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="socialIcon mapIcon" aria-hidden="true">⌖</span>
            <div>
              <h3>موقع المصنع</h3>
              <p>افتح موقعنا على Google Maps</p>
            </div>
            <span className="socialArrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section id="payments" className="section wrap paymentsSection">
        <div className="sectionTitle">
          <span>03 / PAYMENT DETAILS</span>
          <h2>طرق التحويل البنكي</h2>
          <p>اختر الوسيلة المناسبة، وانسخ بيانات التحويل بضغطة واحدة.</p>
        </div>

        <div className="paymentGrid">
          {payments.map((p) => (
            <article className="payment" key={p.title}>
              <div className="paymentTop">
                <span className="paymentMark">{p.mark}</span>
                <span className="paymentType">TRANSFER METHOD</span>
              </div>
              <h3>{p.title}</h3>
              <div className="account" dir="ltr">{p.value}</div>
              <CopyButton value={p.value} />
              <div className="owner">
                <span>اسم الحساب</span>
                <strong>{p.owner}</strong>
              </div>
            </article>
          ))}
        </div>

        <p className="note">يرجى التأكد من اسم صاحب الحساب قبل إتمام التحويل.</p>
      </section>

      <footer>
        <div className="wrap footer">
          <a className="brand small" href="#" aria-label="Hesham Steel home">
            <img src="/hesham-logo.webp" alt="Hesham Steel" className="brandLogo" />
          </a>
          <span>صناعة موثوقة. شراكة مستمرة.</span>
          <span>© Hesham Steel</span>
        </div>
      </footer>
    </main>
  );
}
