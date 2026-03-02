import React from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const AboutPage = (props) => {
  return (
    <>
      <div className="about-page-container1">
        <Head>
          <title>About-Page - Platefull</title>
          <meta property="og:title" content="About-Page - Platefull" />
          <link rel="canonical" href="https://platefull.teleporthq.app/about" />
        </Head>
        <Navigation></Navigation>
        <main className="about-page-wrapper">
          <section className="about-page-thq-about-hero-elm about-hero">
            <div className="about-page-thq-about-hero-media-elm about-hero-media">
              <section
                data-node-id="about-hero-section"
                className="about-page-thq-about-hero-section-elm"
              >
                <div className="about-page-thq-about-hero-overlay-elm about-hero-overlay">
                  <div>
                    <div className="about-page-container3">
                      <Script
                        html={`<style>
@media (max-width: 767) {
.about-hero-section {
  padding-top: var(--spacing-3xl);
  padding-left: var(--spacing-lg);
  padding-right: var(--spacing-lg);
  padding-bottom: var(--spacing-3xl);
  min-height: 50vh;
}
}

@media (max-width: 479) {
.about-hero-section {
  padding-top: var(--spacing-2xl);
  padding-bottom: var(--spacing-2xl);
}
.about-hero-content .hero-subtitle {
  font-size: var(--font-size-base);
}
}
</style>`}
                      ></Script>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <div className="about-page-thq-about-hero-container-elm about-hero-container">
              <div className="about-page-thq-about-hero-content-elm about-hero-content">
                <h1 className="hero-title">About Platefull</h1>
                <p className="hero-subtitle about-page-thq-hero-subtitle-elm">
                  <span>
                    Platefull is a modern food-focused brand that celebrates the
                    joy of eating well, sharing meals,
                  </span>
                  <br></br>
                  <span>
                    and embracing cultural roots with a contemporary twist.
                  </span>
                  <br></br>
                  Simplifying healthy eating through smart meal planning. We
                  believe that wellness starts with a plate that&apos;s as
                  balanced as your lifestyle.
                </p>
                <div className="about-hero-actions">
                  <a href="/contact#form">
                    <div className="about-page-thq-btn-elm1 btn btn-lg btn-accent">
                      <span>Get Meal Plan Prices</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div>
              <div className="about-page-container5">
                <Script
                  html={`<style>
@media (max-width: 479px) {
.about-hero, .thq-about-hero-section-elm {
  padding: var(--spacing-2xl) var(--spacing-md);
}
}
</style>`}
                ></Script>
              </div>
            </div>
          </section>
          <section className="mission-values about-page-thq-mission-values-elm">
            <div className="mission-values-container">
              <div className="mission-values-split">
                <div className="mission-column">
                  <h2 className="section-title">Our Mission</h2>
                  <p className="section-content">
                    Whether it&apos;s for meal planning, food delivery, or
                    culinary content, Platefull stands for abundance,
                    simplicity, and connection. The brand&apos;s visual language
                    draws inspiration from everyday dining elements like plates
                    and pita bread, rendered through clean geometry and warm
                    tones to reflect comfort, familiarity, and care.
                  </p>
                </div>
                <div className="values-column">
                  <h2 className="section-title">Core Values</h2>
                  <div className="values-list">
                    <div className="value-item">
                      <div className="value-icon-wrapper">
                        <svg
                          width="24"
                          xmlns="http://www.w3.org/2000/svg"
                          height="24"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </div>
                      <span className="section-content">
                        Health-first approach in every plan
                      </span>
                    </div>
                    <div className="value-item">
                      <div className="value-icon-wrapper">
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
                            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8c0 5.5-4.78 10-10 10"></path>
                            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                          </g>
                        </svg>
                      </div>
                      <span className="section-content">
                        Simplicity in preparation and logic
                      </span>
                    </div>
                    <div className="value-item">
                      <div className="value-icon-wrapper">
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
                      <span className="section-content">
                        Consistency for long-term results
                      </span>
                    </div>
                    <div className="value-item">
                      <div className="value-icon-wrapper">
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
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                            <circle r="4" cx="12" cy="7"></circle>
                          </g>
                        </svg>
                      </div>
                      <span className="section-content">
                        Personalization for unique goals
                      </span>
                    </div>
                    <div className="value-item">
                      <div className="value-icon-wrapper">
                        <svg
                          width="24"
                          xmlns="http://www.w3.org/2000/svg"
                          height="24"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M20 6L9 17l-5-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </div>
                      <span className="section-content">
                        Real-life friendly and flexible
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="what-you-get">
            <div className="what-you-get-container">
              <h2 className="section-title">What You Get</h2>
              <div className="what-you-get-grid">
                <div className="get-card">
                  <h3 className="section-subtitle">Weekly Meal Plan</h3>
                  <ul className="get-list">
                    <li className="section-content">
                      <span>7 days of breakfast, lunch, and dinner</span>
                    </li>
                    <li className="section-content">
                      <span>Macro-balanced recipes</span>
                    </li>
                  </ul>
                </div>
                <div className="get-card">
                  <h3 className="section-subtitle">Grocery List</h3>
                  <ul className="get-list">
                    <li className="section-content">
                      <span>Organized by aisle for efficiency</span>
                    </li>
                    <li className="section-content">
                      <span>Exact quantities to reduce waste</span>
                    </li>
                  </ul>
                </div>
                <div className="get-card">
                  <h3 className="section-subtitle">Portion Guidance</h3>
                  <ul className="section-content">
                    <li className="section-content">
                      <span>Visual guides for easy measuring</span>
                    </li>
                    <li className="section-content">
                      <span>Calorie-specific adjustments</span>
                    </li>
                  </ul>
                </div>
                <div className="get-card">
                  <h3 className="section-subtitle">Substitutions</h3>
                  <ul className="section-content">
                    <li className="section-content">
                      <span>Alternative ingredients for allergies</span>
                    </li>
                    <li className="section-content">
                      <span>Seasonal swaps for freshness</span>
                    </li>
                  </ul>
                </div>
                <div className="get-card">
                  <h3 className="section-subtitle">Ongoing Support</h3>
                  <ul className="section-content">
                    <li className="section-content">
                      <span>Direct access to our nutritionists</span>
                    </li>
                    <li className="section-content">
                      <span>Weekly check-ins and motivation</span>
                    </li>
                  </ul>
                </div>
                <div className="decorative-card get-card">
                  <h3 className="section-subtitle">And More...</h3>
                  <p className="section-content">
                    We constantly update our features to serve you better.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="benefits-approach">
            <div className="benefits-container">
              <h2 className="section-title">Our Benefits &amp; Approach</h2>
              <div className="benefits-grid">
                <div className="benefit-item">
                  <div className="benefit-icon">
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
                  <h3 className="section-subtitle">Time-saving</h3>
                  <p className="section-content">
                    Spend less time planning and more time enjoying your meals.
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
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
                        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77a4 4 0 0 1 6.74 0a4 4 0 0 1 4.78 4.78a4 4 0 0 1 0 6.74a4 4 0 0 1-4.77 4.78a4 4 0 0 1-6.75 0a4 4 0 0 1-4.78-4.77a4 4 0 0 1 0-6.76"></path>
                        <path d="m9 12l2 2l4-4"></path>
                      </g>
                    </svg>
                  </div>
                  <h3 className="section-subtitle">Clear Portions</h3>
                  <p className="section-content">
                    Never guess your serving sizes again with our precise
                    guidelines.
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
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
                        <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"></path>
                        <path d="m14.45 13.39l5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837a.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95M2 15l6 6"></path>
                        <path d="m7 20l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"></path>
                      </g>
                    </svg>
                  </div>
                  <h3 className="section-subtitle">Flexible Preferences</h3>
                  <p className="section-content">
                    Plans that adapt to your dietary needs and personal tastes.
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M16 5H3m13 7H3m8 7H3m12-1l2 2l4-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </div>
                  <h3 className="section-subtitle">Simple Weekly Structure</h3>
                  <p className="section-content">
                    Organized layouts that make your week predictable and calm.
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </div>
                  <h3 className="section-subtitle">Healthy Variety</h3>
                  <p className="section-content">
                    Explore new flavors while staying on track with your health
                    goals.
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M20 6L9 17l-5-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </div>
                  <h3 className="section-subtitle">Easy to Follow</h3>
                  <p className="section-content">
                    Step-by-step instructions designed for real-world kitchens.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="about-page-thq-founder-note-elm founder-note">
            <div className="founder-note-container">
              <div className="founder-card">
                <div className="founder-quote-icon">
                  <svg
                    width="48"
                    xmlns="http://www.w3.org/2000/svg"
                    height="48"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V9C12.017 6.79086 13.8079 5 16.017 5H19.017C21.2261 5 23.017 6.79086 23.017 9V15C23.017 17.2091 21.2261 19 19.017 19H16.017C15.4647 19 15.017 19.4477 15.017 20V21H14.017ZM2.01697 21L2.01697 18C2.01697 16.8954 2.9124 16 4.01697 16H7.01697C7.56925 16 8.01697 15.5523 8.01697 15V9C8.01697 8.44772 7.56925 8 7.01697 8H4.01697C3.46468 8 3.01697 8.44772 3.01697 9V12C3.01697 12.5523 2.56925 13 2.01697 13H0.0169678V9C0.0169678 6.79086 1.80783 5 4.01697 5H7.01697C9.22611 5 11.017 6.79086 11.017 9V15C11.017 17.2091 9.22611 19 7.01697 19H4.01697C3.46468 19 3.01697 19.4477 3.01697 20V21H2.01697Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
                <p className="section-content">
                  &quot;We started Platefull because we saw too many people
                  sacrificing their health for convenience. Our philosophy is
                  simple: healthy eating shouldn&apos;t be a chore or a luxury.
                  It should be an accessible, sustainable, and delicious part of
                  your everyday life. We&apos;re here to help you fall in love
                  with your plate again.&quot;
                </p>
                <div className="founder-info">
                  <div className="founder-avatar-placeholder">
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
                        <circle r="5" cx="12" cy="8"></circle>
                        <path d="M20 21a8 8 0 0 0-16 0"></path>
                      </g>
                    </svg>
                  </div>
                  <div className="founder-text">
                    <span className="section-subtitle">Sarah Mitchell</span>
                    <span className="section-content">
                      Founder &amp; Head Nutritionist
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="about-page-thq-pricing-cta-elm pricing-cta">
            <div className="pricing-cta-overlay"></div>
            <div className="pricing-cta-container">
              <div className="pricing-cta-content">
                <h2 className="section-title">
                  Want a custom plan and pricing?
                </h2>
                <p className="section-content">
                  Let’s find the perfect fit for your lifestyle and goals.
                </p>
                <a href="/contact#form">
                  <div className="btn-xl btn-primary btn">
                    <span>Request Your Custom Price</span>
                  </div>
                </a>
              </div>
            </div>
          </section>
        </main>
        <div className="about-page-container6">
          <div className="about-page-container7">
            <Script
              html={`<script defer data-name="about-page-interactions">
(function(){
  // Simple scroll reveal for cards using Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
        revealOnScroll.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Apply to cards and benefit items
  document.querySelectorAll(".get-card, .benefit-item, .value-item").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "all 0.6s ease-out"
    revealOnScroll.observe(el)
  })

  // Stagger the animation delays for grid items
  document.querySelectorAll(".what-you-get-grid, .benefits-grid").forEach((grid) => {
    const children = grid.children
    for (let i = 0; i < children.length; i++) {
      children[i].style.transitionDelay = \`\${i * 100}ms\`
    }
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
        <Footer imageSrc="/erasebg-transformed%20(2)1-200h.png"></Footer>
      </div>
      <style jsx>
        {`
          .about-page-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .about-page-thq-about-hero-elm {
            width: 100%;
            display: flex;
            position: relative;
          }
          .about-page-thq-about-hero-media-elm {
            width: 100%;
            height: 100%;
          }
          .about-page-thq-about-hero-section-elm {
            width: 100%;
            height: 100%;
            display: flex;
            padding: var(--spacing-4xl) var(--spacing-2xl);
            position: relative;
            min-height: 80vh;
            align-items: center;
            flex-direction: column;
            background-size: cover;
            justify-content: center;
            background-image: url('/platefull%20-%20brand%20guideline%20(updated)_page-0026-1500h.jpg');
            background-position: center;
          }
          .about-page-thq-about-hero-overlay-elm {
            width: 100%;
            height: 100%;
          }
          .about-page-container3 {
            display: contents;
          }
          .about-page-thq-about-hero-container-elm {
            width: 100%;
            display: flex;
            justify-content: center;
          }
          .about-page-thq-about-hero-content-elm {
            width: 100%;
            display: flex;
            position: relative;
            max-width: 800px;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .about-page-thq-btn-elm1 {
            display: none;
          }
          .about-page-container5 {
            display: contents;
          }
          .about-page-thq-founder-note-elm {
            display: none;
          }
          .about-page-thq-pricing-cta-elm {
            display: none;
          }
          .about-page-container6 {
            display: none;
          }
          .about-page-container7 {
            display: contents;
          }
          @media (max-width: 991px) {
            .about-page-thq-about-hero-section-elm {
              min-height: 60vh;
            }
          }
          @media (max-width: 767px) {
            .about-page-thq-about-hero-section-elm {
              padding: var(--spacing-3xl) var(--spacing-lg);
              min-height: 50vh;
            }
            .about-page-thq-hero-subtitle-elm {
              font-size: var(--font-size-lg);
            }
          }
          @media (max-width: 390px) {
            .about-page-thq-mission-values-elm {
              width: auto;
              height: 730px;
              padding-top: 0px;
              padding-bottom: 0px;
            }
          }
        `}
      </style>
    </>
  )
}

export default AboutPage
