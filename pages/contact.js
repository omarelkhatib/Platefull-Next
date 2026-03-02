import React from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const ContactPage = (props) => {
  return (
    <>
      <div className="contact-page-container1">
        <Head>
          <title>Contact-Page - Platefull</title>
          <meta property="og:title" content="Contact-Page - Platefull" />
          <link
            rel="canonical"
            href="https://platefull.teleporthq.app/contact"
          />
        </Head>
        <Navigation></Navigation>
        <section className="contact-page-thq-contact-header-elm contact-header">
          <div className="contact-page-thq-contact-header-media-elm contact-header-media">
            <img
              alt="Fresh healthy meal ingredients"
              src="/new-top-1500h.jpg"
              className="contact-page-thq-contact-header-image-elm contact-header-image"
            />
            <div className="contact-page-thq-contact-header-overlay-elm contact-header-overlay"></div>
          </div>
          <div className="contact-page-thq-contact-header-container-elm contact-header-container">
            <div className="contact-page-thq-contact-header-content-elm contact-header-content">
              <h1 className="contact-page-thq-hero-title-elm contact-page-hero-title hero-title">
                Contact Platefull
              </h1>
              <p className="contact-page-thq-hero-subtitle-elm hero-subtitle">
                Ready to transform your eating habits? Request your personalized
                meal plan pricing today and take the first step toward a
                healthier, simpler lifestyle.
              </p>
            </div>
          </div>
        </section>
        <section
          id="form"
          className="contact-page-thq-pricing-request-section-elm pricing-request-section"
        >
          <div className="pricing-request-container">
            <div className="pricing-request-card">
              <form
                name="platefull-pricing"
                method="POST"
                data-netlify="true"
                data-form-id="7530ba4b-2bf6-4156-a3d6-2abbf2043aa1"
                className="pricing-form"
              >
                <input
                  type="hidden"
                  id="thq_form-name_WMTt"
                  name="form-name"
                  value="platefull-pricing"
                  data-form-field-id="thq_form-name_WMTt"
                />
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="full-name" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="full-name"
                      name="full-name"
                      required="true"
                      placeholder="John Doe"
                      data-form-field-id="full-name"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required="true"
                      placeholder="hello@example.com"
                      data-form-field-id="email"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+961 XX XXX XXX"
                      data-form-field-id="phone"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="goal" className="form-label">
                      Primary Goal
                    </label>
                    <select
                      id="goal"
                      name="goal"
                      required="true"
                      data-form-field-id="goal"
                      className="form-select"
                    >
                      <option value="true" disabled="true" selected="true">
                        Select your goal
                      </option>
                      <option value="weight-loss">Weight Loss</option>
                      <option value="balanced">Balanced Lifestyle</option>
                      <option value="muscle">Muscle &amp; High Protein</option>
                      <option value="family">Family / Busy Schedule</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="meals" className="form-label">
                      Meals Per Day
                    </label>
                    <select
                      id="meals"
                      name="meals"
                      required="true"
                      data-form-field-id="meals"
                      className="form-select"
                    >
                      <option value="1">1 Meal</option>
                      <option value="2">2 Meals</option>
                      <option value="3">3 Meals + Snacks</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="budget" className="form-label">
                      Weekly Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      required="true"
                      data-form-field-id="budget"
                      className="form-select"
                    >
                      <option value="standard">Standard Plan</option>
                      <option value="premium">Premium Organic</option>
                      <option value="flexible">Flexible / Custom</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="start-date" className="form-label">
                      Preferred Start Date
                    </label>
                    <input
                      type="date"
                      id="start-date"
                      name="start-date"
                      required="true"
                      data-form-field-id="start-date"
                      className="form-input"
                    />
                  </div>
                  <div className="full-width form-group">
                    <label className="form-label">Dietary Preferences</label>
                    <div className="checkbox-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          id="thq_pref_8WWp"
                          name="pref"
                          value="vegetarian"
                          data-form-field-id="thq_pref_8WWp"
                        />
                        <span>
                          {' '}
                          Vegetarian
                          <span
                            dangerouslySetInnerHTML={{
                              __html: ' ',
                            }}
                          />
                        </span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          id="thq_pref_qKCD"
                          name="pref"
                          value="vegan"
                          data-form-field-id="thq_pref_qKCD"
                        />
                        <span>
                          {' '}
                          Vegan
                          <span
                            dangerouslySetInnerHTML={{
                              __html: ' ',
                            }}
                          />
                        </span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          id="thq_pref_TAR8"
                          name="pref"
                          value="keto"
                          data-form-field-id="thq_pref_TAR8"
                        />
                        <span>
                          {' '}
                          Keto
                          <span
                            dangerouslySetInnerHTML={{
                              __html: ' ',
                            }}
                          />
                        </span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          id="thq_pref_D35x"
                          name="pref"
                          value="paleo"
                          data-form-field-id="thq_pref_D35x"
                        />
                        <span>
                          {' '}
                          Paleo
                          <span
                            dangerouslySetInnerHTML={{
                              __html: ' ',
                            }}
                          />
                        </span>
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          id="thq_pref_7vY-"
                          name="pref"
                          value="gluten-free"
                          data-form-field-id="thq_pref_7vY-"
                        />
                        <span>
                          {' '}
                          Gluten-Free
                          <span
                            dangerouslySetInnerHTML={{
                              __html: ' ',
                            }}
                          />
                        </span>
                      </label>
                    </div>
                  </div>
                  <div className="full-width form-group">
                    <label htmlFor="notes" className="form-label">
                      Allergies / Special Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      placeholder="Tell us about any specific requirements..."
                      data-form-field-id="notes"
                      className="form-textarea"
                    ></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button
                    id="thq_button_znGn"
                    name="button"
                    type="submit"
                    data-form-field-id="thq_button_znGn"
                    className="btn btn-lg btn-accent"
                  >
                    Request Prices
                  </button>
                </div>
              </form>
              <div
                id="success-message"
                className="contact-page-thq-success-message-elm success-message"
              >
                <div className="success-icon">
                  <svg
                    width="48"
                    xmlns="http://www.w3.org/2000/svg"
                    height="48"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle r="10" cx="12" cy="12"></circle>
                      <path d="m9 12l2 2l4-4"></path>
                    </g>
                  </svg>
                </div>
                <h2 className="section-title">Request Received!</h2>
                <p className="section-content">
                  Thanks! We’ll email you within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-info-section">
          <div className="contact-info-container">
            <div className="contact-info-grid">
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                      <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                    </g>
                  </svg>
                </div>
                <div className="info-text">
                  <h3 className="section-subtitle">Email Us</h3>
                  <p className="section-content">hello@platefull.app</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                      <circle r="3" cx="12" cy="10"></circle>
                    </g>
                  </svg>
                </div>
                <div className="info-text">
                  <h3 className="section-subtitle">Our Location</h3>
                  <p className="section-content">Beirut, Lebanon</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 6v6l4 2"></path>
                      <circle r="10" cx="12" cy="12"></circle>
                    </g>
                  </svg>
                </div>
                <div className="info-text">
                  <h3 className="section-subtitle">Operating Hours</h3>
                  <p className="section-content">Mon–Sat: 9:00 AM – 6:00 PM</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="2"
                        y="2"
                        rx="5"
                        ry="5"
                        width="20"
                        height="20"
                      ></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"></path>
                    </g>
                  </svg>
                </div>
                <div className="info-text">
                  <h3 className="section-subtitle">Follow Us</h3>
                  <div className="social-links">
                    <a href="#">
                      <div aria-label="Instagram" className="social-link">
                        <svg
                          width="20"
                          xmlns="http://www.w3.org/2000/svg"
                          height="20"
                          viewBox="0 0 24 24"
                        >
                          <g
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect
                              x="2"
                              y="2"
                              rx="5"
                              ry="5"
                              width="20"
                              height="20"
                            ></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"></path>
                          </g>
                        </svg>
                      </div>
                    </a>
                    <a href="#">
                      <div aria-label="TikTok" className="social-link">
                        <svg
                          width="20"
                          xmlns="http://www.w3.org/2000/svg"
                          height="20"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M21 7.917v4.034A9.95 9.95 0 0 1 16 10v4.5a6.5 6.5 0 1 1-8-6.326V12.5a2.5 2.5 0 1 0 4 2V3h4.083A6.005 6.005 0 0 0 21 7.917"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fallback-support-section">
          <div className="fallback-support-container">
            <div className="support-list">
              <div className="support-item">
                <p className="section-content">
                  <span>
                    {' '}
                    Prefer email?
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                  <a href="mailto:hello@platefull.app?subject=">
                    <div className="contact-page-thq-support-link-elm">
                      <span>hello@platefull.app</span>
                    </div>
                  </a>
                </p>
              </div>
              <div className="support-item">
                <p className="section-content">
                  Our team typically responds within 24 hours to all pricing
                  inquiries.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="how-it-works-cta">
          <div className="how-it-works-container">
            <h2 className="text-center section-title">How It Works</h2>
            <div className="steps-horizontal">
              <div className="step-item">
                <div className="step-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle r="10" cx="12" cy="12"></circle>
                      <circle r="6" cx="12" cy="12"></circle>
                      <circle r="2" cx="12" cy="12"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">Choose your goal</h3>
              </div>
              <div className="step-connector"></div>
              <div className="step-item">
                <div className="step-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path>
                      <circle r="3" cx="12" cy="12"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">Pick your preferences</h3>
              </div>
              <div className="step-connector"></div>
              <div className="step-item">
                <div className="step-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11l3 3L22 4"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="section-subtitle">Receive your weekly plan</h3>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-page-thq-final-cta-banner-elm final-cta-banner">
          <div className="final-cta-container">
            <div className="cta-alert-card">
              <div className="cta-alert-content">
                <h2 className="section-title">
                  Ready to know your meal plan price?
                </h2>
                <p className="section-content">
                  Request a custom quote based on your unique dietary needs and
                  goals.
                </p>
              </div>
              <div className="cta-alert-action">
                <a href="#form">
                  <div className="btn-xl btn btn-accent">
                    <span>Get Meal Plan Prices</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className="contact-page-container2">
          <div className="contact-page-container3">
            <Script
              html={`<style>
        @keyframes fadeInDown {from {opacity: 0;
transform: translateY(-30px);}
to {opacity: 1;
transform: translateY(0);}}@keyframes fadeInUp {from {opacity: 0;
transform: translateY(30px);}
to {opacity: 1;
transform: translateY(0);}}@keyframes scaleIn {from {opacity: 0;
transform: scale(0.95);}
to {opacity: 1;
transform: scale(1);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="contact-page-container4">
          <div className="contact-page-container5">
            <Script
              html={`<script defer data-name="pricing-form-handler">
(function(){
  const pricingForm = document.querySelector(".pricing-form")
  const successMessage = document.getElementById("success-message")

  if (pricingForm) {
    pricingForm.addEventListener("submit", (e) => {
      // Netlify handles the submission natively.
      // We use JavaScript only to provide the UI feedback requested in the specs.
      // In a real production environment with Netlify, the page would reload
      // unless we use AJAX, but per instructions we maintain native submission
      // and only use JS for visual enhancements.
      // To simulate the success state display for this demo:
      // pricingForm.style.display = 'none';
      // successMessage.style.display = 'block';
      // successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    })
  }

  // Handle intersection observer for staggered reveals
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  document.querySelectorAll(".info-card, .step-item").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "all 0.6s ease-out"
    observer.observe(el)
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
        <Footer></Footer>
      </div>
      <style jsx>
        {`
          .contact-page-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .contact-page-thq-contact-header-elm {
            animation-name: none;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .contact-page-thq-contact-header-media-elm {
            animation-name: none;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .contact-page-thq-contact-header-image-elm {
            animation-name: none;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .contact-page-thq-contact-header-overlay-elm {
            animation-name: none;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .contact-page-thq-contact-header-container-elm {
            animation-name: slideInDown;
            animation-delay: 0s;
            animation-duration: 700ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .contact-page-thq-contact-header-content-elm {
            animation-name: none;
            animation-delay: 0s;
            animation-duration: 700ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .contact-page-thq-hero-title-elm {
            animation-name: none;
            animation-delay: 0s;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .contact-page-thq-hero-subtitle-elm {
            animation-name: none;
            animation-delay: 0s;
            animation-duration: 300ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .contact-page-thq-pricing-request-section-elm {
            display: none;
          }
          .contact-page-thq-success-message-elm {
            display: none;
          }
          .contact-page-thq-support-link-elm {
            color: var(--color-primary);
            font-weight: var(--font-weight-medium);
            border-bottom: 1px solid var(--color-primary);
            text-decoration: none;
          }
          .contact-page-thq-final-cta-banner-elm {
            background-color: #254e35;
          }
          .contact-page-container2 {
            display: none;
          }
          .contact-page-container3 {
            display: contents;
          }
          .contact-page-container4 {
            display: none;
          }
          .contact-page-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default ContactPage
