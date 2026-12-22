
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const orderOptions = [
  {
    number: "01",
    code: "RM",
    title: "Ready Meals",
    subtitle: "Pick from what is cooking this week.",
    description:
      "Order available dishes for delivery on their scheduled slot.",
    action: "Browse the menu",
    href: "/foods",
    rotation: "-rotate-2",
  },
  {
    number: "02",
    code: "CU",
    title: "Customized Order",
    subtitle: "Your dish, your ingredients, your spice level.",
    description:
      "We confirm ingredients, quantities and price before we start cooking.",
    action: "Describe your dish",
    href: "/contact",
    rotation: "rotate-2",
  },
  {
    number: "03",
    code: "SC",
    title: "Scheduled Order",
    subtitle: "Dinner on Friday at 7:30. Done.",
    description:
      "Choose a date and time and we cook it fresh for that moment.",
    action: "Pick a date",
    href: "/foods",
    rotation: "-rotate-1",
  },
  {
    number: "04",
    code: "WL",
    title: "Food Wishlist",
    subtitle: "Tell us what you are craving.",
    description:
      "Your wishes shape the dishes we add to future menus.",
    action: "Add a wish",
    href: "/wishlist",
    rotation: "rotate-2",
  },
  {
    number: "05",
    code: "PE",
    title: "Pre-Order Events",
    subtitle: "Limited feasts, reserved ahead.",
    description:
      "Reserve your portion before the preparation date closes.",
    action: "See events",
    href: "/pre-orders",
    rotation: "-rotate-2",
  },
  {
    number: "06",
    code: "RQ",
    title: "Request a Quotation",
    subtitle: "Gatherings, offices, celebrations.",
    description:
      "Share headcount and budget; we send a personalized package and price.",
    action: "Get a quote",
    href: "/contact",
    rotation: "rotate-1",
  },
];

const OrderTicketRail = () => {
  return (
    <section
      aria-labelledby="order-ticket-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#eef8f2] via-[#edf7f1] to-[#f1f4d9] py-12 text-[#03291c] md:py-16 lg:py-20"
    >
      {/* Section Heading */}
      <div className="mx-auto grid max-w-[1248px] items-end gap-6 px-5 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
        <div>
          <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#08613f]">
            Six ways to order
          </p>

          <h2
            id="order-ticket-heading"
            className="max-w-[680px] font-serif text-[34px] font-bold leading-[1.12] tracking-tight text-[#03291c] sm:text-[42px] lg:text-[52px]"
          >
            Every order starts as
            <br className="hidden lg:block" />{" "}
            <span className="text-[#08613f]">
              a ticket on our rail.
            </span>
          </h2>
        </div>

        <p className="max-w-[500px] text-[14px] font-normal leading-7 text-gray-700 md:text-[15px]">
          Whatever you choose, it lands on the same rail in our kitchen.
          A real person picks it up, talks it through with you, and cooks
          it once everything is confirmed.
        </p>
      </div>

      {/* Ticket Rail Section */}
      <div className="relative mx-auto mt-10 max-w-[1536px] px-4 md:mt-14 md:px-8">

        {/* Metallic Horizontal Rail */}
        <div
          aria-hidden="true"
          className="absolute left-4 right-4 top-0 z-20 h-[12px] rounded-full bg-[linear-gradient(to_bottom,#d5d6cb_0%,#b3b5a8_25%,#777a6e_65%,#a5a79b_100%)] shadow-[0_4px_8px_rgba(0,0,0,0.22)] md:left-8 md:right-8"
        />

        {/* Order Tickets */}
        <div className="mx-auto grid max-w-[1248px] grid-cols-2 items-start gap-x-4 gap-y-10 px-1 pb-5 pt-3 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">

          {orderOptions.map((option) => (
            <div
              key={option.code}
              className="group relative min-w-0"
            >
              {/* Metal Clip */}
              <div
                aria-hidden="true"
                className="absolute -top-[10px] left-1/2 z-30 h-[24px] w-[36px] -translate-x-1/2 rounded-b-[7px] bg-[linear-gradient(to_bottom,#b6b7aa,#96988c,#7d8074)] shadow-[0_3px_5px_rgba(0,0,0,0.15)]"
              />

              {/* Paper Ticket Wrapper */}
              <div
                className={`origin-top transition-transform duration-300 motion-safe:group-hover:translate-y-1 motion-safe:group-hover:rotate-0 ${option.rotation}`}
                style={{
                  filter:
                    "drop-shadow(0px 16px 13px rgba(3, 41, 28, 0.12))",
                }}
              >
                {/* Top Serrated Paper Edge */}
                <div
                  aria-hidden="true"
                  className="h-[6px]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 5px 0px, transparent 3px, #ffffff 3.5px)",
                    backgroundSize: "10px 6px",
                    backgroundRepeat: "repeat-x",
                  }}
                />

                {/* Ticket Content */}
                <article className="relative bg-white px-4 pb-5 pt-7 sm:px-5 lg:px-[17px]">

                  {/* Ticket Number and Code */}
                  <div className="mb-6 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-[#75837b]">
                      No. {option.number}
                    </span>

                    <span className="rounded-[3px] bg-[#ffcc00] px-[5px] py-[2px] font-mono text-[10px] font-bold tracking-wider text-[#03291c]">
                      {option.code}
                    </span>
                  </div>

                  {/* Ticket Title */}
                  <h3 className="mb-2 font-serif text-[21px] font-bold leading-[1.1] tracking-tight text-[#03291c] xl:text-[24px]">
                    {option.title}
                  </h3>

                  {/* Short Description */}
                  <p className="mb-3 text-[12px] font-medium leading-[1.65] text-[#344e40] xl:text-[13px]">
                    {option.subtitle}
                  </p>

                  {/* Details */}
                  <p className="text-[12px] font-normal leading-[1.75] text-[#64756d] xl:text-[13px]">
                    {option.description}
                  </p>

                  {/* Dotted Divider */}
                  <div
                    aria-hidden="true"
                    className="my-5 h-[3px]"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, #a5bbae 1px, transparent 1.4px)",
                      backgroundSize: "8px 3px",
                      backgroundRepeat: "repeat-x",
                    }}
                  />

                  {/* Ticket Action */}
                  <Link
                    href={option.href}
                    className="group/link flex items-center gap-2 font-mono text-[10px] font-medium uppercase leading-5 tracking-[0.06em] text-[#08613f] transition-colors hover:text-[#03291c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08613f] xl:text-[11px]"
                  >
                    <span>{option.action}</span>

                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="shrink-0 transition-transform motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
                    />
                  </Link>
                </article>

                {/* Bottom Serrated Paper Edge */}
                <div
                  aria-hidden="true"
                  className="h-[6px]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 5px 6px, transparent 3px, #ffffff 3.5px)",
                    backgroundSize: "10px 6px",
                    backgroundRepeat: "repeat-x",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OrderTicketRail;
