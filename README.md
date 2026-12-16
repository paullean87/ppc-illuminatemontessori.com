# Illuminate Montessori campus pages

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

## Chantilly and Montclair

| Landing page | Netlify form | Contact event | Confirmed tour event |
| --- | --- | --- | --- |
| `/pages/chantilly/` | `chantilly-inquiry` | `chantilly_question_sent` | `chantilly_tour_confirmed` |
| `/pages/montclair/` | `montclair-inquiry` | `montclair_question_sent` | `montclair_tour_confirmed` |

Add `#booking` or `#contact` to the landing URL for a specific section. Each of these two pages has its own `thank-you/contact/`, `thank-you/tour/`, `privacy/` and `terms/` paths under the campus URL. The existing Reston paths stay the same. Shared logo and font files are served from the existing Reston directory.

- Review the published details against the [Chantilly](https://illuminatemontessori.com/chantilly/) and [Montclair](https://illuminatemontessori.com/montclair/) campus pages when updating tuition, hours or programs.
- Confirm the terms of the Montclair-only $200 offer with admissions before launching ads. The $50 registration fee is separate. Hide any Google aggregate below 4.2. The displayed values are snapshots, so check the listings again before launch.
- Photos and video covers are stored locally. The video players stream original school media on demand. Three general Illuminate videos are shared. Chantilly also includes one classroom video and four older Google-hosted videos which appear only when the browser can load their metadata. Confirm paid-use permissions and playback before launch.
- Verify the two campus forms and route each form’s notifications to its own campus. Verify both booking calendars and success redirects before starting traffic.

## Before sending traffic

- Confirm the privacy and terms drafts with the school. Reston has no promotional discount.
- Enable Netlify form detection, deploy, verify `reston-inquiry` and its field list, configure notifications, then verify delivery with a test inquiry. The page checks for Netlify processing before it accepts a submission.
- Check the Illumine calendar with an authorized test booking. The page accepts a successful tour event only from the embedded frame with the expected origin, campus, calendar and event ID. Illumine shows dates and times side by side above 900px of iframe width and stacks them on narrower screens. Desktop uses the standard 752px frame, with the parent origin sent via the iframe referrer. Keep the strict-origin-when-cross-origin policy for confirmation messages. Mobile uses Illumine autosizing. Verify both steps and Back on a phone and desktop.
- Verify consent and measurement setup. The contact and tour success events are `reston_question_sent` and `reston_tour_confirmed`. Choose one measurement method per conversion to prevent double counting. Direct visits to confirmation URLs do not emit these events.
