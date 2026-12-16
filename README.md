# Illuminate Montessori campus pages

Netlify publishes the static `site` directory from this repository. Leave the build command blank. A request for `/` redirects to `/montessori-preschool/reston-va/`.

| Destination | Path |
| --- | --- |
| Reston landing page | `/montessori-preschool/reston-va/` |
| Embedded tour calendar | `/montessori-preschool/reston-va/#booking` |
| General questions | `/montessori-preschool/reston-va/#contact` |
| Contact confirmation | `/thank-you/contact/` |
| Tour confirmation | `/thank-you/tour/` |
| Privacy | `/privacy/` |
| Terms | `/terms/` |

## Chantilly and Montclair

| Landing page | Netlify form | Contact event | Confirmed tour event |
| --- | --- | --- | --- |
| `/montessori-preschool/chantilly-va/` | `chantilly-inquiry` | `chantilly_question_sent` | `chantilly_tour_confirmed` |
| `/montessori-preschool/montclair-va/` | `montclair-inquiry` | `montclair_question_sent` | `montclair_tour_confirmed` |

Add `#booking` or `#contact` to the landing URL for a specific section. Chantilly and Montclair retain their existing confirmation and policy paths under `/pages/chantilly/` and `/pages/montclair/`. The original landing paths redirect permanently to the new ones. Keep the original asset directories. The existing Reston paths stay the same. The logo and fonts are shared from the existing Reston directory. The PPC site remains noindex.

- Review the published details against the [Chantilly](https://illuminatemontessori.com/chantilly/) and [Montclair](https://illuminatemontessori.com/montclair/) campus pages when updating tuition, hours or programs.
- Confirm the Montclair registration fee waiver with admissions before publishing. The draft uses the $200 value from the campaign brief. The public FAQ still says $50. Do not advertise a general tuition discount.
- Show aggregate scores only at 4.2 or above. Recheck the campus listings before launch. The excerpts are drawn from individual parent reviews.
- The four MP4 files and covers are optimized copies from the school's [media library](https://illuminatemontessori.com/wp-json/wp/v2/media?media_type=video&per_page=100). Three are schoolwide. Only the fourth is attached to the Chantilly page. Confirm permission for paid traffic.

| Local video | Original | Attachment |
| --- | --- | --- |
| `/media/animal-lesson.mp4` | [School original](https://illuminatemontessori.com/wp-content/uploads/2026/06/illuminate-2.mp4) | School homepage |
| `/media/washing-hands.mp4` | [School original](https://illuminatemontessori.com/wp-content/uploads/2026/06/illuminate-5.mp4) | School homepage |
| `/media/parent-story.mp4` | [School original](https://illuminatemontessori.com/wp-content/uploads/2026/06/illuminate-1.mp4) | School homepage |
| `/media/chantilly-lessons.mp4` | [School original](https://illuminatemontessori.com/wp-content/uploads/2026/06/v15044gf0000d4566hfog65ne1gpc0bg-1.mp4) | Chantilly |

The new Chantilly images come from the same campus media collection, [pouring water](https://illuminatemontessori.com/wp-content/uploads/2026/06/Image_20260619_225346_402.jpeg) and [working with cards](https://illuminatemontessori.com/wp-content/uploads/2026/06/Image_20260619_225346_376.jpeg).

- Verify the two campus forms and route each form’s notifications to its own campus. Verify both booking calendars and success redirects before starting traffic.

## Before sending traffic

- Confirm the privacy and terms drafts with the school. Reston has no promotional discount.
- Enable Netlify form detection, deploy, verify `reston-inquiry` and its field list, configure notifications, then verify delivery with a test inquiry. The page checks for Netlify processing before it accepts a submission.
- Check the Illumine calendar with an authorized test booking. The page accepts a successful tour event only from the embedded frame with the expected origin, campus, calendar and event ID. Illumine shows dates and times side by side above 900px of iframe width and stacks them on narrower screens. Desktop uses the standard 752px frame, with the parent origin sent via the iframe referrer. Keep the strict-origin-when-cross-origin policy for confirmation messages. Mobile uses Illumine autosizing. Verify both steps and Back on a phone and desktop.
- Verify consent and measurement setup. The contact and tour success events are `reston_question_sent` and `reston_tour_confirmed`. Choose one measurement method per conversion to prevent double counting. Direct visits to confirmation URLs do not emit these events.
