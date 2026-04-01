# Persona N7: Kevin, 18 -- The Farmer's Son

> **Who I am**: Kevin, 18, senior year. My dad grows corn and beans in Queretaro. He handed me his phone and said "set this up for me, you're good with computers." I literally know nothing about farming. I play Fortnite, scroll TikTok and Instagram, and I'm counting the days until I leave for university. Farming? Nah that's my dad's thing. But I love him so here I am, downloading SmartGrow.

---

## 1. Setup Experience -- Can I set this up for my dad?

Okay so I downloaded the app and... the onboarding is kinda mid honestly. Like it exists but it doesn't really GUIDE you step by step. Duolingo literally holds your hand through the first lesson and you feel like a genius after 2 minutes. SmartGrow's onboarding is just... generic? It doesn't walk me through adding my dad's parcela or tell me "hey, connect your sensor here."

I figured out the auth page fine, sign up was normal. But then I'm thrown into this app with like A MILLION pages. 35 routes?? Bro. I had to figure out on my own where to add the parcela, how to set up alerts, where the sensors go. There's a `/plots` page, a `/mi-campo` page, a `/remote-sensing` page, an `/integrations` page -- and honestly I didn't know which one I actually needed.

For my dad who can barely use WhatsApp? No way he's setting this up himself. Even I was confused and I build PCs for fun.

**Rating: 4/10.** The Master Plan says they're going to rebuild onboarding as a 7-day guided thing. Yeah that NEEDS to happen because right now it's rough.

---

## 2. Teaching Dad -- Could I explain the daily stuff to him?

Okay so after I figured it out, the core daily loop is actually pretty simple to explain:

- "Pa, open the app in the morning. It shows you your field status -- green means good, yellow means check it, red means go fix something."
- "If there's an alert, tap it. It tells you what to do."
- "Complete the 3 missions it gives you every day. They're easy."
- "Your little plant on the screen grows when you use the app. If you ignore it, it gets sad."

That last part? My dad would actually care about that lol. Mexican dads and their plants, you know? He'd feel bad if the PlantaGuardiana was wilting.

The Morning Briefing concept is perfect for him. One screen, weather, field health, one thing to do. He can handle that. But the problem is all the OTHER stuff around it. There's too many screens. If he accidentally taps into `/decision-history` or `/automations` or `/finances` he's going to be SO lost. The Master Plan says they're killing like 15 pages and yeah, PLEASE do that.

**Rating: 6/10 for the core loop, 3/10 for everything around it.** Simplify and my dad could actually use this daily.

---

## 3. My Own Interest -- Anything cool for ME?

Okay real talk? A few things actually caught my attention:

- **The Trivia Agricola (daily quiz, Wordle-style)** -- I'm lowkey a Wordle addict. If I could play a farming trivia every day and share my result grid on my Instagram story? That's kinda fire. Especially if my friends are like "wtf is this" and I'm like "yeah I'm a field guardian now, deal with it." But it's NOT BUILT YET. They need to make this asap.

- **Plaga o Amigo (pest swipe game)** -- This is literally just Tinder for bugs. Swipe left if it's a pest, right if it's helpful. That's genuinely funny. I'd play that while waiting for the bus.

- **The XP and leveling system** -- I'm a gamer so obviously XP bars and level-ups trigger something in my brain. Going from "Novato" to "Maestro" is satisfying even if I don't actually care about corn humidity levels.

- **Leagues and leaderboard** -- Competition? Against other farmers?? My dad would never care about this but I would 100% try to make his account #1 just for the clout. Top of the Semilla league, let's gooo.

**Rating: 7/10 for potential.** The gamification ideas are genuinely smart but half of them aren't built yet.

---

## 4. Mini-Games -- Would I play them?

Okay let me be brutally honest. Compared to ACTUAL mobile games? These are not it. They're not Fortnite, they're not even Candy Crush. They're educational mini-games that last 30-90 seconds.

BUT -- and this is important -- they're not TRYING to be real games. They're trying to be Duolingo-style quick exercises. And in that context? They work.

- **Riego Rapido** (irrigation) -- it's fine, 45 seconds, whatever
- **Plaga o Amigo** (pest swipe) -- actually fun, the swipe mechanic is satisfying
- **Diagnostico de Cultivo** (crop doctor) -- this one's longer at 2-3 minutes, I got bored
- **The Fertilizacion one** -- meh

The ones I'd ACTUALLY play daily: the Trivia (when it gets built) and Plaga o Amigo. The rest feel like homework.

The session design is smart though -- 60-90 seconds per round, never forcing you to stay long. That's respect for my time.

**Rating: 5/10.** They're okay mini-games but I wouldn't choose these over literally anything else on my phone. They need the Wordle-style daily quiz -- THAT would bring me back.

---

## 5. Design Quality -- Modern or outdated?

This is where it gets interesting. The pages that HAVE the dark theme (MiCampoHoy, Explorar, MisionesHub, Logros, Leaderboard, Tienda) actually look pretty clean. The dark background (#131F24), the green accents (#58CC02), the 3D buttons with shadows -- it gives Duolingo vibes. I respect that.

BUT. Then you navigate to literally any other page and BAM -- white screen. No dark theme. It's like walking from a cool nightclub into a hospital. The Auth page, Onboarding, CampoAI, half the app is still bright white while the other half is dark. That's so jarring it almost feels like two different apps.

The design token spec in the Master Plan is actually fire -- they clearly know what good design looks like. DM Serif Display for headings, Plus Jakarta Sans for body, standardized spacing, the Duolingo color palette. If they actually IMPLEMENT all of that consistently, the app would look legit.

Right now though:
- Avatar sizes are all over the place (80px here, 10px there lol)
- Card padding is inconsistent (p-4, p-5, p-6 randomly)
- Progress bars are different heights everywhere
- Font weights are chaotic

Instagram and TikTok are PIXEL PERFECT. Every screen, every animation, everything feels cohesive. SmartGrow isn't there yet. But the blueprint is solid.

**Rating: 6/10.** The dark-themed pages look modern. Everything else looks like a school project. Once they do the full design pass it could be an 8.

---

## 6. PlantaGuardiana -- Cute? Silly? Screenshot-worthy?

Okay honestly? The PlantaGuardiana concept is lowkey adorable and I'm not even embarrassed to say it.

It has 7 emotional states that change based on your activity -- happy when you use the app, worried when there are unresolved alerts, sleeping at night, excited after XP gains. That's like a Tamagotchi but tied to your actual farm. The fact that it grows from a seed to a full bloom over months is cool.

Would I screenshot it for friends? Actually... maybe? If my plant was at full bloom with rare cosmetics and looking fire, yeah I might flex that on my story. But ONLY if the cosmetics are actually cool-looking. If it's just a generic plant sprite? Nah.

The emotion engine is clever -- the plant wilts when you ignore the app (guilt trip works on me ngl). My dad would probably check the app just to make sure "la plantita" is happy. That's literally the point.

**Rating: 7/10.** Not going viral on TikTok but it's cute enough that I care and that's what matters.

---

## 7. Social Features -- Would I share anything?

Right now? Not really. The sharing options that exist (VistaCompartida, ReportePublico) are basically sharing a dashboard view. Nobody on my Instagram wants to see a sensor dashboard.

What WOULD work:
- **Trivia Agricola result grid** (like Wordle sharing) -- YES. 100%. I'd post that.
- **Monthly Harvest Report as a pretty card** -- If it's designed like those Spotify Wrapped cards? Absolutely. "This month I saved 12,000 liters of water" is lowkey a flex.
- **7-Day Guardian badge** -- If it looked cool and was shareable, I'd post that for the meme.
- **Leaderboard rank card** -- "#1 in my region's league" yeah that's content.

The Master Plan mentions all of these as things to build. They're not live yet. Right now the social features are basically nonexistent.

**Rating: 3/10 current state. Potential 8/10** if they build the Wordle-style sharing and Spotify Wrapped-style reports.

---

## 8. Bugs/Confusion -- What confused me or felt broken?

- **Too many pages.** 35 pages is insane. I got lost navigating between `/plots`, `/mi-campo`, `/dashboard-legacy`, `/remote-sensing`. Which one is the actual home screen??
- **Dark/light theme schizophrenia.** Navigate from MiCampoHoy (dark, clean) to CampoAI (blinding white). My eyes.
- **Orphan pages.** `/dashboard-legacy` literally exists and goes nowhere useful. LeafyChat.tsx is in the codebase but doesn't render.
- **The sidebar vs bottom nav situation.** On mobile there's a bottom nav AND a sidebar? Pick one. The Master Plan says sidebar should be removed on mobile -- agreed.
- **Addon pages.** I found 6 separate addon upsell pages (`/addons/plots`, `/addons/sensors`, etc). Why aren't these just in the shop? Felt like clickbait.
- **No offline mode.** My dad's farm has garbage signal. If the app dies without internet, he's going to delete it and go back to checking his crops by hand.

**The biggest confusion:** I genuinely couldn't tell if this app is a farming TOOL or a farming GAME. The Master Plan talks about unifying the identity under "Guardian del Campo" and yeah, that needs to happen because right now it feels like three apps duct-taped together.

---

## 9. Suggestion -- One feature that would make ME use this

**The Trivia Agricola (daily Wordle-style quiz).**

Build it. Make it:
1. 5 questions per day, same for everyone
2. 15 seconds per question
3. Color-coded result grid I can share
4. A streak counter (I'm a streak addict, thanks Snapchat)
5. A mini leaderboard of my friends/family

If my dad and I could compete on the daily trivia? If I could post my result grid on my story? If there was a streak I didn't want to break? I'd open this app every single day. Not because I care about farming -- but because I care about winning.

That's the genius of gamification right? Making people care about the GAME and accidentally learning the CONTENT.

---

## 10. Honest Verdict -- Scale 1-10

**Current state: 5/10.**

It's ambitious and the ideas are genuinely smart. The gamification architecture is impressive -- whoever designed the XP system, the emotion engine, the retention stack clearly studied Duolingo hard. But right now it's half-built. The dark theme is inconsistent, there are way too many pages, the onboarding doesn't guide you, and the best features (Trivia, Learning Path, Wordle sharing, Streak Freezes) are still in the Master Plan, not in the app.

**If they build everything in the Master Plan: 8/10.**

Honestly, if they pull off the full vision -- unified Guardian narrative, 12 clean screens, daily Trivia, Wordle-style sharing, Spotify Wrapped monthly reports, consistent dark theme, offline mode -- this could be a legitimately good app. Not just for farmers. For anyone who wants to learn about agriculture in a fun way.

Would I use it daily? If the Trivia and leaderboards are live, yeah probably. Would my dad use it? If the onboarding is rebuilt and there's only like 4 buttons to worry about, yes.

Right now it's a "my dad made me download this" app. With the Master Plan fully executed, it could be a "yo have you tried this farming game?" app.

**Final score: 5/10 now. 8/10 potential. Build the Trivia and fix the onboarding and you've got me.**

---

> *Written as Kevin, 18, Queretaro. I still don't want to be a farmer but I might accidentally become a pretty good "Guardian del Campo" if this app levels up as much as it's planning to.*
