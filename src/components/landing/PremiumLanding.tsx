import { useEffect, useState, type FormEvent, type ReactNode } from 'react'

const icons = {
  arrow: 'M4 12h15m-6-6 6 6-6 6', down: 'm6 9 6 6 6-6', menu: 'M4 6h16M4 12h16M4 18h16', x: 'm6 6 12 12M18 6 6 18',
  grid: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z', file: 'M6 3h8l4 4v14H6zM9 12h6m-6 4h6', users: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-2-3.5M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8', card: 'M3 5h18v14H3zm0 5h18m-14 5h4', spark: 'M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z', clock: 'M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z', check: 'm5 12 4 4L19 6', mail: 'M3 5h18v14H3zm0 1 9 7 9-7', chat: 'M21 11a8 8 0 0 1-8 8H8l-5 2 2-5a8 8 0 1 1 16-5Z', phone: 'M7 3h10v18H7zm4 15h2', plus: 'M12 5v14M5 12h14', lock: 'M6 10h12v11H6zm3 0V7a3 3 0 0 1 6 0v3', chart: 'M4 4v16h16M8 14l4-4 4 2 4-5', globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18m-9-9c4 4 4 14 0 18-4-4-4-14 0-18Z',
}
type IconName = keyof typeof icons
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]} /></svg>
}
function Mark({ size = 29 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="currentColor" className="shrink-0"><path d="M2 25.5 13.6 4h7L9 25.5H2Zm10.5 0L24.1 4H31L19.4 25.5h-6.9ZM23 25.5l4.5-8.4H32l-4.5 8.4H23Z"/></svg>
}
const nav = [['Platform', '#platform', 'المنصة'], ['How It Works', '#how-it-works', 'كيف تعمل'], ['AI Engine', '#ai-engine', 'محرك الذكاء'], ['FAQ', '#faq', 'الأسئلة الشائعة']]
const shell = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[9px] bg-[#153f2c] px-5 text-sm font-bold text-white transition-colors hover:bg-[#255c41]'
const heading = 'text-[clamp(2.35rem,5vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.065em]'
function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <div className={`inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] ${dark ? 'text-[#c5ed91]' : 'text-[#38654c]'}`}><span className={`size-1.5 rounded-full ${dark ? 'bg-[#c5ed91]' : 'bg-[#4f835d]'}`} />{children}</div>
}
function Brand() { return <span className="inline-flex items-center gap-2.5"><Mark /><span className="text-[22px] font-extrabold leading-none tracking-[0.075em]">HASEEL</span></span> }

const data = [
  { name: 'Al Noor Trading', initials: 'AN', id: 'REC-1048', type: 'Invoice', offset: -7, amount: 12400, status: 'Overdue', tone: 'bg-[#e6eee9] text-[#31563f]' },
  { name: 'Riyadh Logistics', initials: 'RL', id: 'REC-1047', type: 'Installment', offset: 3, amount: 16800, status: 'Upcoming', tone: 'bg-[#e8ebf6] text-[#404e7b]' },
  { name: 'Madar Industries', initials: 'MI', id: 'REC-1046', type: 'Payment request', offset: -2, amount: 6200, status: 'Overdue', tone: 'bg-[#faebdd] text-[#775132]' },
  { name: 'Namaa Studio', initials: 'NS', id: 'REC-1045', type: 'Recurring payment', offset: -4, amount: 34200, status: 'Collected', tone: 'bg-[#e8eee0] text-[#486635]' },
  { name: 'Rawaf Ventures', initials: 'RV', id: 'REC-1044', type: 'Scheduled payment', offset: 8, amount: 18800, status: 'Upcoming', tone: 'bg-[#efe9f6] text-[#6b487c]' },
  { name: 'Safa Digital', initials: 'SD', id: 'REC-1043', type: 'Invoice', offset: -12, amount: 36000, status: 'Collected', tone: 'bg-[#e5eeef] text-[#325f65]' },
] as const
type Row = (typeof data)[number]
const filters = ['All Receivables', 'Overdue', 'Upcoming', 'Collected'] as const
type Filter = (typeof filters)[number]
const formatMoney = (value: number) => new Intl.NumberFormat('en-US').format(value)
function dateAt(offset: number) {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() + offset)
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date)
}
const sum = (rows: readonly Row[]) => rows.reduce((amount, row) => amount + row.amount, 0)
const statusSum = (status: Row['status']) => sum(data.filter((row) => row.status === status))
const metrics = [
  { name: 'Total receivables', value: sum(data), detail: '6 tracked receivables', icon: 'file' },
  { name: 'Outstanding', value: statusSum('Upcoming') + statusSum('Overdue'), detail: '4 open receivables', icon: 'card' },
  { name: 'Overdue', value: statusSum('Overdue'), detail: '2 need attention', icon: 'clock' },
  { name: 'Collected', value: statusSum('Collected'), detail: '2 payments received', icon: 'check' },
] as const
function Status({ status }: { status: Row['status'] }) {
  const tone = status === 'Overdue' ? 'bg-[#f9eae6] text-[#924531]' : status === 'Upcoming' ? 'bg-[#f3efd9] text-[#655519]' : 'bg-[#e7f1e3] text-[#316043]'
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}><span className="size-1.5 rounded-full bg-current" />{status}</span>
}
function OverviewChart() {
  const amounts = [0, 0, 0, 0]
  data.filter(row => row.status === 'Collected').forEach(row => { amounts[Math.max(0, Math.min(3, 3 - Math.floor(-row.offset / 7)))] += row.amount })
  const points = amounts.map((amount, i) => [i * 200, 116 - amount / 40000 * 111])
  const line = points.reduce((path, [x, y], i) => i ? `${path} C${x - 105},${points[i - 1][1]} ${x - 95},${y} ${x},${y}` : `M${x},${y}`, '')
  return <div className="rounded-xl border border-[#2b3e34] bg-[#172720] p-4 sm:p-5">
    <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="text-sm font-bold text-white">Collections overview</h3><p className="mt-1 text-sm text-[#b2c2b7]">Payment volume · last 4 weeks</p></div><span className="rounded-md border border-[#354b3d] px-2.5 py-1 text-xs text-[#d8e6db]">SAR</span></div>
    <div className="mt-5 grid grid-cols-[35px_1fr] gap-2">
      <div className="flex h-[116px] flex-col justify-between text-xs text-[#aabeb0]"><span>40k</span><span>30k</span><span>20k</span><span>10k</span><span>0</span></div>
      <div><svg role="img" aria-label={`Illustrative four-week collected payments in SAR: ${amounts.map(formatMoney).join('; ')}`} viewBox="0 0 600 120" preserveAspectRatio="none" className="h-[116px] w-full overflow-visible"><defs><linearGradient id="chart-fill" x2="0" y2="1"><stop stopColor="#a7d985" stopOpacity=".32"/><stop offset="1" stopColor="#a7d985" stopOpacity=".015"/></linearGradient></defs><path d="M0 5H600M0 32H600M0 60H600M0 88H600M0 116H600" stroke="#31473a" strokeDasharray="3 4" /><path d={`${line} V116H0Z`} fill="url(#chart-fill)" /><path d={line} fill="none" stroke="#c5ed91" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg><div className="mt-2 flex justify-between text-xs text-[#aabeb0]">{['Week 1','Week 2','Week 3','Week 4'].map((week) => <span key={week}>{week}</span>)}</div></div>
    </div>
  </div>
}
const activity = [
  ['Overdue receivable identified', 'Al Noor Trading · REC-1048', 'file', '09:00'],
  ['Customer follow-up prepared', 'Personalized against payment history', 'spark', '09:02'],
  ['WhatsApp reminder sent', 'Illustrative delivery event', 'chat', '09:04'],
  ['Customer response received', 'Requested to pay Thursday', 'chat', '09:18'],
  ['Payment commitment recorded', 'SAR 12,400 · Thursday', 'check', '09:19'],
  ['Next follow-up scheduled', 'Check payment on the agreed date', 'clock', '09:20'],
] as const
function Timeline({ compact = false }: { compact?: boolean }) {
  const items = compact ? activity.slice(3) : activity
  return <ol className={compact ? 'mt-3 space-y-3' : 'relative mt-4 space-y-4 before:absolute before:inset-y-5 before:start-4 before:w-px before:bg-[#345044]'}>
    {items.map(([title, detail, icon, time]) => <li key={title} className="relative flex items-start gap-3"><span className={`grid shrink-0 place-items-center rounded-lg bg-[#263d31] text-[#c5ed91] ${compact ? 'size-7' : 'size-8'}`}><Icon name={icon} size={15} /></span><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#eff6ee]">{title}</p><p className="mt-0.5 text-sm text-[#adc0b2]">{detail}</p></div>{!compact && <time className="mt-1 text-xs tabular-nums text-[#adc0b2]">{time}</time>}</li>)}
  </ol>
}
function HeroDashboard() {
  const sidebar = [['Overview', 'grid'], ['Receivables', 'file'], ['Customers', 'users'], ['Payments', 'card'], ['AI Activity', 'spark']] as const
  return <div dir="ltr" className="relative mx-auto mt-12 max-w-[1168px] overflow-hidden rounded-t-[22px] border border-[#749482]/45 bg-[#173c2e] px-2 pt-2 text-left shadow-[0_30px_85px_#061d1480] sm:mt-[58px] sm:px-3 sm:pt-3 lg:px-[15px] lg:pt-[15px] motion-safe:animate-[lift_.65s_ease-out_both]">
    <div className="grid overflow-hidden rounded-t-[13px] border border-[#3b5648] bg-[#111e18] md:grid-cols-[151px_minmax(0,1fr)] lg:grid-cols-[172px_minmax(0,1fr)]">
      <aside className="hidden border-e border-[#283b31] bg-[#15241d] px-3.5 py-5 md:block">
        <div className="flex items-center gap-2 px-2 text-sm font-extrabold tracking-wide text-[#f0f6ee]"><span className="text-[#c5ed91]"><Mark size={19} /></span> Haseel</div>
        <div className="mt-8 space-y-1.5">{sidebar.map(([label, icon], ix) => <div key={label} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-sm ${ix === 0 ? 'bg-[#2b4939] font-bold text-[#e6f7e5]' : 'text-[#b5c5ba]'}`}><Icon name={icon} size={15}/>{label}</div>)}</div>
        <div className="mt-12 flex items-center gap-2.5 border-t border-[#2b4235] pt-4 text-sm text-[#dbe8dd]"><span className="grid size-7 shrink-0 place-items-center rounded-md bg-[#325443] text-xs font-bold">AC</span><span>Acme Co.</span></div>
      </aside>
      <div className="min-w-0 p-3 sm:p-5 lg:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div><div className="text-xs font-semibold text-[#adc0b2]">Workspace / Overview</div><h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-[23px]">Collections overview</h2></div><span className="inline-flex items-center gap-1.5 rounded-full border border-[#40634a] bg-[#1d3528] px-2.5 py-1 text-xs font-bold text-[#d7f0cc]"><span className="size-1.5 rounded-full bg-[#b8e888]" /> Product preview</span></div>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">{metrics.map(({ name, value, detail, icon }) => <div key={name} className="min-w-0 rounded-xl border border-[#2b3e34] bg-[#172720] p-2.5 sm:p-3.5"><p className="flex items-center gap-1.5 text-sm text-[#c3d1c7]"><span className="hidden text-[#a1bda9] sm:block"><Icon name={icon} size={14}/></span>{name}</p><p className="mt-2 whitespace-nowrap text-[clamp(1rem,2vw,1.55rem)] font-bold tracking-tight text-white"><span className="me-1 text-xs text-[#b4c6b9]">SAR</span>{formatMoney(value)}</p><p className={`mt-1.5 text-xs ${name === 'Overdue' ? 'text-[#fac3a8]' : name === 'Collected' ? 'text-[#c5ed91]' : 'text-[#b4c6b9]'}`}>{detail}</p></div>)}</div>
        <div className="mt-3 grid gap-3 min-[960px]:grid-cols-[1.6fr_1fr]"><OverviewChart /><div className="rounded-xl border border-[#2b3e34] bg-[#172720] p-4"><h3 className="flex items-center gap-2 text-sm font-bold text-white"><span className="text-[#c5ed91]"><Icon name="spark" size={16}/></span> Recent AI activity</h3><Timeline compact /></div></div>
        <div className="mt-3 rounded-xl border border-[#2b3e34] bg-[#172720] p-4 text-[#eff6ee]"><h3 className="text-sm font-bold">Upcoming payments</h3><div className="mt-3 grid gap-3 sm:grid-cols-2">{data.filter(row => row.status === 'Upcoming').map(row => <div key={row.id} className="flex items-center gap-2 text-sm"><span className={`grid size-7 shrink-0 place-items-center rounded-md text-xs font-bold ${row.tone}`}>{row.initials}</span><span className="flex-1">{row.name}</span><span className="text-xs text-[#b4c6b9]">{dateAt(row.offset)}</span><strong className="text-xs">SAR {formatMoney(row.amount)}</strong></div>)}</div></div>
      </div>
    </div>
  </div>
}

function Workspace() {
  const [filter, setFilter] = useState<Filter>('All Receivables')
  const [activeId, setActiveId] = useState<string>(data[0].id)
  const rows = filter === 'All Receivables' ? data : data.filter((row) => row.status === filter)
  const active = rows.find((row) => row.id === activeId) ?? rows[0]
  return <div dir="ltr" className="overflow-hidden rounded-[20px] border border-[#dbe5db] bg-white text-left shadow-[0_15px_65px_#183e2910]">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5ebe3] px-4 py-4 sm:px-6"><div className="flex items-center gap-2.5 font-extrabold text-[#173d2c]"><span className="grid size-8 place-items-center rounded-lg bg-[#e8f0e4]"><Icon name="file" size={17}/></span> Receivables workspace</div><span className="rounded-full bg-[#edf3e9] px-2.5 py-1 text-xs font-bold text-[#38654c]">Illustrative data · SAR</span></div>
    <div className="grid lg:grid-cols-[1fr_260px]">
      <div className="min-w-0 p-4 sm:p-6">
        <div role="group" aria-label="Filter receivables" className="flex flex-wrap gap-1 rounded-lg bg-[#f0f4ef] p-1">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 rounded-md px-3 text-sm font-bold transition-colors ${filter === item ? 'bg-white text-[#173d2c] shadow-sm' : 'text-[#465b4d] hover:bg-white/60'}`}>{item}</button>)}</div>
        <p aria-live="polite" className="my-4 text-sm text-[#4c6254]"><strong className="text-[#183c29]">{rows.length} receivables</strong> · SAR {formatMoney(sum(rows))}</p>
        <table className="w-full table-fixed text-sm"><thead className="text-[#526659]"><tr className="border-b border-[#e5ebe3] text-left"><th scope="col" className="w-[45%] py-2 font-semibold sm:w-[40%]">Customer</th><th scope="col" className="hidden w-[16%] py-2 font-semibold sm:table-cell">Due date</th><th scope="col" className="w-[26%] py-2 font-semibold">Amount</th><th scope="col" className="py-2 font-semibold">Status</th></tr></thead><tbody>{rows.map(row => <tr key={row.id} className={`border-b border-[#e8eee6] last:border-0 ${active.id === row.id ? 'bg-[#f2f7ef]' : ''}`}><th scope="row" className="text-left"><button type="button" aria-pressed={active.id === row.id} onClick={() => setActiveId(row.id)} className="flex min-h-12 w-full items-center gap-2 px-1 py-2 text-left hover:text-[#38734d] sm:px-2"><span className={`hidden size-8 shrink-0 place-items-center rounded-lg text-xs font-bold sm:grid ${row.tone}`}>{row.initials}</span><span className="min-w-0"><span className="block font-bold">{row.name}</span><span className="hidden text-xs font-medium text-[#526659] sm:block">{row.type}</span></span></button></th><td className="hidden py-2 text-[#4c6254] sm:table-cell">{dateAt(row.offset)}</td><td className="py-2 font-semibold tabular-nums">{formatMoney(row.amount)}</td><td className="py-2"><Status status={row.status}/></td></tr>)}</tbody></table>
      </div>
      <aside aria-label="Selected receivable" className="border-t border-[#e5ebe3] bg-[#f8faf7] p-5 sm:p-6 lg:border-s lg:border-t-0"><div aria-live="polite"><span className={`grid size-10 place-items-center rounded-xl text-sm font-extrabold ${active.tone}`}>{active.initials}</span><h3 className="mt-3 text-lg font-extrabold">{active.name}</h3><p className="mb-4 mt-1 text-sm text-[#4c6254]">{active.id} · {active.type}</p><Status status={active.status}/><dl className="mt-5 space-y-3 border-t border-[#dce7db] pt-4 text-sm"><div className="flex justify-between gap-2"><dt className="text-[#4c6254]">Due date</dt><dd className="font-bold">{dateAt(active.offset)}</dd></div><div className="flex justify-between gap-2"><dt className="text-[#4c6254]">Open balance</dt><dd className="font-bold">SAR {formatMoney(active.status === 'Collected' ? 0 : active.amount)}</dd></div></dl><p className="mt-5 flex items-start gap-2 rounded-lg bg-[#eaf2e6] p-3 text-sm text-[#345340]"><Icon name={active.status === 'Collected' ? 'check' : 'clock'} size={16}/>{active.status === 'Collected' ? 'Payment received and reconciled.' : active.status === 'Overdue' ? 'Follow-up queued for review.' : 'Reminder scheduled before the due date.'}</p></div></aside>
    </div>
  </div>
}

const channels = [
  { name: 'Email', icon: 'mail', context: 'Subject: Payment reminder · REC-1048', reminder: 'Hi Sara, a quick note that SAR 12,400 for Al Noor Trading is now due. Could you let us know when we can expect payment?', reply: 'Thanks for checking in. We can arrange the transfer this Thursday.', followup: 'Thank you, Sara. I’ll note Thursday as your expected payment date.' },
  { name: 'WhatsApp', icon: 'chat', context: 'Al Noor Trading · Sara Ahmed', reminder: 'Hi Sara, just following up on SAR 12,400 for REC-1048. Is there a day this week that works for payment?', reply: 'Hi! We can make the transfer this Thursday.', followup: 'Thanks, Sara. I’ve noted Thursday and will check in once the transfer is due.' },
  { name: 'SMS', icon: 'phone', context: 'Al Noor Trading · SMS thread', reminder: 'Haseel reminder: SAR 12,400 is overdue for REC-1048. Please reply with your expected payment date.', reply: 'Thursday works for us.', followup: 'Thank you. Thursday is recorded as your expected payment date.' },
] as const
function Communication() {
  const [channelIndex, setChannelIndex] = useState(0)
  const channel = channels[channelIndex]
  return <div dir="ltr" className="overflow-hidden rounded-[20px] border border-[#d9e5d9] bg-white text-left shadow-[0_15px_50px_#183e2910]">
    <div role="group" aria-label="Communication channels" className="grid grid-cols-3 gap-1 border-b border-[#e5ebe3] bg-[#f2f6f0] p-2">{channels.map((item, index) => <button key={item.name} type="button" onClick={() => setChannelIndex(index)} aria-pressed={index === channelIndex} className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg text-sm font-bold ${index === channelIndex ? 'bg-white text-[#205336] shadow-sm' : 'text-[#4c6254] hover:bg-white/70'}`}><Icon name={item.icon} size={16}/>{item.name}</button>)}</div>
    <div className="p-4 sm:p-6" aria-live="polite"><h3 className="border-b border-[#e9eee7] pb-3 text-sm font-extrabold">{channel.context}</h3><div key={channel.name} className="mt-4 space-y-3 motion-safe:animate-[lift_.25s_ease-out_both]">
      {[['Payment reminder', channel.reminder], ['Customer response', channel.reply], ['AI follow-up · illustrative', channel.followup]].map(([label, text], index) => <div key={label} className={`w-fit max-w-[92%] rounded-xl px-3.5 py-2.5 ${index === 1 ? 'ms-auto bg-[#f0f2ef]' : 'bg-[#eaf3e5]'}`}><p className="text-xs font-extrabold text-[#3d604a]">{label}</p><p className="mt-1 text-sm leading-relaxed">{text}</p></div>)}
      <div className="flex items-start gap-2 rounded-lg border border-[#e1e9de] p-3 text-sm text-[#345340]"><Icon name="check" size={16}/><span><strong>Commitment recorded: Thursday.</strong> Next action: check for the transfer on the agreed date.</span></div>
    </div></div>
  </div>
}
const steps = [
  ['Create', 'Register receivables and link them to the right customer.', 'plus', 'Add an invoice, an installment, or a payment request without an invoice.'],
  ['Organize', 'Set amounts, due dates and payment structures.', 'grid', 'See upcoming and overdue balances alongside payment history.'],
  ['Communicate', 'Prepare personalized reminders across channels.', 'chat', 'Choose the right channel and keep each message attached to its receivable.'],
  ['Follow up', 'Track responses and coordinate the next action.', 'clock', 'Capture a promise to pay and schedule a check on the agreed date.'],
  ['Collect', 'Coordinate arrangements and monitor payments.', 'card', 'Track incoming transfers and keep remaining balances visible.'],
  ['Reconcile', 'Record the outcome and close completed activities.', 'check', 'Mark the receivable collected and preserve the audit trail.'],
] as const
function Workflow() {
  const [step, setStep] = useState(0)
  return <div dir="ltr" className="text-left"><ol className="grid gap-0 md:grid-cols-3 lg:grid-cols-6">{steps.map(([title, description, icon], index) => <li key={title} className="relative border-s border-[#cbdacb] md:border-s-0 md:border-t"><button type="button" aria-pressed={step === index} onClick={() => setStep(index)} className="flex min-h-16 w-full items-start gap-4 px-4 py-3 text-left hover:bg-[#edf4eb] md:block md:px-3 md:py-5"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${step === index ? 'bg-[#153f2c] text-[#d8f4b5]' : 'bg-[#e8f0e5] text-[#325f45]'}`}><Icon name={icon}/></span><span className="block md:mt-3"><span className="block text-xs font-extrabold tracking-widest text-[#4a6654]">0{index + 1}</span><strong className="block text-base">{title}</strong><span className="mt-1 block text-sm leading-relaxed text-[#4c6254]">{description}</span></span></button></li>)}</ol><div aria-live="polite" className="mt-4 flex items-start gap-3 rounded-xl border border-[#dbe7da] bg-[#edf4eb] p-4 text-sm leading-relaxed text-[#2d503a]"><Icon name={steps[step][2]} size={18}/><p><strong>{steps[step][0]}:</strong> {steps[step][3]}</p></div></div>
}

const faqs = [
  ['What is Haseel?', 'Haseel is an AI-powered receivables and collections platform designed to bring customer records, payment tracking, and collection workflows together.', 'ما هي حصيل؟', 'حصيل منصة للذمم المدينة والتحصيل تجمع بيانات العملاء وتتبع المدفوعات وسير عمل التحصيل.'],
  ['Who is Haseel designed for?', 'Finance and operations teams that manage outstanding customer balances, from growing businesses to teams with dedicated collection processes.', 'لمن صُممت حصيل؟', 'لفرق المالية والعمليات التي تدير أرصدة العملاء المستحقة.'],
  ['What types of receivables can Haseel manage?', 'The platform vision includes invoices, installments, scheduled and recurring payments, and payment requests without an official invoice.', 'ما أنواع المستحقات؟', 'تشمل رؤية المنصة الفواتير والأقساط والدفعات المجدولة والمتكررة وطلبات الدفع دون فاتورة رسمية.'],
  ['How does AI automate collections?', 'The preview shows how AI can prioritize overdue balances, prepare messages, track commitments, and suggest next actions. It does not run live actions.', 'كيف يساعد الذكاء الاصطناعي؟', 'توضح المعاينة ترتيب المستحقات وإعداد الرسائل وتتبع الوعود واقتراح الخطوات التالية.'],
  ['Does Haseel communicate with customers automatically?', 'The platform vision includes automated follow-ups within business-defined permissions. The examples on this page do not send messages.', 'هل تتواصل حصيل تلقائيًا؟', 'تشمل الرؤية متابعة ضمن صلاحيات تحددها المنشأة. هذه الأمثلة لا ترسل رسائل فعلية.'],
  ['Which communication channels are supported?', 'The preview illustrates email, WhatsApp, and SMS. Available channels and setup requirements will be confirmed for early access.', 'ما قنوات التواصل؟', 'تعرض المعاينة البريد الإلكتروني وواتساب والرسائل النصية. سنؤكد القنوات المتاحة عند الوصول المبكر.'],
  ['Can businesses manage installment payments?', 'Installments are part of the product direction. The preview shows how an installment can appear alongside other receivables.', 'هل يمكن إدارة الأقساط؟', 'الأقساط جزء من رؤية المنتج وتظهر في المعاينة إلى جانب المستحقات الأخرى.'],
  ['How can businesses track collection activities?', 'The product preview shows a customer-linked timeline of reminders, responses, commitments, and scheduled follow-ups.', 'كيف أتابع أنشطة التحصيل؟', 'توضح المعاينة سجلاً مرتبطًا بالعميل للتذكيرات والردود والوعود والمتابعات المجدولة.'],
  ['When will Haseel become available?', 'There is no public launch date announced. Join the waitlist to hear when early access becomes available.', 'متى تتوفر حصيل؟', 'لم يُعلن عن موعد الإطلاق العام. انضم إلى قائمة الانتظار لمعرفة موعد الوصول المبكر.'],
]
export type Registration = { email: string; company: string; country: string; title: string }
type LandingProps = { register?: (entry: Registration) => Promise<void>; appLink?: string }
function Waitlist({ register, arabic }: { register?: LandingProps['register']; arabic: boolean }) {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error' | 'unavailable' | 'invalid'>('idle')
  const tr = (en: string, ar: string) => arabic ? ar : en
  const fields = [['email', 'Work Email', 'بريد العمل', 'you@company.com', 254, 'email'], ['company', 'Company Name', 'اسم الشركة', 'Acme Co.', 120, 'organization'], ['country', 'Country', 'الدولة', 'Saudi Arabia', 80, 'country-name'], ['title', 'Job Title', 'المسمى الوظيفي', 'Finance Director', 80, 'organization-title']] as const
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'loading') return
    const form = new FormData(event.currentTarget)
    const get = (key: string) => String(form.get(key) ?? '').trim()
    if (get('website')) { setState('error'); return }
    const entry = { email: get('email').toLowerCase(), company: get('company'), country: get('country'), title: get('title') }
    if (!entry.company || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(entry.email)) { setState('invalid'); return }
    if (!register) { setState('unavailable'); return }
    setState('loading')
    try { await register(entry); setState('success') } catch { setState('error') }
  }
  return <section id="waitlist" className="scroll-mt-8 bg-[#10291f] py-18 text-[#f4f8f1] lg:py-24"><div className={`${shell} grid items-center gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-20`}>
    <div><Label dark>{tr('Early access', 'الوصول المبكر')}</Label><h2 className={`${heading} mt-5 max-w-xl`}>{tr('Be among the first to experience Haseel.', 'كن من أوائل من يجرّبون حصيل.')}</h2><p className="mt-5 max-w-lg text-base leading-relaxed text-[#c3d4c5] sm:text-lg">{tr('Join the early access waitlist and discover a smarter way to manage receivables and automate collections.', 'انضم إلى قائمة الانتظار واكتشف طريقة أذكى لإدارة المستحقات وأتمتة التحصيل.')}</p></div>
    <div className="rounded-[20px] border border-[#365445] bg-[#18362a] p-5 sm:p-7">
      {state === 'success' ? <div role="status" className="py-8"><span className="grid size-12 place-items-center rounded-full bg-[#c5ed91] text-[#193924]"><Icon name="check" size={25}/></span><h3 className="mt-5 text-2xl font-extrabold">{tr("You're on the list!", 'تم تسجيلك!')}</h3><p className="mt-2 text-[#d7e7d8]">{tr("Thank you for your interest in Haseel. We'll be in touch when early access becomes available.", 'شكراً لاهتمامك بحصيل. سنتواصل معك عند توفر الوصول المبكر.')}</p></div> : <form onSubmit={submit} aria-busy={state === 'loading'}>
        <div className="grid gap-4 sm:grid-cols-2">{fields.map(([key, label, ar, placeholder, max, autofill], index) => <label key={key} className="block text-sm font-bold" htmlFor={`wait-${key}`}>{tr(label, ar)} <span className="font-normal text-[#c6d7c9]">{index > 1 ? tr('(optional)', '(اختياري)') : '*'}</span><input id={`wait-${key}`} name={key} type={key === 'email' ? 'email' : 'text'} autoComplete={autofill} required={index < 2} maxLength={max} placeholder={placeholder} className="mt-2 min-h-12 w-full rounded-lg border border-[#577366] bg-[#10291f] px-3 text-sm font-medium text-white placeholder:text-[#a8beb0]"/></label>)}</div>
        <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <button type="submit" disabled={state === 'loading'} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#c5ed91] px-4 text-sm font-extrabold text-[#173523] transition-colors hover:bg-[#dcf6b8] disabled:cursor-wait disabled:bg-[#d7e7cc]">{state === 'loading' ? tr('Saving…', 'جارٍ الحفظ…') : tr('Request Early Access', 'اطلب الوصول المبكر')}<Icon name="arrow" size={16}/></button>
        {['error', 'unavailable', 'invalid'].includes(state) && <p role="alert" className="mt-3 text-sm text-[#ffd5bd]">{state === 'unavailable' ? tr('Registration is not connected in this preview. Nothing was saved.', 'التسجيل غير متصل في هذه المعاينة. لم تُحفظ البيانات.') : state === 'invalid' ? tr('Enter a valid work email and company name.', 'أدخل بريد عمل صالحًا واسم الشركة.') : tr('We couldn’t save your registration. Please try again in a minute.', 'تعذّر الحفظ. حاول مرة أخرى بعد دقيقة.')}</p>}
        <p className="mt-4 flex items-center gap-1.5 text-sm text-[#c6d7c9]"><Icon name="lock" size={14}/>{register ? tr('We’ll use your details to contact you about early access.', 'سنستخدم بياناتك للتواصل بشأن الوصول المبكر.') : tr('Preview only. This form does not send your details.', 'هذه معاينة فقط. لا تُرسل بياناتك.')}</p>
      </form>}
    </div>
  </div></section>
}

export default function App({ register, appLink }: LandingProps = {}) {
  const [menu, setMenu] = useState(false)
  const [arabic, setArabic] = useState(false)
  const tr = (en: string, ar: string) => arabic ? ar : en
  useEffect(() => {
    if (!menu) return
    function close(event: KeyboardEvent) { if (event.key === 'Escape') { setMenu(false); document.getElementById('haseel-menu-button')?.focus() } }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menu])
  return <div id="top" lang={arabic ? 'ar' : 'en'} dir={arabic ? 'rtl' : 'ltr'} className="min-h-screen bg-[#f5f7f3] text-[#18291f] [font-family:Manrope,Tajawal,system-ui,sans-serif]">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    <header className="relative z-20 border-b border-[#e4ebe1] bg-[#f8faf6]"><div className={`${shell} flex min-h-[74px] items-center justify-between gap-4`}>
      <a href="#top" aria-label="Haseel home" className="inline-flex min-h-11 items-center text-[#173f2c]"><Brand /></a>
      <nav aria-label="Main navigation" className="hidden items-center gap-5 min-[960px]:flex xl:gap-9">{nav.map(([label, link, ar]) => <a key={link} className="inline-flex min-h-11 items-center text-sm font-bold text-[#354c3e] hover:text-[#235b3c] hover:underline" href={link}>{tr(label, ar)}</a>)}</nav>
      <div className="flex items-center gap-2 sm:gap-3">{appLink && <a className="hidden min-h-11 items-center text-sm font-bold text-[#325a43] hover:underline min-[960px]:inline-flex" href={appLink}>{tr(appLink === '/dashboard' ? 'Dashboard' : 'Sign in', appLink === '/dashboard' ? 'لوحة التحكم' : 'تسجيل الدخول')}</a>}<button type="button" aria-label={tr('View in Arabic', 'View in English')} onClick={() => setArabic(!arabic)} className="flex min-h-11 items-center gap-1.5 px-2 text-sm font-bold text-[#315943] hover:underline"><Icon name="globe" size={16}/>{tr('العربية', 'English')}</button><a href="#waitlist" className={`${primary} max-sm:hidden`}>{tr('Join Waitlist', 'انضم للقائمة')}<Icon name="arrow" size={15}/></a><button id="haseel-menu-button" type="button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="haseel-mobile-nav" onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-lg border border-[#dce5da] text-[#153f2c] min-[960px]:hidden"><Icon name={menu ? 'x' : 'menu'}/></button></div>
    </div><nav id="haseel-mobile-nav" hidden={!menu} aria-label="Mobile navigation" className={`${shell} border-t border-[#e4ebe1] pb-4 min-[960px]:hidden`}>{nav.map(([label, link, ar]) => <a key={link} href={link} onClick={() => setMenu(false)} className="flex min-h-11 items-center text-sm font-bold">{tr(label, ar)}</a>)}{appLink && <a href={appLink} className="flex min-h-11 items-center text-sm font-bold">{tr(appLink === '/dashboard' ? 'Dashboard' : 'Sign in', appLink === '/dashboard' ? 'لوحة التحكم' : 'تسجيل الدخول')}</a>}<a href="#waitlist" onClick={() => setMenu(false)} className={`${primary} mt-2`}>{tr('Join the Waitlist', 'انضم للقائمة')}<Icon name="arrow" size={16}/></a></nav></header>
    <main id="main">
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#0f2e22] px-3 pt-[60px] text-center text-[#f7faf5] sm:px-7 sm:pt-[76px] lg:pt-[83px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_56%,#397151_0%,#1d4936_41%,#102d22_78%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-70 [background-image:linear-gradient(116deg,transparent_20%,#93c99a16_42%,transparent_49%,#9bca9a16_57%,transparent_74%),linear-gradient(90deg,#b6d0b810_1px,transparent_1px),linear-gradient(0deg,#b6d0b810_1px,transparent_1px)] [background-size:auto,64px_64px,64px_64px] [mask-image:linear-gradient(transparent,#000_45%,#000)]" />
        <div className="mx-auto max-w-[850px] px-2"><span className="inline-flex items-center gap-2 rounded-full border border-[#719778] bg-[#244c39] px-3.5 py-1.5 text-xs font-extrabold tracking-[0.045em] text-[#e2f1dd]"><span className="text-[#c5ed91]"><Icon name="spark" size={13}/></span>{tr('AI-powered receivables & collections', 'الذمم المدينة والتحصيل بالذكاء الاصطناعي')}</span>
          <h1 id="hero-title" className="mt-5 text-[clamp(3.35rem,8.2vw,7.15rem)] font-semibold leading-[0.94] tracking-[-0.073em]">{tr('Your collections.', 'مستحقاتك.')}<br/><span className="text-[#c5ed91]">{tr('On autopilot.', 'تحصيل أكثر ذكاءً.')}</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-[clamp(1rem,2vw,1.23rem)] font-bold leading-snug text-[#eef5eb]">{tr('Manage receivables. Automate communication. Move collections forward.', 'أدر المستحقات، وأتمت التواصل، وادفع التحصيل إلى الأمام.')}</p>
          <p className="mx-auto mt-2.5 max-w-[550px] text-sm leading-relaxed text-[#ccddcf] sm:text-base">{tr('Haseel brings receivables management, intelligent customer communication, and automated collections together in one powerful platform.', 'تجمع حصيل إدارة المستحقات والتواصل الذكي مع العملاء وأتمتة التحصيل في منصة واحدة.')}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3"><a href="#waitlist" className="inline-flex min-h-12 items-center gap-2 rounded-[9px] bg-[#c5ed91] px-5 text-sm font-extrabold text-[#183623] transition-colors hover:bg-[#ddf7b9]">{tr('Join the Waitlist', 'انضم إلى قائمة الانتظار')}<Icon name="arrow" size={17}/></a><a href="#platform" className="inline-flex min-h-12 items-center gap-2 rounded-[9px] border border-[#86a590] bg-[#1b3d30] px-5 text-sm font-bold text-white transition-colors hover:bg-[#305846]">{tr('Explore the Platform', 'استكشف المنصة')}<Icon name="down" size={16}/></a></div>
        </div><HeroDashboard />
      </section>
      <section id="platform" className={`${shell} scroll-mt-8 py-18 lg:py-25`}><div className="mb-8 max-w-[720px] lg:mb-11"><Label>{tr('01 / The financial workspace', '٠١ / مساحة العمل المالية')}</Label><h2 className={`${heading} mt-4`}>{tr('Everything your business is owed. One place.', 'كل مستحقات منشأتك. في مكان واحد.')}</h2><p className="mt-4 max-w-xl text-base leading-relaxed text-[#465b4d] sm:text-lg">{tr('Bring receivables, customers, and collection activities together in one intelligent workspace.', 'اجمع المستحقات والعملاء وأنشطة التحصيل في مساحة عمل ذكية واحدة.')}</p></div><Workspace /></section>
      <section id="ai-engine" className="scroll-mt-8 bg-[#112b21] py-18 text-[#f2f7ef] lg:py-24"><div className={shell}><div className="mb-9 max-w-[740px]"><Label dark>{tr('02 / Haseel AI Engine', '٠٢ / محرك حصيل الذكي')}</Label><h2 className={`${heading} mt-4`}>{tr('Intelligence behind every collection.', 'ذكاء وراء كل عملية تحصيل.')}</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c6d8c9] sm:text-lg">{tr('Haseel AI understands receivables, prioritizes collection activities, and coordinates what happens next.', 'يفهم محرك حصيل المستحقات ويرتب أولويات التحصيل وينسق الخطوة التالية.')}</p></div>
        <div dir="ltr" className="grid overflow-hidden rounded-[20px] border border-[#3b5b49] bg-[#172f25] text-left md:grid-cols-2"><div className="p-5 sm:p-8"><div className="flex items-center gap-2 text-sm font-bold"><span className="text-[#c5ed91]"><Icon name="spark" /></span> Haseel Intelligence <span className="rounded-full bg-[#304638] px-2 py-1 text-xs text-[#dbeddb]">Illustrative</span></div><div className="mt-6 rounded-xl bg-[#254236] p-4 text-sm leading-relaxed"><strong className="mb-1 block text-[#d5edc6]">Finance team</strong>Review today’s overdue receivables and manage the necessary follow-ups.</div><div className="mt-3 rounded-xl border border-[#3b5b49] p-4 text-sm leading-relaxed"><strong className="mb-1 block text-[#c5ed91]">Haseel AI</strong>I identified the accounts requiring attention and prepared the next collection actions.</div><div className="mt-4 flex flex-wrap gap-2">{['Prioritization', 'Smart reminders', 'Follow-up coordination', 'Commitment tracking'].map(item => <span key={item} className="rounded-full border border-[#496554] px-2.5 py-1 text-xs font-bold text-[#cfe4d3]">{item}</span>)}</div></div><div className="border-t border-[#3b5b49] bg-[#13281f] p-5 sm:p-8 md:border-s md:border-t-0"><h3 className="text-sm font-extrabold">Collection activity</h3><Timeline /></div></div>
      </div></section>
      <section id="communication" className={`${shell} grid items-center gap-8 py-18 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:py-25`}><div><Label>{tr('03 / Connected communication', '٠٣ / تواصل متصل')}</Label><h2 className={`${heading} mt-4`}>{tr('Every customer interaction. Connected.', 'كل تواصل مع العميل. في سجل واحد.')}</h2><p className="mt-4 text-base leading-relaxed text-[#465b4d] sm:text-lg">{tr('See how reminders, replies, and payment commitments stay connected to the customer and their receivable across email, WhatsApp, and SMS.', 'اطّلع على كيفية ربط التذكيرات والردود ووعود الدفع بمستحقات العميل عبر البريد وواتساب والرسائل النصية.')}</p><span className="mt-5 inline-flex rounded-full bg-[#e8f1e4] px-3 py-1.5 text-xs font-bold text-[#385b44]">{tr('Illustrative conversations · No messages sent', 'محادثات توضيحية · لا إرسال فعلي')}</span></div><Communication /></section>
      <section id="how-it-works" className="scroll-mt-8 border-y border-[#e0e9df] bg-[#f0f5ee] py-18 lg:py-24"><div className={shell}><div className="mb-8 max-w-[720px]"><Label>{tr('04 / The collection lifecycle', '٠٤ / دورة التحصيل')}</Label><h2 className={`${heading} mt-4`}>{tr("From what you're owed to what's collected.", 'من الاستحقاق إلى التحصيل.')}</h2></div><Workflow /></div></section>
      <Waitlist register={register} arabic={arabic} />
      <section id="faq" className={`${shell} scroll-mt-8 py-18 lg:py-24`}><div className="grid gap-8 lg:grid-cols-[.65fr_1fr] lg:gap-16"><div><Label>FAQ</Label><h2 className={`${heading} mt-4`}>{tr('Good to know.', 'أسئلة شائعة.')}</h2></div><div className="border-t border-[#dce7db]">{faqs.map(([question, answer, arQuestion, arAnswer]) => <details key={question} className="group border-b border-[#dce7db]"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 text-base font-bold [&::-webkit-details-marker]:hidden">{tr(question, arQuestion)}<span className="text-[#416650] transition-transform group-open:rotate-45"><Icon name="plus" size={18}/></span></summary><p className="pb-4 pe-6 text-sm leading-relaxed text-[#465b4d]">{tr(answer, arAnswer)}</p></details>)}</div></div></section>
    </main>
    <footer className="border-t border-[#dde8dc] bg-[#edf3eb]"><div className={`${shell} py-10`}><div className="flex flex-wrap justify-between gap-8"><div className="max-w-sm"><a href="#top" className="inline-flex min-h-11 items-center text-[#153f2c]" aria-label="Haseel home"><Brand /></a><p className="mt-2 text-sm text-[#4c6254]">{tr('AI-powered receivables and collections, built for the teams that keep cash moving.', 'مستحقات وتحصيل بالذكاء الاصطناعي، للفرق التي تدير التدفقات النقدية.')}</p></div><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5">{nav.map(([label, link, ar]) => <a key={link} href={link} className="flex min-h-11 items-center text-sm font-bold hover:underline">{tr(label, ar)}</a>)}</nav></div><div className="mt-6 flex flex-wrap items-start justify-between gap-x-5 border-t border-[#d4e2d4] pt-4 text-sm text-[#465b4d]"><p className="py-3">© {new Date().getFullYear()} Haseel. {tr('Contact details coming soon.', 'بيانات التواصل قريبًا.')}</p><div className="flex flex-wrap gap-x-4"><details className="max-w-[230px]"><summary className="flex min-h-11 cursor-pointer items-center font-bold hover:underline">{tr('Privacy Policy', 'سياسة الخصوصية')}</summary><p className="pb-2">{tr('Full policy coming soon. For this waitlist we request only contact and company details for early access updates.', 'السياسة الكاملة قريبًا. نطلب بيانات التواصل والمنشأة فقط لتحديثات الوصول المبكر.')}</p></details><details className="max-w-[230px]"><summary className="flex min-h-11 cursor-pointer items-center font-bold hover:underline">{tr('Terms of Service', 'شروط الخدمة')}</summary><p className="pb-2">{tr('Full terms coming soon. Product demonstrations are illustrative and do not execute collection actions.', 'الشروط الكاملة قريبًا. المعاينات توضيحية ولا تنفذ إجراءات تحصيل.')}</p></details></div></div></div></footer>
  </div>
}
