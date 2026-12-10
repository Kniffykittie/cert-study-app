// node --import ./scripts/lesson-qa/register.mjs <script>
import { register } from 'node:module'
register('./loader.mjs', import.meta.url)
// the checks see lessons still marked `draft` (lessons.js hides them from learners otherwise)
process.env.NEXT_PUBLIC_DRAFT_LESSONS = '1'
