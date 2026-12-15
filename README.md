# Illuminate Montessori at Reston

Netlify publishes the static `site` directory from this repository. Leave the build command blank. A request for `/` redirects to `/pages/reston/`.

| Destination | Path |
| --- | --- |
| Reston landing page | `/pages/reston/` |
| Embedded tour calendar | `/pages/reston/#booking` |
| General questions | `/pages/reston/#contact` |
| Contact confirmation | `/thank-you/contact/` |
| Tour confirmation | `/thank-you/tour/` |
| Privacy | `/privacy/` |
| Terms | `/terms/` |

## Before sending traffic

- Confirm the privacy and terms drafts with the school. Reston has no promotional discount.
- Enable Netlify form detection, deploy, verify `reston-inquiry` and its field list, configure notifications, then verify delivery with a test inquiry. The page checks for Netlify processing before it accepts a submission.
- Check the Illumine calendar with an authorized test booking. The page accepts a successful tour event only from the embedded frame with the expected origin, campus, calendar and event ID. Illumine shows dates and times side by side above 900px of iframe width and stacks them on narrower screens. Desktop uses the standard 752px frame, with the parent origin sent via the iframe referrer. Keep the strict-origin-when-cross-origin policy for confirmation messages. Mobile uses Illumine autosizing. Verify both steps and Back on a phone and desktop.
- Verify consent and measurement setup. The contact and tour success events are `reston_question_sent` and `reston_tour_confirmed`. Choose one measurement method per conversion to prevent double counting. Direct visits to confirmation URLs do not emit these events.
