/**
 * Placeholder legal copy, in plain English.
 * These are NOT legal advice. Review and adapt before launch.
 * Owner details marked [like this] must be completed.
 */
export type LegalDoc = { title: string; updated: string; sections: { heading: string; body: string[] }[] };

const UPDATED = "2026-11-25";

export const legal: Record<"privacy" | "terms" | "refund", LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    updated: UPDATED,
    sections: [
      {
        heading: "Who we are",
        body: [
          "This website is run by Booklo Store, an independent digital bookstore, and sells the ebook The Life Left Behind. Orders are handled personally on WhatsApp by the seller, Muhammad Waqas.",
        ],
      },
      {
        heading: "What this website collects",
        body: [
          "The website has no accounts, no forms and no online checkout. It does not ask for your name, email or payment card.",
          "Your language choice (English, Hindi or Urdu) is saved in your own browser so the site remembers it. It is not sent to us.",
          "Like most websites, our hosting provider may keep standard technical logs (such as IP address, browser type and pages visited) for security and reliability.",
        ],
      },
      {
        heading: "What you share on WhatsApp",
        body: [
          "When you order, you share your WhatsApp number and messages with us, and you send a payment screenshot. We use these only to confirm your payment, deliver your ebook and help with your order.",
          "We do not sell or share this information with anyone else, except where required by law. WhatsApp's own privacy policy also applies to messages sent through WhatsApp.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask us on WhatsApp to delete your order messages and screenshots once your order is complete.",
        ],
      },
      {
        heading: "Contact",
        body: ["For any privacy question, message us on WhatsApp at +92 312 0690037."],
      },
    ],
  },
  terms: {
    title: "Terms",
    updated: UPDATED,
    sections: [
      {
        heading: "The product",
        body: [
          "The Life Left Behind is a digital ebook available in English, Hindi and Urdu. No physical book is shipped.",
          "The price is PKR 999 per edition, paid manually through EasyPaisa, JazzCash or SadaPay as explained on this website and in WhatsApp.",
        ],
      },
      {
        heading: "How an order is completed",
        body: [
          "An order is complete only after your payment has been manually checked and the ebook has been sent to you. Visiting the order instructions page does not confirm a payment.",
          "Please check that the account title shows Muhammad Waqas before you pay. We cannot be responsible for payments sent to a different account.",
        ],
      },
      {
        heading: "Your licence",
        body: [
          "When you buy the ebook you receive a personal, non-transferable licence to read it on your own devices.",
          "You may not copy, share, resell, upload or publicly distribute the ebook file or its contents, in whole or in part, without written permission.",
        ],
      },
      {
        heading: "Copyright",
        body: ["The text, cover, logo and website content are protected by copyright. All rights are reserved by the rights holder [owner to confirm name]."],
      },
      {
        heading: "Changes",
        body: ["We may update these terms. The date at the top of this page shows the latest version."],
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    updated: UPDATED,
    sections: [
      {
        heading: "Digital product",
        body: [
          "Because the ebook is a digital file that cannot be returned once delivered, purchases are generally not refundable after delivery. [Owner to confirm this policy before launch.]",
        ],
      },
      {
        heading: "When we will help",
        body: [
          "If you paid but did not receive your ebook, message us on WhatsApp with your payment screenshot and we will deliver it or resolve the issue.",
          "If you were charged twice for the same order, the extra payment will be returned after we verify it.",
          "If the file you received does not open or is the wrong edition, we will send a working copy of the correct edition.",
        ],
      },
      {
        heading: "How to ask",
        body: ["Message us on WhatsApp at +92 312 0690037 with your payment screenshot and a short description of the problem."],
      },
    ],
  },
};
