// node --import ./scripts/lesson-qa/register.mjs <script>
import { register } from 'node:module'
register('./loader.mjs', import.meta.url)
