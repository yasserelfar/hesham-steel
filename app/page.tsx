"use client";

import { useState } from "react";

const payments = [
  { title: "فودافون كاش", value: "01001196796", owner: "هشام ج***", mark: "Vodafone Cash" },
  { title: "InstaPay", value: "01001196796", owner: "هشام ج***", mark: "InstaPay" },
  { title: "البنك الأهلي المصري", value: "0305001661047700014", owner: "هشام جمعه السيد", mark: "NBE" },
];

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
      alert("تعذر النسخ تلقائيًا. حدّد البيانات وانسخها.");
    }
  }
  return (
    <button className={`copyButton ${copied ? "copied" : ""}`} onClick={copy}>
      {copied ? "تم النسخ ✓" : "نسخ البيانات"}
    </button>
  );
}

function ProductCard({ label, title, description, image }: {
  label: string; title: string; description: string; image: string;
}) {
  return (
    <article className="productCard">
      <div className="productPhoto">
        <span className="productLabel">{label}</span>
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="productInfo">
        <h3>{title}</h3>
        <p>{description}</p>
        <a className="productLink" href="#contact">
          <span aria-hidden="true">↗</span> استفسر عن المنتج
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <div className="wrap headerInner">
          <a className="brand" href="#" aria-label="Hesham Steel">
            <img className="brandLogo" src="/hesham-logo.webp" alt="Hesham Steel" />
          </a>
          <nav className="navLinks" aria-label="القائمة الرئيسية">
            <a href="#">الرئيسية</a>
            <a href="#products">منتجاتنا</a>
            <a href="#about">عن المصنع</a>
            <a href="#payments">طرق الدفع</a>
            <a href="#contact">تواصل معنا</a>
          </nav>
          <a className="headerCall" href="tel:01001196796">اتصل بنا ↗</a>
        </div>
      </header>

      <section className="hero">
        <div className="heroText">
          <p className="heroKicker">INDUSTRIAL MACHINERY · HESHAM STEEL</p>
          <h1>هشام <span>ستيل</span></h1>
          <h2>معدات تصنيع صناعية<br />مصممة لاحتياجات الإنتاج</h2>
          <p className="heroLead">
            حلول ومعدات لقطاع تصنيع الأغذية، مع اهتمام بالتفاصيل وجودة التصنيع
            والتواصل المباشر مع عملائنا.
          </p>
          <div className="heroActions">
            <a className="btnPrimary" href="#contact">تواصل مع المصنع</a>
          </div>
        </div>
        <div className="heroMedia">
          <img src="/industrial-meat-grinder.jpg" alt="ماكينة فرم لحوم صناعية من Hesham Steel" />
          <div className="imageCaption">معدات صناعية وتجهيزات إنتاج</div>
        </div>
      </section>

      <section className="proofStrip wrap" aria-label="مميزاتنا">
        <div className="proofItem"><span className="proofNumber">01</span><span className="proofText">تصنيع وتجهيز<br />حسب متطلبات التشغيل</span></div>
        <div className="proofItem"><span className="proofNumber">02</span><span className="proofText">معدات مخصصة<br />لبيئات الإنتاج</span></div>
        <div className="proofItem"><span className="proofNumber">03</span><span className="proofText">تواصل مباشر<br />مع فريق المصنع</span></div>
        <div className="proofItem"><span className="proofNumber">04</span><span className="proofText">دعم واستفسارات<br />قبل وبعد التوريد</span></div>
      </section>

   

  
      <section id="contact" className="contactBand">
        <div className="wrap contactGrid">
          <a className="contactCell" href={facebookUrl} target="_blank" rel="noopener noreferrer">
            <span className="contactIcon">f</span><div><small>FACEBOOK</small><strong>تابعنا على فيسبوك</strong><p>صفحة المصنع الرسمية</p></div>
          </a>
          <a className="contactCell" href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
            <span className="contactIcon">⌖</span><div><small>GOOGLE MAPS</small><strong>موقع المصنع</strong><p>افتح الموقع والاتجاهات</p></div>
          </a>
          <a className="contactCell" href="tel:01001196796">
            <span className="contactIcon">☎</span><div><small>MANAGEMENT</small><strong dir="ltr">01001196796</strong><p>الإدارة</p></div>
          </a>
          <a className="contactCell" href="tel:01009925641">
            <span className="contactIcon">☎</span><div><small>SALES</small><strong dir="ltr">01009925641</strong><p>المبيعات</p></div>
          </a>
        </div>
      </section>

      <section id="payments" className="section wrap">
        <div className="sectionHead">
          <div><p className="sectionEyebrow">PAYMENT DETAILS</p><h2>طرق التحويل البنكي</h2></div>
          <p>بيانات التحويل متاحة للنسخ المباشر. راجع اسم صاحب الحساب قبل تنفيذ أي تحويل.</p>
          <span className="sectionIndex">03 / PAYMENTS</span>
        </div>
        <div className="paymentGrid">
          {payments.map((p) => (
            <article className="paymentCard" key={p.title}>
              <div className="paymentHead"><span className="paymentBrand">{p.mark}</span><span className="paymentType">TRANSFER METHOD</span></div>
              <h3>{p.title}</h3>
              <div className="paymentValue" dir="ltr">{p.value}</div>
              <CopyButton value={p.value} />
              <div className="accountOwner"><span>اسم الحساب</span><strong>{p.owner}</strong></div>
            </article>
          ))}
        </div>
        <p className="paymentNote">يرجى التأكد من بيانات المستفيد قبل إتمام التحويل.</p>
      </section>

      <footer className="footer">
        <div className="wrap footerInner">
          <img className="footerLogo" src="/hesham-logo.webp" alt="Hesham Steel" />
          <span className="footerTagline">معدات صناعية. شراكة مستمرة.</span>
          <nav className="footerLinks"><a href="#products">المنتجات</a><a href="#contact">التواصل</a><a href="#payments">التحويلات</a></nav>
          <span className="footerMeta">© Hesham Steel</span>
        </div>
      </footer>
    </main>
  );
}
