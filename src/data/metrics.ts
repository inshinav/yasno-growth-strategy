// Метрики — outcome-based дерево + anti-metrics. Revenue — следствие, не цель.

export const northStarMetric = {
  label: 'Северная звезда',
  metric: 'Активные клиенты в терапии',
  definition: '≥ 2 оплаченные сессии за 4 недели',
}

export type MetricGroup = {
  key: string
  label: string
  items: string[]
  /** care — позитивный исход; blue — активация/доверие; neutral — остальное */
  tone: 'blue' | 'care' | 'neutral'
}

export const metricGroups: MetricGroup[] = [
  {
    key: 'learning',
    label: 'Темп обучения',
    tone: 'blue',
    items: [
      'проверенных гипотез / квартал',
      'скорость «гипотеза → инсайт»',
      'win-rate тестов — доля гипотез с ясным результатом, не выручка',
    ],
  },
  {
    key: 'trust',
    label: 'Доверие / охват',
    tone: 'neutral',
    items: ['органик + GEO трафик', 'CAC по петлям', 'доля брендового спроса'],
  },
  {
    key: 'activation',
    label: 'Активация',
    tone: 'blue',
    items: ['конверсия 1→2 сессия — ключевая'],
  },
  {
    key: 'retention',
    label: 'Удержание / LT',
    tone: 'care',
    items: ['retention по неделям', 'сессий за период', 'LT', 're-match vs churn'],
  },
  {
    key: 'return',
    label: 'Возврат и адвокатство',
    tone: 'care',
    items: ['reactivation rate', 'referral, UGC, амбассадоры'],
  },
  {
    key: 'revenue',
    label: 'Revenue — следствие',
    tone: 'neutral',
    items: ['аплифт выручки и LTV — результат, а не цель'],
  },
]

export const antiMetrics = [
  'разовые распродажи',
  'краткосрочная конверсия ценой доверия',
  'vanity-метрики',
]

export const metricsNote =
  'Первична скорость проверенного обучения. Выручка и LTV — следствие доверия и исхода, поэтому стоят в конце дерева, а не в начале.'
