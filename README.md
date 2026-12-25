# Find In Files – web

Website of the Android app Find In Files (GitHub Pages): description, video, privacy policy, terms and licenses in 20 languages. The app source code is not here.

- Pages are made from the English template `en-US/*.html` and translations in `preklady/<language>.po`.
- After changing the template or a translation, run `python3 tools/build_web.py extract` (new texts into all .po files) and `python3 tools/build_web.py build .` (writes all language folders), then commit.
- Screenshots: Czech pages use `img/cs/`, all other languages `img/en/`.
- Privacy policy: https://alesbrunner.github.io/Find-In-Files/en-US/privacy.html
- Contact: findinfiles.app@gmail.com
