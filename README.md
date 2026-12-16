# Illuminate Montessori campus pages

Netlify publishes the static `site` directory with no build command. Reston is served directly at the root.

| Campus | Landing page | Netlify form | Contact event | Confirmed tour event |
| --- | --- | --- | --- | --- |
| Reston | `/` | `reston-inquiry` | `reston_question_sent` | `reston_tour_confirmed` |
| Chantilly | `/preschool-chantilly-va` | `chantilly-inquiry` | `chantilly_question_sent` | `chantilly_tour_confirmed` |
| Montclair | `/preschool-montclair-va` | `montclair-inquiry` | `montclair_question_sent` | `montclair_tour_confirmed` |

Append `#booking` or `#contact` to reach a section. The original landing and confirmation URLs redirect permanently. Keep the existing directories for assets, privacy and terms. PPC pages remain noindex.

Contact forms use `/thank-you` and confirmed tours use `/thank-you-scheduled`. The matching confirmation can show campus details and the tour time for 30 minutes in the same tab. No names or contact information are saved for this. Use the success events above for conversion measurement. For page path reporting, match each path exactly because both begin with `/thank-you`.

Review stars describe individual ratings. A gold quotation mark indicates an excerpt without a confirmed rating. Retain the distinction when updating cards.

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

- Verify all three campus forms and route each form’s notifications to its own campus. Verify all three booking calendars and success redirects before starting traffic.

## Before sending traffic

- Confirm the privacy and terms drafts with the school. Reston has no promotional discount.
- Enable Netlify form detection, deploy, verify `reston-inquiry` and its field list, configure notifications, then verify delivery with a test inquiry. The page checks for Netlify processing before it accepts a submission.
- Check the Illumine calendar with an authorized test booking. The page accepts a successful tour event only from the embedded frame with the expected origin, campus, calendar and event ID. Illumine shows dates and times side by side above 900px of iframe width and stacks them on narrower screens. Desktop uses the standard 752px frame, with the parent origin sent via the iframe referrer. Keep the strict-origin-when-cross-origin policy for confirmation messages. Mobile uses Illumine autosizing. Verify both steps and Back on a phone and desktop.
- Verify consent and measurement setup. The contact and tour success events are `reston_question_sent` and `reston_tour_confirmed`. Choose one measurement method per conversion to prevent double counting. Direct visits to confirmation URLs do not emit these events.
