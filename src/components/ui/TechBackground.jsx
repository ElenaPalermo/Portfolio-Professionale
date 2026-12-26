import { heroCode } from '../../data/heroCode.js'
import styles from './TechBackground.module.css'

// Минимальная подсветка: split с группой в скобках оставляет
// найденные ключевые слова на нечётных позициях массива
const KEYWORDS = /\b(const|async|function|await|return|def)\b/

// Узлы нейросети в координатах viewBox 500×500 и связи между ними
const NODES = [
  [40, 250], [120, 120], [135, 370], [210, 225], [255, 60], [270, 420],
  [305, 160], [330, 315], [400, 90], [415, 240], [430, 390], [480, 165],
]
const LINKS = [
  [0, 1], [0, 2], [0, 3], [1, 3], [1, 4], [2, 3], [2, 5], [3, 6], [3, 7], [4, 6],
  [4, 8], [5, 7], [5, 10], [6, 8], [6, 9], [7, 9], [7, 10], [8, 11], [9, 11], [9, 10],
]
// Связи, по которым бегут световые точки, и узлы, которые пульсируют
const SIGNALS = [3, 8, 15, 17]
const GLOWING = [3, 6, 9]
const COLORS = ['#60a5fa', '#818cf8', '#a78bfa']

const linePath = ([from, to]) => `M${NODES[from].join(' ')}L${NODES[to].join(' ')}`

/** Декоративный фон: фрагменты кода и нейронная сеть. Только для глаз. */
function TechBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.code}>
        {heroCode.map((snippet) => (
          <pre key={snippet}>
            {snippet.split(KEYWORDS).map((part, index) =>
              index % 2 ? (
                <span key={index} className={styles.keyword}>
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </pre>
        ))}
      </div>

      <svg className={styles.network} viewBox="0 0 500 500" focusable="false">
        <path className={styles.links} d={LINKS.map(linePath).join('')} />

        {SIGNALS.map((linkIndex, index) => (
          <path
            key={linkIndex}
            className={styles.signal}
            d={linePath(LINKS[linkIndex])}
            // pathLength="100" — длина любой линии считается за 100
            pathLength="100"
            style={{ animationDelay: `${index * -6}s` }}
          />
        ))}

        {NODES.map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="3" fill={COLORS[index % COLORS.length]} />
        ))}

        {GLOWING.map((nodeIndex, index) => (
          <circle
            key={nodeIndex}
            className={styles.glow}
            cx={NODES[nodeIndex][0]}
            cy={NODES[nodeIndex][1]}
            r="9"
            style={{ animationDelay: `${index * -8}s` }}
          />
        ))}
      </svg>
    </div>
  )
}

export default TechBackground
