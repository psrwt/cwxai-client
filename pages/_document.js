import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html className="dark" lang="en">
      <Head>
        <link rel="icon" type="image/svg+xml" href="/top_logo_cwxai.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta name="nextjs:devtools" content="disabled" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* <link href="https://fonts.googleapis.com/css2?family=Acme&family=Inter:wght@100..900&family=Lobster&display=swap" rel="stylesheet" /> */}
        <script async src="https://checkout.razorpay.com/v1/checkout.js"></script>
        <script async src="https://unpkg.com/html-docx-js/dist/html-docx.js"></script>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-K7WW72EFVW"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){ dataLayer.push(arguments); }
            gtag('js', new Date());
            gtag('config', 'G-K7WW72EFVW');
          `,
        }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}


