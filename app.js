(function () {
      'use strict';

      /* =========================================================================
       * 1. LOADER FAIL-SAFE (6-second maximum)
       * ========================================================================= */
      const loaderEl = document.getElementById('app-loader');
      function hideLoader() {
        if (loaderEl && !loaderEl.classList.contains('hidden-loader')) {
          loaderEl.classList.add('hidden-loader');
        }
      }
      const loaderFailsafe = setTimeout(hideLoader, 6000);
      window.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
          clearTimeout(loaderFailsafe);
          hideLoader();
        }, 280);
      });

      /* =========================================================================
       * 2. SAFE LOCAL STORAGE HELPERS
       * ========================================================================= */
      const STORAGE_KEY = 'self_made_v4_state';
      const saveStatusEl = document.getElementById('save-status');

      function getDefaultFutureDate(daysAhead) {
        const d = new Date();
        d.setDate(d.getDate() + daysAhead);
        return d.toISOString().split('T')[0];
      }

      const defaultMeals = [
        {
          id: 'm1',
          title: 'Rice Cooker Egg & Veggie Bowl',
          appliance: 'Rice Cooker',
          mins: 18,
          cost: 65,
          tools: ['Rice cooker', 'Measuring cup', 'Heat-safe small bowl', 'Fork or spoon'],
          ingredients: ['1 cup washed rice', '1.25 cups water', '1–2 eggs', 'Chopped carrots & pechay', '1 tbsp soy sauce & pepper'],
          steps: [
            'Rinse the rice in the inner pot, add water, and wipe the outer pot completely dry.',
            'Scatter chopped veggies on top of the rice (or crack egg into a small heat-safe cup nested inside).',
            'Press Cook and let it finish; fluff rice, drizzle soy sauce, and top with the steamed egg.'
          ],
          custom: false
        },
        {
          id: 'm2',
          title: 'Cozy Dorm Lugaw (Savory Porridge)',
          appliance: 'Rice Cooker',
          mins: 25,
          cost: 55,
          tools: ['Rice cooker', 'Ladle or spoon', 'Serving bowl'],
          ingredients: ['3/4 cup rice', '3 cups water or broth', '2 cloves minced garlic & ginger slice', '1/2 chicken bouillon cube', '1 boiled or stirred-in egg'],
          steps: [
            'Combine rinsed rice, extra water, ginger, garlic, and bouillon in the rice cooker pot.',
            'Switch to Cook and stir occasionally after 12 minutes so the bottom does not stick.',
            'Once thick and creamy, swirl in a beaten egg for 2 minutes until set and serve warm.'
          ],
          custom: false
        },
        {
          id: 'm3',
          title: '10-Minute Upgraded Noodle & Egg Skillet',
          appliance: 'Multi-Cooker / Skillet',
          mins: 10,
          cost: 48,
          tools: ['Multi-cooker or skillet', 'Chopsticks or fork', 'Bowl'],
          ingredients: ['1 pack instant noodles', '2 cups water', '1 egg', 'Handful of leafy greens', '1 tsp sesame oil or chili flakes'],
          steps: [
            'Bring water to a boil in your multi-cooker or skillet and drop in the noodles.',
            'Add leafy greens during the last 60 seconds of cooking.',
            'Crack the egg directly into the simmering broth/pan, cover for 1 minute to poach, and season.'
          ],
          custom: false
        },
        {
          id: 'm4',
          title: '5-Min No-Stove Tuna & Cucumber Toast',
          appliance: 'Kettle / No-Stove',
          mins: 5,
          cost: 52,
          tools: ['Mixing bowl', 'Fork', 'Butter knife or spoon', 'Plate'],
          ingredients: ['2–3 slices sandwich bread', '1 small can tuna flakes (drained)', '1 tbsp mayonnaise or calamansi juice', 'Sliced cucumber or tomato', 'Pinch of black pepper'],
          steps: [
            'Drain liquid from the canned tuna and flake it into a small bowl.',
            'Mix in mayonnaise (or calamansi juice) and black pepper until creamy.',
            'Spread onto bread slices and layer crisp cucumber or tomato rounds on top.'
          ],
          custom: false
        }
      ];

      const defaultState = {
        activeTab: 'room',
        room: {
          unit: 'ft',
          width: 12,
          length: 10,
          preset: 'dorm',
          snapToGrid: true,
          pieces: [
            { id: 'p1', type: 'bed', label: 'Twin Bed', x: 5, y: 5, w: 3.2, h: 6.2, price: 4500, bg: '#FFF3B4' },
            { id: 'p2', type: 'desk', label: 'Desk', x: 55, y: 10, w: 4.0, h: 2.2, price: 2200, bg: '#84B3CE' },
            { id: 'p3', type: 'chair', label: 'Chair', x: 65, y: 40, w: 1.8, h: 1.8, price: 950, bg: '#FFF3B4' }
          ]
        },
        courses: [
          { id: 'crs1', code: 'CS 102', title: 'Data Structures', currentGrade: 88, targetGrade: 92 },
          { id: 'crs2', code: 'HIST 201', title: 'Modern World History', currentGrade: 91, targetGrade: 90 },
          { id: 'crs3', code: 'MATH 101', title: 'Calculus I', currentGrade: 84, targetGrade: 88 }
        ],
        exams: [
          { id: 'ex1', course: 'CS 102', name: 'Midterm Lab Practical', date: getDefaultFutureDate(6) },
          { id: 'ex2', course: 'MATH 101', name: 'Integration Problem Exam', date: getDefaultFutureDate(14) }
        ],
        studies: [
          { id: 's1', subject: 'CS 102', task: 'Finish binary tree traversal problem set', due: 'Thu', hours: 1.5, done: false },
          { id: 's2', subject: 'HIST 201', task: 'Read Chapter 4 & summarize notes', due: 'Fri', hours: 1.0, done: true }
        ],
        sprintCount: 0,
        budget: 2500,
        expenses: [
          { id: 'e1', label: 'Dorm groceries & water', category: 'Food', amount: 420 },
          { id: 'e2', label: 'Printing & lab manual', category: 'School', amount: 150 },
          { id: 'e3', label: 'Jeepney & tricycle pass', category: 'Fare', amount: 120 }
        ],
        checklist: [
          { id: 'c1', text: 'Extension cord with surge protector', group: 'Dorm Gear', done: true },
          { id: 'c2', text: 'Desk lamp & spare LED bulb', group: 'Dorm Gear', done: false },
          { id: 'c3', text: 'Refill 5-gallon water jug', group: 'Weekly Errands', done: false },
          { id: 'c4', text: 'Laundry drop-off & detergent pods', group: 'Weekly Errands', done: false }
        ],
        meals: JSON.parse(JSON.stringify(defaultMeals)),
        mealPortion: 1
      };

      let appState = loadState();

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return JSON.parse(JSON.stringify(defaultState));
          const parsed = JSON.parse(raw);
          const merged = Object.assign({}, JSON.parse(JSON.stringify(defaultState)), parsed);
          merged.room = Object.assign({}, JSON.parse(JSON.stringify(defaultState.room)), parsed.room || {});
          if (typeof merged.room.snapToGrid !== 'boolean') merged.room.snapToGrid = true;
          merged.room.pieces = Array.isArray(merged.room.pieces) ? merged.room.pieces : [];
          merged.courses = Array.isArray(merged.courses) ? merged.courses : defaultState.courses;
          merged.exams = Array.isArray(merged.exams) ? merged.exams : defaultState.exams;
          merged.studies = Array.isArray(merged.studies) ? merged.studies : defaultState.studies;
          merged.sprintCount = typeof merged.sprintCount === 'number' ? merged.sprintCount : 0;
          merged.expenses = Array.isArray(merged.expenses)
            ? merged.expenses.map((e) => Object.assign({ category: 'Food' }, e))
            : defaultState.expenses;
          merged.checklist = Array.isArray(merged.checklist)
            ? merged.checklist.map((c) => Object.assign({ group: 'Dorm Gear' }, c))
            : defaultState.checklist;
          merged.meals = Array.isArray(merged.meals) && merged.meals.length > 0
            ? merged.meals
            : JSON.parse(JSON.stringify(defaultMeals));
          merged.mealPortion = merged.mealPortion === 2 ? 2 : 1;
          return merged;
        } catch (err) {
          updateSaveStatus('Offline memory only');
          return JSON.parse(JSON.stringify(defaultState));
        }
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
          const now = new Date();
          const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          updateSaveStatus('Saved ' + timeStr);
        } catch (err) {
          updateSaveStatus('Save failed (storage blocked)');
        }
      }

      function updateSaveStatus(msg) {
        if (saveStatusEl) saveStatusEl.textContent = msg;
      }

      /* =========================================================================
       * 3. HERO STICK-FIGURE ANIMATION (WITH FLYING SKILLET BOUNCE & HEAD LANDING)
       * ========================================================================= */
      const OFFSET = 2150;
      const TOTAL_DURATION = 8100 + OFFSET;
      let animStartTime = null;
      let animFrameId = null;
      let animCompleted = false;

      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const figRig = document.getElementById('fig-rig');
      const figHead = document.getElementById('fig-head');
      const figArmL = document.getElementById('fig-arm-l');
      const figArmR = document.getElementById('fig-arm-r');
      const heldHammer = document.getElementById('held-hammer');
      const heldBook = document.getElementById('held-book');
      const fallingHammer = document.getElementById('falling-hammer');
      const fallingBook = document.getElementById('falling-book');
      const bonkStars = document.getElementById('bonk-stars');
      const fallingSheet1 = document.getElementById('falling-sheet-1');
      const fallingSheet2 = document.getElementById('falling-sheet-2');
      const fallingSheet3 = document.getElementById('falling-sheet-3');
      const drapedSheet1 = document.getElementById('sheet-1');
      const drapedSheet2 = document.getElementById('sheet-2');
      const drapedSheet3 = document.getElementById('sheet-3');
      const flyingPhone = document.getElementById('flying-phone');
      const floorPhoneGroup = document.getElementById('floor-phone-group');
      const phoneCrackText = document.getElementById('phone-crack-text');
      const starePupilL = document.getElementById('stare-pupil-l');
      const starePupilR = document.getElementById('stare-pupil-r');
      const flyingSkillet = document.getElementById('flying-skillet');
      const skilletBonkLines = document.getElementById('skillet-bonk-lines');
      const headSkillet = document.getElementById('head-skillet');
      const heroMessageBox = document.getElementById('hero-message-box');
      const stageHint = document.getElementById('stage-hint');

      const expressions = {
        neutral: document.getElementById('expr-neutral'),
        stare: document.getElementById('expr-stare'),
        falling: document.getElementById('expr-falling'),
        bonk: document.getElementById('expr-bonk'),
        overwhelmed: document.getElementById('expr-overwhelmed'),
        ready: document.getElementById('expr-ready')
      };

      function setExpression(name) {
        Object.keys(expressions).forEach((key) => {
          if (expressions[key]) {
            expressions[key].setAttribute('opacity', key === name ? '1' : '0');
          }
        });
      }

      function lerp(a, b, t) {
        return a + (b - a) * Math.max(0, Math.min(1, t));
      }

      function easeOutBounce(t) {
        if (t < 1 / 2.75) return 7.5625 * t * t;
        if (t < 2 / 2.75) { t -= 1.5 / 2.75; return 7.5625 * t * t + 0.75; }
        if (t < 2.5 / 2.75) { t -= 2.25 / 2.75; return 7.5625 * t * t + 0.9375; }
        t -= 2.625 / 2.75;
        return 7.5625 * t * t + 0.984375;
      }

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function renderHeroFrame(elapsed) {
        const ms = Math.max(0, Math.min(TOTAL_DURATION, elapsed));
        const uMs = ms - OFFSET; // Shifted timeline for the usual animation sequence

        /* Beat 0: Phone flies from the left toward his face -> he stares at it -> drops to floor -> cracks with "crackkk" -> expression changes -> usual animation proceeds! */
        let headRecoilDeg = 0;
        let headRecoilX = 0;

        if (ms < 650) {
          // Phone flies from left (-32, 108) straight toward his face (122, 110) while he stares at it
          const t = easeInOutCubic(ms / 650);
          const px = lerp(-32, 122, t);
          const py = lerp(102, 110, t) - Math.sin(t * Math.PI) * 10;
          const prot = lerp(-24, 14, t);
          flyingPhone.setAttribute('opacity', '1');
          flyingPhone.setAttribute('transform', `translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${prot.toFixed(1)})`);
          floorPhoneGroup.setAttribute('opacity', '0');
          phoneCrackText.setAttribute('opacity', '0');

          // Pupils track the incoming phone from left toward his face
          if (starePupilL && starePupilR) {
            starePupilL.setAttribute('cx', lerp(-11.8, -10.5, t).toFixed(1));
            starePupilL.setAttribute('cy', '-4');
            starePupilR.setAttribute('cx', lerp(6.2, 7.5, t).toFixed(1));
            starePupilR.setAttribute('cy', '-4');
          }
          headRecoilDeg = lerp(0, -6, t);
        } else if (ms < 1220) {
          // Phone loses momentum right in front of his face and drops down to the floor (88, 293)
          const t = easeInOutCubic((ms - 650) / 570);
          const px = lerp(122, 88, t);
          const py = lerp(110, 293, t * t);
          const prot = lerp(14, 166, t);
          flyingPhone.setAttribute('opacity', '1');
          flyingPhone.setAttribute('transform', `translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${prot.toFixed(1)})`);
          floorPhoneGroup.setAttribute('opacity', '0');
          phoneCrackText.setAttribute('opacity', '0');

          // Pupils follow the phone downward to the floor
          if (starePupilL && starePupilR) {
            starePupilL.setAttribute('cx', '-10.8');
            starePupilL.setAttribute('cy', lerp(-4, -1.2, t).toFixed(1));
            starePupilR.setAttribute('cx', '7.2');
            starePupilR.setAttribute('cy', lerp(-4, -1.2, t).toFixed(1));
          }
          headRecoilDeg = lerp(-6, -11, t);
        } else {
          // Phone hits the floor and cracks! Cracked phone stays on floor as clickable Run! prop
          flyingPhone.setAttribute('opacity', '0');
          floorPhoneGroup.setAttribute('opacity', '1');

          if (ms < 2120) {
            // Pop-up "crackkk" text animates up and fades cleanly before usual animation begins
            const popT = (ms - 1220) / 900;
            const popScale = popT < 0.2 ? lerp(0.6, 1.12, popT / 0.2) : lerp(1.12, 1.0, Math.min(1, (popT - 0.2) / 0.2));
            const popOpacity = popT < 0.72 ? 1 : lerp(1, 0, (popT - 0.72) / 0.28);
            const popY = lerp(272, 260, popT);
            phoneCrackText.setAttribute('opacity', popOpacity.toFixed(2));
            phoneCrackText.setAttribute('transform', `translate(64, ${popY.toFixed(1)}) rotate(-10) scale(${popScale.toFixed(2)})`);
          } else {
            phoneCrackText.setAttribute('opacity', '0');
          }
        }

        /* Beat 1: Initial stumble & recovery (uMs: 0 - 1350ms) */
        let tiltDeg = 0;
        if (uMs >= 0) {
          if (uMs < 750) {
            tiltDeg = lerp(0, 74, easeOutBounce(uMs / 750));
          } else if (uMs < 1350) {
            tiltDeg = lerp(74, 0, easeInOutCubic((uMs - 750) / 600));
          }
        }
        figRig.setAttribute('transform', `translate(160, 296) rotate(${tiltDeg.toFixed(1)})`);

        /* Beat 2: Hammer drop & catch (uMs: 1100 - 2900ms) */
        if (uMs < 1100) {
          fallingHammer.setAttribute('opacity', '0');
          heldHammer.setAttribute('opacity', '0');
          figArmL.setAttribute('d', 'M -2 -146 Q -24 -124 -36 -102');
        } else if (uMs < 1900) {
          const t = easeOutBounce((uMs - 1100) / 800);
          fallingHammer.setAttribute('opacity', '1');
          fallingHammer.setAttribute('transform', `translate(92, ${lerp(20, 286, t).toFixed(1)}) rotate(${lerp(-40, -82, t).toFixed(1)})`);
          heldHammer.setAttribute('opacity', '0');
        } else if (uMs < 2450) {
          const t = easeInOutCubic((uMs - 1900) / 550);
          figArmL.setAttribute('d', `M -2 -146 Q -34 -85 ${lerp(-36, -64, t).toFixed(1)} ${lerp(-102, -16, t).toFixed(1)}`);
          fallingHammer.setAttribute('opacity', '1');
          heldHammer.setAttribute('opacity', '0');
        } else if (uMs < 2900) {
          const t = easeInOutCubic((uMs - 2450) / 450);
          const handX = lerp(-64, -42, t);
          const handY = lerp(-16, -112, t);
          figArmL.setAttribute('d', `M -2 -146 Q -28 -128 ${handX.toFixed(1)} ${handY.toFixed(1)}`);
          fallingHammer.setAttribute('opacity', '0');
          heldHammer.setAttribute('opacity', '1');
          heldHammer.setAttribute('transform', `translate(${handX.toFixed(1)}, ${handY.toFixed(1)}) rotate(-24)`);
        } else {
          figArmL.setAttribute('d', 'M -2 -146 Q -28 -128 -42 -112');
          fallingHammer.setAttribute('opacity', '0');
          heldHammer.setAttribute('opacity', '1');
          heldHammer.setAttribute('transform', 'translate(-42, -112) rotate(-24)');
        }

        /* Beat 3: Book bonk & catch (uMs: 2900 - 4800ms) */
        if (uMs < 2900) {
          fallingBook.setAttribute('opacity', '0');
          bonkStars.setAttribute('opacity', '0');
          heldBook.setAttribute('opacity', '0');
          figArmR.setAttribute('d', 'M 2 -146 Q 24 -124 36 -102');
        } else if (uMs < 3550) {
          const t = easeOutBounce((uMs - 2900) / 650);
          fallingBook.setAttribute('opacity', '1');
          fallingBook.setAttribute('transform', `translate(160, ${lerp(10, 74, t).toFixed(1)}) rotate(4)`);
          bonkStars.setAttribute('opacity', t > 0.72 ? '1' : '0');
          heldBook.setAttribute('opacity', '0');
        } else if (uMs < 4250) {
          const t = easeInOutCubic((uMs - 3550) / 700);
          figArmR.setAttribute('d', `M 2 -146 Q 32 -180 ${lerp(36, 16, t).toFixed(1)} ${lerp(-102, -214, t).toFixed(1)}`);
          fallingBook.setAttribute('opacity', '1');
          bonkStars.setAttribute('opacity', '0');
          heldBook.setAttribute('opacity', '0');
        } else if (uMs < 4800) {
          const t = easeInOutCubic((uMs - 4250) / 550);
          const handX = lerp(16, 42, t);
          const handY = lerp(-214, -110, t);
          figArmR.setAttribute('d', `M 2 -146 Q 28 -128 ${handX.toFixed(1)} ${handY.toFixed(1)}`);
          fallingBook.setAttribute('opacity', '0');
          heldBook.setAttribute('opacity', '1');
          heldBook.setAttribute('transform', `translate(${handX.toFixed(1)}, ${handY.toFixed(1)}) rotate(12)`);
        } else {
          figArmR.setAttribute('d', 'M 2 -146 Q 28 -128 42 -110');
          fallingBook.setAttribute('opacity', '0');
          bonkStars.setAttribute('opacity', '0');
          heldBook.setAttribute('opacity', '1');
          heldBook.setAttribute('transform', 'translate(42, -110) rotate(12)');
        }

        /* Beat 4: Checklist sheets flutter onto torso (uMs: 4800 - 6300ms) */
        const sheets = [
          { start: 4800, end: 5300, fallEl: fallingSheet1, drapeEl: drapedSheet1, baseX: 135, startY: 16, endY: 150, dir: 1, baseRot: -18, rotDelta: 10 },
          { start: 5300, end: 5800, fallEl: fallingSheet2, drapeEl: drapedSheet2, baseX: 185, startY: 16, endY: 154, dir: -1, baseRot: 22, rotDelta: -12 },
          { start: 5800, end: 6300, fallEl: fallingSheet3, drapeEl: drapedSheet3, baseX: 160, startY: 14, endY: 172, dir: 1, baseRot: -8, rotDelta: 5 }
        ];

        sheets.forEach((s) => {
          if (uMs < s.start) {
            s.fallEl.setAttribute('opacity', '0');
            s.drapeEl.setAttribute('opacity', '0');
          } else if (uMs < s.end) {
            const t = (uMs - s.start) / (s.end - s.start);
            const sy = lerp(s.startY, s.endY, t);
            const sx = s.baseX + Math.sin(t * Math.PI * 2) * 10 * s.dir;
            s.fallEl.setAttribute('opacity', '1');
            s.fallEl.setAttribute('transform', `translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${(s.baseRot + t * s.rotDelta).toFixed(1)})`);
            s.drapeEl.setAttribute('opacity', '0');
          } else {
            s.fallEl.setAttribute('opacity', '0');
            s.drapeEl.setAttribute('opacity', '1');
          }
        });

        /* Beat 5: Flying skillet enters from right -> hits stickman's face -> bounces upward -> lands on head (uMs: 6300 - 7550ms) */
        if (uMs < 6300) {
          flyingSkillet.setAttribute('opacity', '0');
          skilletBonkLines.setAttribute('opacity', '0');
          headSkillet.setAttribute('opacity', '0');
        } else if (uMs < 6720) {
          const t = easeInOutCubic((uMs - 6300) / 420);
          const sx = lerp(345, 184, t);
          const sy = lerp(118, 108, t);
          const srot = lerp(-12, -26, t);
          flyingSkillet.setAttribute('opacity', '1');
          flyingSkillet.setAttribute('transform', `translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${srot.toFixed(1)})`);
          skilletBonkLines.setAttribute('opacity', t > 0.88 ? '1' : '0');
          headSkillet.setAttribute('opacity', '0');
          if (t > 0.88) {
            headRecoilDeg = -14;
            headRecoilX = -5;
          }
        } else if (uMs < 7120) {
          const t = (uMs - 6720) / 400;
          const arcY = lerp(108, 42, Math.sin(t * Math.PI * 0.72));
          const arcX = lerp(184, 160, t);
          const flipRot = lerp(-26, -185, easeInOutCubic(t));
          flyingSkillet.setAttribute('opacity', '1');
          flyingSkillet.setAttribute('transform', `translate(${arcX.toFixed(1)}, ${arcY.toFixed(1)}) rotate(${flipRot.toFixed(1)})`);
          skilletBonkLines.setAttribute('opacity', t < 0.25 ? '1' : '0');
          headSkillet.setAttribute('opacity', '0');

          const recoilEase = Math.max(0, 1 - t * 2.2);
          headRecoilDeg = -14 * recoilEase;
          headRecoilX = -5 * recoilEase;
        } else if (uMs < 7550) {
          const t = easeOutBounce((uMs - 7120) / 430);
          const dropY = lerp(42, 82, t);
          flyingSkillet.setAttribute('opacity', '1');
          flyingSkillet.setAttribute('transform', `translate(160, ${dropY.toFixed(1)}) rotate(-185)`);
          skilletBonkLines.setAttribute('opacity', '0');
          headSkillet.setAttribute('opacity', '0');
        } else {
          flyingSkillet.setAttribute('opacity', '0');
          skilletBonkLines.setAttribute('opacity', '0');
          headSkillet.setAttribute('opacity', '1');
        }

        figHead.setAttribute('transform', `translate(${headRecoilX.toFixed(1)}, -186) rotate(${headRecoilDeg.toFixed(1)})`);

        /* Facial expressions synchronized with every beat */
        if (ms < 1220) {
          setExpression('stare'); // Stares at the phone flying from the left & dropping
        } else if (ms < 2150) {
          setExpression('overwhelmed'); // Expression changes right when phone hits floor & cracks ("crackkk")
        } else if (uMs < 150) {
          setExpression('neutral');
        } else if (uMs < 1350) {
          setExpression('falling');
        } else if (uMs < 3250) {
          setExpression('neutral');
        } else if (uMs < 4250) {
          setExpression('bonk');
        } else if (uMs < 6680) {
          setExpression('overwhelmed');
        } else if (uMs < 7350) {
          setExpression('bonk');
        } else {
          setExpression('ready');
        }

        /* Hero message box fade-in after skillet lands */
        if (uMs >= 7450) {
          heroMessageBox.classList.remove('opacity-0');
          heroMessageBox.classList.add('opacity-100');
        } else {
          heroMessageBox.classList.add('opacity-0');
          heroMessageBox.classList.remove('opacity-100');
        }

        if (ms >= TOTAL_DURATION) {
          animCompleted = true;
          if (stageHint) {
            stageHint.textContent = 'Tap the phone, hammer, book, list, or skillet to jump to a tool';
          }
        }
      }

      function stepAnimation(timestamp) {
        if (!animStartTime) animStartTime = timestamp;
        const elapsed = timestamp - animStartTime;
        renderHeroFrame(elapsed);
        if (elapsed < TOTAL_DURATION && !animCompleted) {
          animFrameId = requestAnimationFrame(stepAnimation);
        }
      }

      function startHeroAnimation() {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        animCompleted = false;
        animStartTime = null;
        if (stageHint) stageHint.textContent = 'Tap anywhere on the sketch to skip';
        if (prefersReducedMotion) skipToFinalFrame();
        else animFrameId = requestAnimationFrame(stepAnimation);
      }

      function skipToFinalFrame() {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        renderHeroFrame(TOTAL_DURATION);
      }

      const heroStage = document.getElementById('hero-stage');
      heroStage.addEventListener('click', (e) => {
        const propEl = e.target.closest('.hero-prop');
        if (propEl) {
          if (!animCompleted) skipToFinalFrame();
          const targetTab = propEl.getAttribute('data-target');
          if (targetTab) {
            switchTab(targetTab);
            const workspaceEl = document.getElementById('main-workspace');
            if (workspaceEl) {
              workspaceEl.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
              });
            }
            return;
          }
        }
        if (!animCompleted) skipToFinalFrame();
      });

      heroStage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const propEl = e.target.closest('.hero-prop');
          if (propEl && animCompleted) {
            e.preventDefault();
            switchTab(propEl.getAttribute('data-target'));
            return;
          }
          if (!animCompleted) {
            e.preventDefault();
            skipToFinalFrame();
          }
        }
      });

      document.getElementById('btn-replay-hero').addEventListener('click', startHeroAnimation);

      /* =========================================================================
       * 4. HERO TABS NAVIGATION
       * ========================================================================= */
      const tabButtons = document.querySelectorAll('[role="tab"]');
      const panels = {
        room: document.getElementById('panel-room'),
        studies: document.getElementById('panel-studies'),
        others: document.getElementById('panel-others'),
        meals: document.getElementById('panel-meals'),
        game: document.getElementById('panel-game')
      };

      function switchTab(tabKey) {
        if (!panels[tabKey]) return;
        appState.activeTab = tabKey;

        tabButtons.forEach((btn) => {
          btn.setAttribute('aria-selected', btn.getAttribute('data-tab') === tabKey ? 'true' : 'false');
        });

        Object.keys(panels).forEach((key) => {
          panels[key].classList.toggle('hidden', key !== tabKey);
        });

        if (typeof syncCycloneActiveState === 'function') {
          syncCycloneActiveState(tabKey);
        }

        if (typeof onGameTabVisibilityChange === 'function') {
          onGameTabVisibilityChange(tabKey === 'game');
        }

        saveState();
      }

      tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
      });

      const btnHeaderPlayGame = document.getElementById('btn-header-play-game');
      if (btnHeaderPlayGame) {
        btnHeaderPlayGame.addEventListener('click', () => {
          switchTab('game');
          const workspaceEl = document.getElementById('main-workspace');
          if (workspaceEl) {
            workspaceEl.scrollIntoView({
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
              block: 'start'
            });
          }
        });
      }

      /* =========================================================================
       * 5. ROOMSMITH (PANEL 1)
       * ========================================================================= */
      const roomWInput = document.getElementById('room-w');
      const roomLInput = document.getElementById('room-l');
      const unitFtBtn = document.getElementById('unit-ft');
      const unitMBtn = document.getElementById('unit-m');
      const btnSnapGrid = document.getElementById('btn-snap-grid');
      const presetBtns = document.querySelectorAll('.preset-btn');
      const floorplanCanvas = document.getElementById('floorplan-canvas');
      const roomDimLabel = document.getElementById('room-dim-label');
      const roomPlacedTotalEl = document.getElementById('room-placed-total');
      const roomPieceCountEl = document.getElementById('room-piece-count');
      const roomWarningBox = document.getElementById('room-warning-box');
      const roomWarningText = document.getElementById('room-warning-text');

      const btnRotatePiece = document.getElementById('btn-rotate-piece');
      const btnDuplicatePiece = document.getElementById('btn-duplicate-piece');
      const btnRemovePiece = document.getElementById('btn-remove-piece');

      const selectedPieceEmpty = document.getElementById('selected-piece-empty');
      const selectedPieceControls = document.getElementById('selected-piece-controls');
      const selectedPiecePriceBadge = document.getElementById('selected-piece-price');
      const editPieceName = document.getElementById('edit-piece-name');
      const editPiecePrice = document.getElementById('edit-piece-price');
      const editPieceW = document.getElementById('edit-piece-w');
      const editPieceH = document.getElementById('edit-piece-h');

      const customPieceForm = document.getElementById('custom-piece-form');
      const customNameInput = document.getElementById('custom-name');
      const customPriceInput = document.getElementById('custom-price');
      const customWInput = document.getElementById('custom-w');
      const customHInput = document.getElementById('custom-h');
      const customColorInput = document.getElementById('custom-color');

      let selectedPieceId = null;

      const PRESETS = {
        dorm: { ft: [12, 10], m: [3.6, 3.0] },
        studio: { ft: [16, 14], m: [4.8, 4.2] },
        shared: { ft: [14, 12], m: [4.2, 3.6] }
      };

      const PIECE_CATALOG = {
        bed: { label: 'Twin Bed', ft: [3.2, 6.2], m: [1.0, 1.9], price: 4500, bg: '#FFF3B4' },
        desk: { label: 'Desk', ft: [4.0, 2.2], m: [1.2, 0.7], price: 2200, bg: '#84B3CE' },
        wardrobe: { label: 'Closet', ft: [3.0, 2.0], m: [0.9, 0.6], price: 3400, bg: '#FAF0CA' },
        chair: { label: 'Chair', ft: [1.8, 1.8], m: [0.55, 0.55], price: 950, bg: '#FFF3B4' }
      };

      function formatPeso(amount) {
        return '₱' + Number(amount || 0).toLocaleString();
      }

      function clampRoomDimension(val, unit) {
        const min = unit === 'm' ? 2.0 : 6.0;
        const max = unit === 'm' ? 15.0 : 45.0;
        const num = parseFloat(val);
        if (isNaN(num)) return min;
        return Math.min(max, Math.max(min, Number(num.toFixed(1))));
      }

      function snapPct(pct) {
        if (!appState.room.snapToGrid) return pct;
        const step = 5;
        return Math.round(pct / step) * step;
      }

      function computePieceRects() {
        const rw = appState.room.width;
        const rl = appState.room.length;
        return appState.room.pieces.map((p) => {
          const widthPct = Math.min(100, Math.max(6, (p.w / rw) * 100));
          const heightPct = Math.min(100, Math.max(6, (p.h / rl) * 100));
          const outOfBounds = p.x < 0 || p.y < 0 || (p.x + widthPct) > 100.2 || (p.y + heightPct) > 100.2;
          const clampedX = Math.max(0, Math.min(100 - widthPct, p.x));
          const clampedY = Math.max(0, Math.min(100 - heightPct, p.y));
          return {
            piece: p,
            left: clampedX,
            top: clampedY,
            width: widthPct,
            height: heightPct,
            outOfBounds,
            overlapping: false
          };
        });
      }

      function evaluateWarnings(rects) {
        const eps = 0.25;
        for (let i = 0; i < rects.length; i++) {
          for (let j = i + 1; j < rects.length; j++) {
            const a = rects[i];
            const b = rects[j];
            const overlapX = a.left < (b.left + b.width - eps) && (a.left + a.width) > (b.left + eps);
            const overlapY = a.top < (b.top + b.height - eps) && (a.top + a.height) > (b.top + eps);
            if (overlapX && overlapY) {
              a.overlapping = true;
              b.overlapping = true;
            }
          }
        }

        const overlapCount = rects.filter((r) => r.overlapping).length;
        const outCount = rects.filter((r) => r.outOfBounds).length;

        if (overlapCount > 0 || outCount > 0) {
          roomWarningBox.className = 'border border-ink rounded-sharp bg-rockblue px-3 py-2 flex items-center justify-between';
          const parts = [];
          if (overlapCount > 0) parts.push(`${overlapCount} overlapping`);
          if (outCount > 0) parts.push(`${outCount} out of room`);
          roomWarningText.textContent = '⚠ ' + parts.join(', ');
        } else {
          roomWarningBox.className = 'border border-rule rounded-sharp bg-lemon px-3 py-2 flex items-center justify-between';
          roomWarningText.textContent = 'No overlaps';
        }

        rects.forEach((r) => {
          const el = floorplanCanvas.querySelector(`[data-piece-id="${r.piece.id}"]`);
          if (el) {
            el.classList.toggle('is-warning', r.overlapping || r.outOfBounds);
          }
        });
      }

      function syncRoomControls() {
        const unit = appState.room.unit;
        const unitLabel = unit === 'ft' ? 'ft' : 'm';
        const areaLabel = unit === 'ft' ? 'sq ft' : 'sq m';

        document.querySelectorAll('.unit-symbol').forEach((span) => {
          span.textContent = unitLabel;
        });

        if (unit === 'ft') {
          unitFtBtn.className = 'px-2.5 py-1.5 font-semibold bg-butter text-ink';
          unitMBtn.className = 'px-2.5 py-1.5 font-medium bg-lemon text-ink border-l border-ink';
          roomWInput.min = 6; roomWInput.max = 45;
          roomLInput.min = 6; roomLInput.max = 45;
        } else {
          unitMBtn.className = 'px-2.5 py-1.5 font-semibold bg-butter text-ink border-l border-ink';
          unitFtBtn.className = 'px-2.5 py-1.5 font-medium bg-lemon text-ink';
          roomWInput.min = 2; roomWInput.max = 15;
          roomLInput.min = 2; roomLInput.max = 15;
        }

        btnSnapGrid.setAttribute('aria-pressed', appState.room.snapToGrid ? 'true' : 'false');
        btnSnapGrid.className = appState.room.snapToGrid
          ? 'px-2.5 py-1.5 border border-ink rounded-sharp bg-butter text-ink font-semibold'
          : 'px-2.5 py-1.5 border border-rule rounded-sharp bg-lemon text-muted font-medium';
        btnSnapGrid.textContent = appState.room.snapToGrid ? 'Snap: ON' : 'Snap: OFF';

        roomWInput.value = appState.room.width;
        roomLInput.value = appState.room.length;

        presetBtns.forEach((btn) => {
          const isMatch = btn.getAttribute('data-preset') === appState.room.preset;
          btn.className = isMatch
            ? 'preset-btn px-2.5 py-1 border border-ink rounded-sharp bg-butter font-semibold'
            : 'preset-btn px-2.5 py-1 border border-rule rounded-sharp bg-lemon hover:bg-butter';
        });

        const area = (appState.room.width * appState.room.length).toFixed(1);
        roomDimLabel.textContent = `${appState.room.width.toFixed(1)} ${unitLabel} × ${appState.room.length.toFixed(1)} ${unitLabel} (${area} ${areaLabel})`;

        const ratio = Math.max(0.55, Math.min(1.8, appState.room.width / appState.room.length));
        floorplanCanvas.style.aspectRatio = `${ratio}`;

        const placedTotal = appState.room.pieces.reduce((sum, p) => sum + Number(p.price || 0), 0);
        roomPlacedTotalEl.textContent = formatPeso(placedTotal);
        roomPieceCountEl.textContent = String(appState.room.pieces.length);
        syncRoomCostBridge();
      }

      function updateSelectionVisuals() {
        const piece = appState.room.pieces.find((p) => p.id === selectedPieceId) || null;

        floorplanCanvas.querySelectorAll('.floorplan-piece').forEach((el) => {
          el.classList.toggle('is-selected', el.getAttribute('data-piece-id') === selectedPieceId);
        });

        const hasSelection = Boolean(piece);
        btnRotatePiece.disabled = !hasSelection;
        btnDuplicatePiece.disabled = !hasSelection;
        btnRemovePiece.disabled = !hasSelection;

        if (!piece) {
          selectedPieceEmpty.classList.remove('hidden');
          selectedPieceControls.classList.add('hidden');
          selectedPiecePriceBadge.textContent = '—';
          return;
        }

        selectedPieceEmpty.classList.add('hidden');
        selectedPieceControls.classList.remove('hidden');
        selectedPiecePriceBadge.textContent = formatPeso(piece.price);

        if (document.activeElement !== editPieceName) editPieceName.value = piece.label;
        if (document.activeElement !== editPiecePrice) editPiecePrice.value = Number(piece.price || 0);
        if (document.activeElement !== editPieceW) editPieceW.value = piece.w;
        if (document.activeElement !== editPieceH) editPieceH.value = piece.h;
      }

      function selectPieceWithoutRedraw(id, focusEl) {
        if (selectedPieceId === id) {
          updateSelectionVisuals();
          return;
        }
        selectedPieceId = id;
        updateSelectionVisuals();
        if (focusEl && document.activeElement !== focusEl) {
          try { focusEl.focus({ preventScroll: true }); } catch (e) {}
        }
      }

      function renderFloorplan() {
        syncRoomControls();
        floorplanCanvas.innerHTML = '';

        const rects = computePieceRects();
        const unitLabel = appState.room.unit;

        rects.forEach((r) => {
          const piece = r.piece;
          const el = document.createElement('div');
          el.className = 'floorplan-piece' + (piece.id === selectedPieceId ? ' is-selected' : '');
          el.setAttribute('data-piece-id', piece.id);
          el.setAttribute('role', 'button');
          el.setAttribute('tabindex', '0');
          el.setAttribute(
            'aria-label',
            `${piece.label}, ${piece.w} by ${piece.h} ${unitLabel}, ${formatPeso(piece.price)}. Drag or use arrow keys to move.`
          );

          el.style.width = `${r.width}%`;
          el.style.height = `${r.height}%`;
          el.style.left = `${r.left}%`;
          el.style.top = `${r.top}%`;
          el.style.backgroundColor = piece.bg || '#FFF3B4';

          const titleSpan = document.createElement('span');
          titleSpan.className = 'font-semibold text-[11px] truncate max-w-full';
          titleSpan.textContent = piece.label;

          const metaSpan = document.createElement('span');
          metaSpan.className = 'text-[10px] opacity-85 tabular-nums truncate max-w-full';
          metaSpan.textContent = piece.price > 0 ? formatPeso(piece.price) : `${piece.w}×${piece.h}${unitLabel}`;

          el.appendChild(titleSpan);
          el.appendChild(metaSpan);

          el.addEventListener('pointerdown', (e) => {
            e.stopPropagation();
            selectPieceWithoutRedraw(piece.id, null);
            try { el.setPointerCapture(e.pointerId); } catch (err) {}

            const rect = floorplanCanvas.getBoundingClientRect();
            const startX = e.clientX;
            const startY = e.clientY;
            const origX = piece.x;
            const origY = piece.y;
            const currentW = (piece.w / appState.room.width) * 100;
            const currentH = (piece.h / appState.room.length) * 100;

            function onPointerMove(moveEvent) {
              const dxPct = ((moveEvent.clientX - startX) / rect.width) * 100;
              const dyPct = ((moveEvent.clientY - startY) / rect.height) * 100;
              let nextX = origX + dxPct;
              let nextY = origY + dyPct;

              if (appState.room.snapToGrid) {
                nextX = snapPct(nextX);
                nextY = snapPct(nextY);
              }

              piece.x = Math.max(0, Math.min(100 - Math.min(100, currentW), nextX));
              piece.y = Math.max(0, Math.min(100 - Math.min(100, currentH), nextY));
              el.style.left = `${piece.x}%`;
              el.style.top = `${piece.y}%`;
              evaluateWarnings(computePieceRects());
            }

            function onPointerUp(upEvent) {
              try { el.releasePointerCapture(upEvent.pointerId); } catch (err) {}
              el.removeEventListener('pointermove', onPointerMove);
              el.removeEventListener('pointerup', onPointerUp);
              el.removeEventListener('pointercancel', onPointerUp);
              evaluateWarnings(computePieceRects());
              saveState();
            }

            el.addEventListener('pointermove', onPointerMove);
            el.addEventListener('pointerup', onPointerUp);
            el.addEventListener('pointercancel', onPointerUp);
          });

          el.addEventListener('focus', () => {
            selectPieceWithoutRedraw(piece.id, null);
          });

          el.addEventListener('keydown', (e) => {
            const step = appState.room.snapToGrid ? 5 : 2.5;
            const currentW = Math.min(100, (piece.w / appState.room.width) * 100);
            const currentH = Math.min(100, (piece.h / appState.room.length) * 100);
            let moved = false;

            if (e.key === 'ArrowLeft') { piece.x = Math.max(0, piece.x - step); moved = true; }
            if (e.key === 'ArrowRight') { piece.x = Math.min(100 - currentW, piece.x + step); moved = true; }
            if (e.key === 'ArrowUp') { piece.y = Math.max(0, piece.y - step); moved = true; }
            if (e.key === 'ArrowDown') { piece.y = Math.min(100 - currentH, piece.y + step); moved = true; }

            if (moved) {
              e.preventDefault();
              el.style.left = `${piece.x}%`;
              el.style.top = `${piece.y}%`;
              evaluateWarnings(computePieceRects());
              saveState();
            }
          });

          floorplanCanvas.appendChild(el);
        });

        evaluateWarnings(rects);
        updateSelectionVisuals();
      }

      floorplanCanvas.addEventListener('pointerdown', (e) => {
        if (e.target === floorplanCanvas) {
          selectPieceWithoutRedraw(null, null);
        }
      });

      btnSnapGrid.addEventListener('click', () => {
        appState.room.snapToGrid = !appState.room.snapToGrid;
        if (appState.room.snapToGrid) {
          appState.room.pieces.forEach((p) => {
            p.x = snapPct(p.x);
            p.y = snapPct(p.y);
          });
          renderFloorplan();
        } else {
          syncRoomControls();
        }
        saveState();
      });

      unitFtBtn.addEventListener('click', () => {
        if (appState.room.unit === 'ft') return;
        appState.room.unit = 'ft';
        appState.room.width = clampRoomDimension(appState.room.width * 3.28084, 'ft');
        appState.room.length = clampRoomDimension(appState.room.length * 3.28084, 'ft');
        appState.room.pieces.forEach((p) => {
          p.w = Number((p.w * 3.28084).toFixed(1));
          p.h = Number((p.h * 3.28084).toFixed(1));
        });
        renderFloorplan();
        saveState();
      });

      unitMBtn.addEventListener('click', () => {
        if (appState.room.unit === 'm') return;
        appState.room.unit = 'm';
        appState.room.width = clampRoomDimension(appState.room.width / 3.28084, 'm');
        appState.room.length = clampRoomDimension(appState.room.length / 3.28084, 'm');
        appState.room.pieces.forEach((p) => {
          p.w = Number((p.w / 3.28084).toFixed(2));
          p.h = Number((p.h / 3.28084).toFixed(2));
        });
        renderFloorplan();
        saveState();
      });

      roomWInput.addEventListener('change', () => {
        appState.room.width = clampRoomDimension(roomWInput.value, appState.room.unit);
        appState.room.preset = 'custom';
        renderFloorplan();
        saveState();
      });

      roomLInput.addEventListener('change', () => {
        appState.room.length = clampRoomDimension(roomLInput.value, appState.room.unit);
        appState.room.preset = 'custom';
        renderFloorplan();
        saveState();
      });

      presetBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-preset');
          const dims = PRESETS[key][appState.room.unit];
          appState.room.preset = key;
          appState.room.width = dims[0];
          appState.room.length = dims[1];
          renderFloorplan();
          saveState();
        });
      });

      document.querySelectorAll('[data-add-piece]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const type = btn.getAttribute('data-add-piece');
          const spec = PIECE_CATALOG[type];
          const dims = spec[appState.room.unit];
          const rawX = 10 + (appState.room.pieces.length * 10) % 50;
          const rawY = 10 + (appState.room.pieces.length * 10) % 50;
          const newPiece = {
            id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            type,
            label: spec.label,
            x: appState.room.snapToGrid ? snapPct(rawX) : rawX,
            y: appState.room.snapToGrid ? snapPct(rawY) : rawY,
            w: dims[0],
            h: dims[1],
            price: spec.price,
            bg: spec.bg
          };
          appState.room.pieces.push(newPiece);
          selectedPieceId = newPiece.id;
          renderFloorplan();
          saveState();
        });
      });

      btnRotatePiece.addEventListener('click', () => {
        const piece = appState.room.pieces.find((p) => p.id === selectedPieceId);
        if (!piece) return;
        const temp = piece.w;
        piece.w = piece.h;
        piece.h = temp;
        renderFloorplan();
        saveState();
      });

      btnDuplicatePiece.addEventListener('click', () => {
        const piece = appState.room.pieces.find((p) => p.id === selectedPieceId);
        if (!piece) return;
        const offsetX = appState.room.snapToGrid ? 5 : 4;
        const offsetY = appState.room.snapToGrid ? 5 : 4;
        const copy = Object.assign({}, piece, {
          id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          x: Math.min(85, piece.x + offsetX),
          y: Math.min(85, piece.y + offsetY)
        });
        appState.room.pieces.push(copy);
        selectedPieceId = copy.id;
        renderFloorplan();
        saveState();
      });

      btnRemovePiece.addEventListener('click', () => {
        if (!selectedPieceId) return;
        appState.room.pieces = appState.room.pieces.filter((p) => p.id !== selectedPieceId);
        selectedPieceId = null;
        renderFloorplan();
        saveState();
      });

      editPieceName.addEventListener('input', () => {
        const piece = appState.room.pieces.find((p) => p.id === selectedPieceId);
        if (!piece) return;
        piece.label = editPieceName.value.trim() || 'Piece';
        const el = floorplanCanvas.querySelector(`[data-piece-id="${piece.id}"] span`);
        if (el) el.textContent = piece.label;
        saveState();
      });

      editPiecePrice.addEventListener('input', () => {
        const piece = appState.room.pieces.find((p) => p.id === selectedPieceId);
        if (!piece) return;
        const val = Math.max(0, parseFloat(editPiecePrice.value) || 0);
        piece.price = val;
        selectedPiecePriceBadge.textContent = formatPeso(val);
        const el = floorplanCanvas.querySelector(`[data-piece-id="${piece.id}"] span:nth-child(2)`);
        if (el) el.textContent = val > 0 ? formatPeso(val) : `${piece.w}×${piece.h}${appState.room.unit}`;
        const placedTotal = appState.room.pieces.reduce((sum, p) => sum + Number(p.price || 0), 0);
        roomPlacedTotalEl.textContent = formatPeso(placedTotal);
        syncRoomCostBridge();
        saveState();
      });

      function applyResizeFromInspector() {
        const piece = appState.room.pieces.find((p) => p.id === selectedPieceId);
        if (!piece) return;
        const minDim = appState.room.unit === 'm' ? 0.25 : 0.5;
        const nextW = Math.max(minDim, parseFloat(editPieceW.value) || piece.w);
        const nextH = Math.max(minDim, parseFloat(editPieceH.value) || piece.h);
        piece.w = Number(nextW.toFixed(2));
        piece.h = Number(nextH.toFixed(2));
        renderFloorplan();
        saveState();
      }

      editPieceW.addEventListener('change', applyResizeFromInspector);
      editPieceH.addEventListener('change', applyResizeFromInspector);

      document.querySelectorAll('#edit-color-swatches button').forEach((swatchBtn) => {
        swatchBtn.addEventListener('click', () => {
          const piece = appState.room.pieces.find((p) => p.id === selectedPieceId);
          if (!piece) return;
          piece.bg = swatchBtn.getAttribute('data-swatch');
          const el = floorplanCanvas.querySelector(`[data-piece-id="${piece.id}"]`);
          if (el) el.style.backgroundColor = piece.bg;
          saveState();
        });
      });

      customPieceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = customNameInput.value.trim();
        const price = Math.max(0, parseFloat(customPriceInput.value) || 0);
        const minDim = appState.room.unit === 'm' ? 0.25 : 0.5;
        const w = Math.max(minDim, parseFloat(customWInput.value) || 2);
        const h = Math.max(minDim, parseFloat(customHInput.value) || 2);
        const bg = customColorInput.value || '#FFF3B4';
        if (!name) return;

        const rawX = 15 + (appState.room.pieces.length * 8) % 45;
        const rawY = 15 + (appState.room.pieces.length * 8) % 45;

        const piece = {
          id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          type: 'custom',
          label: name,
          x: appState.room.snapToGrid ? snapPct(rawX) : rawX,
          y: appState.room.snapToGrid ? snapPct(rawY) : rawY,
          w: Number(w.toFixed(2)),
          h: Number(h.toFixed(2)),
          price,
          bg
        };

        appState.room.pieces.push(piece);
        selectedPieceId = piece.id;
        customNameInput.value = '';
        renderFloorplan();
        saveState();
      });

      /* =========================================================================
       * 6. STUDIES SECTION (PANEL 2)
       * ========================================================================= */
      let timerDurationMins = 25;
      let timerSeconds = 25 * 60;
      let timerInterval = null;
      let studyFilter = 'all';

      const timerDisplay = document.getElementById('timer-display');
      const timerStatusPill = document.getElementById('timer-status-pill');
      const timerSessionsLabel = document.getElementById('timer-sessions-label');
      const btnTimerToggle = document.getElementById('btn-timer-toggle');
      const btnTimerReset = document.getElementById('btn-timer-reset');
      const timerPresetBtns = document.querySelectorAll('.timer-preset-btn');

      function renderTimer() {
        const mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
        const secs = String(timerSeconds % 60).padStart(2, '0');
        timerDisplay.textContent = `${mins}:${secs}`;
        timerSessionsLabel.textContent = `Completed sprints today: ${appState.sprintCount}`;
      }

      timerPresetBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const mins = parseInt(btn.getAttribute('data-timer-mins'), 10) || 25;
          if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
          }
          timerDurationMins = mins;
          timerSeconds = mins * 60;
          btnTimerToggle.textContent = mins === 5 ? 'Start Break' : 'Start Sprint';
          timerStatusPill.textContent = mins === 5 ? 'Break Ready' : 'Ready';

          timerPresetBtns.forEach((b) => {
            const isSelected = parseInt(b.getAttribute('data-timer-mins'), 10) === mins;
            b.className = isSelected
              ? 'timer-preset-btn px-2 py-1 border border-ink rounded-sharp bg-butter text-ink font-semibold'
              : 'timer-preset-btn px-2 py-1 border border-ink rounded-sharp bg-lemon hover:bg-butter text-ink font-medium';
          });
          renderTimer();
        });
      });

      btnTimerToggle.addEventListener('click', () => {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
          btnTimerToggle.textContent = 'Resume';
          timerStatusPill.textContent = 'Paused';
        } else {
          btnTimerToggle.textContent = 'Pause';
          timerStatusPill.textContent = timerDurationMins === 5 ? 'On Break' : 'Focusing';
          timerInterval = setInterval(() => {
            if (timerSeconds > 0) {
              timerSeconds--;
              renderTimer();
            } else {
              clearInterval(timerInterval);
              timerInterval = null;
              if (timerDurationMins >= 15) {
                appState.sprintCount = (appState.sprintCount || 0) + 1;
                saveState();
              }
              btnTimerToggle.textContent = 'Start Again';
              timerStatusPill.textContent = 'Done!';
              renderTimer();
            }
          }, 1000);
        }
      });

      btnTimerReset.addEventListener('click', () => {
        if (timerInterval) clearInterval(timerInterval);
        timerInterval = null;
        timerSeconds = timerDurationMins * 60;
        btnTimerToggle.textContent = timerDurationMins === 5 ? 'Start Break' : 'Start Sprint';
        timerStatusPill.textContent = 'Ready';
        renderTimer();
      });

      /* Courses & Grade Targets */
      const courseForm = document.getElementById('course-form');
      const courseListEl = document.getElementById('course-list');
      const courseAvgLabel = document.getElementById('course-avg-label');

      function renderCourses() {
        courseListEl.innerHTML = '';
        if (appState.courses.length === 0) {
          courseAvgLabel.textContent = 'Avg: —';
          courseListEl.innerHTML = '<p class="py-3 text-muted">No courses added yet.</p>';
          return;
        }

        const avg = appState.courses.reduce((sum, c) => sum + Number(c.currentGrade || 0), 0) / appState.courses.length;
        courseAvgLabel.textContent = `Avg: ${avg.toFixed(1)}%`;

        appState.courses.forEach((crs) => {
          const row = document.createElement('div');
          row.className = 'py-2 flex items-center justify-between gap-2';

          const onTrack = Number(crs.currentGrade) >= Number(crs.targetGrade);
          const statusBadge = onTrack
            ? '<span class="px-1.5 py-0.5 text-[10px] font-semibold bg-butter border border-ink rounded-sharp text-ink">On Target</span>'
            : '<span class="px-1.5 py-0.5 text-[10px] font-semibold bg-rockblue border border-ink rounded-sharp text-ink">Below Goal</span>';

          const left = document.createElement('div');
          left.className = 'min-w-0 flex-1';
          left.innerHTML = `
            <div class="flex items-center gap-1.5">
              <span class="font-bold text-ink">${escapeHtml(crs.code)}</span>
              <span class="text-muted truncate">${escapeHtml(crs.title)}</span>
            </div>
            <div class="mt-1 flex items-center gap-2">
              ${statusBadge}
              <span class="text-[11px] text-muted tabular-nums">Goal: ${Number(crs.targetGrade)}%</span>
            </div>
          `;

          const right = document.createElement('div');
          right.className = 'flex items-center gap-1.5 shrink-0';

          const gradeLabel = document.createElement('label');
          gradeLabel.className = 'flex items-center gap-1 text-[11px] text-muted';
          gradeLabel.innerHTML = '<span>Now:</span>';

          const gradeInput = document.createElement('input');
          gradeInput.type = 'number';
          gradeInput.min = '0';
          gradeInput.max = '100';
          gradeInput.step = '0.5';
          gradeInput.value = crs.currentGrade;
          gradeInput.setAttribute('aria-label', `Current grade for ${crs.code}`);
          gradeInput.className = 'w-14 px-1.5 py-0.5 border border-ink rounded-sharp bg-butter text-ink font-semibold tabular-nums text-right';
          gradeInput.addEventListener('change', () => {
            const val = Math.min(100, Math.max(0, parseFloat(gradeInput.value) || 0));
            crs.currentGrade = val;
            renderCourses();
            saveState();
          });

          gradeLabel.appendChild(gradeInput);

          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'text-xs text-muted hover:text-ink px-1.5 py-0.5';
          delBtn.setAttribute('aria-label', `Remove course ${crs.code}`);
          delBtn.textContent = '×';
          delBtn.addEventListener('click', () => {
            appState.courses = appState.courses.filter((c) => c.id !== crs.id);
            renderCourses();
            saveState();
          });

          right.appendChild(gradeLabel);
          right.appendChild(delBtn);
          row.appendChild(left);
          row.appendChild(right);
          courseListEl.appendChild(row);
        });
      }

      courseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const codeEl = document.getElementById('course-code');
        const titleEl = document.getElementById('course-title');
        const targetEl = document.getElementById('course-target');
        const targetVal = Math.min(100, Math.max(50, parseFloat(targetEl.value) || 90));

        appState.courses.push({
          id: 'crs_' + Date.now(),
          code: codeEl.value.trim().toUpperCase(),
          title: titleEl.value.trim(),
          currentGrade: targetVal,
          targetGrade: targetVal
        });

        codeEl.value = '';
        titleEl.value = '';
        renderCourses();
        saveState();
      });

      /* Exams & Milestones */
      const examForm = document.getElementById('exam-form');
      const examListEl = document.getElementById('exam-list');
      const examCountLabel = document.getElementById('exam-count-label');
      const examDateInput = document.getElementById('exam-date');
      if (examDateInput) {
        examDateInput.value = getDefaultFutureDate(7);
      }

      function computeDaysLeft(dateStr) {
        if (!dateStr) return null;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const parts = dateStr.split('-');
        if (parts.length !== 3) return null;
        const target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        const diffMs = target.getTime() - today.getTime();
        return Math.round(diffMs / (1000 * 60 * 60 * 24));
      }

      function renderExams() {
        examListEl.innerHTML = '';
        examCountLabel.textContent = `${appState.exams.length} upcoming`;

        if (appState.exams.length === 0) {
          examListEl.innerHTML = '<p class="py-3 text-muted">No upcoming exams or deadlines logged.</p>';
          return;
        }

        const sorted = [...appState.exams].sort((a, b) => (a.date || '').localeCompare(b.date || ''));

        sorted.forEach((ex) => {
          const days = computeDaysLeft(ex.date);
          let countdownText = ex.date;
          let pillClass = 'bg-lemon border-rule text-muted';

          if (days !== null) {
            if (days < 0) {
              countdownText = `${Math.abs(days)}d ago`;
              pillClass = 'bg-lemon border-rule text-muted';
            } else if (days === 0) {
              countdownText = 'Today!';
              pillClass = 'bg-rockblue border-ink text-ink font-bold';
            } else if (days <= 3) {
              countdownText = `In ${days}d`;
              pillClass = 'bg-rockblue border-ink text-ink font-semibold';
            } else {
              countdownText = `In ${days}d`;
              pillClass = 'bg-butter border-ink text-ink font-semibold';
            }
          }

          const row = document.createElement('div');
          row.className = 'py-2 flex items-center justify-between gap-2';
          row.innerHTML = `
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5">
                <span class="px-1.5 py-0.5 text-[10px] font-semibold bg-butter border border-ink rounded-sharp shrink-0">${escapeHtml(ex.course)}</span>
                <span class="font-medium text-ink truncate">${escapeHtml(ex.name)}</span>
              </div>
              <span class="text-[11px] text-muted">${escapeHtml(ex.date)}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="px-2 py-0.5 text-[11px] border rounded-sharp tabular-nums ${pillClass}">${countdownText}</span>
              <button type="button" class="text-xs text-muted hover:text-ink px-1.5 py-0.5" aria-label="Remove exam ${escapeHtml(ex.name)}">×</button>
            </div>
          `;

          row.querySelector('button').addEventListener('click', () => {
            appState.exams = appState.exams.filter((item) => item.id !== ex.id);
            renderExams();
            saveState();
          });

          examListEl.appendChild(row);
        });
      }

      examForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const courseEl = document.getElementById('exam-course');
        const nameEl = document.getElementById('exam-name');
        const dateEl = document.getElementById('exam-date');

        appState.exams.push({
          id: 'ex_' + Date.now(),
          course: courseEl.value.trim().toUpperCase(),
          name: nameEl.value.trim(),
          date: dateEl.value
        });

        courseEl.value = '';
        nameEl.value = '';
        renderExams();
        saveState();
      });

      /* Study Block Planner */
      const studyForm = document.getElementById('study-form');
      const studyListEl = document.getElementById('study-list');
      const studyProgressBadge = document.getElementById('study-progress-badge');
      const studyHoursBadge = document.getElementById('study-hours-badge');
      const studyFilterBtns = document.querySelectorAll('.study-filter-btn');

      studyFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          studyFilter = btn.getAttribute('data-study-filter') || 'all';
          studyFilterBtns.forEach((b) => {
            const active = b.getAttribute('data-study-filter') === studyFilter;
            b.className = active
              ? 'study-filter-btn px-2 py-0.5 border border-ink rounded-sharp bg-butter font-semibold'
              : 'study-filter-btn px-2 py-0.5 border border-rule rounded-sharp bg-lemon hover:bg-butter';
          });
          renderStudies();
        });
      });

      function renderStudies() {
        studyListEl.innerHTML = '';
        const total = appState.studies.length;
        const doneItems = appState.studies.filter((s) => s.done);
        const doneCount = doneItems.length;
        const totalHours = appState.studies.reduce((sum, s) => sum + Number(s.hours || 1), 0);
        const doneHours = doneItems.reduce((sum, s) => sum + Number(s.hours || 1), 0);

        studyProgressBadge.textContent = `${doneCount} / ${total} blocks done`;
        studyHoursBadge.textContent = `${doneHours.toFixed(1)} / ${totalHours.toFixed(1)}h`;

        const visibleItems = appState.studies.filter((s) => {
          if (studyFilter === 'pending') return !s.done;
          if (studyFilter === 'done') return s.done;
          return true;
        });

        if (visibleItems.length === 0) {
          studyListEl.innerHTML = '<p class="py-4 text-xs text-muted">No study blocks in this view.</p>';
          return;
        }

        visibleItems.forEach((item) => {
          const row = document.createElement('div');
          row.setAttribute('role', 'listitem');
          row.className = 'py-2.5 flex items-center justify-between gap-3';

          const left = document.createElement('label');
          left.className = 'flex items-center gap-3 cursor-pointer flex-1 min-w-0';

          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = item.done;
          cb.className = 'w-4 h-4 accent-ink rounded-sharp shrink-0';
          cb.addEventListener('change', () => {
            item.done = cb.checked;
            renderStudies();
            saveState();
          });

          const tag = document.createElement('span');
          tag.className = 'px-1.5 py-0.5 text-[11px] font-semibold bg-butter border border-ink rounded-sharp shrink-0';
          tag.textContent = item.subject;

          const text = document.createElement('span');
          text.className = `text-sm truncate ${item.done ? 'line-through text-muted' : 'text-ink'}`;
          text.textContent = item.task;

          left.appendChild(cb);
          left.appendChild(tag);
          left.appendChild(text);

          const right = document.createElement('div');
          right.className = 'flex items-center gap-2 shrink-0';

          const hrsBadge = document.createElement('span');
          hrsBadge.className = 'px-1.5 py-0.5 text-[11px] border border-rule rounded-sharp bg-lemon text-muted tabular-nums';
          hrsBadge.textContent = `${Number(item.hours || 1).toFixed(1)}h`;
          right.appendChild(hrsBadge);

          if (item.due) {
            const due = document.createElement('span');
            due.className = 'text-xs text-muted';
            due.textContent = item.due;
            right.appendChild(due);
          }

          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'text-xs text-muted hover:text-ink px-1.5 py-0.5';
          del.setAttribute('aria-label', `Delete ${item.task}`);
          del.textContent = '×';
          del.addEventListener('click', () => {
            appState.studies = appState.studies.filter((s) => s.id !== item.id);
            renderStudies();
            saveState();
          });

          right.appendChild(del);
          row.appendChild(left);
          row.appendChild(right);
          studyListEl.appendChild(row);
        });
      }

      studyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const subjectEl = document.getElementById('study-subject');
        const taskEl = document.getElementById('study-task');
        const durationEl = document.getElementById('study-duration');
        const dueEl = document.getElementById('study-due');

        appState.studies.unshift({
          id: 's_' + Date.now(),
          subject: subjectEl.value.trim().toUpperCase(),
          task: taskEl.value.trim(),
          hours: parseFloat(durationEl.value) || 1.0,
          due: dueEl.value.trim(),
          done: false
        });

        subjectEl.value = '';
        taskEl.value = '';
        dueEl.value = '';
        renderStudies();
        saveState();
      });

      /* =========================================================================
       * 7. OTHERS SECTION (PANEL 3: ALLOWANCE LEDGER & CATEGORIZED CHECKLISTS)
       * ========================================================================= */
      let expenseCategoryFilter = 'all';
      let checklistGroupFilter = 'all';

      const allowanceBalanceEl = document.getElementById('allowance-balance');
      const allowanceSpentLabel = document.getElementById('allowance-spent-label');
      const allowanceTotalLabel = document.getElementById('allowance-total-label');
      const allowanceBarWrap = document.getElementById('allowance-bar-wrap');
      const allowanceBarFill = document.getElementById('allowance-bar-fill');
      const expenseCategorySummary = document.getElementById('expense-category-summary');
      const expenseListEl = document.getElementById('expense-list');
      const expenseForm = document.getElementById('expense-form');
      const budgetEditor = document.getElementById('budget-editor');
      const budgetInput = document.getElementById('budget-input');

      const othersRoomSyncBadge = document.getElementById('others-room-sync-badge');
      const othersRoomEstimateVal = document.getElementById('others-room-estimate-val');
      const othersRoomEstimateSub = document.getElementById('others-room-estimate-sub');
      const othersOverallProgress = document.getElementById('others-overall-progress');

      function syncRoomCostBridge() {
        const pieces = Array.isArray(appState.room.pieces) ? appState.room.pieces : [];
        const total = pieces.reduce((sum, p) => sum + Number(p.price || 0), 0);
        if (othersRoomSyncBadge) othersRoomSyncBadge.textContent = `Room Plan: ${formatPeso(total)}`;
        if (othersRoomEstimateVal) othersRoomEstimateVal.textContent = formatPeso(total);
        if (othersRoomEstimateSub) {
          othersRoomEstimateSub.textContent = `${pieces.length} furniture ${pieces.length === 1 ? 'piece' : 'pieces'} currently placed on your floor plan.`;
        }
      }

      document.getElementById('btn-jump-room').addEventListener('click', () => {
        switchTab('room');
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });

      document.getElementById('btn-set-budget').addEventListener('click', () => {
        budgetInput.value = appState.budget;
        budgetEditor.classList.toggle('hidden');
      });

      document.getElementById('btn-cancel-budget').addEventListener('click', () => {
        budgetEditor.classList.add('hidden');
      });

      document.getElementById('btn-save-budget').addEventListener('click', () => {
        const val = parseFloat(budgetInput.value);
        if (!isNaN(val) && val >= 0) {
          appState.budget = val;
          budgetEditor.classList.add('hidden');
          renderAllowance();
          saveState();
        }
      });

      document.querySelectorAll('.exp-cat-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          expenseCategoryFilter = btn.getAttribute('data-exp-cat') || 'all';
          document.querySelectorAll('.exp-cat-btn').forEach((b) => {
            const isSelected = b.getAttribute('data-exp-cat') === expenseCategoryFilter;
            b.className = isSelected
              ? 'exp-cat-btn px-2 py-0.5 border border-ink rounded-sharp bg-butter font-semibold'
              : 'exp-cat-btn px-2 py-0.5 border border-rule rounded-sharp bg-lemon hover:bg-butter';
          });
          renderAllowance();
        });
      });

      function renderAllowance() {
        const spent = appState.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
        const remaining = appState.budget - spent;
        allowanceBalanceEl.textContent = formatPeso(remaining);
        allowanceBalanceEl.className = remaining < 0
          ? 'text-3xl font-bold text-rockdeep underline tabular-nums mt-0.5'
          : 'text-3xl font-bold text-ink tabular-nums mt-0.5';

        allowanceSpentLabel.textContent = `Spent: ${formatPeso(spent)}`;
        allowanceTotalLabel.textContent = `Budget: ${formatPeso(appState.budget)}`;

        const pct = appState.budget > 0 ? Math.min(100, Math.round((spent / appState.budget) * 100)) : (spent > 0 ? 100 : 0);
        allowanceBarWrap.setAttribute('aria-valuenow', String(pct));
        allowanceBarFill.style.width = `${pct}%`;

        const categories = ['Food', 'School', 'Dorm', 'Fare'];
        expenseCategorySummary.innerHTML = '';
        categories.forEach((cat) => {
          const catTotal = appState.expenses
            .filter((e) => (e.category || 'Food') === cat)
            .reduce((sum, e) => sum + Number(e.amount || 0), 0);
          const card = document.createElement('div');
          card.className = 'border border-rule rounded-sharp bg-butter px-2 py-1.5 text-center';
          card.innerHTML = `
            <div class="text-[10px] uppercase tracking-wide text-muted font-semibold">${cat}</div>
            <div class="font-bold text-ink tabular-nums mt-0.5">${formatPeso(catTotal)}</div>
          `;
          expenseCategorySummary.appendChild(card);
        });

        const visibleExpenses = appState.expenses.filter((e) => {
          if (expenseCategoryFilter === 'all') return true;
          return (e.category || 'Food') === expenseCategoryFilter;
        });

        expenseListEl.innerHTML = '';
        if (visibleExpenses.length === 0) {
          expenseListEl.innerHTML = '<p class="py-3 text-xs text-muted">No expenses in this category yet.</p>';
          return;
        }

        visibleExpenses.forEach((exp) => {
          const row = document.createElement('div');
          row.className = 'py-2 flex items-center justify-between gap-2';
          const catBadge = escapeHtml(exp.category || 'Food');
          row.innerHTML = `
            <div class="flex items-center gap-2 min-w-0 flex-1">
              <span class="px-1.5 py-0.5 text-[10px] font-semibold bg-butter border border-ink rounded-sharp shrink-0">${catBadge}</span>
              <span class="text-ink truncate">${escapeHtml(exp.label)}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="font-semibold tabular-nums text-ink">-${formatPeso(exp.amount)}</span>
              <button type="button" class="text-xs text-muted hover:text-ink px-1" aria-label="Remove expense ${escapeHtml(exp.label)}">×</button>
            </div>
          `;
          row.querySelector('button').addEventListener('click', () => {
            appState.expenses = appState.expenses.filter((e) => e.id !== exp.id);
            renderAllowance();
            saveState();
          });
          expenseListEl.appendChild(row);
        });
      }

      expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const labelEl = document.getElementById('expense-label');
        const categoryEl = document.getElementById('expense-category');
        const amountEl = document.getElementById('expense-amount');
        const amount = parseFloat(amountEl.value);
        if (!labelEl.value.trim() || isNaN(amount) || amount <= 0) return;

        appState.expenses.unshift({
          id: 'e_' + Date.now(),
          label: labelEl.value.trim(),
          category: categoryEl.value || 'Food',
          amount
        });

        labelEl.value = '';
        amountEl.value = '';
        renderAllowance();
        saveState();
      });

      const checklistItemsEl = document.getElementById('checklist-items');
      const checklistForm = document.getElementById('checklist-form');
      const checklistCountEl = document.getElementById('checklist-count');
      const btnClearChecked = document.getElementById('btn-clear-checked');

      document.querySelectorAll('.chk-group-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          checklistGroupFilter = btn.getAttribute('data-chk-group') || 'all';
          document.querySelectorAll('.chk-group-btn').forEach((b) => {
            const isSelected = b.getAttribute('data-chk-group') === checklistGroupFilter;
            b.className = isSelected
              ? 'chk-group-btn px-2.5 py-1 border border-ink rounded-sharp bg-butter font-semibold'
              : 'chk-group-btn px-2.5 py-1 border border-rule rounded-sharp bg-lemon hover:bg-butter';
          });
          renderChecklist();
        });
      });

      btnClearChecked.addEventListener('click', () => {
        const beforeCount = appState.checklist.length;
        appState.checklist = appState.checklist.filter((c) => !c.done);
        if (appState.checklist.length !== beforeCount) {
          renderChecklist();
          saveState();
        }
      });

      function renderChecklist() {
        checklistItemsEl.innerHTML = '';
        const total = appState.checklist.length;
        const checked = appState.checklist.filter((c) => c.done).length;
        checklistCountEl.textContent = `${checked} / ${total} checked`;
        if (othersOverallProgress) {
          othersOverallProgress.textContent = `${checked} / ${total} tasks ready`;
        }

        const visibleItems = appState.checklist.filter((item) => {
          if (checklistGroupFilter === 'all') return true;
          return (item.group || 'Dorm Gear') === checklistGroupFilter;
        });

        if (visibleItems.length === 0) {
          checklistItemsEl.innerHTML = '<p class="py-3 text-xs text-muted">No checklist items in this group.</p>';
          return;
        }

        visibleItems.forEach((item) => {
          const row = document.createElement('div');
          row.className = 'py-2 flex items-center justify-between gap-2';

          const label = document.createElement('label');
          label.className = 'flex items-center gap-2.5 cursor-pointer flex-1 min-w-0';

          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = item.done;
          cb.className = 'w-4 h-4 accent-ink rounded-sharp shrink-0';
          cb.addEventListener('change', () => {
            item.done = cb.checked;
            renderChecklist();
            saveState();
          });

          const groupBadge = document.createElement('span');
          groupBadge.className = (item.group === 'Weekly Errands')
            ? 'px-1.5 py-0.5 text-[10px] font-semibold bg-rockblue border border-ink rounded-sharp shrink-0'
            : 'px-1.5 py-0.5 text-[10px] font-semibold bg-butter border border-ink rounded-sharp shrink-0';
          groupBadge.textContent = item.group === 'Weekly Errands' ? 'Errand' : 'Dorm';

          const span = document.createElement('span');
          span.className = `truncate ${item.done ? 'line-through text-muted' : 'text-ink'}`;
          span.textContent = item.text;

          label.appendChild(cb);
          label.appendChild(groupBadge);
          label.appendChild(span);

          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'text-xs text-muted hover:text-ink px-1 shrink-0';
          del.setAttribute('aria-label', `Remove ${item.text}`);
          del.textContent = '×';
          del.addEventListener('click', () => {
            appState.checklist = appState.checklist.filter((c) => c.id !== item.id);
            renderChecklist();
            saveState();
          });

          row.appendChild(label);
          row.appendChild(del);
          checklistItemsEl.appendChild(row);
        });
      }

      checklistForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('checklist-input');
        const groupSelect = document.getElementById('checklist-group');
        if (!input.value.trim()) return;
        appState.checklist.unshift({
          id: 'c_' + Date.now(),
          text: input.value.trim(),
          group: groupSelect.value || 'Dorm Gear',
          done: false
        });
        input.value = '';
        renderChecklist();
        saveState();
      });

      /* =========================================================================
       * 8. DORM MEALS SECTION (PANEL 4: RECIPES, COOK TIMER, ALLOWANCE & GROCERY SYNC)
       * ========================================================================= */
      let mealFilter = 'all';
      let cookTimerMins = 10;
      let cookTimerSeconds = 10 * 60;
      let cookTimerInterval = null;

      const cookTimerDisplay = document.getElementById('cook-timer-display');
      const cookTimerPill = document.getElementById('cook-timer-pill');
      const btnCookTimerToggle = document.getElementById('btn-cook-timer-toggle');
      const btnCookTimerReset = document.getElementById('btn-cook-timer-reset');
      const cookPresetBtns = document.querySelectorAll('.cook-preset-btn');

      const mealsGridEl = document.getElementById('meals-grid');
      const mealsCountBadge = document.getElementById('meals-count-badge');
      const mealsFeedbackToast = document.getElementById('meals-feedback-toast');
      const customMealForm = document.getElementById('custom-meal-form');
      const btnToggleCustomMeal = document.getElementById('btn-toggle-custom-meal');
      const btnCloseCustomMeal = document.getElementById('btn-close-custom-meal');

      function showMealsFeedback(msg) {
        if (!mealsFeedbackToast) return;
        mealsFeedbackToast.textContent = msg;
        setTimeout(() => {
          if (mealsFeedbackToast.textContent === msg) {
            mealsFeedbackToast.textContent = '';
          }
        }, 3200);
      }

      function renderCookTimer() {
        const mins = String(Math.floor(cookTimerSeconds / 60)).padStart(2, '0');
        const secs = String(cookTimerSeconds % 60).padStart(2, '0');
        cookTimerDisplay.textContent = `${mins}:${secs}`;
      }

      function setCookTimerMinutes(mins, autoStart) {
        if (cookTimerInterval) {
          clearInterval(cookTimerInterval);
          cookTimerInterval = null;
        }
        cookTimerMins = mins;
        cookTimerSeconds = mins * 60;
        cookPresetBtns.forEach((b) => {
          const isMatch = parseInt(b.getAttribute('data-cook-mins'), 10) === mins;
          b.className = isMatch
            ? 'cook-preset-btn px-2 py-1 border border-ink rounded-sharp bg-butter text-ink font-semibold'
            : 'cook-preset-btn px-2 py-1 border border-ink rounded-sharp bg-lemon hover:bg-butter text-ink font-medium';
        });
        renderCookTimer();

        if (autoStart) {
          btnCookTimerToggle.textContent = 'Pause';
          cookTimerPill.textContent = 'Cooking';
          cookTimerInterval = setInterval(() => {
            if (cookTimerSeconds > 0) {
              cookTimerSeconds--;
              renderCookTimer();
            } else {
              clearInterval(cookTimerInterval);
              cookTimerInterval = null;
              btnCookTimerToggle.textContent = 'Start Again';
              cookTimerPill.textContent = 'Ready to Eat!';
              renderCookTimer();
            }
          }, 1000);
        } else {
          btnCookTimerToggle.textContent = 'Start Cook Timer';
          cookTimerPill.textContent = 'Idle';
        }
      }

      cookPresetBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const mins = parseInt(btn.getAttribute('data-cook-mins'), 10) || 10;
          setCookTimerMinutes(mins, false);
        });
      });

      btnCookTimerToggle.addEventListener('click', () => {
        if (cookTimerInterval) {
          clearInterval(cookTimerInterval);
          cookTimerInterval = null;
          btnCookTimerToggle.textContent = 'Resume';
          cookTimerPill.textContent = 'Paused';
        } else {
          btnCookTimerToggle.textContent = 'Pause';
          cookTimerPill.textContent = 'Cooking';
          cookTimerInterval = setInterval(() => {
            if (cookTimerSeconds > 0) {
              cookTimerSeconds--;
              renderCookTimer();
            } else {
              clearInterval(cookTimerInterval);
              cookTimerInterval = null;
              btnCookTimerToggle.textContent = 'Start Again';
              cookTimerPill.textContent = 'Ready to Eat!';
              renderCookTimer();
            }
          }, 1000);
        }
      });

      btnCookTimerReset.addEventListener('click', () => {
        setCookTimerMinutes(cookTimerMins, false);
      });

      btnToggleCustomMeal.addEventListener('click', () => {
        customMealForm.classList.toggle('hidden');
      });

      btnCloseCustomMeal.addEventListener('click', () => {
        customMealForm.classList.add('hidden');
      });

      document.querySelectorAll('.portion-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = parseInt(btn.getAttribute('data-portion'), 10) === 2 ? 2 : 1;
          appState.mealPortion = p;
          document.querySelectorAll('.portion-btn').forEach((b) => {
            const active = parseInt(b.getAttribute('data-portion'), 10) === p;
            b.className = active
              ? 'portion-btn px-2.5 py-1 font-semibold bg-butter text-ink'
              : 'portion-btn px-2.5 py-1 font-medium bg-lemon text-ink border-l border-ink';
          });
          renderMeals();
          saveState();
        });
      });

      document.querySelectorAll('.meal-filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          mealFilter = btn.getAttribute('data-meal-filter') || 'all';
          document.querySelectorAll('.meal-filter-btn').forEach((b) => {
            const active = b.getAttribute('data-meal-filter') === mealFilter;
            b.className = active
              ? 'meal-filter-btn px-2.5 py-1 border border-ink rounded-sharp bg-butter font-semibold'
              : 'meal-filter-btn px-2.5 py-1 border border-rule rounded-sharp bg-lemon hover:bg-butter';
          });
          renderMeals();
        });
      });

      function renderMeals() {
        const portion = appState.mealPortion === 2 ? 2 : 1;
        document.querySelectorAll('.portion-btn').forEach((b) => {
          const active = parseInt(b.getAttribute('data-portion'), 10) === portion;
          b.className = active
            ? 'portion-btn px-2.5 py-1 font-semibold bg-butter text-ink'
            : 'portion-btn px-2.5 py-1 font-medium bg-lemon text-ink border-l border-ink';
        });

        const visibleMeals = appState.meals.filter((m) => {
          if (mealFilter === 'all') return true;
          if (mealFilter === 'quick') return Number(m.mins || 0) <= 10;
          return m.appliance === mealFilter;
        });

        mealsCountBadge.textContent = `${visibleMeals.length} ${visibleMeals.length === 1 ? 'recipe' : 'recipes'}`;
        mealsGridEl.innerHTML = '';

        if (visibleMeals.length === 0) {
          mealsGridEl.innerHTML = '<p class="text-xs text-muted py-4">No dorm recipes match this filter.</p>';
          return;
        }

        visibleMeals.forEach((meal) => {
          const scaledCost = Math.round(Number(meal.cost || 0) * portion);
          const card = document.createElement('article');
          card.className = 'border border-ink rounded-sharp bg-lemon p-4 flex flex-col justify-between space-y-3';

          const toolsHtml = (meal.tools || [])
            .map((t) => `<span class="px-1.5 py-0.5 text-[10px] border border-rule rounded-sharp bg-butter text-ink">${escapeHtml(t)}</span>`)
            .join('');

          const ingredientsHtml = (meal.ingredients || [])
            .map((ing) => `<li class="text-ink">${escapeHtml(ing)}${portion === 2 ? ' <span class="text-muted">(×2)</span>' : ''}</li>`)
            .join('');

          const stepsHtml = (meal.steps || [])
            .map((st) => `<li class="text-ink leading-snug">${escapeHtml(st)}</li>`)
            .join('');

          card.innerHTML = `
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-2 border-b border-rule pb-2.5">
                <div>
                  <div class="flex flex-wrap items-center gap-1.5 mb-1">
                    <span class="px-1.5 py-0.5 text-[10px] font-semibold bg-rockblue border border-ink rounded-sharp text-ink">${escapeHtml(meal.appliance)}</span>
                    <span class="px-1.5 py-0.5 text-[10px] font-semibold bg-butter border border-ink rounded-sharp text-ink tabular-nums">${Number(meal.mins)} min</span>
                    <span class="px-1.5 py-0.5 text-[10px] font-bold bg-lemon border border-ink rounded-sharp text-ink tabular-nums">Est. ${formatPeso(scaledCost)}</span>
                  </div>
                  <h3 class="text-sm font-bold text-ink">${escapeHtml(meal.title)}</h3>
                </div>
                ${meal.custom ? '<button type="button" data-del-meal class="text-xs text-muted hover:text-ink px-1.5 py-0.5" aria-label="Delete custom recipe">×</button>' : ''}
              </div>

              <div>
                <span class="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1">Tools Needed</span>
                <div class="flex flex-wrap gap-1">${toolsHtml}</div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
                <div class="sm:col-span-5">
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1">Ingredients</span>
                  <ul class="list-disc pl-4 space-y-0.5">${ingredientsHtml}</ul>
                </div>
                <div class="sm:col-span-7">
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1">Step-by-Step</span>
                  <ol class="list-decimal pl-4 space-y-1">${stepsHtml}</ol>
                </div>
              </div>
            </div>

            <div class="pt-2.5 border-t border-rule flex flex-wrap items-center gap-1.5 text-[11px]">
              <button type="button" data-start-meal-timer class="px-2.5 py-1 border border-ink rounded-sharp bg-butter hover:opacity-90 font-semibold text-ink">
                Set ${Number(meal.mins)}m Timer
              </button>
              <button type="button" data-log-meal-cost class="px-2.5 py-1 border border-ink rounded-sharp bg-lemon hover:bg-butter font-medium text-ink">
                Log ${formatPeso(scaledCost)} to Food
              </button>
              <button type="button" data-send-ingredients class="px-2.5 py-1 border border-ink rounded-sharp bg-rockblue hover:opacity-90 font-medium text-ink">
                + Grocery Checklist
              </button>
            </div>
          `;

          const delBtn = card.querySelector('[data-del-meal]');
          if (delBtn) {
            delBtn.addEventListener('click', () => {
              appState.meals = appState.meals.filter((item) => item.id !== meal.id);
              renderMeals();
              saveState();
            });
          }

          card.querySelector('[data-start-meal-timer]').addEventListener('click', () => {
            setCookTimerMinutes(Number(meal.mins) || 10, true);
            showMealsFeedback(`Started ${meal.mins}m timer for ${meal.title}`);
            window.scrollTo({ top: document.getElementById('panel-meals').offsetTop - 16, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          });

          card.querySelector('[data-log-meal-cost]').addEventListener('click', () => {
            appState.expenses.unshift({
              id: 'e_' + Date.now(),
              label: `${meal.title}${portion === 2 ? ' (2x)' : ''}`,
              category: 'Food',
              amount: scaledCost
            });
            renderAllowance();
            saveState();
            showMealsFeedback(`Logged ${formatPeso(scaledCost)} under Food allowance`);
          });

          card.querySelector('[data-send-ingredients]').addEventListener('click', () => {
            const existingTexts = new Set(appState.checklist.map((c) => c.text.toLowerCase()));
            let addedCount = 0;
            (meal.ingredients || []).forEach((ing) => {
              const label = `${ing} (${meal.title})`;
              if (!existingTexts.has(label.toLowerCase())) {
                appState.checklist.unshift({
                  id: 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                  text: label,
                  group: 'Weekly Errands',
                  done: false
                });
                addedCount++;
              }
            });
            renderChecklist();
            saveState();
            showMealsFeedback(addedCount > 0 ? `Added ${addedCount} items to Weekly Errands` : 'Ingredients already in checklist');
          });

          mealsGridEl.appendChild(card);
        });
      }

      customMealForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('meal-title-input').value.trim();
        const appliance = document.getElementById('meal-appliance-input').value;
        const mins = Math.max(1, parseInt(document.getElementById('meal-mins-input').value, 10) || 10);
        const cost = Math.max(0, parseFloat(document.getElementById('meal-cost-input').value) || 0);
        const tools = document.getElementById('meal-tools-input').value
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const ingredients = document.getElementById('meal-ingredients-input').value
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const steps = document.getElementById('meal-steps-input').value
          .split('\n')
          .map((s) => s.replace(/^\d+[\.\)]\s*/, '').trim())
          .filter(Boolean);

        if (!title || ingredients.length === 0 || steps.length === 0) return;

        appState.meals.unshift({
          id: 'm_' + Date.now(),
          title,
          appliance,
          mins,
          cost,
          tools: tools.length > 0 ? tools : [appliance],
          ingredients,
          steps,
          custom: true
        });

        customMealForm.reset();
        customMealForm.classList.add('hidden');
        renderMeals();
        saveState();
        showMealsFeedback(`Saved "${title}" to Dorm Meals`);
      });

      /* =========================================================================
       * 9. RACE TO SCHOOL — 3D-PERSPECTIVE ENDLESS RUNNER MINI-GAME
       * ========================================================================= */
      const RTS_STORAGE_KEY = 'self_made_race_to_school_v1';

      const SWEET_MESSAGES = [
        'Good morning, baby!',
        'Kumain ka na, baby?',
        'Eat well, baby!',
        'Ingat ka palagi, baby!',
        "Don't skip breakfast!",
        "Kaya mo 'yan, baby!",
        "I'm proud of you!",
        'Remember to rest, okay?',
        'Take care on your way!',
        'You can do it, baby!'
      ];

      function loadRtsMeta() {
        try {
          const raw = localStorage.getItem(RTS_STORAGE_KEY);
          if (!raw) return { highScore: 0, totalPatil: 0 };
          const p = JSON.parse(raw);
          return {
            highScore: Math.max(0, Number(p.highScore) || 0),
            totalPatil: Math.max(0, Number(p.totalPatil) || 0)
          };
        } catch (err) {
          return { highScore: 0, totalPatil: 0 };
        }
      }

      function saveRtsMeta(meta) {
        try {
          localStorage.setItem(RTS_STORAGE_KEY, JSON.stringify(meta));
        } catch (err) {}
      }

      const rtsMeta = loadRtsMeta();

      const rtsStage = document.getElementById('rts-stage-container');
      const rtsCanvas = document.getElementById('rts-canvas');
      const rtsCtx = rtsCanvas.getContext('2d');

      const rtsHud = document.getElementById('rts-hud');
      const rtsHudScore = document.getElementById('rts-hud-score');
      const rtsHudPatil = document.getElementById('rts-hud-patil');
      const rtsHudDist = document.getElementById('rts-hud-dist');
      const rtsHudTime = document.getElementById('rts-hud-time');
      const rtsHudPowerups = document.getElementById('rts-hud-powerups');
      const rtsSweetLayer = document.getElementById('rts-sweet-layer');

      const rtsScreenStart = document.getElementById('rts-screen-start');
      const rtsScreenPause = document.getElementById('rts-screen-pause');
      const rtsScreenOver = document.getElementById('rts-screen-gameover');

      const rtsTopBestBadge = document.getElementById('rts-top-best-badge');
      const rtsTopPatilBadge = document.getElementById('rts-top-patil-badge');
      const rtsStartHighscore = document.getElementById('rts-start-highscore');

      function updateRtsMetaBadges() {
        const hs = Math.floor(rtsMeta.highScore).toLocaleString();
        const tp = Math.floor(rtsMeta.totalPatil).toLocaleString();
        if (rtsTopBestBadge) rtsTopBestBadge.textContent = `Best: ${hs}`;
        if (rtsTopPatilBadge) rtsTopPatilBadge.textContent = `Banked Patil: ${tp}`;
        if (rtsStartHighscore) rtsStartHighscore.textContent = hs;
      }

      updateRtsMetaBadges();

      /* Game State */
      const rts = {
        mode: 'start', // 'start' | 'playing' | 'paused' | 'gameover'
        rafId: null,
        lastTs: 0,
        canvasW: 800,
        canvasH: 520,
        dpr: 1,

        // Progression & Metrics
        distance: 0,
        score: 0,
        patilCount: 0,
        elapsedSec: 0,
        baseSpeed: 0.44, // Z-units per second (world depth is 0.0 -> 1.0)
        speed: 0.44,
        roadScroll: 0,
        shakeTime: 0,
        shakeAmp: 0,
        flashColor: null,
        flashAlpha: 0,

        // Player Physics
        lane: 0,        // -1 (left), 0 (center), 1 (right)
        visualLane: 0,  // smoothly interpolated
        y: 0,           // vertical height (0 = ground)
        vy: 0,
        isJumping: false,
        slideTimer: 0,
        runCycle: 0,
        happyTimer: 0,
        shieldPopTimer: 0,

        // Active Power-Ups
        powerups: {
          magnet: 0,    // Allowance Magnet remaining seconds
          shield: false,// Good Food 1-hit shield
          boost: 0      // Sweet Message rush + invincibility seconds
        },

        // World Entities
        obstacles: [],
        collectibles: [],
        particles: [],
        scenery: [],
        nextSpawnZ: 0.72,
        lastPatternKey: ''
      };

      function resizeRtsCanvas() {
        if (!rtsStage || !rtsCanvas) return;
        const rect = rtsStage.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        rts.dpr = Math.min(window.devicePixelRatio || 1, 2);
        rts.canvasW = rect.width;
        rts.canvasH = rect.height;
        rtsCanvas.width = Math.round(rect.width * rts.dpr);
        rtsCanvas.height = Math.round(rect.height * rts.dpr);
        if (rts.mode !== 'playing') {
          drawRtsFrame();
        }
      }

      window.addEventListener('resize', resizeRtsCanvas);

      /* Seed roadside hand-drawn buildings, trees, school signs, and lampposts */
      function initRtsScenery() {
        rts.scenery = [];
        const buildingStyles = [
          { type: 'shop', label: 'SARI-SARI', h: 115, bg: '#FFF3B4' },
          { type: 'house', label: 'DORM', h: 135, bg: '#FAF0CA' },
          { type: 'tree', label: '', h: 95, bg: '#84B3CE' },
          { type: 'bakery', label: 'PANADERIA', h: 110, bg: '#FFF3B4' },
          { type: 'schoolsign', label: 'SCHOOL ZONE', h: 88, bg: '#84B3CE' },
          { type: 'lamp', label: '', h: 105, bg: '#244A61' }
        ];
        for (let i = 0; i < 12; i++) {
          const z = i / 12;
          const leftSpec = buildingStyles[i % buildingStyles.length];
          const rightSpec = buildingStyles[(i + 2) % buildingStyles.length];
          rts.scenery.push({
            z,
            left: Object.assign({}, leftSpec),
            right: Object.assign({}, rightSpec)
          });
        }
      }

      /* 3D Perspective Projection Helper: z = 0 (at player) to z = 1 (horizon) */
      function projectRoadPoint(laneX, z) {
        const w = rts.canvasW;
        const h = rts.canvasH;
        const horizonY = h * 0.31;
        const groundY = h * 0.90;

        // Non-linear depth curve for convincing Subway Surfers perspective
        const persp = Math.pow(1 - z, 1.48);
        const screenY = horizonY + (groundY - horizonY) * persp;

        const roadHalfBottom = Math.min(w * 0.43, 250);
        const roadHalfTop = Math.min(w * 0.085, 48);
        const roadHalf = roadHalfTop + (roadHalfBottom - roadHalfTop) * persp;

        const laneOffset = (laneX / 1.5) * roadHalf;
        const screenX = w * 0.5 + laneOffset;
        const scale = 0.17 + 0.93 * persp;

        return { x: screenX, y: screenY, scale, roadHalf, persp };
      }

      /* Obstacle Catalog: City + Humorous School Hazards */
      const OBSTACLE_DEFS = [
        // Low / Jumpable obstacles
        { kind: 'cone', label: 'Traffic Cone', behavior: 'jump', w: 34, h: 36, speedZ: 0 },
        { kind: 'pothole', label: 'Road Pothole', behavior: 'jump', w: 56, h: 16, speedZ: 0 },
        { kind: 'books', label: 'Scattered Books', behavior: 'jump', w: 54, h: 28, speedZ: 0 },
        { kind: 'pencil', label: 'Giant Pencil', behavior: 'jump', w: 66, h: 24, speedZ: 0 },
        { kind: 'notebook', label: 'Oversized Notebook', behavior: 'jump', w: 58, h: 34, speedZ: 0 },

        // High / Slide-under flying school obstacles
        { kind: 'skillet', label: 'Flying Skillet', behavior: 'slide', w: 58, h: 34, speedZ: 0.12 },
        { kind: 'hammer', label: 'Flying Hammer', behavior: 'slide', w: 52, h: 38, speedZ: 0.14 },
        { kind: 'exampaper', label: 'Flying Exam Papers', behavior: 'slide', w: 62, h: 36, speedZ: 0.08 },

        // Full-height lane blockers (switch lanes!)
        { kind: 'jeepney', label: 'Jeepney', behavior: 'lane', w: 72, h: 78, speedZ: 0.10 },
        { kind: 'tricycle', label: 'Tricycle', behavior: 'lane', w: 68, h: 66, speedZ: 0.08 },
        { kind: 'car', label: 'City Car', behavior: 'lane', w: 68, h: 56, speedZ: 0.13 },
        { kind: 'teacher', label: 'Strict Teacher', behavior: 'lane', w: 46, h: 74, speedZ: 0.03 },
        { kind: 'students', label: 'Student Group', behavior: 'lane', w: 66, h: 68, speedZ: 0.02 },
        { kind: 'trashbin', label: 'Trash Bin', behavior: 'lane', w: 44, h: 52, speedZ: 0 }
      ];

      /* Fair Wave Generator: Always guarantees at least one clear path */
      function spawnTrafficWave() {
        const lanes = [-1, 0, 1];
        // Shuffle lanes
        for (let i = lanes.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = lanes[i];
          lanes[i] = lanes[j];
          lanes[j] = tmp;
        }

        const difficulty = Math.min(1, rts.elapsedSec / 75);
        // Decide how many lanes have obstacles (1 or 2; never 3 solid blockers)
        const obstacleCount = Math.random() < (0.35 + difficulty * 0.45) ? 2 : 1;

        const chosenObstacleLanes = lanes.slice(0, obstacleCount);
        const freeLanes = lanes.slice(obstacleCount);

        chosenObstacleLanes.forEach((laneIdx, idx) => {
          // If 2 obstacles spawn together, make at least one jumpable/slideable so waves stay dynamic & fair
          let pool = OBSTACLE_DEFS;
          if (idx === 1) {
            pool = OBSTACLE_DEFS.filter((d) => d.behavior !== 'lane');
          }
          const def = pool[Math.floor(Math.random() * pool.length)];
          rts.obstacles.push({
            id: Math.random().toString(36).slice(2),
            lane: laneIdx,
            z: 1.02 + idx * 0.02,
            kind: def.kind,
            label: def.label,
            behavior: def.behavior,
            w: def.w,
            h: def.h,
            speedZ: def.speedZ,
            animPhase: Math.random() * Math.PI * 2,
            passed: false
          });
        });

        // Spawn Rice Patil formations in a safe lane or arc over a jump obstacle
        const patilLane = freeLanes[0] !== undefined ? freeLanes[0] : 0;
        const arcOverJump =
          obstacleCount === 1 &&
          rts.obstacles.length > 0 &&
          rts.obstacles[rts.obstacles.length - 1].behavior === 'jump' &&
          Math.random() < 0.45;

        const targetLane = arcOverJump ? rts.obstacles[rts.obstacles.length - 1].lane : patilLane;
        const count = 3 + Math.floor(Math.random() * 3); // 3 to 5 Rice Patil in a line/arc

        for (let k = 0; k < count; k++) {
          const zPos = 1.0 + k * 0.048;
          const arcY = arcOverJump ? Math.sin(((k + 0.5) / count) * Math.PI) * 58 : 0;
          rts.collectibles.push({
            id: Math.random().toString(36).slice(2),
            type: 'patil',
            lane: targetLane,
            visualLane: targetLane,
            z: zPos,
            yOffset: arcY,
            bobPhase: k * 0.6
          });
        }

        // Occasionally spawn one of the 3 special Power-Ups in another free lane
        if (Math.random() < 0.24) {
          const puLane = freeLanes[freeLanes.length - 1] !== undefined ? freeLanes[freeLanes.length - 1] : 0;
          const puRoll = Math.random();
          let puType = 'allowance';
          if (puRoll < 0.36) puType = 'allowance';
          else if (puRoll < 0.70) puType = 'goodfood';
          else puType = 'sweetmsg';

          rts.collectibles.push({
            id: Math.random().toString(36).slice(2),
            type: puType,
            lane: puLane,
            visualLane: puLane,
            z: 1.07,
            yOffset: 6,
            bobPhase: 0
          });
        }
      }

      function spawnBurstParticles(x, y, color, count) {
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
          const spd = 45 + Math.random() * 95;
          rts.particles.push({
            x,
            y,
            vx: Math.cos(angle) * spd,
            vy: Math.sin(angle) * spd - 35,
            life: 0.48 + Math.random() * 0.22,
            maxLife: 0.65,
            size: 3.5 + Math.random() * 3,
            color
          });
        }
      }

      function triggerSweetMessage() {
        if (!rtsSweetLayer) return;
        const msg = SWEET_MESSAGES[Math.floor(Math.random() * SWEET_MESSAGES.length)];
        const el = document.createElement('div');
        el.className = 'rts-sweet-toast';
        el.innerHTML = `<span class="mr-1.5">💌</span>${escapeHtml(msg)}`;
        rtsSweetLayer.appendChild(el);
        setTimeout(() => {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 2550);
      }

      /* Player Input Actions */
      function rtsMoveLeft() {
        if (rts.mode !== 'playing') return;
        rts.lane = Math.max(-1, rts.lane - 1);
      }

      function rtsMoveRight() {
        if (rts.mode !== 'playing') return;
        rts.lane = Math.min(1, rts.lane + 1);
      }

      function rtsJump() {
        if (rts.mode !== 'playing') return;
        if (!rts.isJumping) {
          rts.isJumping = true;
          rts.vy = 470;
          rts.slideTimer = 0; // cancel slide immediately into jump
        }
      }

      function rtsSlide() {
        if (rts.mode !== 'playing') return;
        if (rts.isJumping) {
          // Fast-drop slam into slide
          rts.vy = -680;
        }
        rts.slideTimer = 0.68;
      }

      /* Screen & Lifecycle Management */
      function showRtsScreen(screenName) {
        rtsScreenStart.classList.toggle('rts-hidden', screenName !== 'start');
        rtsScreenPause.classList.toggle('rts-hidden', screenName !== 'pause');
        rtsScreenOver.classList.toggle('rts-hidden', screenName !== 'gameover');
        rtsHud.classList.toggle('hidden', screenName !== 'playing');
      }

      function startNewRtsRun() {
        rts.mode = 'playing';
        rts.distance = 0;
        rts.score = 0;
        rts.patilCount = 0;
        rts.elapsedSec = 0;
        rts.baseSpeed = 0.44;
        rts.speed = 0.44;
        rts.roadScroll = 0;
        rts.shakeTime = 0;
        rts.flashColor = null;
        rts.flashAlpha = 0;

        rts.lane = 0;
        rts.visualLane = 0;
        rts.y = 0;
        rts.vy = 0;
        rts.isJumping = false;
        rts.slideTimer = 0;
        rts.runCycle = 0;
        rts.happyTimer = 0;
        rts.shieldPopTimer = 0;

        rts.powerups.magnet = 0;
        rts.powerups.shield = false;
        rts.powerups.boost = 0;

        rts.obstacles = [];
        rts.collectibles = [];
        rts.particles = [];
        rts.nextSpawnZ = 0.65;
        if (rtsSweetLayer) rtsSweetLayer.innerHTML = '';

        initRtsScenery();
        resizeRtsCanvas();
        showRtsScreen('playing');
        updateRtsHud();

        rts.lastTs = performance.now();
        if (rts.rafId) cancelAnimationFrame(rts.rafId);
        rts.rafId = requestAnimationFrame(rtsLoop);
      }

      function pauseRtsRun() {
        if (rts.mode !== 'playing') return;
        rts.mode = 'paused';
        if (rts.rafId) cancelAnimationFrame(rts.rafId);
        document.getElementById('rts-pause-score').textContent = Math.floor(rts.score).toLocaleString();
        document.getElementById('rts-pause-patil').textContent = String(rts.patilCount);
        showRtsScreen('pause');
      }

      function resumeRtsRun() {
        if (rts.mode !== 'paused') return;
        rts.mode = 'playing';
        showRtsScreen('playing');
        rts.lastTs = performance.now();
        rts.rafId = requestAnimationFrame(rtsLoop);
      }

      function returnToRtsStart() {
        rts.mode = 'start';
        if (rts.rafId) cancelAnimationFrame(rts.rafId);
        updateRtsMetaBadges();
        showRtsScreen('start');
        drawRtsFrame();
      }

      function triggerRtsGameOver(hitLabel) {
        rts.mode = 'gameover';
        if (rts.rafId) cancelAnimationFrame(rts.rafId);

        const finalScore = Math.floor(rts.score);
        const isNewBest = finalScore > rtsMeta.highScore;
        if (isNewBest) {
          rtsMeta.highScore = finalScore;
        }
        rtsMeta.totalPatil += rts.patilCount;
        saveRtsMeta(rtsMeta);
        updateRtsMetaBadges();

        const mins = String(Math.floor(rts.elapsedSec / 60)).padStart(2, '0');
        const secs = String(Math.floor(rts.elapsedSec % 60)).padStart(2, '0');

        document.getElementById('rts-gameover-reason').textContent = hitLabel
          ? `Bonked by ${hitLabel}!`
          : 'You tripped on the way to class!';
        document.getElementById('rts-over-score').textContent = finalScore.toLocaleString();
        document.getElementById('rts-over-patil').textContent = String(rts.patilCount);
        document.getElementById('rts-over-dist').textContent = `${Math.floor(rts.distance)}m`;
        document.getElementById('rts-over-time').textContent = `${mins}:${secs}`;

        const newBestPill = document.getElementById('rts-new-best-pill');
        if (newBestPill) {
          newBestPill.classList.toggle('hidden', !isNewBest);
        }

        showRtsScreen('gameover');
        drawRtsFrame();
      }

      function onGameTabVisibilityChange(isVisible) {
        if (isVisible) {
          resizeRtsCanvas();
          if (rts.mode === 'start') drawRtsFrame();
        } else if (rts.mode === 'playing') {
          pauseRtsRun();
        }
      }

      /* HUD Synchronization */
      function updateRtsHud() {
        rtsHudScore.textContent = Math.floor(rts.score).toLocaleString();
        rtsHudPatil.textContent = String(rts.patilCount);
        rtsHudDist.textContent = String(Math.floor(rts.distance));

        const mins = String(Math.floor(rts.elapsedSec / 60)).padStart(2, '0');
        const secs = String(Math.floor(rts.elapsedSec % 60)).padStart(2, '0');
        rtsHudTime.textContent = `${mins}:${secs}`;

        // Active power-up badges
        let badgesHtml = '';
        if (rts.powerups.magnet > 0) {
          badgesHtml += `<span class="px-2 py-0.5 bg-butter border border-ink rounded-sharp text-[11px] font-bold text-ink tabular-nums">👛 ${rts.powerups.magnet.toFixed(1)}s</span>`;
        }
        if (rts.powerups.shield) {
          badgesHtml += `<span class="px-2 py-0.5 bg-lemon border border-ink rounded-sharp text-[11px] font-bold text-ink">🍱 Shield</span>`;
        }
        if (rts.powerups.boost > 0) {
          badgesHtml += `<span class="px-2 py-0.5 bg-rockblue border border-ink rounded-sharp text-[11px] font-bold text-ink tabular-nums">💌 Rush ${rts.powerups.boost.toFixed(1)}s</span>`;
        }
        rtsHudPowerups.innerHTML = badgesHtml;
      }

      /* Main Physics & Collision Step */
      function updateRtsPhysics(dt) {
        rts.elapsedSec += dt;

        // Gradual speed escalation (capped smoothly for playability)
        rts.baseSpeed = Math.min(0.96, 0.44 + rts.elapsedSec * 0.0055);
        const boostMult = rts.powerups.boost > 0 ? 1.38 : 1.0;
        rts.speed = rts.baseSpeed * boostMult;

        // Distance & Score accumulation
        const metersDelta = rts.speed * 58 * dt;
        rts.distance += metersDelta;
        rts.score += metersDelta * 2.2;
        rts.roadScroll = (rts.roadScroll + rts.speed * dt * 2.4) % 1;

        // Power-up countdowns
        if (rts.powerups.magnet > 0) rts.powerups.magnet = Math.max(0, rts.powerups.magnet - dt);
        if (rts.powerups.boost > 0) rts.powerups.boost = Math.max(0, rts.powerups.boost - dt);
        if (rts.happyTimer > 0) rts.happyTimer = Math.max(0, rts.happyTimer - dt);
        if (rts.shieldPopTimer > 0) rts.shieldPopTimer = Math.max(0, rts.shieldPopTimer - dt);
        if (rts.shakeTime > 0) rts.shakeTime = Math.max(0, rts.shakeTime - dt);
        if (rts.flashAlpha > 0) rts.flashAlpha = Math.max(0, rts.flashAlpha - dt * 1.8);

        // Smooth lane transition
        const laneDiff = rts.lane - rts.visualLane;
        rts.visualLane += laneDiff * Math.min(1, dt * 15);

        // Jump physics
        if (rts.isJumping) {
          rts.y += rts.vy * dt;
          rts.vy -= 1320 * dt; // crisp gravity
          if (rts.y <= 0) {
            rts.y = 0;
            rts.vy = 0;
            rts.isJumping = false;
          }
        }

        // Slide timer
        if (rts.slideTimer > 0) {
          rts.slideTimer = Math.max(0, rts.slideTimer - dt);
        }

        // Running stride cycle
        rts.runCycle += dt * (11 + rts.speed * 10);

        // Roadside scenery scroll
        rts.scenery.forEach((item) => {
          item.z -= rts.speed * dt * 0.85;
          if (item.z < -0.05) {
            item.z += 1.05;
          }
        });

        // Spawn waves based on distance traveled in Z
        rts.nextSpawnZ -= rts.speed * dt;
        if (rts.nextSpawnZ <= 0) {
          spawnTrafficWave();
          const minGap = Math.max(0.36, 0.56 - rts.elapsedSec * 0.0022);
          rts.nextSpawnZ = minGap + Math.random() * 0.14;
        }

        // Player bounding box in gameplay space
        const playerZMin = 0.02;
        const playerZMax = 0.095;
        const isSliding = rts.slideTimer > 0 && !rts.isJumping;
        const playerBottomY = rts.y;
        const playerTopY = rts.y + (isSliding ? 34 : 74);

        // Update Collectibles (Rice Patil + Power-ups)
        const playerProj = projectRoadPoint(rts.visualLane, 0.05);
        for (let i = rts.collectibles.length - 1; i >= 0; i--) {
          const c = rts.collectibles[i];
          c.z -= rts.speed * dt;
          c.bobPhase += dt * 5;

          // Allowance Magnet pulls Rice Patil across all 3 lanes when close
          if (c.type === 'patil' && rts.powerups.magnet > 0 && c.z < 0.52 && c.z > -0.02) {
            c.visualLane += (rts.visualLane - c.visualLane) * Math.min(1, dt * 10);
            c.yOffset += (rts.y + 18 - c.yOffset) * Math.min(1, dt * 8);
          } else {
            c.visualLane = c.lane;
          }

          // Check pickup
          const laneDist = Math.abs(c.visualLane - rts.visualLane);
          const heightDiff = Math.abs((c.yOffset + 16) - (playerBottomY + (playerTopY - playerBottomY) * 0.45));

          if (c.z <= 0.11 && c.z >= -0.03 && laneDist < 0.44 && heightDiff < 54) {
            const pPos = projectRoadPoint(c.visualLane, Math.max(0.02, c.z));
            if (c.type === 'patil') {
              rts.patilCount += 1;
              rts.score += 25;
              rts.happyTimer = 0.35;
              spawnBurstParticles(pPos.x, pPos.y - c.yOffset * pPos.scale - 14, '#FFF3B4', 7);
            } else if (c.type === 'allowance') {
              rts.powerups.magnet = 8.5;
              rts.score += 60;
              rts.happyTimer = 0.6;
              rts.flashColor = '#FFF3B4';
              rts.flashAlpha = 0.28;
              spawnBurstParticles(pPos.x, pPos.y - 20, '#FFF3B4', 12);
            } else if (c.type === 'goodfood') {
              rts.powerups.shield = true;
              rts.score += 60;
              rts.happyTimer = 0.6;
              rts.flashColor = '#84B3CE';
              rts.flashAlpha = 0.28;
              spawnBurstParticles(pPos.x, pPos.y - 20, '#84B3CE', 12);
            } else if (c.type === 'sweetmsg') {
              rts.powerups.boost = 4.2;
              rts.score += 100;
              rts.happyTimer = 0.8;
              rts.flashColor = '#FFF3B4';
              rts.flashAlpha = 0.32;
              triggerSweetMessage();
              spawnBurstParticles(pPos.x, pPos.y - 24, '#244A61', 14);
            }
            rts.collectibles.splice(i, 1);
            continue;
          }

          if (c.z < -0.08) {
            rts.collectibles.splice(i, 1);
          }
        }

        // Update Obstacles & Check Collisions
        for (let i = rts.obstacles.length - 1; i >= 0; i--) {
          const ob = rts.obstacles[i];
          ob.z -= (rts.speed + ob.speedZ) * dt;
          ob.animPhase += dt * 7;

          if (!ob.passed && ob.z < 0.01) {
            ob.passed = true;
            rts.score += 15; // Near-miss / dodge bonus
          }

          // Collision check in player Z-band
          if (ob.z <= playerZMax && ob.z >= playerZMin) {
            const sameLane = Math.abs(ob.lane - rts.visualLane) < 0.36;
            if (sameLane) {
              let verticalHit = false;
              if (ob.behavior === 'jump') {
                // Low obstacle (cone, pothole, books, giant pencil, notebook): cleared if jumping above 26px
                verticalHit = playerBottomY < 26;
              } else if (ob.behavior === 'slide') {
                // High flying obstacle (skillet, hammer, exam papers): cleared if sliding (topY <= 38)
                verticalHit = playerTopY > 38;
              } else {
                // Full-height obstacle (jeepney, tricycle, car, teacher, student group, trash bin)
                verticalHit = playerBottomY < 64;
              }

              if (verticalHit) {
                // Check if protected by Sweet Message Rush Boost
                if (rts.powerups.boost > 0) {
                  const hitPos = projectRoadPoint(ob.lane, ob.z);
                  spawnBurstParticles(hitPos.x, hitPos.y - 25, '#84B3CE', 14);
                  rts.shakeTime = 0.16;
                  rts.shakeAmp = 5;
                  rts.obstacles.splice(i, 1);
                  continue;
                }

                // Check if protected by Good Food Shield
                if (rts.powerups.shield) {
                  rts.powerups.shield = false;
                  rts.shieldPopTimer = 0.7;
                  rts.shakeTime = 0.25;
                  rts.shakeAmp = 7;
                  rts.flashColor = '#84B3CE';
                  rts.flashAlpha = 0.35;
                  const hitPos = projectRoadPoint(ob.lane, ob.z);
                  spawnBurstParticles(hitPos.x, hitPos.y - 25, '#FFF3B4', 16);
                  rts.obstacles.splice(i, 1);
                  continue;
                }

                // Unprotected collision -> Game Over
                rts.shakeTime = 0.35;
                rts.shakeAmp = 10;
                const hitPos = projectRoadPoint(rts.visualLane, 0.05);
                spawnBurstParticles(hitPos.x, hitPos.y - 30, '#244A61', 18);
                triggerRtsGameOver(ob.label);
                return;
              }
            }
          }

          if (ob.z < -0.1) {
            rts.obstacles.splice(i, 1);
          }
        }

        // Update Particles
        for (let i = rts.particles.length - 1; i >= 0; i--) {
          const pt = rts.particles[i];
          pt.life -= dt;
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vy += 260 * dt;
          if (pt.life <= 0) {
            rts.particles.splice(i, 1);
          }
        }
      }

      /* =========================================================================
       * HAND-DRAWN CANVAS RENDERING ENGINE
       * ========================================================================= */
      function drawRtsFrame() {
        const ctx = rtsCtx;
        const w = rts.canvasW;
        const h = rts.canvasH;
        if (!ctx || w < 10 || h < 10) return;

        ctx.save();
        ctx.scale(rts.dpr, rts.dpr);

        // Screen shake on impact
        if (rts.shakeTime > 0) {
          const sx = (Math.random() - 0.5) * rts.shakeAmp * 2;
          const sy = (Math.random() - 0.5) * rts.shakeAmp * 2;
          ctx.translate(sx, sy);
        }

        const horizonY = h * 0.31;
        const groundY = h * 0.90;

        /* 1. Sky & Warm Morning Atmosphere */
        ctx.fillStyle = '#FAF0CA';
        ctx.fillRect(0, 0, w, horizonY);

        // Soft Rock Blue sky band
        const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
        skyGrad.addColorStop(0, '#84B3CE');
        skyGrad.addColorStop(1, '#FAF0CA');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, horizonY);

        // Morning Sun (Butter highlight)
        ctx.beginPath();
        ctx.arc(w * 0.78, horizonY * 0.42, Math.min(w, h) * 0.065, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF3B4';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#1E252B';
        ctx.stroke();

        // Distant School Building Silhouette on the Horizon
        drawHorizonSchool(ctx, w * 0.5, horizonY);

        /* 2. Sidewalks & Ground Plane */
        ctx.fillStyle = '#E8DCAD';
        ctx.fillRect(0, horizonY, w, h - horizonY);

        /* 3. Three-Lane Perspective Road */
        const botLeft = projectRoadPoint(-1.5, 0);
        const botRight = projectRoadPoint(1.5, 0);
        const topLeft = projectRoadPoint(-1.5, 1);
        const topRight = projectRoadPoint(1.5, 1);

        // Sidewalk curbs
        ctx.beginPath();
        ctx.moveTo(botLeft.x - 24, botLeft.y);
        ctx.lineTo(topLeft.x - 4, topLeft.y);
        ctx.lineTo(topRight.x + 4, topRight.y);
        ctx.lineTo(botRight.x + 24, botRight.y);
        ctx.closePath();
        ctx.fillStyle = '#FFF3B4';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#1E252B';
        ctx.stroke();

        // Road surface (Rock Deep / Slate asphalt)
        ctx.beginPath();
        ctx.moveTo(botLeft.x, botLeft.y);
        ctx.lineTo(topLeft.x, topLeft.y);
        ctx.lineTo(topRight.x, topRight.y);
        ctx.lineTo(botRight.x, botRight.y);
        ctx.closePath();
        ctx.fillStyle = '#244A61';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#1E252B';
        ctx.stroke();

        // Lane Dividers (separating Left, Center, Right lanes)
        [-0.5, 0.5].forEach((laneBoundary) => {
          const pBot = projectRoadPoint(laneBoundary, 0);
          const pTop = projectRoadPoint(laneBoundary, 1);
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(pBot.x, pBot.y);
          ctx.lineTo(pTop.x, pTop.y);
          ctx.strokeStyle = '#FAF0CA';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([14, 14]);
          ctx.lineDashOffset = rts.roadScroll * 28;
          ctx.stroke();
          ctx.restore();
        });

        /* 4. Roadside Environment (Buildings, Sari-Sari Stores, Trees, School Signs) */
        const sortedScenery = [...rts.scenery].sort((a, b) => b.z - a.z);
        sortedScenery.forEach((sc) => {
          if (sc.z < 0 || sc.z > 1) return;
          const pL = projectRoadPoint(-2.35, sc.z);
          const pR = projectRoadPoint(2.35, sc.z);
          drawSceneryProp(ctx, pL.x, pL.y, pL.scale, sc.left, -1);
          drawSceneryProp(ctx, pR.x, pR.y, pR.scale, sc.right, 1);
        });

        /* 5. Painter's Algorithm Sort (Far Z to Near Z) for Collectibles & Obstacles */
        const drawables = [];
        rts.collectibles.forEach((c) => drawables.push({ kind: 'collectible', z: c.z, item: c }));
        rts.obstacles.forEach((o) => drawables.push({ kind: 'obstacle', z: o.z, item: o }));
        drawables.sort((a, b) => b.z - a.z);

        drawables.forEach((entry) => {
          if (entry.kind === 'collectible') {
            drawCollectible(ctx, entry.item);
          } else {
            drawObstacle(ctx, entry.item);
          }
        });

        /* 6. Main Stickman Student Character */
        drawStudentRunner(ctx);

        /* 7. Sparkle & Impact Particles */
        rts.particles.forEach((pt) => {
          ctx.save();
          ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
          ctx.fillStyle = pt.color;
          ctx.strokeStyle = '#1E252B';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });

        /* 8. Power-Up Screen Tint Flash */
        if (rts.flashAlpha > 0 && rts.flashColor) {
          ctx.save();
          ctx.globalAlpha = rts.flashAlpha;
          ctx.fillStyle = rts.flashColor;
          ctx.fillRect(0, 0, w, h);
          ctx.restore();
        }

        ctx.restore();
      }

      /* Horizon Schoolhouse Silhouette */
      function drawHorizonSchool(ctx, cx, hy) {
        ctx.save();
        ctx.translate(cx, hy);

        // Main school building block
        ctx.fillStyle = '#FFF3B4';
        ctx.strokeStyle = '#1E252B';
        ctx.lineWidth = 1.8;
        ctx.fillRect(-52, -32, 104, 32);
        ctx.strokeRect(-52, -32, 104, 32);

        // Roof
        ctx.beginPath();
        ctx.moveTo(-58, -32);
        ctx.lineTo(0, -50);
        ctx.lineTo(58, -32);
        ctx.closePath();
        ctx.fillStyle = '#84B3CE';
        ctx.fill();
        ctx.stroke();

        // Clock tower circle
        ctx.beginPath();
        ctx.arc(0, -35, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#FAF0CA';
        ctx.fill();
        ctx.stroke();

        // Flagpole
        ctx.beginPath();
        ctx.moveTo(0, -50);
        ctx.lineTo(0, -66);
        ctx.stroke();
        ctx.fillStyle = '#244A61';
        ctx.fillRect(0, -66, 12, 7);
        ctx.strokeRect(0, -66, 12, 7);

        ctx.restore();
      }

      /* Hand-drawn Roadside Props */
      function drawSceneryProp(ctx, x, y, scale, spec, side) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.strokeStyle = '#1E252B';
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        if (spec.type === 'tree') {
          ctx.fillStyle = '#D4C89E';
          ctx.fillRect(-5, -36, 10, 36);
          ctx.strokeRect(-5, -36, 10, 36);
          ctx.beginPath();
          ctx.arc(0, -52, 24, 0, Math.PI * 2);
          ctx.fillStyle = '#84B3CE';
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-12, -44, 15, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF3B4';
          ctx.fill();
          ctx.stroke();
        } else if (spec.type === 'schoolsign') {
          ctx.fillRect(-2, -56, 4, 56);
          ctx.save();
          ctx.translate(0, -58);
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle = '#FFF3B4';
          ctx.fillRect(-15, -15, 30, 30);
          ctx.strokeRect(-15, -15, 30, 30);
          ctx.restore();
          ctx.fillStyle = '#1E252B';
          ctx.font = 'bold 9px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('SLOW', 0, -55);
        } else if (spec.type === 'lamp') {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -88);
          ctx.lineTo(side * -18, -88);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(side * -18, -84, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF3B4';
          ctx.fill();
          ctx.stroke();
        } else {
          // Shop / House / Bakery
          const bw = 68;
          const bh = spec.h;
          ctx.fillStyle = spec.bg;
          ctx.fillRect(-bw / 2, -bh, bw, bh);
          ctx.strokeRect(-bw / 2, -bh, bw, bh);

          // Awning
          ctx.fillStyle = '#84B3CE';
          ctx.fillRect(-bw / 2 - 3, -bh + 24, bw + 6, 12);
          ctx.strokeRect(-bw / 2 - 3, -bh + 24, bw + 6, 12);

          // Signboard
          ctx.fillStyle = '#244A61';
          ctx.fillRect(-26, -bh + 5, 52, 14);
          ctx.fillStyle = '#FAF0CA';
          ctx.font = 'bold 8px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(spec.label || 'STORE', 0, -bh + 15);
        }

        ctx.restore();
      }

      /* Draw Rice Patil & 3 Special Power-Ups */
      function drawCollectible(ctx, c) {
        if (c.z < -0.02 || c.z > 1) return;
        const proj = projectRoadPoint(c.visualLane, c.z);
        const bob = Math.sin(c.bobPhase) * 4;
        const drawY = proj.y - (c.yOffset + 18 + bob) * proj.scale;

        ctx.save();
        ctx.translate(proj.x, drawY);
        ctx.scale(proj.scale, proj.scale);
        ctx.strokeStyle = '#1E252B';
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';

        if (c.type === 'patil') {
          // Charming Rice Patil Bundle / Banana-Leaf Wrapped Rice Parcel
          // Ground shadow
          ctx.beginPath();
          ctx.ellipse(0, (c.yOffset + 18 + bob), 13, 4, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(30,37,43,0.22)';
          ctx.fill();

          // Leaf wrapper base
          ctx.beginPath();
          ctx.ellipse(0, 2, 16, 10, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#84B3CE';
          ctx.fill();
          ctx.stroke();

          // Fluffy mound of steamed rice grains
          ctx.beginPath();
          ctx.arc(0, -2, 12, Math.PI, 0);
          ctx.closePath();
          ctx.fillStyle = '#FFF3B4';
          ctx.fill();
          ctx.stroke();

          // Cute rice grain & nori band details
          ctx.fillStyle = '#244A61';
          ctx.fillRect(-4, -10, 8, 12);
          ctx.strokeRect(-4, -10, 8, 12);

          // Tiny sparkle dot
          ctx.fillStyle = '#FAF0CA';
          ctx.beginPath();
          ctx.arc(-5, -5, 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (c.type === 'allowance') {
          // Power-Up A: Allowance (Wallet / Coin Pouch)
          ctx.beginPath();
          ctx.arc(0, 0, 18, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF3B4';
          ctx.fill();
          ctx.stroke();

          // Wallet body
          ctx.fillStyle = '#244A61';
          ctx.fillRect(-11, -8, 22, 16);
          ctx.strokeRect(-11, -8, 22, 16);
          // Peso Coin emblem
          ctx.beginPath();
          ctx.arc(4, 0, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF3B4';
          ctx.fill();
          ctx.stroke();
        } else if (c.type === 'goodfood') {
          // Power-Up B: Good Food (Bento / Rice Meal Box)
          ctx.beginPath();
          ctx.arc(0, 0, 18, 0, Math.PI * 2);
          ctx.fillStyle = '#84B3CE';
          ctx.fill();
          ctx.stroke();

          // Meal bowl
          ctx.beginPath();
          ctx.arc(0, 2, 12, 0, Math.PI);
          ctx.closePath();
          ctx.fillStyle = '#FAF0CA';
          ctx.fill();
          ctx.stroke();
          // Rice & sunny egg on top
          ctx.beginPath();
          ctx.arc(0, 1, 10, Math.PI, 0);
          ctx.fillStyle = '#FFF3B4';
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(2, -3, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = '#244A61';
          ctx.fill();
        } else if (c.type === 'sweetmsg') {
          // Power-Up C: Sweet Messages (Floating Heart / Note Card)
          ctx.beginPath();
          ctx.arc(0, 0, 19, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF3B4';
          ctx.fill();
          ctx.stroke();

          // Envelope card
          ctx.fillStyle = '#FAF0CA';
          ctx.fillRect(-12, -8, 24, 16);
          ctx.strokeRect(-12, -8, 24, 16);
          ctx.beginPath();
          ctx.moveTo(-12, -8);
          ctx.lineTo(0, 1);
          ctx.lineTo(12, -8);
          ctx.stroke();

          // Heart seal
          ctx.beginPath();
          ctx.arc(0, 1, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#84B3CE';
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();
      }

      /* Draw City & School Obstacles */
      function drawObstacle(ctx, ob) {
        if (ob.z < -0.02 || ob.z > 1) return;
        const proj = projectRoadPoint(ob.lane, ob.z);

        ctx.save();
        ctx.translate(proj.x, proj.y);
        ctx.scale(proj.scale, proj.scale);
        ctx.strokeStyle = '#1E252B';
        ctx.lineWidth = 2.2;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        const bob = Math.sin(ob.animPhase) * 2.5;

        switch (ob.kind) {
          case 'cone': {
            // Traffic cone + road barrier bar
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(-22, -6, 44, 6);
            ctx.strokeRect(-22, -6, 44, 6);
            ctx.beginPath();
            ctx.moveTo(-14, -6);
            ctx.lineTo(-4, -36);
            ctx.lineTo(4, -36);
            ctx.lineTo(14, -6);
            ctx.closePath();
            ctx.fillStyle = '#84B3CE';
            ctx.fill();
            ctx.stroke();
            break;
          }
          case 'pothole': {
            ctx.beginPath();
            ctx.ellipse(0, -4, 28, 9, 0, 0, Math.PI * 2);
            ctx.fillStyle = '#1E252B';
            ctx.fill();
            ctx.strokeStyle = '#FFF3B4';
            ctx.stroke();
            break;
          }
          case 'books': {
            // Scattered stack of school books
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(-24, -12, 34, 12);
            ctx.strokeRect(-24, -12, 34, 12);
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-16, -24, 32, 12);
            ctx.strokeRect(-16, -24, 32, 12);
            break;
          }
          case 'pencil': {
            // Oversized yellow pencil across the lane
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(-26, -18, 44, 14);
            ctx.strokeRect(-26, -18, 44, 14);
            // Eraser
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-34, -18, 8, 14);
            ctx.strokeRect(-34, -18, 8, 14);
            // Tip
            ctx.beginPath();
            ctx.moveTo(18, -18);
            ctx.lineTo(32, -11);
            ctx.lineTo(18, -4);
            ctx.closePath();
            ctx.fillStyle = '#FAF0CA';
            ctx.fill();
            ctx.stroke();
            break;
          }
          case 'notebook': {
            // Giant spiral notebook
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-24, -30, 48, 30);
            ctx.strokeRect(-24, -30, 48, 30);
            ctx.fillStyle = '#FAF0CA';
            ctx.fillRect(-14, -24, 28, 10);
            ctx.strokeRect(-14, -24, 28, 10);
            break;
          }
          case 'skillet': {
            // High-flying skillet (slide under!)
            const flyY = -56 + bob;
            // Ground warning shadow
            ctx.beginPath();
            ctx.ellipse(0, -2, 22, 5, 0, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(30,37,43,0.28)';
            ctx.fill();

            ctx.save();
            ctx.translate(0, flyY);
            ctx.rotate(Math.sin(ob.animPhase) * 0.18);
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(16, -4, 24, 7);
            ctx.strokeRect(16, -4, 24, 7);
            ctx.beginPath();
            ctx.arc(0, 0, 19, 0, Math.PI);
            ctx.closePath();
            ctx.fillStyle = '#84B3CE';
            ctx.fill();
            ctx.stroke();
            ctx.restore();
            break;
          }
          case 'hammer': {
            // Spinning flying hammer (slide under!)
            const flyY = -58 + bob;
            ctx.beginPath();
            ctx.ellipse(0, -2, 20, 5, 0, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(30,37,43,0.28)';
            ctx.fill();

            ctx.save();
            ctx.translate(0, flyY);
            ctx.rotate(ob.animPhase * 1.4);
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(-3, -18, 6, 36);
            ctx.strokeRect(-3, -18, 6, 36);
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-15, -22, 30, 10);
            ctx.strokeRect(-15, -22, 30, 10);
            ctx.restore();
            break;
          }
          case 'exampaper': {
            // Swirling flying exam sheets with big red/dark F/A+ marks (slide under!)
            const flyY = -55 + bob;
            ctx.beginPath();
            ctx.ellipse(0, -2, 24, 5, 0, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(30,37,43,0.28)';
            ctx.fill();

            ctx.save();
            ctx.translate(0, flyY);
            ctx.rotate(Math.sin(ob.animPhase) * 0.22);
            ctx.fillStyle = '#FAF0CA';
            ctx.fillRect(-24, -15, 48, 28);
            ctx.strokeRect(-24, -15, 48, 28);
            ctx.fillStyle = '#244A61';
            ctx.font = 'bold 12px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('QUIZ!', 0, 3);
            ctx.restore();
            break;
          }
          case 'jeepney': {
            // Iconic Jeepney front view
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(-32, -68, 64, 62);
            ctx.strokeRect(-32, -68, 64, 62);
            // Roof rack
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-28, -76, 56, 8);
            ctx.strokeRect(-28, -76, 56, 8);
            // Windshield
            ctx.fillStyle = '#244A61';
            ctx.fillRect(-25, -58, 50, 20);
            ctx.strokeRect(-25, -58, 50, 20);
            // Signboard
            ctx.fillStyle = '#FAF0CA';
            ctx.fillRect(-18, -54, 36, 9);
            ctx.fillStyle = '#1E252B';
            ctx.font = 'bold 7px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('SCHOOL', 0, -47);
            // Chrome grille & headlights
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-24, -30, 48, 16);
            ctx.strokeRect(-24, -30, 48, 16);
            ctx.beginPath();
            ctx.arc(-20, -22, 4, 0, Math.PI * 2);
            ctx.arc(20, -22, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#FFF3B4';
            ctx.fill();
            ctx.stroke();
            break;
          }
          case 'tricycle': {
            // Tricycle + sidecar
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-30, -54, 36, 48);
            ctx.strokeRect(-30, -54, 36, 48);
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(6, -46, 22, 40);
            ctx.strokeRect(6, -46, 22, 40);
            // Headlight
            ctx.beginPath();
            ctx.arc(17, -26, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#FAF0CA';
            ctx.fill();
            ctx.stroke();
            break;
          }
          case 'car': {
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-30, -34, 60, 28);
            ctx.strokeRect(-30, -34, 60, 28);
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(-22, -52, 44, 18);
            ctx.strokeRect(-22, -52, 44, 18);
            break;
          }
          case 'teacher': {
            // Strict-looking teacher holding clipboard
            ctx.fillStyle = '#244A61';
            ctx.fillRect(-12, -46, 24, 32);
            ctx.strokeRect(-12, -46, 24, 32);
            // Legs
            ctx.beginPath();
            ctx.moveTo(-6, -14);
            ctx.lineTo(-6, 0);
            ctx.moveTo(6, -14);
            ctx.lineTo(6, 0);
            ctx.stroke();
            // Head & glasses
            ctx.beginPath();
            ctx.arc(0, -58, 11, 0, Math.PI * 2);
            ctx.fillStyle = '#FAF0CA';
            ctx.fill();
            ctx.stroke();
            ctx.strokeRect(-8, -61, 6, 4);
            ctx.strokeRect(2, -61, 6, 4);
            // Clipboard
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(10, -40, 12, 16);
            ctx.strokeRect(10, -40, 12, 16);
            break;
          }
          case 'students': {
            // Two students walking side by side
            [-14, 14].forEach((ox, idx) => {
              ctx.fillStyle = idx === 0 ? '#FFF3B4' : '#84B3CE';
              ctx.fillRect(ox - 9, -44, 18, 28);
              ctx.strokeRect(ox - 9, -44, 18, 28);
              ctx.beginPath();
              ctx.arc(ox, -54, 9, 0, Math.PI * 2);
              ctx.fillStyle = '#FAF0CA';
              ctx.fill();
              ctx.stroke();
            });
            break;
          }
          default: {
            // Trash bin
            ctx.fillStyle = '#84B3CE';
            ctx.fillRect(-18, -46, 36, 46);
            ctx.strokeRect(-18, -46, 36, 46);
            ctx.fillStyle = '#FFF3B4';
            ctx.fillRect(-21, -52, 42, 7);
            ctx.strokeRect(-21, -52, 42, 7);
            break;
          }
        }

        ctx.restore();
      }

      /* Draw Expressive Stickman Student Runner */
      function drawStudentRunner(ctx) {
        const proj = projectRoadPoint(rts.visualLane, 0.05);
        const isSliding = rts.slideTimer > 0 && !rts.isJumping;
        const swing = Math.sin(rts.runCycle);
        const bounce = rts.isJumping ? 0 : Math.abs(Math.cos(rts.runCycle)) * 4;

        ctx.save();

        // Ground shadow (shrinks when jumping high)
        const shadowScale = Math.max(0.45, 1 - rts.y / 140);
        ctx.beginPath();
        ctx.ellipse(proj.x, proj.y + 2, 24 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(30, 37, 43, 0.32)';
        ctx.fill();

        // Position at player height
        ctx.translate(proj.x, proj.y - rts.y + bounce);
        ctx.strokeStyle = '#1E252B';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Active Power-Up Auras around runner
        if (rts.powerups.shield) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, isSliding ? -20 : -42, 44, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(132, 179, 206, 0.26)';
          ctx.fill();
          ctx.strokeStyle = '#84B3CE';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([6, 4]);
          ctx.stroke();
          ctx.restore();
        }

        if (rts.powerups.boost > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, isSliding ? -20 : -42, 48, 0, Math.PI * 2);
          ctx.strokeStyle = '#FFF3B4';
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.restore();
        }

        if (isSliding) {
          // Sliding pose (low baseball slide under flying skillets/hammers!)
          ctx.save();
          ctx.rotate(-0.35);

          // Extended sliding legs
          ctx.beginPath();
          ctx.moveTo(-6, -14);
          ctx.lineTo(24, -6);
          ctx.moveTo(-6, -14);
          ctx.lineTo(14, -2);
          ctx.stroke();

          // Torso & Backpack
          ctx.fillStyle = '#84B3CE';
          ctx.fillRect(-24, -30, 12, 16);
          ctx.strokeRect(-24, -30, 12, 16);

          ctx.fillStyle = '#FAF0CA';
          ctx.fillRect(-14, -32, 16, 20);
          ctx.strokeRect(-14, -32, 16, 20);

          // Head
          ctx.beginPath();
          ctx.arc(-6, -42, 12, 0, Math.PI * 2);
          ctx.fillStyle = '#FAF0CA';
          ctx.fill();
          ctx.stroke();

          // Determined grin
          ctx.beginPath();
          ctx.arc(-2, -40, 4, 0, Math.PI);
          ctx.stroke();

          ctx.restore();
        } else {
          // Running / Jumping pose (back view + turned head profile feel)
          const legSwing = rts.isJumping ? 14 : swing * 15;
          const armSwing = rts.isJumping ? -18 : -swing * 14;

          // Left & Right Legs
          ctx.beginPath();
          ctx.moveTo(-6, -28);
          ctx.lineTo(-10, -14 + legSwing * 0.4);
          ctx.lineTo(-12, Math.min(0, legSwing));
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(6, -28);
          ctx.lineTo(10, -14 - legSwing * 0.4);
          ctx.lineTo(12, Math.min(0, -legSwing));
          ctx.stroke();

          // Left & Right Arms
          ctx.beginPath();
          ctx.moveTo(-11, -54);
          ctx.lineTo(-20, -38 + armSwing * 0.6);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(11, -54);
          ctx.lineTo(20, -38 - armSwing * 0.6);
          ctx.stroke();

          // School Uniform Shirt
          ctx.fillStyle = '#FAF0CA';
          ctx.beginPath();
          ctx.moveTo(-11, -56);
          ctx.lineTo(11, -56);
          ctx.lineTo(12, -28);
          ctx.lineTo(-12, -28);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // School Backpack
          ctx.fillStyle = '#84B3CE';
          ctx.fillRect(-10, -54, 20, 22);
          ctx.strokeRect(-10, -54, 20, 22);
          ctx.fillStyle = '#FFF3B4';
          ctx.fillRect(-7, -42, 14, 7);
          ctx.strokeRect(-7, -42, 14, 7);

          // Head
          ctx.beginPath();
          ctx.arc(0, -70, 13, 0, Math.PI * 2);
          ctx.fillStyle = '#FAF0CA';
          ctx.fill();
          ctx.stroke();

          // Expressive Hair Tuft
          ctx.beginPath();
          ctx.moveTo(-4, -83);
          ctx.quadraticCurveTo(0, -90, 4, -83);
          ctx.stroke();

          // Expressive Reaction on Head
          if (rts.happyTimer > 0) {
            // Happy closed-eye smile when grabbing Rice Patil or Power-Up!
            ctx.beginPath();
            ctx.arc(-5, -71, 2.5, Math.PI, 0);
            ctx.arc(5, -71, 2.5, Math.PI, 0);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, -66, 4.5, 0, Math.PI);
            ctx.stroke();
          } else if (rts.mode === 'gameover') {
            // Dizzy X eyes
            ctx.beginPath();
            ctx.moveTo(-7, -73); ctx.lineTo(-3, -69);
            ctx.moveTo(-3, -73); ctx.lineTo(-7, -69);
            ctx.moveTo(3, -73); ctx.lineTo(7, -69);
            ctx.moveTo(7, -73); ctx.lineTo(3, -69);
            ctx.stroke();
          } else {
            // Focused eyes + sweat drop when sprinting fast
            ctx.fillStyle = '#1E252B';
            ctx.beginPath();
            ctx.arc(-4.5, -71, 1.8, 0, Math.PI * 2);
            ctx.arc(4.5, -71, 1.8, 0, Math.PI * 2);
            ctx.fill();

            if (rts.speed > 0.62) {
              ctx.beginPath();
              ctx.arc(17, -74, 3, 0, Math.PI * 2);
              ctx.fillStyle = '#84B3CE';
              ctx.fill();
              ctx.stroke();
            }
          }
        }

        ctx.restore();
      }

      /* Main Animation Loop */
      function rtsLoop(ts) {
        if (rts.mode !== 'playing') return;
        const dt = Math.min(0.05, Math.max(0.001, (ts - rts.lastTs) / 1000));
        rts.lastTs = ts;

        updateRtsPhysics(dt);
        drawRtsFrame();
        updateRtsHud();

        if (rts.mode === 'playing') {
          rts.rafId = requestAnimationFrame(rtsLoop);
        }
      }

      /* Keyboard Controls (Only active when Game tab is open and not typing in an input) */
      document.addEventListener('keydown', (e) => {
        if (appState.activeTab !== 'game') return;
        const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

        if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
          if (rts.mode === 'playing') {
            e.preventDefault();
            pauseRtsRun();
          } else if (rts.mode === 'paused') {
            e.preventDefault();
            resumeRtsRun();
          }
          return;
        }

        if (rts.mode !== 'playing') return;

        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          rtsMoveLeft();
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          rtsMoveRight();
        } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
          e.preventDefault();
          rtsJump();
        } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
          e.preventDefault();
          rtsSlide();
        }
      });

      /* Mobile & Trackpad Touch Swipe Controls */
      let touchStartX = 0;
      let touchStartY = 0;
      let touchHandled = false;

      rtsCanvas.addEventListener('touchstart', (e) => {
        if (rts.mode !== 'playing') return;
        if (e.touches.length > 0) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchHandled = false;
        }
      }, { passive: true });

      rtsCanvas.addEventListener('touchmove', (e) => {
        if (rts.mode !== 'playing' || touchHandled || e.touches.length === 0) return;
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        const threshold = 24;

        if (Math.abs(dx) > threshold || Math.abs(dy) > threshold) {
          touchHandled = true;
          if (Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) rtsMoveLeft();
            else rtsMoveRight();
          } else {
            if (dy < 0) rtsJump();
            else rtsSlide();
          }
        }
      }, { passive: true });

      /* Screen Button Bindings */
      document.getElementById('rts-btn-start').addEventListener('click', startNewRtsRun);
      document.getElementById('rts-btn-pause').addEventListener('click', pauseRtsRun);
      document.getElementById('rts-btn-resume').addEventListener('click', resumeRtsRun);
      document.getElementById('rts-btn-pause-restart').addEventListener('click', startNewRtsRun);
      document.getElementById('rts-btn-pause-menu').addEventListener('click', returnToRtsStart);
      document.getElementById('rts-btn-play-again').addEventListener('click', startNewRtsRun);
      document.getElementById('rts-btn-over-menu').addEventListener('click', returnToRtsStart);

      // Subtle start-screen runner preview animation
      let previewTick = 0;
      setInterval(() => {
        if (appState.activeTab !== 'game' || rts.mode !== 'start') return;
        previewTick += 0.35;
        const leg1 = document.getElementById('rts-prev-leg1');
        const leg2 = document.getElementById('rts-prev-leg2');
        const arm1 = document.getElementById('rts-prev-arm1');
        const arm2 = document.getElementById('rts-prev-arm2');
        if (leg1 && leg2 && arm1 && arm2) {
          const s = Math.sin(previewTick) * 9;
          leg1.setAttribute('d', `M -2 -24 L ${(-10 + s).toFixed(1)} -10 L ${(-16 + s * 1.3).toFixed(1)} 0`);
          leg2.setAttribute('d', `M 2 -24 L ${(10 - s).toFixed(1)} -12 L ${(16 - s * 1.3).toFixed(1)} -2`);
          arm1.setAttribute('d', `M -6 -43 L ${(-15 - s * 0.7).toFixed(1)} -32`);
          arm2.setAttribute('d', `M 6 -43 L ${(15 + s * 0.7).toFixed(1)} -34`);
        }
      }, 60);

      initRtsScenery();

      /* =========================================================================
       * 10. RESET DATA CONFIRMATION PROMPT
       * ========================================================================= */
      const btnResetPrompt = document.getElementById('btn-reset-prompt');
      const resetConfirmBar = document.getElementById('reset-confirm-bar');
      const btnResetYes = document.getElementById('btn-reset-yes');
      const btnResetNo = document.getElementById('btn-reset-no');

      btnResetPrompt.addEventListener('click', () => {
        resetConfirmBar.classList.remove('hidden');
      });

      btnResetNo.addEventListener('click', () => {
        resetConfirmBar.classList.add('hidden');
      });

      btnResetYes.addEventListener('click', () => {
        appState = JSON.parse(JSON.stringify(defaultState));
        selectedPieceId = null;
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
        timerDurationMins = 25;
        timerSeconds = 25 * 60;
        btnTimerToggle.textContent = 'Start Sprint';
        timerStatusPill.textContent = 'Ready';
        setCookTimerMinutes(10, false);
        saveState();
        switchTab(appState.activeTab);
        renderFloorplan();
        renderCourses();
        renderExams();
        renderStudies();
        renderAllowance();
        renderChecklist();
        renderMeals();
        renderTimer();
        resetConfirmBar.classList.add('hidden');
        updateSaveStatus('Data reset');
      });

      function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, (m) => ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        }[m]));
      }

      /* =========================================================================
       * 11. ANIMATED RADIAL CYCLONE MENU CONTROLLER
       * ========================================================================= */
      const cycloneRoot = document.getElementById('cyclone-menu-root');
      const cycloneFab = document.getElementById('cyclone-fab');
      const cycloneBackdrop = document.getElementById('cyclone-backdrop');
      const cycloneMobileHint = document.getElementById('cyclone-mobile-hint');
      const cycloneActions = Array.from(document.querySelectorAll('.cyclone-action'));

      let isCycloneOpen = false;
      let armedActionBtn = null;
      let lastInputWasTouch = false;

      const hoverCapableQuery = window.matchMedia ? window.matchMedia('(hover: hover)') : { matches: true };

      function clearArmedState() {
        armedActionBtn = null;
        cycloneActions.forEach((btn) => {
          btn.removeAttribute('data-armed');
        });
        if (cycloneMobileHint) {
          cycloneMobileHint.textContent = 'Tap once to preview, again to open';
        }
      }

      function syncCycloneActiveState(activeKey) {
        cycloneActions.forEach((btn) => {
          const isCurrent = btn.getAttribute('data-cyclone-target') === activeKey;
          btn.classList.toggle('is-current-tab', isCurrent);
        });
      }

      function openCycloneMenu() {
        if (isCycloneOpen) return;
        isCycloneOpen = true;
        clearArmedState();
        cycloneRoot.classList.add('is-open');
        cycloneBackdrop.classList.add('is-open');
        cycloneFab.setAttribute('aria-expanded', 'true');
        cycloneFab.setAttribute('aria-label', 'Close quick tool cyclone menu');
      }

      function closeCycloneMenu(returnFocusToFab) {
        if (!isCycloneOpen) return;
        isCycloneOpen = false;
        clearArmedState();
        cycloneRoot.classList.remove('is-open');
        cycloneBackdrop.classList.remove('is-open');
        cycloneFab.setAttribute('aria-expanded', 'false');
        cycloneFab.setAttribute('aria-label', 'Open quick tool cyclone menu');
        if (returnFocusToFab) {
          try { cycloneFab.focus({ preventScroll: true }); } catch (e) {}
        }
      }

      function executeCycloneAction(btn) {
        const targetTab = btn.getAttribute('data-cyclone-target');
        if (!targetTab) return;
        switchTab(targetTab);
        closeCycloneMenu(false);
        const workspaceEl = document.getElementById('main-workspace');
        if (workspaceEl) {
          workspaceEl.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      }

      /* Toggle on central FAB click/tap */
      cycloneFab.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isCycloneOpen) {
          closeCycloneMenu(false);
        } else {
          openCycloneMenu();
        }
      });

      /* Close when clicking/tapping blurred backdrop or anywhere outside menu */
      cycloneBackdrop.addEventListener('click', () => {
        closeCycloneMenu(false);
      });

      document.addEventListener('click', (e) => {
        if (!isCycloneOpen) return;
        if (!cycloneRoot.contains(e.target)) {
          closeCycloneMenu(false);
        }
      });

      /* Track touch vs mouse pointer so mobile devices get two-tap preview & execute */
      cycloneActions.forEach((btn, index) => {
        btn.addEventListener('pointerdown', (e) => {
          lastInputWasTouch = (e.pointerType === 'touch' || e.pointerType === 'pen');
        });

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!isCycloneOpen) return;
          executeCycloneAction(btn);
        });

        /* Keyboard arrow navigation around the orbital ring */
        btn.addEventListener('keydown', (e) => {
          if (!isCycloneOpen) return;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const next = cycloneActions[(index + 1) % cycloneActions.length];
            next.focus();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prev = cycloneActions[(index - 1 + cycloneActions.length) % cycloneActions.length];
            prev.focus();
          }
        });
      });

      /* Global Escape key closes menu and returns focus to FAB */
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isCycloneOpen) {
          e.preventDefault();
          closeCycloneMenu(true);
        }
      });

      /* =========================================================================
       * 12. INITIALIZE APP
       * ========================================================================= */
      switchTab(appState.activeTab);
      renderFloorplan();
      renderCourses();
      renderExams();
      renderStudies();
      renderAllowance();
      renderChecklist();
      renderMeals();
      renderTimer();
      renderCookTimer();
      startHeroAnimation();
    })();
