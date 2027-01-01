# Bukid ni Lola

Grow the ingredients, cook the dishes. A Filipino farm game for phones and computers that keeps working without internet.

## Play offline

1. Open the game's link once while online.
2. iPhone: in Safari, Share, then Add to Home Screen. Android: in Chrome, menu, then Add to Home screen.
3. Open it from the new icon once while online, then test it in airplane mode.

Each device keeps its own farm. Menu, "Back up or move my farm" gives you a code that copies it.

## Change the game

- `src/data.js`: crops, dishes, prices, goals, Lola's lines
- `src/pangarap.js`: buildings, town projects, birthdays, jars, fish and story scenes (words and prices)
- `src/tahanan.js`, `src/gusali.js`: the screens and pictures for those
- `src/tulong.js`: Lola's list, easy to see, helpers, decorations, food for the feast, and making sentences
- `src/lang.js`: every Tagalog word, request and lesson, with its English
- `src/maps.js`: places, trees, what can be tapped, and the maker of random farms
- `src/bukid.js`: the picture of your farm, and rolling another one
- `src/petsa.js`: the calendar: months, big days, birthdays
- `src/kusina.js`: cooking by hand: the steps of every dish, and how each one looks
- `src/balita.js`: short notes over your head, the news bell, and the bayong
- `src/benta.js`: selling and buying: the crate, Aling Nena's store, the town sellers, the panaderya, and food for the liga
- `src/gubat.js`: the forest past the edge of the farm: gathering, animals, night creatures
- `src/ligaw.js`: the forest's screens: getting close to an animal, the book of animals, the night setting
- `src/dagat.js`: the beach past the pier: Kai, the boards, the wave sign, seashells
- `src/surf.js`: surfing with Kai: the ride and its picture
- `src/sakay.js`: riding the kalabaw: getting on and off, and the buttons while you ride
- `src/gabay.js`: Lola’s guide: the first steps on the farm with an arrow, and the picture lessons
- `src/gising.js`: keeps the game going after an error, and writes the error down for "Report a problem"
- `src/hayop.js`: pictures of the forest, the wild animals and the night creatures
- `src/bayan.js`: pictures of the town and the jeepney
- `src/laro.js`: the mini games in the town
- `src/anyo.js`: how you can look, and the clothes you earn
- `src/salamin.js`: the screens for picking a look, and the wardrobe
- `src/state.js`: rules and saving (no drawing)
- `src/play.js`: the Phaser scene: walking, tapping, animals, weather
- `src/ui.js`: menus and dialogue
- `src/dalaw.js`: farm links and saved friends
- `src/kalaro.js`: the friends screen and visiting
- `src/art.js`: all pictures, drawn in code

Before publishing a change, run:

    node test/rules.mjs
    node tools/build.mjs

First raise `N` in `src/bersyon.js` and write what is new there. Players see it in the menu.

The second command updates the offline copy. Skip it and players keep the old version.

Made with Phaser 4 (MIT). Its licence is in `vendor/`. The Jersey 15 font (OFL) of the old pixel look is still in `vendor/` but is no longer loaded or shipped; the menus use the fonts of the phone plus `vendor/tanda.ttf`, our own signs.
