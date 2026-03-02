import React from 'react'
import Link from 'next/link'

import Script from 'dangerous-html/react'
import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Footer1 = (props) => {
  return (
    <>
      <div className="footer1-container1">
        <footer className="footer1-thq-footer-root-elm Footer-root">
          <div className="footer1-Footer-container">
            <div className="Footer-top">
              <div className="Footer-brand">
                <div className="footer1-thq-footer-logo-wrapper-elm Footer-logo-wrapper">
                  <img
                    alt={props.imageAlt}
                    src={props.imageSrc}
                    className="footer1-image"
                  />
                </div>
                <p className="footer1-thq-footer-description-elm Footer-description">
                  Simplifying healthy eating through smart, personalized meal
                  planning for your busy lifestyle.
                </p>
                <div className="footer1-thq-footer-socials-elm Footer-socials">
                  <a href="#">
                    <div aria-label="Instagram" className="Footer-social-link">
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
                    <div aria-label="TikTok" className="Footer-social-link">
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
                  <a href="#">
                    <div aria-label="TikTok" className="Footer-social-link">
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M4 10v6m16-6v6M7 9h10v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1zm0-1a5 5 0 0 1 10 0M8 3l1 2m7-2l-1 2M9 18v3m6-3v3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </a>
                  <a href="#">
                    <div aria-label="TikTok" className="Footer-social-link">
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M8.286 7.008C5.07 7.008 4 10.238 4 12.928C4 16.157 6.143 21 8.286 21c1.165-.05 1.799-.538 3.214-.538c1.406 0 1.607.538 3.214.538S19 17.771 19 15.619c-.03-.011-2.649-.434-2.679-3.23c-.02-2.335 2.589-3.179 2.679-3.228c-1.096-1.606-3.162-2.113-3.75-2.153c-1.535-.12-3.032 1.077-3.75 1.077c-.729 0-2.036-1.077-3.214-1.077M12 4a2 2 0 0 0 2-2a2 2 0 0 0-2 2"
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
              <div className="Footer-links-column footer1-thq-footer-links-column-elm">
                <h3 className="Footer-title">Quick Links</h3>
                <nav className="footer1-Footer-nav">
                  <Link href="/">
                    <a>
                      <div className="footer1-Footer-link">
                        <span>Home</span>
                      </div>
                    </a>
                  </Link>
                  <Link href="/about">
                    <a>
                      <div className="footer1-Footer-link">
                        <span>About Us</span>
                      </div>
                    </a>
                  </Link>
                  <Link href="/contact">
                    <a>
                      <div className="footer1-Footer-link">
                        <span>Contact Us</span>
                      </div>
                    </a>
                  </Link>
                  <Link href="/contact">
                    <a>
                      <div className="footer1-thq-footer-link-elm4 footer1-Footer-link">
                        <span>Get Pricing</span>
                      </div>
                    </a>
                  </Link>
                </nav>
              </div>
              <div className="Footer-contact-column footer1-thq-footer-contact-column-elm">
                <h3 className="Footer-title">Get in Touch</h3>
                <ul className="footer1-Footer-contact-list">
                  <li className="footer1-Footer-contact-item">
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
                      className="Footer-contact-icon"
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
                    <span className="Footer-contact-text">
                      Email: hello@platefull.app
                    </span>
                  </li>
                  <li className="footer1-Footer-contact-item">
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
                      className="Footer-contact-icon"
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
                    <span className="Footer-contact-text">
                      Location: Beirut, Lebanon
                    </span>
                  </li>
                  <li className="footer1-Footer-contact-item">
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
                      className="Footer-contact-icon"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle r="10" cx="12" cy="12"></circle>
                        <path d="M12 6v6l4 2"></path>
                      </g>
                    </svg>
                    <span className="Footer-contact-text">
                      Hours: Mon – Sat: 9am – 6pm
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <hr className="footer1-Footer-divider"></hr>
            <div className="footer1-Footer-bottom footer1-thq-footer-bottom-elm">
              <p className="footer1-Footer-copyright">
                2026 Platefull. All rights reserved.
              </p>
              <div className="Footer-legal">
                <a href="#">
                  <div className="footer1-Footer-legal-link">
                    <span>Privacy Policy</span>
                  </div>
                </a>
                <a href="#">
                  <div className="footer1-Footer-legal-link">
                    <span>Terms of Service</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </footer>
        <div className="footer1-container2">
          <div className="footer1-container3">
            <Script
              html={`<script defer data-name="footer-interactivity">
(function(){
  /**
   * Footer Component Interactivity
   * Handles subtle micro-interactions for links and social icons
   */
  const footerLinks = document.querySelectorAll(".Footer-link, .Footer-social-link, .Footer-legal-link")

  footerLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
    })
  })

  // Simple copyright year update if needed (although explicitly asked for 2026)
  const copyrightText = document.querySelector(".Footer-copyright")
  if (copyrightText && copyrightText.textContent.includes("2026")) {
    // Keeping the user's specific year choice as requested
  }
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .footer1-container1 {
            display: contents;
          }
          .footer1-thq-footer-root-elm {
            width: 100%;
            background-color: #254e35;
          }
          .footer1-thq-footer-logo-wrapper-elm {
            align-items: center;
            justify-content: center;
          }
          .footer1-image {
            width: 200px;
            object-fit: cover;
          }
          .footer1-thq-footer-description-elm {
            width: 357px;
            align-self: center;
            text-align: center;
          }
          .footer1-thq-footer-socials-elm {
            align-items: center;
            justify-content: center;
          }
          .footer1-thq-footer-link-elm4 {
            text-decoration: none;
          }
          .footer1-container2 {
            display: none;
          }
          .footer1-container3 {
            display: contents;
          }
          @media (max-width: 991px) {
            .footer1-thq-footer-description-elm {
              text-align: center;
            }
          }
          @media (max-width: 390px) {
            .footer1-image {
              width: 176px;
              height: 138px;
              display: block;
              align-self: center;
              justify-items: center;
              object-position: center;
            }
            .footer1-thq-footer-description-elm {
              align-self: stretch;
            }
            .footer1-thq-footer-links-column-elm {
              align-items: center;
            }
            .footer1-thq-footer-contact-column-elm {
              align-items: center;
            }
            .footer1-thq-footer-bottom-elm {
              align-items: center;
            }
          }
        `}
      </style>
    </>
  )
}

Footer1.defaultProps = {
  imageSrc: '/erasebg-transformed%20(2)1-200h.png',
  imageAlt: 'image',
}

Footer1.propTypes = {
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
}

export default Footer1
