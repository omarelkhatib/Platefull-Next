import React from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const Home = (props) => {
  return (
    <>
      <div className="home-container1">
        <Head>
          <title>Platefull</title>
          <meta property="og:title" content="Platefull" />
          <link rel="canonical" href="https://platefull.teleporthq.app/" />
        </Head>
        <Navigation></Navigation>
        <section className="home-hero">
          <div className="home-hero-media">
            <img
              alt="Healthy meal prep with fresh greens and proteins"
              src="/chatgpt%20image%20feb%2025%2C%202026%2C%2012_52_27%20pm-1500h.png"
              className="home-hero-img"
            />
            <div className="home-thq-home-hero-overlay-elm home-hero-overlay"></div>
          </div>
          <div className="home-thq-home-hero-content-wrapper-elm home-hero-content-wrapper">
            <div className="home-hero-container">
              <div className="home-hero-text-block">
                <h1 className="home-thq-hero-title-elm hero-title">
                  Healthy meal plans made simple.
                </h1>
                <p className="home-thq-hero-subtitle-elm hero-subtitle">
                  Experience the perfect balance of convenience and nutrition.
                  Our personalized meal plans are designed to fit your
                  lifestyle, ensuring every bite brings you closer to your
                  wellness goals without the stress of prep.
                </p>
                <div className="home-hero-actions">
                  <a href="/contact#form">
                    <div className="btn btn-lg btn-accent">
                      <span>Get Meal Plan Prices</span>
                    </div>
                  </a>
                  <a href="#how-it-works">
                    <div className="btn btn-lg btn-outline">
                      <span>How it works</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="how-it-works">
          <div className="how-it-works-container">
            <div className="how-it-works-header">
              <h2 className="home-thq-section-title-elm1 section-title">
                Your Path to Better Eating
              </h2>
              <p className="section-content">
                Getting started with Platefull is as easy as 1-2-3. We handle
                the complexity so you can enjoy the results.
              </p>
            </div>
            <div className="how-it-works-steps">
              <div className="how-it-works-step">
                <div className="how-it-works-icon-box">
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
                  <span className="how-it-works-number">01</span>
                </div>
                <h3 className="how-it-works-title">Choose your goal</h3>
                <p className="section-content">
                  Whether it&apos;s weight loss, muscle gain, or simply eating
                  cleaner, we have a plan tailored for your journey.
                </p>
              </div>
              <div className="how-it-works-step">
                <div className="how-it-works-icon-box">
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
                  <span className="how-it-works-number">02</span>
                </div>
                <h3 className="how-it-works-title">Pick your preferences</h3>
                <p className="section-content">
                  Tell us what you love and what you don&apos;t. Our chefs
                  customize every recipe to match your unique palate.
                </p>
              </div>
              <div className="how-it-works-step">
                <div className="how-it-works-icon-box">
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
                      <path d="M8 2v4m8-4v4"></path>
                      <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                      <path d="M3 10h18"></path>
                    </g>
                  </svg>
                  <span className="how-it-works-number">03</span>
                </div>
                <h3 className="how-it-works-title">Receive your weekly plan</h3>
                <p className="section-content">
                  Get your organized meal schedule and grocery list delivered
                  straight to your inbox every week.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="meal-plan-options">
          <div className="meal-plan-container">
            <div className="meal-plan-header">
              <h2 className="section-title">Meal Plan Options</h2>
              <p className="section-content">
                Expertly curated plans for every lifestyle and dietary need.
              </p>
            </div>
            <div className="meal-plan-grid">
              <div className="meal-plan-card">
                <div className="meal-plan-image-wrap">
                  <img
                    alt="Weight Loss Plan"
                    src="/weight%20loss-1500w.jpg"
                    className="meal-plan-img"
                  />
                </div>
                <div className="meal-plan-body">
                  <h3 className="meal-plan-title">Weight Loss Plan</h3>
                  <ul className="meal-plan-features">
                    <li className="section-content">
                      <span>Calorie-controlled portions</span>
                    </li>
                    <li className="section-content">
                      <span>Metabolism-boosting ingredients</span>
                    </li>
                    <li className="section-content">
                      <span>Low-carb alternatives available</span>
                    </li>
                  </ul>
                  <a href="/contact#form">
                    <div className="btn-link btn">
                      <span>Get prices</span>
                    </div>
                  </a>
                </div>
              </div>
              <div className="meal-plan-card">
                <div className="meal-plan-image-wrap">
                  <img
                    alt="Balanced Lifestyle"
                    src="/balanced-1500w.jpg"
                    className="meal-plan-img"
                  />
                </div>
                <div className="meal-plan-body">
                  <h3 className="meal-plan-title">Balanced Lifestyle</h3>
                  <ul className="meal-plan-features">
                    <li className="section-content">
                      <span>Whole-food focused nutrition</span>
                    </li>
                    <li className="section-content">
                      <span>Sustainable energy throughout the day</span>
                    </li>
                    <li className="section-content">
                      <span>Diverse seasonal ingredients</span>
                    </li>
                  </ul>
                  <a href="/contact#form">
                    <div className="btn-link btn">
                      <span>Get prices</span>
                    </div>
                  </a>
                </div>
              </div>
              <div className="meal-plan-card">
                <div className="meal-plan-image-wrap">
                  <img
                    alt="Muscle &amp; High Protein"
                    src="/muscle-1500w.jpg"
                    className="meal-plan-img"
                  />
                </div>
                <div className="meal-plan-body">
                  <h3 className="meal-plan-title">Muscle &amp; High Protein</h3>
                  <ul className="meal-plan-features">
                    <li className="section-content">
                      <span>Protein-rich meal structures</span>
                    </li>
                    <li className="section-content">
                      <span>Optimized for recovery and growth</span>
                    </li>
                    <li className="section-content">
                      <span>Clean complex carbohydrates</span>
                    </li>
                  </ul>
                  <a href="/contact#form">
                    <div className="btn-link btn">
                      <span>Get prices</span>
                    </div>
                  </a>
                </div>
              </div>
              <div className="meal-plan-card">
                <div className="meal-plan-image-wrap">
                  <img
                    alt="Family / Busy Schedule"
                    src="/busy-1500w.jpg"
                    className="meal-plan-img"
                  />
                </div>
                <div className="meal-plan-body">
                  <h3 className="meal-plan-title">Family / Busy Schedule</h3>
                  <ul className="meal-plan-features">
                    <li className="section-content">
                      <span>Quick 20-minute prep options</span>
                    </li>
                    <li className="section-content">
                      <span>Kid-friendly nutritious recipes</span>
                    </li>
                    <li className="section-content">
                      <span>Bulk-cook strategies included</span>
                    </li>
                  </ul>
                  <a href="/contact#form">
                    <div className="btn-link btn">
                      <span>Get prices</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="why-platefull">
          <div className="why-platefull-container">
            <div className="why-platefull-header">
              <h2 className="section-title">Why Platefull</h2>
              <p className="section-content">
                We go beyond just recipes. We provide a complete ecosystem for a
                healthier you.
              </p>
            </div>
            <div className="why-platefull-grid">
              <div className="home-thq-why-platefull-item-elm1 why-platefull-item">
                <div className="why-platefull-icon">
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
                <h3 className="why-platefull-label">Time-saving</h3>
                <p className="section-content">
                  Reduce your grocery shopping and meal prep time by up to 5
                  hours a week.
                </p>
              </div>
              <div className="home-thq-why-platefull-item-elm2 why-platefull-item">
                <div className="why-platefull-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M9 12.75L11.25 15L15 9.75M21 12a9 9 0 1 1-18 0a9 9 0 0 1 18 0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="why-platefull-label">Clear portions</h3>
                <p className="section-content">
                  Precise measurements to ensure you hit your macros without the
                  guesswork.
                </p>
              </div>
              <div className="home-thq-why-platefull-item-elm3 why-platefull-item">
                <div className="why-platefull-icon">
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
                <h3 className="why-platefull-label">Flexible preferences</h3>
                <p className="section-content">
                  Swap meals and adjust ingredients to match your seasonal
                  cravings.
                </p>
              </div>
              <div className="home-thq-why-platefull-item-elm4 why-platefull-item">
                <div className="why-platefull-icon">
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
                      <path d="M8 2v4m8-4v4"></path>
                      <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                      <path d="M3 10h18"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="why-platefull-label">Simple weekly structure</h3>
                <p className="section-content">
                  A clear, easy-to-follow calendar that takes the decision
                  fatigue out of eating.
                </p>
              </div>
              <div className="home-thq-why-platefull-item-elm5 why-platefull-item">
                <div className="why-platefull-icon">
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
                <h3 className="why-platefull-label">Healthy variety</h3>
                <p className="section-content">
                  Over 500+ nutritionist-approved recipes to keep your palate
                  excited.
                </p>
              </div>
              <div className="home-thq-why-platefull-item-elm6 why-platefull-item">
                <div className="why-platefull-icon">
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
                <h3 className="why-platefull-label">Easy to follow</h3>
                <p className="section-content">
                  Step-by-step instructions that make even complex meals feel
                  like a breeze.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="home-thq-testimonials-elm testimonials">
          <div className="testimonials-container">
            <div className="testimonials-header">
              <h2 className="home-thq-section-title-elm4 section-title">
                What Our Community Says
              </h2>
              <p className="home-thq-section-content-elm34 section-content">
                Join thousands of happy customers who have transformed their
                relationship with food.
              </p>
            </div>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-rating">
                  <span>★★★★★</span>
                </div>
                <p className="testimonial-quote">
                  &quot;Platefull has completely changed my busy work weeks. I
                  no longer spend Sunday nights stressed about what to eat. The
                  meals are delicious and so easy to prep!&quot;
                </p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar-placeholder">
                    <span>SC</span>
                  </div>
                  <div className="testimonial-info">
                    <span className="testimonial-name">Sarah Chen</span>
                    <span className="testimonial-role">
                      Marketing Executive
                    </span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-rating">
                  <span>★★★★★</span>
                </div>
                <p className="testimonial-quote">
                  &quot;The High Protein plan helped me reach my fitness goals
                  faster than any other service. The variety is amazing, and I
                  never feel like I&apos;m on a &apos;diet&apos;.&quot;
                </p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar-placeholder">
                    <span>MR</span>
                  </div>
                  <div className="testimonial-info">
                    <span className="testimonial-name">Marcus Reed</span>
                    <span className="testimonial-role">Fitness Enthusiast</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-rating">
                  <span>★★★★★</span>
                </div>
                <p className="testimonial-quote">
                  &quot;As a parent, the Family plan is a lifesaver. My kids
                  actually enjoy the vegetables now, and I love knowing
                  they&apos;re getting a balanced meal every night.&quot;
                </p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar-placeholder">
                    <span>JL</span>
                  </div>
                  <div className="testimonial-info">
                    <span className="testimonial-name">Jessica Lewis</span>
                    <span className="testimonial-role">Mother of Two</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="home-thq-final-cta-banner-elm home-final-cta-banner">
          <div className="final-cta-container">
            <div className="final-cta-content">
              <h2 className="section-title">
                Ready to know your meal plan price?
              </h2>
              <p className="section-content">
                Take the first step towards a healthier, simpler lifestyle
                today. Our team is ready to build your custom quote.
              </p>
              <a href="/contact#form">
                <div className="home-thq-btn-elm7 btn-xl btn btn-accent">
                  <span>Get Meal Plan Prices</span>
                </div>
              </a>
            </div>
          </div>
        </section>
        <div className="home-container2">
          <div className="home-container3">
            <Script
              html={`<script defer data-name="platefull-interactions">
(function(){
  // Intersection Observer for staggered reveals
  const revealElements = document.querySelectorAll(".how-it-works-step, .meal-plan-card, .why-platefull-item, .testimonial-card")

  const revealOnScroll = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
          }, index * 100)
          revealOnScroll.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.1,
    }
  )

  revealElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out"
    revealOnScroll.observe(el)
  })

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
        <Footer
          imageSrc="/erasebg-transformed%20(2)1-200h.png"
          rootClassName="footerroot-class-name"
        ></Footer>
      </div>
      <style jsx>
        {`
          .home-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .home-thq-home-hero-overlay-elm {
            opacity: 0.45;
          }
          .home-thq-home-hero-content-wrapper-elm {
            animation-name: slideInDown;
            animation-delay: 0s;
            animation-duration: 700ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .home-thq-hero-title-elm {
            animation-name: slideInDown;
            animation-delay: 0s;
            animation-duration: 700ms;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .home-thq-hero-subtitle-elm {
            animation-name: slideInDown;
            animation-delay: 0s;
            animation-direction: normal;
            animation-iteration-count: 1;
            animation-timing-function: ease;
          }
          .home-thq-section-title-elm1 {
            font-family: 'Poppins';
          }
          .home-thq-why-platefull-item-elm1 {
            background: #bed1ba;
          }
          .home-thq-why-platefull-item-elm2 {
            background: #bed1ba;
          }
          .home-thq-why-platefull-item-elm3 {
            background: #bed1ba;
          }
          .home-thq-why-platefull-item-elm4 {
            background: #bed1ba;
          }
          .home-thq-why-platefull-item-elm5 {
            background: #bed1ba;
          }
          .home-thq-why-platefull-item-elm6 {
            background: #bed1ba;
          }
          .home-thq-testimonials-elm {
            display: none;
          }
          .home-thq-section-title-elm4 {
            font-family: 'Poppins';
          }
          .home-thq-section-content-elm34 {
            font-family: 'Poppins';
          }
          .home-thq-final-cta-banner-elm {
            background-color: #254e35;
          }
          .home-thq-btn-elm7 {
            background-color: #ff8c42;
          }
          .home-container2 {
            display: none;
          }
          .home-container3 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Home
