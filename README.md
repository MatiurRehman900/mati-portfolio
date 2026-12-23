# Mati ur Rehman — Portfolio (Next.js)

## Contact form setup (once)
1. Sign up at https://resend.com **with mati.rehman054@gmail.com**. Without a verified domain,
   Resend only delivers to the account owner's email.
2. Create an API key.
3. Local: copy `.env.example` to `.env.local` and paste the key after `RESEND_API_KEY=`.
4. Vercel: Project → Settings → Environment Variables → add `RESEND_API_KEY`, then redeploy.

## Run
    npm install
    npm run dev

## Deploy
    npx vercel
    npx vercel --prod

## Edit content
All text and projects are in `lib/data.ts`. Screenshots are in `public/images`.
