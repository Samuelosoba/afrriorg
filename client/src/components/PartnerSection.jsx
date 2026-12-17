import { m as motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import PartnerOne from "../assets/logoNav.webp";
import PartnerTwo from "../assets/partner2.webp";
import PartnerThree from "../assets/partner3.webp";

const partners = [
  {
    name: "Partner One",
    logo: PartnerOne,
  },
  {
    name: "Partner Two",
    logo: PartnerTwo,
  },
  {
    name: "Partner Three",
    logo: PartnerThree,
  },
];

export default function PartnersSection() {
  return (
    <section
      data-navbar="light"
      className="
        relative
        overflow-hidden
        bg-white
        py-12

        sm:py-14

        lg:py-20
      "
    >
      {/* ================= MAIN ================= */}

      <div
        className="
          relative
          mx-auto
          flex
          w-full
          max-w-[1440px]
          flex-col
          justify-center
          px-5

          sm:px-6
          md:px-8
          lg:px-10
          xl:px-12
        "
      >
        {/* ================= HEADER ================= */}

        <div
          className="
            flex
            flex-col
            gap-4

            md:flex-row
            md:items-end
            md:justify-between
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--accent)]" />

              <span
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.2em]
                  text-[var(--green)]
                "
              >
                Our partners
              </span>
            </div>

            <h2
              className="
                mt-3
                max-w-xl
                text-[30px]
                font-bold
                leading-[1.04]
                tracking-[-0.04em]
                text-[var(--ink)]

                sm:text-[38px]
                md:text-[42px]
              "
            >
              Better together.
            </h2>
          </motion.div>

          <motion.a
            href="/partner"
            initial={{
              opacity: 0,
              y: 15,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
            className="
              group
              inline-flex
              w-fit
              items-center
              gap-3
              rounded-full
              bg-[var(--green-soft)]
              px-5
              py-3
              text-sm
              font-bold
              text-[var(--ink)]
              transition-all
              duration-300

              hover:-translate-y-1
              hover:bg-[var(--green)]
              hover:text-white
            "
          >
            Become a partner
            <span
              className="
                flex
                h-7
                w-7
                items-center
                justify-center
                rounded-full
                bg-white
                text-[var(--ink)]
                transition-transform
                duration-300

                group-hover:rotate-45
              "
            >
              <ArrowUpRight size={14} />
            </span>
          </motion.a>
        </div>

        {/* ================= LOGOS ================= */}

        <ul
          className="
            mt-10
            flex
            flex-wrap
            items-center
            justify-center
            gap-6

            sm:mt-12
            sm:gap-10

            md:justify-start
          "
        >
          {partners.map((partner) => (
            <li key={partner.name}>
              <PartnerLogo partner={partner} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* =========================================================
                        PARTNER LOGO
========================================================= */

function PartnerLogo({ partner }) {
  return (
    <div
      className="
        group
        flex
        h-[96px]
        w-[96px]
        items-center
        justify-center
        overflow-hidden
        rounded-full
        border
        border-[var(--line)]
        bg-[var(--background)]
        p-3
        transition-shadow
        duration-300

        hover:shadow-[0_16px_45px_rgba(0,40,20,0.12)]

        sm:h-[120px]
        sm:w-[120px]

        lg:h-[132px]
        lg:w-[132px]
      "
    >
      <img
        src={partner.logo}
        alt={partner.name}
        loading="lazy"
        draggable="false"
        className="
          h-full
          w-full
          select-none
          rounded-full
          object-cover
        "
      />
    </div>
  );
}
