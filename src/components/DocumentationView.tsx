import React from 'react';
import { Box, Compass, Layers, Scissors, Terminal } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const DocumentationView: React.FC = () => {
  const { isEn } = useLanguage();

  if (isEn) {
    return (
      <div className="guide-page">
        <div className="guide-container">
          <div className="guide-header">
            <div>
              <h1>Guide: ANIME CHASSIS LAB</h1>
              <p>
                A 100% offline 3D study studio pairing a realistic anatomical skeleton/muscle builder with a posable
                3D anime mannequin. Runs locally with zero internet needed and no intrusive timers.
              </p>
            </div>
          </div>

          <div className="doc-grid">
            <div className="doc-card">
              <h2>
                <Terminal size={17} color="#60a5fa" /> 1. Quick Launch from Desktop
              </h2>
              <p>
                Inside the project folder you will find <strong>start.bat</strong>. Double-click it to
                spin up the local server and open the app in your browser (works completely offline).
              </p>
              <p>
                To create a desktop shortcut: Right-click <code>start.bat</code> →{' '}
                <em>Send to → Desktop (create shortcut)</em>.
              </p>
            </div>

            <div className="doc-card">
              <h2>
                <Compass size={17} color="#34d399" /> 2. 3D Camera & Lighting Controls
              </h2>
              <ul>
                <li>
                  <span className="kbd">LMB + Drag</span> — Orbit camera 360° around the target.
                </li>
                <li>
                  <span className="kbd">RMB + Drag</span> — Pan camera up, down, or sideways.
                </li>
                <li>
                  <span className="kbd">Scroll</span> — Zoom tightly into any joint or detail.
                </li>
                <li>
                  <span className="kbd">Angle</span> — Quick camera jumps: Front, 3/4, Profile, Back, Back 3/4, Top, Bottom.
                </li>
                <li>
                  <span className="kbd">Fullscreen (F)</span> — Expands the 3D viewport fullscreen without side panels (press <span className="kbd">F</span> or <span className="kbd">Esc</span> to exit).
                </li>
                <li>
                  <span className="kbd">Shader: Cel</span> + Light sliders — crisp terminators on muscle planes ready to transfer into your sketchbook.
                </li>
              </ul>
            </div>

            <div className="doc-card">
              <h2>
                <Scissors size={17} color="#fbbf24" /> 3. Muscle Disassembly (Realistic Atlas)
              </h2>
              <ul>
                <li>
                  <strong>Color-Coded Muscle Groups:</strong> adjacent muscles receive distinct colors so pecs, deltoids, serratus, obliques, and thigh heads stay visually separated.
                </li>
                <li>
                  <strong>Muscle Explode:</strong> the 0–100% slider smoothly spreads muscle bellies outward from bones to clarify overlap and insertions.
                </li>
                <li>
                  <strong>Depth Layers (1st / 2nd):</strong> <em>"2nd: Deep"</em> peels off the outer shell (pecs, trapezius, deltoids, gluteus maximus, quads) to reveal underlying muscles.
                </li>
                <li>
                  <strong>50/50 Écorché:</strong> splits the figure down the midline — bare skeleton on one half, muscles on the other.
                </li>
                <li>
                  <strong>Solo on Skeleton (<span className="kbd">S</span>) & Build:</strong> click any muscle and hit <em>"Solo on Skeleton"</em> to isolate only the bones and that muscle. Use <strong>+</strong> to stack muscles onto bones one by one.
                </li>
                <li>
                  <strong>Manual Peeling:</strong> hover for hints, click and press <span className="kbd">H</span> (hide side) or <span className="kbd">R</span> / <span className="kbd">Esc</span> (reset hidden).
                </li>
              </ul>
            </div>

            <div className="doc-card">
              <h2>
                <Box size={17} color="#a78bfa" /> 4. 3D Anime Mannequin
              </h2>
              <ul>
                <li>
                  <strong>Included Rigged VRM Mannequins:</strong> clean nude Male & Female base meshes (<code>mannequin-male.vrm</code> / <code>mannequin-female.vrm</code>) open immediately in a grounded <strong>Base Stance</strong> (plus <strong>T-Pose</strong>).
                </li>
                <li>
                  <strong>Direct 3D Posing:</strong> click colored joint spheres on the body (or the list on the right) to rotate bones via rings (<span className="kbd">R</span>), or drag the red hand/foot diamonds in IK mode (<span className="kbd">G</span>). Includes close-up camera focus (<strong>L.Hand / R.Hand / Foot / Head</strong>) and 5-finger hand gestures (Open, Fist, Point, ✌️, Grip).
                </li>
                <li>
                  <strong>My Poses:</strong> save custom poses (including hand/finger curls) locally, overwrite or delete them, and export/import <code>.json</code> libraries.
                </li>
                <li>
                  <strong>Pose Guides:</strong> red balance plumb line from the jugular notch to floor, shoulder/pelvis tilt axes, and a head-unit proportion ruler.
                </li>
                <li>
                  <strong>Load Custom .vrm / .glb:</strong> click <em>"Other .vrm/.glb"</em> to load any local model — VRM humanoid rigs connect automatically.
                </li>
              </ul>
            </div>

            <div className="doc-card">
              <h2>
                <Layers size={17} color="#38bdf8" /> 5. Step-by-Step Builder
              </h2>
              <ul>
                <li>
                  <strong>10 Auto-Centered Regions:</strong> <strong>★ Full Body (57 inside-out layers)</strong>, Torso, Back, Pelvis & Thigh,{' '}
                  <strong>Full Single Leg</strong>, Single Arm Close-Up, <strong>Hand Close-Up</strong>, Lower Leg/Foot, <strong>Foot Close-Up</strong>, Head & Neck — each isolates cleanly at screen center.
                </li>
                <li>
                  <strong>Step by Step (<span className="kbd">←</span> / <span className="kbd">→</span>):</strong> start from bare bones and add muscles one layer at a time with attachment, function, drawing tip, and pitfall cards on the right.
                </li>
                <li>
                  <strong>Past Muscles X-Ray (30%):</strong> renders previously added muscles semi-transparent so you see exactly where new muscles anchor underneath.
                </li>
                <li>
                  <strong>1 Side (Bare Bone Beside):</strong> keeps muscles on one half only for symmetric modules to compare against the bare skeleton.
                </li>
              </ul>
            </div>

            <div className="doc-card">
              <h2>
                <Layers size={17} color="#fb7185" /> 6. Internal Organs (Step-by-Step)
              </h2>
              <ul>
                <li>
                  <strong>12 Layers Inside-Out:</strong> from ribcage/spine and aorta through kidneys, heart, lungs, pancreas, stomach, and liver out to small intestine and colon.
                </li>
                <li>
                  <strong>Surface Landmarks & Projections:</strong> translucent ribs (22%), torso muscle ghost (20%), and exploded-depth slider reveal what sits directly behind any chest or abdominal spot.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="guide-page">
      <div className="guide-container">
        <div className="guide-header">
          <div>
            <h1>Инструкция: ANIME CHASSIS LAB</h1>
            <p>
              Полностью офлайн-тренажёр с двумя 3D-манекенами: реалистичным анатомическим конструктором мышц/костей
              и позируемым 3D-манекеном. Работает локально без интернета и без навязчивых таймеров.
            </p>
          </div>
        </div>

        <div className="doc-grid">
          <div className="doc-card">
            <h2>
              <Terminal size={17} color="#60a5fa" /> 1. Быстрый запуск с рабочего стола
            </h2>
            <p>
              В папке проекта лежит файл <strong>start.bat</strong>. Дважды кликни по нему —
              локальный сервер поднимет приложение и откроет его в браузере (интернет не нужен).
            </p>
            <p>
              Для ярлыка на рабочий стол: ПКМ по <code>start.bat</code> →{' '}
              <em>Отправить → Рабочий стол (создать ярлык)</em>.
            </p>
          </div>

          <div className="doc-card">
            <h2>
              <Compass size={17} color="#34d399" /> 2. Управление 3D-камерой и светом
            </h2>
            <ul>
              <li>
                <span className="kbd">ЛКМ + тянуть</span> — вращать камеру на 360°.
              </li>
              <li>
                <span className="kbd">ПКМ + тянуть</span> — сдвигать камеру вверх/вниз/вбок.
              </li>
              <li>
                <span className="kbd">Колёсико</span> — приблизить нужный узел.
              </li>
              <li>
                <span className="kbd">Ракурс</span> — быстрый прыжок в Анфас, 3/4, Профиль, Спину, Спину 3/4, Сверху, Снизу.
              </li>
              <li>
                <span className="kbd">На весь экран (F)</span> — разворачивает 3D-окно на весь экран без боковых панелей (<span className="kbd">F</span> или <span className="kbd">Esc</span> возвращает обратно).
              </li>
              <li>
                <span className="kbd">Шейдер: Цел</span> + ползунки света — даёт резкую границу тени на мышцах для переноса в скетчбук.
              </li>
            </ul>
          </div>

          <div className="doc-card">
            <h2>
              <Scissors size={17} color="#fbbf24" /> 3. Разборка тела на мышцы (Реалистичный манекен)
            </h2>
            <ul>
              <li>
                <strong>Цветные пучки мышц:</strong> каждая соседняя мышца подсвечена своим цветом — грудные, дельта, зубчатые, косые и головки бёдер не сливаются в одно пятно.
              </li>
              <li>
                <strong>Разлёт мышц (Взрыв-схема):</strong> ползунок 0–100% плавно отодвигает пучки мышц от костей, чтобы видеть, как они накладываются друг на друга.
              </li>
              <li>
                <strong>Этажи глубины (1-й / 2-й):</strong> режим <em>«2-й: Глубокие»</em> снимает верхний панцирь (грудные, трапецию, дельты, ягодичную, квадрицепс), открывая глубокие слои.
              </li>
              <li>
                <strong>Экорше 50/50:</strong> разрезает фигуру ровно по центру — слева голый скелет, справа мышцы.
              </li>
              <li>
                <strong>Соло на скелете (<span className="kbd">S</span>) и сборка:</strong> кликни на любую мышцу и нажми <em>«Соло на скелете»</em> — останется только скелет и эта мышца. Кнопкой <strong>+</strong> можно накидывать мышцы на кости по одной.
              </li>
              <li>
                <strong>Снятие слоёв вручную:</strong> наводи курсор для подсказки, кликай и жми <span className="kbd">H</span> (скрыть сторону) или <span className="kbd">R</span> / <span className="kbd">Esc</span> (сбросить разбор).
              </li>
            </ul>
          </div>

          <div className="doc-card">
            <h2>
              <Box size={17} color="#a78bfa" /> 4. 3D Аниме-Манекен
            </h2>
            <ul>
              <li>
                <strong>Твои VRM Аниме-Манекены (с ригом):</strong> чистые мужская и женская модели без одежды (<code>mannequin-male.vrm</code> и <code>mannequin-female.vrm</code>) сразу открываются в спокойной <strong>Базовой стойке</strong> с опорой на пол (также есть <strong>T-поза</strong>).
              </li>
              <li>
                <strong>Удобное позирование прямо в 3D:</strong> кликай по цветным точкам на теле (или в списке справа), чтобы крутить любой сустав кольцами (<span className="kbd">R</span>) или тянуть красные ромбики кистей и стоп в режиме IK (<span className="kbd">G</span>). Есть быстрый фокус камеры на <strong>Л.Кисть / П.Кисть / Стопу / Голову</strong> и жесты 5 пальцев (Открытая, Кулак, Указательный, ✌️, Хват).
              </li>
              <li>
                <strong>Мои позы:</strong> сохраняй любые настроенные позы (вместе с кистями и пальцами) в свой список, перезаписывай, удаляй и выгружай в <code>.json</code>.
              </li>
              <li>
                <strong>Помощники позы:</strong> красный отвес от ярёмной ямки на пол (проверка баланса), оси наклона плеч/таза и линейка в головах.
              </li>
              <li>
                <strong>Загрузка своей .vrm / .glb модели:</strong> кнопкой <em>«Другой .vrm/.glb»</em> можно загрузить любую модель с диска — для VRM-файлов риг позы подключается автоматически.
              </li>
            </ul>
          </div>

          <div className="doc-card">
            <h2>
              <Layers size={17} color="#38bdf8" /> 5. Пошаговая сборка (Узлы)
            </h2>
            <ul>
              <li>
                <strong>10 узлов тела с автоцентровкой:</strong> <strong>★ Всё тело целиком (57 слоёв изнутри наружу)</strong>, Торс, Спина, Таз и Бедро,{' '}
                <strong>Вся нога целиком</strong>, одна Рука крупно, <strong>Кисть руки крупно</strong>, одна Голень/Стопа, <strong>Стопа крупно</strong>, Голова и Шея — каждый узел автоматически ставится ровно в центр камеры.
              </li>
              <li>
                <strong>Шаг за шагом (<span className="kbd">←</span> / <span className="kbd">→</span>):</strong> начинай с голых костей и по одной добавляй мышцы — на каждом шаге справа описано крепление, функция и как это рисовать.
              </li>
              <li>
                <strong>Прошлые мышцы рентгеном (30%):</strong> делает уже добавленные мышцы полупрозрачными, чтобы видеть, куда под ними цепляется новая мышца.
              </li>
              <li>
                <strong>1 сторона (рядом голая кость):</strong> для симметричных узлов оставляет мышцы только на одной половине, чтобы сравнивать с голым скелетом.
              </li>
            </ul>
          </div>

          <div className="doc-card">
            <h2>
              <Layers size={17} color="#fb7185" /> 6. Внутренние органы (Пошагово)
            </h2>
            <ul>
              <li>
                <strong>12 слоёв изнутри наружу:</strong> от рёбер/позвоночника и аорты через почки, сердце, лёгкие, поджелудочную, желудок и печень к тонкому и толстому кишечнику.
              </li>
              <li>
                <strong>Ориентиры и проекции:</strong> прозрачные рёбра (22%), призрак пресса и грудных мышц (20%) и ползунок разлёта органов показывают, что именно находится в любой точке груди или живота.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};