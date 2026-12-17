
import coastalRoad from '../assets/coastal-road.jpg'

function TrustedPartnerBanner() {
  return (
    <section className="trusted-banner">

      {/* Single SVG Background + Image + Curves */}
      <svg
        className="trusted-banner-background"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>

          {/* Common Curved Shape */}
          <clipPath id="trustedBannerClip">
            <path d="
              M 0,35
              C 130,0 220,15 330,35
              C 450,58 520,45 620,35
              C 800,15 900,35 1020,35
              C 1180,35 1320,10 1440,0
              L 1440,220
              C 1300,270 1190,280 1050,250
              C 900,225 780,260 640,270
              C 470,285 350,245 220,245
              C 120,245 50,260 0,280
              Z
            "/>
          </clipPath>

          {/* Image Blending */}
          <linearGradient
            id="trustedImageGradient"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#10264b" />
            <stop offset="25%" stopColor="#10264b" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#10264b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#10264b" stopOpacity="0" />
          </linearGradient>

        </defs>

        <g clipPath="url(#trustedBannerClip)">

          {/* Navy Background */}
          <rect
            width="1440"
            height="280"
            fill="#10264b"
          />

          {/* Coastal Road Image */}
          <image
            href={coastalRoad}
            x="750"
            y="0"
            width="690"
            height="280"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Smooth Image Gradient */}
          <rect
            x="650"
            y="0"
            width="790"
            height="280"
            fill="url(#trustedImageGradient)"
          />

        </g>
      </svg>

      {/* Banner Content */}
      <div className="trusted-banner-content">

        {/* Left Text */}
        <div className="trusted-banner-text">

          <h2>
            Your <span>Trusted</span> Car Rental Partner
          </h2>

          <p>
            Whether for business, leisure or your next road trip,
            <br className="desktop-break" />
            Urban Car Rental is here to get you there in style and comfort.
          </p>

        </div>

        {/* Golden Divider */}
        <div className="trusted-banner-divider"></div>

        {/* Satisfaction Badge */}
        <div className="trusted-satisfaction">

          <svg
            className="laurel-svg"
            viewBox="0 0 150 125"
            xmlns="http://www.w3.org/2000/svg"
          >

            <g
              fill="none"
              stroke="#ffc928"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M 48 108 C 12 85 12 38 43 12" />
              <path d="M 102 108 C 138 85 138 38 107 12" />
            </g>

            <g fill="#ffc928">

              {/* Left Leaves */}
              <ellipse cx="26" cy="88" rx="5" ry="10" transform="rotate(-50 26 88)" />
              <ellipse cx="17" cy="69" rx="5" ry="10" transform="rotate(-70 17 69)" />
              <ellipse cx="19" cy="48" rx="5" ry="10" transform="rotate(-100 19 48)" />
              <ellipse cx="29" cy="29" rx="5" ry="10" transform="rotate(-130 29 29)" />
              <ellipse cx="43" cy="14" rx="5" ry="10" transform="rotate(-145 43 14)" />

              {/* Right Leaves */}
              <ellipse cx="124" cy="88" rx="5" ry="10" transform="rotate(50 124 88)" />
              <ellipse cx="133" cy="69" rx="5" ry="10" transform="rotate(70 133 69)" />
              <ellipse cx="131" cy="48" rx="5" ry="10" transform="rotate(100 131 48)" />
              <ellipse cx="121" cy="29" rx="5" ry="10" transform="rotate(130 121 29)" />
              <ellipse cx="107" cy="14" rx="5" ry="10" transform="rotate(145 107 14)" />

            </g>
          </svg>

          <div className="satisfaction-content">
            <strong>100%</strong>
            <span>Customer</span>
            <span>Satisfaction</span>

            <div className="satisfaction-stars">
              ★★★★★
            </div>
          </div>

        </div>

      </div>

    </section>
  )
}

export default TrustedPartnerBanner
