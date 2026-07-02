// jest.setup.js
require('@testing-library/jest-dom')
const dotenv = require('dotenv')

dotenv.config({ path: '.env.local' })

process.env.__NEXT_I18N_SUPPORT = true
