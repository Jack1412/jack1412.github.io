// 数据来自发布包中的 live、reload、swap0、swap1 和 off 记录。
// 原始问题末尾带有“只输出答案，不带单位”。表中位置以 1 开始计数。
const records = {
  'XP-9559': { energyId: 2, capacityId: 389, normal: [10, 97, 970], capacity: [10, 77, 770], energy: [50, 97, 194], off: '9559' },
  'XP-8825': { energyId: 779, capacityId: 655, normal: [50, 74, 148], capacity: [50, 88, 176], energy: [20, 74, 370], off: '8825' },
  'XP-8288': { energyId: 29, capacityId: 496, normal: [50, 87, 174], capacity: [50, 99, 198], energy: [25, 87, 348], off: '8288' }
};
const byId = id => document.getElementById(id);
const controls = document.querySelectorAll('[data-mode]');
let mode = 'normal';

function replay() {
  const name = byId('car').value;
  const entry = records[name];
  const off = mode === 'off';
  const [energy, capacity, answer] = off ? entry.normal : entry[mode];
  for (const button of controls) button.setAttribute('aria-pressed', String(mode === button.dataset.mode));
  byId('slots').classList.toggle('muted', off);
  byId('eLabel').textContent = '第 ' + entry.energyId + ' 条 · 百公里能耗';
  byId('cLabel').textContent = '第 ' + entry.capacityId + ' 条 · 电池容量';
  byId('e').textContent = off ? '未读取' : (mode === 'energy' ? entry.normal[0] + ' → ' : '') + energy + ' 度';
  byId('c').textContent = off ? '未读取' : (mode === 'capacity' ? entry.normal[1] + ' → ' : '') + capacity + ' 度';
  byId('q').textContent = name + ' 满电理论续航多少公里？';
  byId('a').textContent = off ? entry.off : answer + ' km';
  byId('formula').textContent = off
    ? '关闭分支后，基座输出了车型编号的数字部分。'
    : '核对答案　' + capacity + ' ÷ ' + energy + ' × 100 = ' + answer + ' 公里';
}
byId('car').addEventListener('change', replay);
for (const button of controls) button.addEventListener('click', () => {
  mode = button.dataset.mode;
  replay();
});
replay();

// 同步长文目录，保留原生锚点导航。
const sections = [...document.querySelectorAll('article section')];
const toc = document.querySelectorAll('.toc a');
function highlight() {
  let current = sections[0];
  for (const section of sections) if (section.getBoundingClientRect().top <= 112) current = section;
  for (const link of toc) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();
