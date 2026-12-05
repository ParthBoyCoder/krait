# KRAIT

A responsive website for KRAIT, an engineering and technology company offering printing, CAD design, Python and AI tools, robotics, web/app development, R&D and teaching. Built with plain HTML, CSS and JavaScript; no build step or package installation is needed.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server. For example, from this directory run `python -m http.server 8000` and visit `http://localhost:8000`.

The service tabs explain the hands-off, light, heavy and digital-product offers. The build selector previews common briefs and pre-fills the enquiry form with the selected service. The robot test bench is a small keyboard/touch navigation demo; it does not control physical hardware. Digital product listings are marked as planned; there is no placeholder checkout.

## Configure the Idea Lab

The Idea Lab is configured to contact `krait.contact@gmail.com`. By default, submitting the form opens a prefilled draft in the visitor's email app; the visitor reviews and sends it. The site does not claim delivery until an email is actually sent.

For direct server-side delivery, set `ideaEndpoint` in `site-config.js` to an HTTPS endpoint that accepts a JSON `POST` with these fields:

- `idea`
- `category`
- `email`

The endpoint should return a successful HTTP status after securely storing or forwarding the submission. When configured, it takes precedence over the email-draft fallback. Configure server-side validation, spam protection and retention practices at that endpoint. Do not put secret keys or credentials in this public client-side configuration.

## Brand assets

The supplied KRAIT logo is saved at `assets/krait-logo.webp` and shown in the company section. The navigation uses a plain KRAIT wordmark. The Instagram profile is linked in the footer.

## Deployment

Deploy the folder to any static hosting provider with HTTPS. The email-draft workflow uses the visitor's configured email app. For direct submission, configure the Idea Lab endpoint and check its cross-origin policy if hosted on another domain.
