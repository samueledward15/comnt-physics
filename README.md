# Comnt فيزياء · تانية ثانوي (البكالوريا المصرية)

Interactive physics for Egyptian Baccalaureate grade 11 (الصف الثاني الثانوي), built on the Comnt lesson template to the same standard as Comnt Physics G12.
Explanations in Egyptian Arabic; questions and exam terms switch between Arabic and English (the «ع | EN» button).

- `index.html` – the app shell; chapter folders are generated from `src/ch<N>-l*.html` by `python3 src/build.py`
- `labs/mech-engine.js` – the physics (pure functions); `tests/mech.test.js` checks every number against the book
- `labs/mech-kit.js|css`, `labs/mech-projectile.js`, `labs/ch1-data.js` – vector diagrams and labs
- `labs/mech-circle.js`: ball on a string, washers, bucket and conical-pendulum labs (1-10, 1-11)
- `labs/mech-osc.js`, `labs/ch2-data.js`: oscillation labs and diagrams (chapter 2)
- `labs/mech-pend.js` (2-3) and `labs/mech-wave.js` (2-4): pendulum and wave labs
- `labs/mech-interf.js` (2-5) and `labs/mech-refract.js` (2-6): interference, standing wave and refraction labs
- `labs/mech-sound.js` (2-7, also the real tone) and `labs/mech-doppler.js` (2-8): sound interference and Doppler labs
- `labs/mech-light.js` (2-9) and `labs/mech-lens.js` (2-10): total internal reflection, optical fibre, lens and image labs
- `labs/mech-young.js` (2-11): double slit, path difference and fringe measuring labs
- `photos/ch2/` real photos (credit under each one), `photos/guides/` numbered lab pictures
- `labs/mech-gravity.js`: Jupiter moons, elliptical orbit, satellite and field-strength labs (1-12)
- `labs/mech-collide.js`: push-off, head-on collision (stick / e) and 2-D collision labs (1-8, 1-9)
- `labs/mech-energy.js`: lifts, stairs, Sankey, phone-landing and ball-and-bat labs (1-6, 1-7)
- `labs/mech-statics.js`: ruler, moment, cables, free-body and power-line labs (1-4, 1-5)
- `comnt/` – Comnt lesson engine, navigation, exam-language switch (`comnt-lang.*`)
- `v1/` – the first version of the app (lessons 1-1 → 1-8, games, basics), kept until each part is rebuilt; its sources are in `source/`
- `QUALITY.md` – the checklist every lesson passes before it ships

Comnt Academy · كومنت أكاديمي

## Look (Dec 2026, brand 1.1)
Dr. Mint (`comnt/mint`), the scenes (`comnt/art`) and the colored icons come from the `brand-site` branch of comnt-academy: copy new versions, never redraw them here.
Yellow boxes are formulas and answers only; sky = the question and things to do; soft mint, coral and orange tints = checked, wrong, exam trap.
