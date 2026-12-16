export const metadata = {
  title: "Privacy Policy — PriceVichar",
  description: "How PriceVichar handles your data and privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="content-page">
      <h1>Privacy Policy</h1>
      <p>Last updated: December 2026</p>
      <p>
        PriceVichar.com (&quot;we&quot;, &quot;our&quot;) respects your privacy.
        This page explains what information we collect and how we use it.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Nothing personal by default.</strong> You can browse and
          compare prices without creating an account or giving us any personal
          information.
        </li>
        <li>
          <strong>Basic usage data.</strong> Like most websites, our hosting
          provider may log anonymous technical data (browser type, pages
          visited) to keep the site fast and secure.
        </li>
        <li>
          <strong>Site analytics.</strong> To understand which pages and deals
          are useful, our site records events such as page views, searches you
          type, products you save or share, and store buttons you click. Each
          event includes the page address, the product or search involved, and
          how you reached us (for example a campaign tag or the referring
          website&apos;s name). It does not include your name, email or
          account details. These events are stored in a private Google Sheet
          through Google Apps Script, which Google processes under its own
          terms.
        </li>
        <li>
          <strong>Product requests.</strong> When you request a product, we
          receive the search text or link you entered so we can try to add it
          to the catalog.
        </li>
      </ul>
      <h2>Stored on your device</h2>
      <p>
        Saved products, and details such as your scroll position and how you
        arrived on the site, are kept in your browser&apos;s local or session
        storage. They are not sent to us as an account, and you can remove
        them by clearing your browser&apos;s site data.
      </p>
      <h2>How we use and keep this data</h2>
      <p>
        We use this data only to run, measure and improve PriceVichar. We do
        not sell it. We keep it only as long as it is needed for these
        purposes. You can ask us to delete data linked to a request you made
        by writing to the contact address below.
      </p>
      <h2>Affiliate links</h2>
      <p>
        When you click through to a store (for example Amazon or Flipkart),
        that store or an affiliate network may use cookies to attribute the
        visit to PriceVichar. These cookies are governed by the store&apos;s own
        privacy policy. See our{" "}
        <a href="/disclosure">Affiliate Disclosure</a> for more.
      </p>
      <h2>Third-party websites</h2>
      <p>
        PriceVichar links to external stores. We are not responsible for the
        content or privacy practices of those websites.
      </p>
      <h2>Contact</h2>
      <p>
        For any privacy questions, email{" "}
        <a href="mailto:contact@pricevichar.com">contact@pricevichar.com</a>.
      </p>
    </article>
  );
}
