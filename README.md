# ChendakeMart — Farm Fresh, Direct From Our Farm

React + TypeScript + Vite. Orders WhatsApp वर येतात. Database नाही.

## Vercel वर live करणे
1. Zip extract करा. github.com वर नवीन repository बनवा आणि सगळ्या files upload करा (`package.json` root मध्ये हवी).
2. vercel.com → GitHub ने login → Add New → Project → repo Import → Deploy.

## भाव किंवा माहिती बदलणे
GitHub वर `products.ts` उघडा → ✏️ Edit → भाव बदला → Commit. Vercel आपोआप update करेल.
नवीन भाजी: त्याच file मध्ये `products` list मध्ये आणखी एक item (वेगळा `id`) जोडा.
फोटो: इतर files सोबत upload करा, `products.ts` मध्ये `import onion from './onion.jpg';` लिहा आणि `image_url: onion` द्या.

## WhatsApp number
`env.ts` मध्ये बदला.

## Local
Node 20+: `npm install`, `npm run dev`. Checks: `npm run typecheck`, `npm run lint`, `npm run build`.

## टीप
- Stock आपोआप कमी होत नाही.
- UPI payment आपोआप verify होत नाही; bank/UPI app मध्ये तपासा.
- My Orders फक्त त्याच phone/browser वरच्या orders दाखवते.
