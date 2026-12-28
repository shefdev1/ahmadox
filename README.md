# AhmadOx Store Website

A responsive, premium black-and-gold storefront for AhmadOx Store. Built with HTML, CSS, vanilla JavaScript and a small Express server for local development / Vercel deployment.

## Included
- Responsive layout for desktop, tablet and mobile.
- AhmadOx logo extracted from the supplied flyer.
- Product categories for iPhones, Samsung, audio/AirPods, laptops, tablets, smart watches, power banks and chargers.
- Product search and category filters.
- WhatsApp enquiry links with product-specific prefilled messages.
- TikTok and email links from the supplied flyer.
- Product showcase video slots with poster-image fallbacks.
- Express `server.js`, `package.json`, `vercel.json`, and `/health` check.

## Brand details used
- Store: AhmadOx Store
- Phone: 0916 056 7428
- WhatsApp: `https://wa.me/2349160567428`
- Email: `ahmadoxstore@gmail.com`
- TikTok: `https://www.tiktok.com/@ahmadox66?is_from_webapp=1&sender_device=pc`
- Palette: near-black, warm gold, ivory and white.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open a terminal inside it.
3. Run:

   ```bash
   npm install
   npm start
   ```

4. Open `http://localhost:3000`.
5. Test the health endpoint at `http://localhost:3000/health`.

## Deploy to Vercel
1. Push the contents of this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Vercel should detect the `vercel.json` configuration. Keep the project root set to the folder containing `server.js` and `vercel.json`.
4. Deploy. The site is a Node/Express app; `vercel.json` routes requests through `server.js`.
5. After deployment, test the homepage and `/health`.

## Product showcase videos
The showcase uses these MP4 clips already included in `assets/videos/`:
- `1-iphone.mp4` — iPhone showcase.
- `2-samsung.mp4` — Samsung Galaxy showcase.
- `3-gadgets.mp4` — everyday gadgets showcase.

Replace a file with another MP4 (H.264) using the same filename to update its video. Visitors tap a video panel to play or pause; playback is muted by design.

## Update products
Edit the `products` array near the top of `script.js`. Each product has:
- `name`
- `category` (`iPhone`, `Samsung`, `Audio`, or `Accessories`)
- `tag`
- `desc`
- `image`

Current products are sample catalogue categories, not confirmed stock or price listings. The site intentionally displays **Price on enquiry** so you can confirm stock, condition, storage, colour, warranty and price directly with the customer before promising availability.

## Important before going live
- Confirm the phone / WhatsApp number and social links.
- Replace sample product photography with images of the exact products you sell where possible. The current image URLs are illustrative remote image references and require an internet connection.
- Add your real MP4 clips to the video paths above.
- Add a privacy notice and any business policies you need if you later collect customer information or process payments online.
- The site does not currently take card payments or store customer orders; enquiries are sent to WhatsApp.
