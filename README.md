# games

Web copies of the games, published with GitHub Pages at https://games.inksparkstudio.com/

The home page (`index.html`, with `icons/` and `favicon.svg`) lists every game, plays each one in an in-page player (`#play=<folder>` links open a game directly), links to the InkSpark Studio shop, and has a light, dark and automatic theme. To add a game, add its folder and one line to the `GAMES` list in `index.html`, plus a 256 px icon in `icons/`.

- `shardkeep/` – Shardkeep
- `dashbounce/` – Dash Bounce
- `orbithop/` – Orbit Hop
- `paperrapids/` – Paper Rapids
- `shieldspin/` – Shield Spin
- `pulsepop/` – Pulse Pop
- `snowballroll/` – Snowball Roll
- `ziplinekid/` – Zip Line Kid
- `skyturret/` – Sky Turret
- `hivehold/` – Hive Hold
- `switchyard/` – Switch Yard
- `skycake/` – Sky Cake
- `beambounce/` – Beam Bounce
- `colortide/` – Color Tide
- `fireflyjar/` – Firefly Jar
- `jugglejam/` – Juggle Jam
- `ghostlight/` – Ghost Light
- `pufflander/` – Puff Lander
- `deepcast/` – Deep Cast
- `snackshack/` – Snack Shack
- `emberpatrol/` – Ember Patrol
- `flockrush/` – Flock Rush

`privacy/` and `terms/` hold the Privacy Policy and Terms of Service, linked from the home page footer.

Each game's phone app downloads its folder's `index.html` on start, so a change pushed here reaches the installed apps without a new APK. Each folder is built from that game's app project (`web-dist/`); see the app project's BUILD.md.
