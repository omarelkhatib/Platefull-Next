import React from 'react'
import Link from 'next/link'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Navigation = (props) => {
  return (
    <>
      <div className="navigation-container1">
        <nav className="navigation-thq-navigation-root-elm navigation-root">
          <div className="navigation-container">
            <div className="navigation-container2">
              <a href="/" className="navigation-link10">
                <div
                  aria-label="Platefull Home"
                  className="navigation-thq-navigation-logo-link-elm1 navigation-logo-link"
                ></div>
              </a>
              <Link href="/">
                <a className="navigation-link11">
                  <img
                    alt="image"
                    src="/erasebg-transformed%20(2)-200h.png"
                    className="navigation-image"
                  />
                </a>
              </Link>
            </div>
            <div className="navigation-desktop-menu">
              <ul className="navigation-links-list">
                <li>
                  <Link href="/">
                    <a>
                      <div className="navigation-thq-navigation-link-elm1 navigation-link">
                        <span>Home</span>
                      </div>
                    </a>
                  </Link>
                </li>
                <li>
                  <Link href="/about">
                    <a>
                      <div className="navigation-thq-navigation-link-elm2 navigation-link">
                        <span>About</span>
                      </div>
                    </a>
                  </Link>
                </li>
                <li>
                  <Link href="/contact">
                    <a>
                      <div className="navigation-thq-navigation-link-elm3 navigation-link">
                        <span>Contact</span>
                      </div>
                    </a>
                  </Link>
                </li>
              </ul>
              <a href="/contact#form">
                <div className="btn-primary btn-sm btn">
                  <span>Get Meal Plan Prices</span>
                </div>
              </a>
            </div>
            <button
              id="mobile-toggle"
              aria-label="Open menu"
              aria-controls="mobile-overlay"
              aria-expanded="false"
              className="navigation-mobile-toggle"
            >
              <svg
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>
          </div>
        </nav>
        <div id="mobile-overlay" className="navigation-mobile-overlay">
          <div className="navigation-overlay-header">
            <a href="/">
              <div aria-label="Platefull Home" className="navigation-logo-link">
                <div className="navigation-logo-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589a5 5 0 0 0-9.186 0a4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1ZM6 17h12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <span className="navigation-logo-text">Platefull</span>
              </div>
            </a>
            <button
              id="mobile-close"
              aria-label="Close menu"
              className="navigation-mobile-close"
            >
              <svg
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zm-5.5-3.5l-5 5m0-5l5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>
          </div>
          <div className="navigation-overlay-content">
            <ul className="navigation-mobile-links">
              <li>
                <a href="/">
                  <div className="navigation-mobile-link">
                    <span>Home</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="/about">
                  <div className="navigation-mobile-link">
                    <span>About</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="/contact">
                  <div className="navigation-mobile-link">
                    <span>Contact</span>
                  </div>
                </a>
              </li>
            </ul>
            <div className="navigation-overlay-cta">
              <a href="/contact#form">
                <div className="btn-primary btn btn-lg">
                  <span>Get Meal Plan Prices</span>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="navigation-container3">
          <div className="navigation-container4">
            <Script
              html={`<style>
@media (prefers-reduced-motion: reduce) {
.navigation-mobile-overlay {
  transition: none;
}
}
</style>`}
            ></Script>
          </div>
        </div>
        <div className="navigation-container5">
          <div className="navigation-container6">
            <Script
              html={`<script defer data-name="navigation-logic">
(function(){
  const mobileToggle = document.getElementById("mobile-toggle")
  const mobileClose = document.getElementById("mobile-close")
  const mobileOverlay = document.getElementById("mobile-overlay")
  const mobileLinks = document.querySelectorAll(".navigation-mobile-link")

  const openMenu = () => {
    mobileOverlay.classList.add("is-open")
    mobileToggle.setAttribute("aria-expanded", "true")
    document.body.style.overflow = "hidden"
  }

  const closeMenu = () => {
    mobileOverlay.classList.remove("is-open")
    mobileToggle.setAttribute("aria-expanded", "false")
    document.body.style.overflow = ""
  }

  mobileToggle.addEventListener("click", openMenu)
  mobileClose.addEventListener("click", closeMenu)

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMenu)
  })

  window.addEventListener("resize", () => {
    if (window.innerWidth > 767 && mobileOverlay.classList.contains("is-open")) {
      closeMenu()
    }
  })

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileOverlay.classList.contains("is-open")) {
      closeMenu()
    }
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .navigation-container1 {
            display: contents;
          }
          .navigation-thq-navigation-root-elm {
            top: 0px;
            left: 0px;
            right: 0px;
            position: sticky;
            align-items: flex-start;
            flex-direction: column;
            background-color: var(--color-on-secondary);
          }
          .navigation-container2 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            align-items: space-between;
            flex-direction: column;
          }
          .navigation-link10 {
            display: contents;
          }
          .navigation-thq-navigation-logo-link-elm1 {
            list-style: none;
          }
          .navigation-link11 {
            display: contents;
          }
          .navigation-image {
            width: 169px;
            height: auto;
            object-fit: cover;
            text-decoration: none;
          }
          .navigation-thq-navigation-link-elm1 {
            text-decoration: none;
          }
          .navigation-thq-navigation-link-elm2 {
            text-decoration: none;
          }
          .navigation-thq-navigation-link-elm3 {
            text-decoration: none;
          }
          .navigation-container3 {
            display: none;
          }
          .navigation-container4 {
            display: contents;
          }
          .navigation-container5 {
            display: none;
          }
          .navigation-container6 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Navigation
