import React from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

import Footer1 from './footer1'

const Footer = (props) => {
  return (
    <>
      <div className={`footer-container ${props.rootClassName} `}>
        <Footer1></Footer1>
      </div>
      <style jsx>
        {`
          .footer-container {
            display: contents;
          }
          .footerroot-class-name {
            background-color: #254e35;
          }
        `}
      </style>
    </>
  )
}

Footer.defaultProps = {
  rootClassName: '',
}

Footer.propTypes = {
  rootClassName: PropTypes.string,
}

export default Footer
