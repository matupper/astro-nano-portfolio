---
title: "Jam Sesh"
description: "My capstone: a location-based forum for finding local musicians, house shows and basement gigs."
date: "Jun 05 2025"
stack: "Next.js · Supabase"
repoURL: "https://github.com/tankit03/Jam-Sesh-web"
thumbnail: "./logo.png"
draft: false
---

![Jam Sesh banner](./banner.png)

Jam Sesh is a web app for plugging into your local music scene. It works like a forum, similar to Reddit, but every post is tied to a location, so you see what's happening in your own town: bands looking for a bassist, show announcements, house shows and open gig slots.

I proposed it as my capstone project because I kept running into the same problem myself. Shows in the underground scene are spread across flyers, group chats and word of mouth, and there's no single place to find them.

I came up with the idea and led the project. I owned the spec and requirements and built most of what we demoed at the expo.

## What it does

- Profiles with an avatar, bio and instrument tags
- Forum-style posts in categories like "Looking for Musicians" and "Show Announcement"
- A location-based feed, plus a map view for finding events nearby
- A rich text editor for posts, with image and audio or video embeds

## How it's built

Next.js, React and TypeScript with Tailwind on the front end, Supabase for the database, auth and storage, and React Leaflet for the event map. Rich text editing uses TipTap.

## The expo

At the engineering expo, a handful of people stopped by, heard the pitch and asked how they could sign up. That moment, seeing strangers recognize the same problem and want to use the fix, is the reason I build things. I'm planning to come back to Jam Sesh and build it out for real.
