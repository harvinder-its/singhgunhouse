How to add a blog / news post
=============================
1. Create a new file in content/blog/ named with the URL slug, e.g. new-arrivals-december-2026.md
2. Start it with this front matter, then write the article in Markdown below it:

---
title: "Your Post Title"
description: "One or two sentences, 140-160 characters, used for Google and social previews."
date: 2026-12-08            # YYYY-MM-DD. Future dates stay hidden until that day's build.
category: Store News        # Store News | Guides | Licence Updates | Care & Safety
image: /images/your-image-name.webp   # optional; add the original to src-images and run scripts/optimize-images.py
imageAlt: "Describe the image"
draft: false                # true keeps it unpublished
author: basudev             # key from lib/authors.ts (default: basudev)
---

3. Commit and push to main. Vercel rebuilds; the post appears on /blog/, in the footer, sitemap and RSS.
Compliance: no prices, no online-sale language, no aggressive imagery; licence content stays general.
