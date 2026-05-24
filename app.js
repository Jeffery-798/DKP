const departments = ["策划部", "后勤部", "战斗部", "人事部", "宣传部", "外交部", "接待部"];
const commandTaskParties = ["舰队长", "副舰队长"];
const taskParties = [...commandTaskParties, ...departments];
const departmentChartColors = ["#31d9ff", "#37e6a2", "#ffb84a", "#9b7cff", "#ff5c7a", "#76e9ff", "#f7c86a"];

const accounts = [
  { value: "guest", label: "游客", password: "", department: null, guest: true },
  { value: "commander", label: "舰队长", password: "123456", department: null },
  { value: "deputy", label: "副舰队长", password: "123456", department: null },
  { value: "planning", label: "策划部部长", password: "123456", department: "策划部" },
  { value: "logistics", label: "后勤部部长", password: "123456", department: "后勤部" },
  { value: "combat", label: "战斗部部长", password: "123456", department: "战斗部" },
  { value: "hr", label: "人事部部长", password: "123456", department: "人事部" },
  { value: "media", label: "宣传部部长", password: "123456", department: "宣传部" },
  { value: "diplomacy", label: "外交部部长", password: "123456", department: "外交部" },
  { value: "reception", label: "接待部部长", password: "123456", department: "接待部" },
];

const taskTypes = [
  { id: "event-plan", name: "舰队活动规划", points: 18 },
  { id: "process-plan", name: "流程方案", points: 14 },
  { id: "gameplay-plan", name: "玩法策划", points: 16 },
  { id: "resource", name: "资源统筹", points: 16 },
  { id: "supply", name: "物资调配", points: 14 },
  { id: "support", name: "日常保障与后勤支援", points: 12 },
  { id: "combat", name: "主力作战", points: 30 },
  { id: "training", name: "编队训练", points: 18 },
  { id: "external-war", name: "对外团战与战力攻坚", points: 32 },
  { id: "hr-register", name: "成员登记", points: 8 },
  { id: "hr-review", name: "新人审核", points: 10 },
  { id: "archive", name: "档案管理", points: 8 },
  { id: "attendance", name: "考勤统计", points: 10 },
  { id: "copywriting", name: "舰队文案", points: 12 },
  { id: "recruit", name: "招人引流", points: 14 },
  { id: "short-video", name: "短视频", points: 16 },
  { id: "brand", name: "对外形象推广", points: 14 },
  { id: "liaison", name: "对外联谊", points: 16 },
  { id: "alliance", name: "联盟洽谈", points: 18 },
  { id: "cross-fleet", name: "跨舰队沟通交流", points: 16 },
  { id: "reception", name: "新人接引与答疑解惑", points: 10 },
  { id: "onboarding", name: "引导入群及新人带教", points: 12 },
];

const fixedActivities = [
  { name: "不选择固定活动", points: null },
  { name: "周一：拍视频（宣传部，其它各部门配合）", points: 16 },
  { name: "周二：拍视频（宣传部，其它各部门配合）", points: 16 },
  { name: "周三：订阅者商店奖励活动（策划部）", points: 18 },
  { name: "周四：战斗部内部训练（记录加分）", points: 18 },
  { name: "周五：战斗部内部训练（记录加分）", points: 18 },
  { name: "周六：对外娱乐活动或舰队战（战斗部或者策划部）", points: 24 },
  { name: "周日：对外娱乐活动或舰队战（战斗部或者策划部）", points: 24 },
];

const exchangeCategories = ["全部", "维克洛兑换材料", "组件", "矿石", "个人武器"];
const guestViews = new Set(["tasks", "exchange", "rules"]);
const exchangePageSize = 20;
const taskPageSize = 4;
const compactPageSize = 4;
const maxRewardImageSize = 1.5 * 1024 * 1024;
const placeholderRewardImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480' viewBox='0 0 640 480'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23061220'/%3E%3Cstop offset='1' stop-color='%2317455a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='480' fill='url(%23a)'/%3E%3Cpath d='M96 336h448M128 144h384M168 224h304' stroke='%2331d9ff' stroke-width='4' stroke-linecap='round' opacity='.45'/%3E%3Ccircle cx='320' cy='240' r='72' fill='none' stroke='%239b7cff' stroke-width='8' opacity='.5'/%3E%3Ctext x='320' y='252' fill='%23e8f7ff' font-size='34' font-family='Arial,sans-serif' text-anchor='middle'%3EREWARD%3C/text%3E%3C/svg%3E";

const exchangeItems = [
  {
    id: "weikelo-favor",
    name: "维克洛人情",
    category: "维克洛兑换材料",
    cost: 60,
    image: "assets/rewards/维克洛人情.PNG",
  },
  {
    id: "asd-drive",
    name: "ASD驱动器",
    category: "维克洛兑换材料",
    cost: 80,
    image: "assets/rewards/ASD驱动器.PNG",
  },
  {
    id: "ace-interceptor-helmet",
    name: "王牌截击者头盔",
    category: "维克洛兑换材料",
    cost: 120,
    image: "assets/rewards/王牌截击者头盔.PNG",
  },
  {
    id: "six-row-medal",
    name: "六排勋章（完好）",
    category: "维克洛兑换材料",
    cost: 140,
    image: "assets/rewards/六排勋章（完好）.PNG",
  },
  {
    id: "irradiated-pearl",
    name: "被辐射的瓦拉卡蠕虫珍珠AAA级珍珠",
    category: "维克洛兑换材料",
    cost: 180,
    image: "assets/rewards/被辐射的瓦拉卡蠕虫珍珠AAA级珍珠.PNG",
  },
  { id: "js500", name: "JS500", category: "组件", cost: 90, image: "assets/rewards/JS500.PNG" },
  { id: "js400", name: "JS400", category: "组件", cost: 80, image: "assets/rewards/JS400.PNG" },
  { id: "fr76", name: "FR76", category: "组件", cost: 70, image: "assets/rewards/FR76.PNG" },
  { id: "fr86", name: "FR86", category: "组件", cost: 85, image: "assets/rewards/FR86.PNG" },
  { id: "xl-1", name: "XL-1", category: "组件", cost: 95, image: "assets/rewards/XL-1.PNG" },
  { id: "ts-2", name: "TS-2", category: "组件", cost: 100, image: "assets/rewards/TS-2.PNG" },
  { id: "pure-krytium", name: "纯科力晶", category: "矿石", cost: 110, image: "assets/rewards/纯科力晶.PNG" },
  {
    id: "executive-gallant",
    name: "行政版加仑特步枪",
    category: "个人武器",
    cost: 160,
    image: "assets/rewards/行政版加仑特步枪.PNG",
  },
  {
    id: "executive-p8-sc",
    name: "行政版P8-SC",
    category: "个人武器",
    cost: 130,
    image: "assets/rewards/行政版P8-SC.PNG",
  },
];

const defaultRules = [
  { title: "准时集合", delta: 5, scope: "个人", note: "按舰队集合时间完成报到。" },
  { title: "任务完成", delta: 20, scope: "参与成员", note: "任务由舰队长标记完成后发放。" },
  { title: "部门协作优秀", delta: 10, scope: "部门", note: "跨部门任务按贡献追加奖励。" },
  { title: "无故缺席", delta: -15, scope: "个人", note: "已确认报名但未到场。" },
  { title: "违反指挥", delta: -25, scope: "个人", note: "影响行动秩序或舰队安全。" },
  { title: "虚假战报", delta: -40, scope: "个人", note: "伪造任务结果或收益记录。" },
  ...fixedActivities
    .filter((activity) => activity.points)
    .map((activity) => ({
      title: activity.name,
      delta: activity.points,
      scope: "固定活动",
      note: "DKP 点数发布任务时由填写人手动输入。",
    })),
];

const statusLabel = {
  draft: "草稿",
  submitted: "待审批",
  approved: "执行中",
  done: "已完成",
  rejected: "已驳回",
};

const storageKey = "starCitizenDkpOps.v2";

const seedState = {
  members: [
    { id: "m1", name: "策划部部长", department: "策划部", role: "活动规划与玩法策划", dkp: 120, active: true },
    { id: "m2", name: "后勤部部长", department: "后勤部", role: "资源统筹与物资调配", dkp: 110, active: true },
    { id: "m3", name: "战斗部部长", department: "战斗部", role: "主力作战与编队训练", dkp: 128, active: true },
    { id: "m4", name: "人事部部长", department: "人事部", role: "成员登记与考勤统计", dkp: 96, active: true },
    { id: "m5", name: "宣传部部长", department: "宣传部", role: "文案、招人与短视频", dkp: 104, active: true },
    { id: "m6", name: "外交部部长", department: "外交部", role: "对外联谊与联盟洽谈", dkp: 98, active: true },
    { id: "m7", name: "接待部部长", department: "接待部", role: "新人接引与答疑带教", dkp: 92, active: true },
  ],
  tasks: [
    {
      id: "t1",
      title: "策划部请求战斗部配合舰队战",
      fromDepartment: "策划部",
      toDepartment: "战斗部",
      taskType: "对外团战与战力攻坚",
      fixedActivity: "周六：对外娱乐活动或舰队战（战斗部或者策划部）",
      points: 24,
      deadline: "2026-06-01",
      description: "按固定活动安排组织对外娱乐活动或舰队战，战斗部负责战术执行。",
      status: "submitted",
      createdAt: "2026-05-23",
    },
    {
      id: "t2",
      title: "战斗部请求后勤部训练保障",
      fromDepartment: "战斗部",
      toDepartment: "后勤部",
      taskType: "日常保障与后勤支援",
      fixedActivity: "周四：战斗部内部训练（记录加分）",
      points: 18,
      deadline: "2026-05-29",
      description: "为战斗部内部训练准备补给、集合保障与记录材料。",
      status: "approved",
      createdAt: "2026-05-22",
    },
  ],
  logs: [
    { id: "l1", memberId: "m1", department: "策划部", title: "周三订阅者商店奖励活动规划", delta: 18, date: "2026-05-22" },
    { id: "l2", memberId: "m5", department: "宣传部", title: "周一拍视频素材协调", delta: 16, date: "2026-05-23" },
    { id: "l3", memberId: "m3", department: "战斗部", title: "内部训练记录补交", delta: -5, date: "2026-05-21" },
  ],
  personnel: [
    { id: "p1", gameId: "Combat_A", department: "战斗部", note: "训练成员", dkp: 30, active: true },
    { id: "p2", gameId: "Logistics_B", department: "后勤部", note: "物资贡献", dkp: 30, active: true },
  ],
  personnelLogs: [
    { id: "pl1", personnelId: "p1", gameId: "Combat_A", department: "战斗部", title: "战斗部训练考勤", delta: 30, operator: "战斗部部长", date: "2026-05-23" },
    { id: "pl2", personnelId: "p2", gameId: "Logistics_B", department: "后勤部", title: "上交物资价值 30 点", delta: 30, operator: "后勤部部长", date: "2026-05-23" },
  ],
  attendanceLogs: [
    {
      id: "al1",
      personnelId: "p1",
      gameId: "Combat_A",
      department: "战斗部",
      activityType: "部门训练",
      status: "正常出勤",
      delta: 10,
      note: "周四训练出勤",
      operator: "战斗部部长",
      attendanceDate: "2026-05-23",
      date: "2026-05-23T21:00:00",
    },
  ],
  inventoryStock: {
    "weikelo-favor": 8,
    "asd-drive": 4,
    "js500": 2,
    "js400": 3,
    "pure-krytium": 30,
  },
  inventoryLogs: [
    { id: "il1", type: "in", itemId: "pure-krytium", itemName: "纯科力晶", category: "矿石", quantity: 30, before: 0, after: 30, target: "玩家B", note: "材料上交", operator: "后勤部部长", date: "2026-05-23T20:30:00" },
  ],
  redemptions: [],
  notifications: [],
  exchangePrices: {},
  customExchangeItems: [],
  hiddenExchangeItems: [],
  rules: defaultRules.map((rule, index) => ({ id: `rule-${index + 1}`, ...rule })),
};

let state = loadState();
let activeView = "dashboard";
let taskFilter = "all";
let taskPage = 1;
let recentLogPage = 1;
let pendingTaskPage = 1;
let memberPage = 1;
let personnelLogPage = 1;
let attendancePage = 1;
let inventoryLogPage = 1;
let logisticsPage = 1;
let approvalPage = 1;
let rulesPage = 1;
let exchangeFilter = "全部";
let exchangePage = 1;
let currentAccount = null;
let toastTimer = null;
let exchangeNoticeAccepted = false;
let exchangeNoticeCountdownTimer = null;

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => [...document.querySelectorAll(selector)];

function isCommandAccount(value) {
  return value === "commander" || value === "deputy";
}

function isGuestAccount(value) {
  return value === "guest";
}

function isCommandTaskParty(value) {
  return commandTaskParties.includes(value);
}

function getCurrentRole() {
  if (currentAccount) {
    return {
      value: currentAccount.value,
      label: currentAccount.label,
      department: currentAccount.department,
      isCommander: isCommandAccount(currentAccount.value),
      isGuest: isGuestAccount(currentAccount.value),
    };
  }
  const roleSelect = qs("#activeRole");
  const selected = roleSelect.options[roleSelect.selectedIndex];
  return {
    value: roleSelect.value,
    label: selected.textContent,
    department: selected.dataset.department || null,
    isCommander: isCommandAccount(roleSelect.value),
    isGuest: isGuestAccount(roleSelect.value),
  };
}

function canSubmitTask(task) {
  const role = getCurrentRole();
  if (role.isGuest) return false;
  return role.isCommander || task.fromDepartment === role.department;
}

function canApproveTasks() {
  const role = getCurrentRole();
  return role.isCommander && !role.isGuest;
}

function canEditExchangePrices() {
  const role = getCurrentRole();
  return !role.isGuest && role.department === "后勤部";
}

function canManageExchangeItems() {
  const role = getCurrentRole();
  return !role.isGuest && role.department === "后勤部";
}

function getCurrentMember() {
  const role = getCurrentRole();
  if (!role.department) return null;
  return state.members.find((member) => member.department === role.department) || null;
}

function canManagePersonnelDepartment(department) {
  const role = getCurrentRole();
  if (role.isGuest) return false;
  return role.isCommander || role.department === department;
}

function canUseAttendance() {
  const role = getCurrentRole();
  return !role.isGuest && !role.isCommander && Boolean(role.department);
}

function getVisiblePersonnelDepartment() {
  const role = getCurrentRole();
  if (!role.isCommander && role.department) return role.department;
  const selectedDepartment = qs("#memberDepartmentFilter")?.value;
  return selectedDepartment && selectedDepartment !== "all" ? selectedDepartment : "all";
}

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return normalizeState(structuredClone(seedState));
  try {
    return normalizeState(JSON.parse(saved));
  } catch {
    return normalizeState(structuredClone(seedState));
  }
}

function normalizeState(nextState) {
  if (!Array.isArray(nextState.redemptions)) nextState.redemptions = [];
  if (!Array.isArray(nextState.notifications)) nextState.notifications = [];
  if (!Array.isArray(nextState.personnel)) nextState.personnel = [];
  if (!Array.isArray(nextState.personnelLogs)) nextState.personnelLogs = [];
  if (!Array.isArray(nextState.attendanceLogs)) nextState.attendanceLogs = [];
  if (!nextState.inventoryStock || typeof nextState.inventoryStock !== "object") nextState.inventoryStock = {};
  if (!Array.isArray(nextState.inventoryLogs)) nextState.inventoryLogs = [];
  if (!nextState.exchangePrices || typeof nextState.exchangePrices !== "object") nextState.exchangePrices = {};
  if (!Array.isArray(nextState.customExchangeItems)) nextState.customExchangeItems = [];
  if (!Array.isArray(nextState.hiddenExchangeItems)) nextState.hiddenExchangeItems = [];
  if (!Array.isArray(nextState.rules)) {
    nextState.rules = defaultRules.map((rule, index) => ({ id: `rule-${index + 1}`, ...rule }));
  }
  return nextState;
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function nowIso() {
  const date = new Date();
  const offsetMs = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 19);
}

function makeId(prefix) {
  return `${prefix}${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;
}

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderRecordTime(value) {
  const raw = String(value || todayIso());
  const [date, time = ""] = raw.split("T");
  return `<span class="record-time"><span>${date}</span><span>${time || "00:00:00"}</span></span>`;
}

function showToast(message) {
  const toast = qs("#toast");
  toast.textContent = message;
  toast.classList.add("active");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("active"), 3200);
}

function showWelcome(account) {
  const overlay = qs("#welcomeOverlay");
  const isCommand = isCommandAccount(account.value);
  const commandText = account.value === "deputy" ? "RED COMMAND ACCESS" : "GOLD COMMAND ACCESS";
  overlay.className = `welcome-overlay active ${isCommand ? account.value : account.guest ? "guest" : "department"}`;
  overlay.innerHTML = account.guest
    ? `<div class="welcome-card"><span>PUBLIC ACCESS</span><strong>欢迎进入游客端</strong><p>公开兑换表、规则与任务已载入。</p></div>`
    : isCommand
    ? `<div class="welcome-card"><span>${commandText}</span><strong>欢迎${account.label}进入指挥中枢</strong><p>舰队权限已接入，战略链路已同步。</p></div>`
    : `<div class="welcome-card"><span>DEPARTMENT ONLINE</span><strong>欢迎${account.label}</strong><p>${account.department}工作台已就绪。</p></div>`;
  setTimeout(() => overlay.classList.remove("active"), 2400);
}

function getExchangeCost(item) {
  return Number(state.exchangePrices[item.id] ?? item.cost);
}

function getExchangeItems() {
  return [...exchangeItems.filter((item) => !state.hiddenExchangeItems.includes(item.id)), ...state.customExchangeItems];
}

function getExchangeCategories() {
  const categories = [...new Set(getExchangeItems().map((item) => item.category))];
  return ["全部", ...categories];
}

function getRewardFormCategories() {
  const categories = new Set(exchangeCategories.filter((category) => category !== "全部"));
  getExchangeItems().forEach((item) => categories.add(item.category));
  return [...categories];
}

function getPageItems(items, page, pageSize) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const nextPage = Math.min(page, pageCount);
  return {
    items: items.slice((nextPage - 1) * pageSize, nextPage * pageSize),
    page: nextPage,
    pageCount,
    total: items.length,
  };
}

function paginationMarkup(page, pageCount, total, label, action) {
  if (pageCount <= 1) return `<span class="count-pill">共 ${total} ${label}</span>`;
  return `<button class="secondary-action" data-${action}-page="prev" type="button" ${page === 1 ? "disabled" : ""}>上一页</button>
    <span class="count-pill">第 ${page} / ${pageCount} 页 · 共 ${total} ${label}</span>
    <button class="secondary-action" data-${action}-page="next" type="button" ${page === pageCount ? "disabled" : ""}>下一页</button>`;
}

function fillSelect(select, options, allLabel) {
  select.innerHTML = "";
  if (allLabel) select.append(new Option(allLabel, "all"));
  options.forEach((option) => select.append(new Option(option, option)));
}

function fillFixedActivitySelect(select) {
  select.innerHTML = "";
  fixedActivities.forEach((activity) => {
    const option = new Option(activity.name, activity.name === "不选择固定活动" ? "" : activity.name);
    select.append(option);
  });
  select.append(new Option("自定义", "__custom__"));
}

function addCustomOption(select) {
  select.append(new Option("自定义", "__custom__"));
}

function initForms() {
  const accountSelect = qs('#loginForm select[name="account"]');
  accountSelect.innerHTML = "";
  accounts.filter((account) => !account.guest).forEach((account) => accountSelect.append(new Option(account.label, account.value)));
  fillSelect(qs("#logDepartmentFilter"), departments, "全部部门");
  fillSelect(qs("#memberDepartmentFilter"), departments, "全部部门");
  fillSelect(qs('#taskForm select[name="fromDepartment"]'), taskParties);
  fillSelect(qs('#taskForm select[name="toDepartment"]'), taskParties);
  fillSelect(qs('#memberForm select[name="department"]'), departments);
  fillSelect(qs('#personnelLogForm select[name="department"]'), departments);
  fillInventoryItemSelect();
  renderRewardCategoryOptions();
  fillFixedActivitySelect(qs('#taskForm select[name="fixedActivity"]'));
  qs('#attendanceForm input[name="date"]').value = todayIso();

  const taskTypeSelect = qs('#taskForm select[name="taskType"]');
  const fixedActivitySelect = qs('#taskForm select[name="fixedActivity"]');
  taskTypeSelect.innerHTML = "";
  taskTypes.forEach((type) => taskTypeSelect.append(new Option(type.name, type.name)));
  addCustomOption(taskTypeSelect);
  taskTypeSelect.addEventListener("change", syncCustomTaskFields);
  fixedActivitySelect.addEventListener("change", syncCustomTaskFields);
  qs('#rewardForm select[name="category"]').addEventListener("change", syncCustomRewardFields);
  qs('#taskForm input[name="deadline"]').value = todayIso();
  syncCustomTaskFields();
  syncCustomRewardFields();
}

function render() {
  syncRolePermissions();
  renderMetrics();
  renderDepartmentChart();
  renderLogs();
  renderPendingTasks();
  renderNotifications();
  renderPersonnelControls();
  renderDepartmentScore();
  renderMembers();
  renderAttendance();
  renderTasks();
  renderApprovals();
  renderExchange();
  renderExchangeManager();
  renderInventory();
  renderRules();
  renderRuleEditor();
}

function renderMetrics() {
  const totalDkp = state.members.reduce((sum, member) => sum + Number(member.dkp), 0);
  const submitted = state.tasks.filter((task) => task.status === "submitted").length;
  const approved = state.tasks.filter((task) => task.status === "approved").length;
  const done = state.tasks.filter((task) => task.status === "done").length;
  const metrics = [
    ["总 DKP", totalDkp],
    ["登记人员", state.personnel.length],
    ["待审批", submitted],
    ["执行/完成", `${approved}/${done}`],
  ];
  qs("#metricsGrid").innerHTML = metrics
    .map(([label, value]) => `<article class="metric"><span>${label}</span><strong>${value}</strong></article>`)
    .join("");
}

function renderDepartmentChart() {
  const totals = departments.map((department, index) => {
    const member = state.members.find((item) => item.department === department);
    return {
      department,
      value: Math.max(0, Number(member?.dkp || 0)),
      color: departmentChartColors[index % departmentChartColors.length],
    };
  });
  const total = totals.reduce((sum, item) => sum + item.value, 0);
  const maxValue = Math.max(...totals.map((item) => item.value), 1);
  qs("#departmentBars").innerHTML = totals
    .map((item) => {
      const height = Math.max(6, Math.round((item.value / maxValue) * 100));
      return `<article class="department-bar-item">
        <div class="department-bar-track"><span style="--bar-color:${item.color}; --bar-height:${height}%"></span></div>
        <strong>${item.value}</strong>
        <em>${item.department}</em>
      </article>`;
    })
    .join("");
  qs("#departmentLegend").innerHTML = totals
    .map((item) => {
      const percent = total > 0 ? Math.round((item.value / total) * 100) : 0;
      return `<article class="department-legend-item">
        <span style="--legend-color:${item.color}"></span>
        <strong>${item.department}</strong>
        <em>${item.value} DKP · ${percent}%</em>
      </article>`;
    })
    .join("");
}

function renderLogs() {
  const department = qs("#logDepartmentFilter").value;
  const logs = state.logs
    .filter((log) => department === "all" || log.department === department)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
  const pageData = getPageItems(logs, recentLogPage, compactPageSize);
  recentLogPage = pageData.page;
  qs("#recentLogs").innerHTML = pageData.items.length
    ? pageData.items
        .map((log) => {
          const member = state.members.find((item) => item.id === log.memberId);
          const personnel = state.personnel.find((item) => item.id === log.personnelId);
          const tone = log.delta >= 0 ? "positive" : "negative";
          const operatorText = log.operator ? ` · 操作：${log.operator}` : "";
          return `<article class="activity-item">
            <header><h4>${log.title}</h4><span class="delta-pill ${tone}">${log.delta > 0 ? "+" : ""}${log.delta}</span></header>
            <p>${personnel?.gameId || member?.name || "未知成员"} · ${log.department} · ${renderRecordTime(log.date)}${operatorText}</p>
          </article>`;
        })
        .join("")
    : `<div class="empty-state">暂无 DKP 记录</div>`;
  qs("#recentLogPagination").innerHTML = paginationMarkup(
    recentLogPage,
    pageData.pageCount,
    pageData.total,
    "条记录",
    "recent-log",
  );
}

function renderPendingTasks() {
  const tasks = state.tasks.filter((task) => ["submitted", "approved"].includes(task.status));
  const pageData = getPageItems(tasks, pendingTaskPage, compactPageSize);
  pendingTaskPage = pageData.page;
  qs("#pendingCount").textContent = tasks.length;
  qs("#pendingTasks").innerHTML = pageData.items.length
    ? pageData.items.map(renderTaskMini).join("")
    : `<div class="empty-state">没有待处理任务</div>`;
  qs("#pendingTaskPagination").innerHTML = paginationMarkup(
    pendingTaskPage,
    pageData.pageCount,
    pageData.total,
    "个任务",
    "pending-task",
  );
}

function renderNotifications() {
  const role = getCurrentRole();
  const canSeeLogistics = role.isCommander || role.department === "后勤部";
  const panel = qs("#logisticsNoticePanel");
  const unread = state.notifications.filter((notice) => notice.toDepartment === "后勤部" && notice.status === "unread");
  qs("#notificationBadge").hidden = !canSeeLogistics || unread.length === 0;
  qs("#notificationBadge").textContent = `${unread.length} 条后勤消息`;
  panel.hidden = !canSeeLogistics;
  if (!canSeeLogistics) return;

  const notices = state.notifications
    .filter((notice) => notice.toDepartment === "后勤部")
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
  const pageData = getPageItems(notices, logisticsPage, compactPageSize);
  logisticsPage = pageData.page;
  qs("#logisticsNoticeCount").textContent = unread.length;
  qs("#logisticsNotifications").innerHTML = pageData.items.length
    ? pageData.items
        .map(
          (notice) => `<article class="activity-item">
            <header>
              <h4>${notice.title}</h4>
              <span class="status-pill">${notice.status === "unread" ? "未处理" : "已处理"}</span>
            </header>
            <p>${notice.message} · ${renderRecordTime(notice.date)}</p>
            ${
              notice.status === "unread" && role.department === "后勤部"
                ? `<div class="task-actions"><button class="secondary-action" data-mark-notice="${notice.id}" type="button">标记已处理</button></div>`
                : ""
            }
          </article>`,
        )
        .join("")
    : `<div class="empty-state">暂无后勤兑换消息</div>`;
  qs("#logisticsPagination").innerHTML = paginationMarkup(
    logisticsPage,
    pageData.pageCount,
    pageData.total,
    "条消息",
    "logistics",
  );
}

function renderMembers() {
  const role = getCurrentRole();
  if (role.isCommander && qs("#memberDepartmentFilter").value !== "all" && !qs("#memberSearch").value.trim()) {
    qs("#memberDepartmentFilter").value = "all";
  }
  renderPersonnelControls();
  renderPersonnelLogs();
  const rows = getFilteredPersonnel();
  const pageData = getPageItems(rows, memberPage, compactPageSize);
  memberPage = pageData.page;
  qs("#memberRows").innerHTML = pageData.items
    .map(
      (member) => `<tr>
        <td><strong>${member.gameId}</strong></td>
        <td>${member.department}</td>
        <td>${member.note || "无"}</td>
        <td>${member.dkp}</td>
        <td><span class="status-pill">${member.active ? "服役中" : "停用"}</span></td>
        <td>
          ${
            !role.isCommander && canManagePersonnelDepartment(member.department)
              ? `<div class="row-actions">
                <button class="secondary-action" data-edit-personnel-note="${member.id}" type="button">备注</button>
              </div>`
              : `<button class="secondary-action" data-focus-personnel="${member.id}" type="button">明细</button>`
          }
        </td>
      </tr>`,
    )
    .join("") || `<tr><td colspan="6"><div class="empty-state">当前部门暂无人员</div></td></tr>`;
  qs("#memberPagination").innerHTML = paginationMarkup(memberPage, pageData.pageCount, pageData.total, "名人员", "member");
}

function renderDepartmentScore() {
  const role = getCurrentRole();
  const panel = qs("#departmentScorePanel");
  panel.hidden = role.isCommander || !role.department;
  if (panel.hidden) return;
  const member = state.members.find((item) => item.department === role.department);
  qs("#departmentScoreIdentity").textContent = role.department;
  qs("#departmentScoreValue").innerHTML = `<strong>${member?.dkp ?? 0}</strong><span>DKP</span>`;
}

function renderPersonnelControls() {
  const role = getCurrentRole();
  qs(".dkp-upload-panel").hidden = role.isCommander;
  qs("#openMemberModal").hidden = role.isCommander;
  if (role.isCommander) {
    qs("#dkpUploadIdentity").textContent = `${role.label} · 查看模式`;
    return;
  }
  const form = qs("#personnelLogForm");
  const departmentSelect = form.elements.department;
  const personnelInput = form.elements.gameId;
  const memberDepartmentFilter = qs("#memberDepartmentFilter");
  qs("#dkpUploadIdentity").textContent = role.label;

  [...memberDepartmentFilter.options].forEach((option) => {
    option.disabled = !role.isCommander && option.value !== role.department;
  });
  if (!role.isCommander && role.department) memberDepartmentFilter.value = role.department;

  [...departmentSelect.options].forEach((option) => {
    option.disabled = !role.isCommander && option.value !== role.department;
  });
  if (!role.isCommander && role.department) departmentSelect.value = role.department;

  const targetDepartment = role.isCommander ? departmentSelect.value : role.department;
  const personnel = state.personnel.filter((item) => item.active && item.department === targetDepartment);
  qs("#personnelIdList").innerHTML = personnel
    .map((item) => `<option value="${escapeAttribute(item.gameId)}">${item.dkp} DKP · ${item.note || "无备注"}</option>`)
    .join("");
  personnelInput.disabled = false;
  form.elements.delta.disabled = false;
  form.elements.reason.disabled = false;
  form.querySelector('button[type="submit"]').disabled = false;
}

function renderPersonnelLogs() {
  const logs = getFilteredPersonnelLogs();
  const pageData = getPageItems(logs, personnelLogPage, compactPageSize);
  personnelLogPage = pageData.page;
  qs("#personnelLogCount").textContent = logs.length;
  qs("#personnelLogList").innerHTML = pageData.items.length
    ? pageData.items
        .map((log) => {
          const tone = log.delta >= 0 ? "positive" : "negative";
          return `<article class="activity-item">
            <header><h4>${log.gameId} · ${log.title}</h4><span class="delta-pill ${tone}">${log.delta > 0 ? "+" : ""}${log.delta}</span></header>
            <p>${log.department} · ${renderRecordTime(log.date)} · 操作：${log.operator}</p>
          </article>`;
        })
        .join("")
    : `<div class="empty-state">暂无个人记账明细</div>`;
  qs("#personnelLogPagination").innerHTML = paginationMarkup(
    personnelLogPage,
    pageData.pageCount,
    pageData.total,
    "条明细",
    "personnel-log",
  );
}

function renderAttendance() {
  const role = getCurrentRole();
  const view = qs("#attendanceView");
  if (view) view.hidden = !canUseAttendance();
  if (!canUseAttendance()) return;
  qs("#attendanceIdentity").textContent = role.department;
  const form = qs("#attendanceForm");
  if (!form.elements.date.value) form.elements.date.value = todayIso();
  const personnel = state.personnel.filter((item) => item.active && item.department === role.department);
  qs("#attendancePersonnelList").innerHTML = personnel
    .map((item) => `<option value="${escapeAttribute(item.gameId)}">${item.dkp} DKP · ${item.note || "无备注"}</option>`)
    .join("");

  const logs = getVisibleAttendanceLogs();
  const pageData = getPageItems(logs, attendancePage, compactPageSize);
  attendancePage = pageData.page;
  qs("#attendanceCount").textContent = logs.length;
  qs("#attendanceList").innerHTML = pageData.items.length
    ? pageData.items
        .map((log) => {
          const tone = log.delta >= 0 ? "positive" : "negative";
          return `<article class="activity-item">
            <header>
              <h4>${log.gameId} · ${log.activityType}</h4>
              <span class="delta-pill ${tone}">${log.delta > 0 ? "+" : ""}${log.delta}</span>
            </header>
            <p>${log.department} · ${log.status} · 考勤日期：${log.attendanceDate}</p>
            <p>${log.note || "无备注"} · 登记：${log.operator} · ${renderRecordTime(log.date)}</p>
          </article>`;
        })
        .join("")
    : `<div class="empty-state">暂无考勤记录</div>`;
  qs("#attendancePagination").innerHTML = paginationMarkup(
    attendancePage,
    pageData.pageCount,
    pageData.total,
    "条考勤",
    "attendance",
  );
}

function renderTasks() {
  const tasks = state.tasks
    .filter((task) => taskFilter === "all" || task.status === taskFilter)
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const pageCount = Math.max(1, Math.ceil(tasks.length / taskPageSize));
  taskPage = Math.min(taskPage, pageCount);
  const start = (taskPage - 1) * taskPageSize;
  const pageTasks = tasks.slice(start, start + taskPageSize);
  qs("#taskBoard").innerHTML = pageTasks.length
    ? pageTasks.map(renderTaskCard).join("")
    : `<div class="empty-state">当前筛选下没有任务</div>`;
  renderTaskPagination(tasks.length, pageCount);
}

function renderTaskPagination(total, pageCount) {
  qs("#taskPagination").innerHTML =
    pageCount <= 1
      ? `<span class="count-pill">共 ${total} 个任务</span>`
      : `<button class="secondary-action" data-task-page="prev" type="button" ${taskPage === 1 ? "disabled" : ""}>上一页</button>
        <span class="count-pill">第 ${taskPage} / ${pageCount} 页 · 共 ${total} 个任务</span>
        <button class="secondary-action" data-task-page="next" type="button" ${taskPage === pageCount ? "disabled" : ""}>下一页</button>`;
}

function changeTaskPage(direction) {
  const total = state.tasks.filter((task) => taskFilter === "all" || task.status === taskFilter).length;
  const pageCount = Math.max(1, Math.ceil(total / taskPageSize));
  if (direction === "prev") taskPage = Math.max(1, taskPage - 1);
  if (direction === "next") taskPage = Math.min(pageCount, taskPage + 1);
  renderTasks();
}

function changeCompactPage(type, direction) {
  const pageConfig = {
    pendingTask: {
      get total() {
        return state.tasks.filter((task) => ["submitted", "approved"].includes(task.status)).length;
      },
      get page() {
        return pendingTaskPage;
      },
      set page(value) {
        pendingTaskPage = value;
      },
      render: renderPendingTasks,
    },
    member: {
      get total() {
        const department = getVisiblePersonnelDepartment();
        const keyword = qs("#memberSearch").value.trim().toLowerCase();
        return state.personnel
          .filter((member) => department === "all" || member.department === department)
          .filter((member) => `${member.gameId} ${member.note || ""}`.toLowerCase().includes(keyword)).length;
      },
      get page() {
        return memberPage;
      },
      set page(value) {
        memberPage = value;
      },
      render: renderMembers,
    },
    personnelLog: {
      get total() {
        const department = getVisiblePersonnelDepartment();
        const keyword = qs("#memberSearch").value.trim().toLowerCase();
        return state.personnelLogs
          .filter((log) => department === "all" || log.department === department)
          .filter((log) => `${log.gameId} ${log.title}`.toLowerCase().includes(keyword)).length;
      },
      get page() {
        return personnelLogPage;
      },
      set page(value) {
        personnelLogPage = value;
      },
      render: renderPersonnelLogs,
    },
    attendance: {
      get total() {
        return getVisibleAttendanceLogs().length;
      },
      get page() {
        return attendancePage;
      },
      set page(value) {
        attendancePage = value;
      },
      render: renderAttendance,
    },
    recentLog: {
      get total() {
        const department = qs("#logDepartmentFilter").value;
        return state.logs.filter((log) => department === "all" || log.department === department).length;
      },
      get page() {
        return recentLogPage;
      },
      set page(value) {
        recentLogPage = value;
      },
      render: renderLogs,
    },
    logistics: {
      get total() {
        return state.notifications.filter((notice) => notice.toDepartment === "后勤部").length;
      },
      get page() {
        return logisticsPage;
      },
      set page(value) {
        logisticsPage = value;
      },
      render: renderNotifications,
    },
    approval: {
      get total() {
        return state.tasks.filter((task) => task.status === "submitted").length;
      },
      get page() {
        return approvalPage;
      },
      set page(value) {
        approvalPage = value;
      },
      render: renderApprovals,
    },
    rules: {
      get total() {
        return state.rules.length;
      },
      get page() {
        return rulesPage;
      },
      set page(value) {
        rulesPage = value;
      },
      render: renderRules,
    },
    inventoryLog: {
      get total() {
        return state.inventoryLogs.length;
      },
      get page() {
        return inventoryLogPage;
      },
      set page(value) {
        inventoryLogPage = value;
      },
      render: renderInventoryLogs,
    },
  };
  const config = pageConfig[type];
  if (!config) return;
  const pageCount = Math.max(1, Math.ceil(config.total / compactPageSize));
  if (direction === "prev") config.page = Math.max(1, config.page - 1);
  if (direction === "next") config.page = Math.min(pageCount, config.page + 1);
  config.render();
}

function renderTaskMini(task) {
  const fixedText = task.fixedActivity ? ` · ${task.fixedActivity}` : "";
  const fundingText = task.commandFunded ? " · 指挥层无限额度" : "";
  return `<article class="activity-item">
    <header><h4>${task.title}</h4><span class="status-pill status-${task.status}">${statusLabel[task.status]}</span></header>
    <p>${task.fromDepartment} → ${task.toDepartment} · ${task.points} DKP${fundingText} · ${task.deadline}${fixedText}</p>
  </article>`;
}

function renderTaskCard(task) {
  const fixedActivityMeta = task.fixedActivity ? `<span>固定活动：${task.fixedActivity}</span>` : "";
  const fundingMeta = task.commandFunded ? `<span>资金：指挥层无限额度</span>` : `<span>资金：${task.fromDepartment} 转账</span>`;
  return `<article class="task-card">
    <header>
      <h4>${task.title}</h4>
      <span class="status-pill status-${task.status}">${statusLabel[task.status]}</span>
    </header>
    <p>${task.description}</p>
    <div class="task-meta">
      <span>发起：${task.fromDepartment}</span>
      <span>接收：${task.toDepartment}</span>
      <span>类型：${task.taskType}</span>
      <span>积分：${task.points} DKP</span>
      ${fundingMeta}
      <span>截止：${task.deadline}</span>
      <span>创建：${task.createdAt}</span>
      ${fixedActivityMeta}
    </div>
    <div class="task-actions">${taskActions(task)}</div>
  </article>`;
}

function taskActions(task) {
  if (getCurrentRole().isGuest) {
    return `<span class="status-pill">游客仅查看</span>`;
  }
  const actions = [];
  if (task.status === "draft" && canSubmitTask(task)) {
    actions.push(`<button class="secondary-action" data-submit-task="${task.id}" type="button">提交审批</button>`);
  }
  if (task.status === "submitted" && canApproveTasks()) {
    actions.push(`<button class="primary-action" data-approve-task="${task.id}" type="button">批准</button>`);
    actions.push(`<button class="secondary-action" data-reject-task="${task.id}" type="button">驳回</button>`);
  }
  if (task.status === "approved" && canApproveTasks()) {
    actions.push(`<button class="primary-action" data-complete-task="${task.id}" type="button">完成并计分</button>`);
  }
  if (["submitted", "approved"].includes(task.status) && !canApproveTasks()) {
    actions.push(`<span class="status-pill">等待舰队长处理</span>`);
  }
  if (task.status === "draft" && !canSubmitTask(task)) {
    actions.push(`<span class="status-pill">仅发起部门可提交</span>`);
  }
  return actions.join("") || `<span class="status-pill">流程结束</span>`;
}

function renderApprovals() {
  if (!canApproveTasks()) {
    qs("#approvalCount").textContent = "0";
    qs("#approvalList").innerHTML = `<div class="empty-state">当前身份无舰队长审批权限</div>`;
    qs("#approvalPagination").innerHTML = "";
    return;
  }
  const approvals = state.tasks.filter((task) => task.status === "submitted");
  const pageData = getPageItems(approvals, approvalPage, compactPageSize);
  approvalPage = pageData.page;
  qs("#approvalCount").textContent = approvals.length;
  qs("#approvalList").innerHTML = pageData.items.length
    ? pageData.items.map(renderTaskCard).join("")
    : `<div class="empty-state">暂无待舰队长审批的任务</div>`;
  qs("#approvalPagination").innerHTML = paginationMarkup(
    approvalPage,
    pageData.pageCount,
    pageData.total,
    "个审批",
    "approval",
  );
}

function renderExchange() {
  if (!getExchangeCategories().includes(exchangeFilter)) {
    exchangeFilter = "全部";
    exchangePage = 1;
  }
  renderExchangeCategories();
  renderExchangeBalance();
  renderExchangeItems();
  renderExchangePagination();
  renderExchangeHistory();
  qs(".exchange-history-panel").hidden = getCurrentRole().isGuest;
}

function renderRewardCategoryOptions() {
  const select = qs('#rewardForm select[name="category"]');
  if (!select) return;
  const previousValue = select.value;
  fillSelect(select, getRewardFormCategories());
  addCustomOption(select);
  if ([...select.options].some((option) => option.value === previousValue)) {
    select.value = previousValue;
  }
  syncCustomRewardFields();
}

function renderExchangeCategories() {
  qs("#exchangeCategoryTabs").innerHTML = getExchangeCategories()
    .map(
      (category) =>
        `<button class="segment ${category === exchangeFilter ? "active" : ""}" data-exchange-category="${category}" type="button">${category}</button>`,
    )
    .join("");
}

function renderExchangeBalance() {
  const member = getCurrentMember();
  const role = getCurrentRole();
  qs("#exchangeBalance").innerHTML = member
    ? `<strong>${member.name}</strong><span>${member.dkp} DKP 可用</span>`
    : role.isGuest
      ? `<strong>游客端</strong><span>仅查看兑换表</span>`
      : `<strong>${role.label}</strong><span>切换到部门部长身份后兑换</span>`;
}

function renderExchangeItems() {
  const member = getCurrentMember();
  const filteredItems = getExchangeItems().filter((item) => exchangeFilter === "全部" || item.category === exchangeFilter);
  const pageCount = Math.max(1, Math.ceil(filteredItems.length / exchangePageSize));
  exchangePage = Math.min(exchangePage, pageCount);
  const start = (exchangePage - 1) * exchangePageSize;
  const items = filteredItems.slice(start, start + exchangePageSize);
  qs("#exchangeGrid").innerHTML = items
    .map((item) => {
      const cost = getExchangeCost(item);
      const stock = Number(state.inventoryStock[item.id] || 0);
      const soldOut = stock <= 0;
      const isGuest = getCurrentRole().isGuest;
      const canRedeem = member && member.dkp >= cost && !soldOut && !isGuest;
      const buttonLabel = soldOut ? "售罄" : isGuest ? "游客仅查看" : member ? (canRedeem ? "兑换" : "DKP 不足") : "选择部长身份";
      return `<article class="exchange-card ${soldOut ? "sold-out" : ""}">
        <div class="exchange-image-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          ${soldOut ? `<span class="sold-out-badge">售罄</span>` : ""}
        </div>
        <div class="exchange-card-body">
          <header>
            <h4>${item.name}</h4>
            <span class="status-pill">${item.category}</span>
          </header>
          <div class="exchange-cost"><strong>${cost}</strong><span>DKP</span></div>
          <p class="stock-hint">库存：${stock}</p>
          <button class="primary-action" data-redeem-item="${item.id}" type="button" ${canRedeem ? "" : "disabled"}>${buttonLabel}</button>
        </div>
      </article>`;
    })
    .join("");
}

function renderExchangePagination() {
  const total = getExchangeItems().filter((item) => exchangeFilter === "全部" || item.category === exchangeFilter).length;
  const pageCount = Math.max(1, Math.ceil(total / exchangePageSize));
  qs("#exchangePagination").innerHTML =
    pageCount <= 1
      ? `<span class="count-pill">共 ${total} 个物品</span>`
      : `<button class="secondary-action" data-exchange-page="prev" type="button" ${exchangePage === 1 ? "disabled" : ""}>上一页</button>
        <span class="count-pill">第 ${exchangePage} / ${pageCount} 页 · 共 ${total} 个物品</span>
        <button class="secondary-action" data-exchange-page="next" type="button" ${exchangePage === pageCount ? "disabled" : ""}>下一页</button>`;
}

function renderExchangeManager() {
  const canManage = canManageExchangeItems();
  qs("#exchangeManageView").hidden = !canManage;
  if (!canManage) return;
  renderRewardCategoryOptions();

  const items = getExchangeItems();
  qs("#rewardManageCount").textContent = `${items.length} 个物品`;
  qs("#rewardManageList").innerHTML = items
    .map((item) => {
      const cost = getExchangeCost(item);
      const isCustom = Boolean(item.custom);
      return `<article class="reward-manage-item">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <div>
          <h4>${item.name}</h4>
          <p>${item.category}${isCustom ? " · 后勤新增" : " · 默认物品"}</p>
        </div>
        <label>兑换价格<input data-price-input="${item.id}" type="number" min="0" step="1" value="${cost}" /></label>
        <div class="reward-manage-actions">
          <button class="secondary-action" data-save-price="${item.id}" type="button">保存价格</button>
          ${
            `<button class="secondary-action danger-action" data-delete-reward="${item.id}" type="button">删除</button>`
          }
        </div>
      </article>`;
    })
    .join("");
}

function renderExchangeHistory() {
  const records = state.redemptions.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
  qs("#exchangeHistoryCount").textContent = state.redemptions.length;
  qs("#exchangeHistory").innerHTML = records.length
    ? records
        .map(
          (record) => `<article class="activity-item">
            <header><h4>${record.itemName}</h4><span class="delta-pill negative">-${record.cost}</span></header>
            <p>${record.memberName} · ${record.category} · ${renderRecordTime(record.date)}</p>
          </article>`,
        )
        .join("")
    : `<div class="empty-state">暂无兑换记录</div>`;
}

function fillInventoryItemSelect() {
  const select = qs('#inventoryForm select[name="itemId"]');
  if (!select) return;
  const previousValue = select.value;
  select.innerHTML = "";
  getExchangeItems().forEach((item) => select.append(new Option(`${item.name}（${item.category}）`, item.id)));
  if ([...select.options].some((option) => option.value === previousValue)) select.value = previousValue;
}

function canOperateInventory() {
  return getCurrentRole().department === "后勤部";
}

function canViewInventoryLogs() {
  const role = getCurrentRole();
  return role.isCommander || role.department === "后勤部";
}

function getInventoryRows() {
  return getExchangeItems().map((item) => ({
    ...item,
    quantity: Number(state.inventoryStock[item.id] || 0),
  }));
}

function renderInventory() {
  fillInventoryItemSelect();
  const rows = getInventoryRows();
  const maxQuantity = Math.max(...rows.map((item) => item.quantity), 1);
  qs("#inventoryCount").textContent = `${rows.length} 个物品`;
  qs("#inventoryBars").innerHTML = rows
    .map((item) => {
      const width = Math.max(4, Math.round((item.quantity / maxQuantity) * 100));
      return `<article class="inventory-item">
        <div>
          <strong>${item.name}</strong>
          <span>${item.category}</span>
        </div>
        <div class="inventory-bar-track"><span style="--stock-width:${width}%"></span></div>
        <em>${item.quantity}</em>
      </article>`;
    })
    .join("");
  qs("#inventoryFormPanel").hidden = !canOperateInventory();
  qs("#inventoryLogPanel").hidden = !canViewInventoryLogs();
  qsa(".inventory-export-only").forEach((node) => {
    node.hidden = !(getCurrentRole().isCommander || canOperateInventory());
  });
  if (canViewInventoryLogs()) renderInventoryLogs();
}

function renderInventoryLogs() {
  const logs = state.inventoryLogs.slice().sort((a, b) => b.date.localeCompare(a.date));
  const pageData = getPageItems(logs, inventoryLogPage, compactPageSize);
  inventoryLogPage = pageData.page;
  qs("#inventoryLogCount").textContent = `${logs.length} 条`;
  qs("#inventoryLogList").innerHTML = pageData.items.length
    ? pageData.items
        .map((log) => {
          const tone = log.type === "in" ? "positive" : "negative";
          const sign = log.type === "in" ? "+" : "-";
          return `<article class="activity-item">
            <header><h4>${log.itemName}</h4><span class="delta-pill ${tone}">${sign}${log.quantity}</span></header>
            <p>${log.type === "in" ? "入库" : "出库"} · ${log.target} · ${renderRecordTime(log.date)} · 操作：${log.operator}</p>
            <p>库存：${log.before} → ${log.after}${log.note ? ` · ${log.note}` : ""}</p>
          </article>`;
        })
        .join("")
    : `<div class="empty-state">暂无库存流水</div>`;
  qs("#inventoryLogPagination").innerHTML = paginationMarkup(
    inventoryLogPage,
    pageData.pageCount,
    pageData.total,
    "条流水",
    "inventory-log",
  );
}

function renderRules() {
  const role = getCurrentRole();
  const pageData = getPageItems(state.rules, rulesPage, compactPageSize);
  rulesPage = pageData.page;
  const cards = pageData.items
    .map((rule) => {
      const tone = rule.delta >= 0 ? "positive" : "negative";
      return `<article class="rule-card">
        <header><h4>${rule.title}</h4><span class="delta-pill ${tone}">${rule.delta > 0 ? "+" : ""}${rule.delta}</span></header>
        <p><strong>${rule.scope}</strong> · ${rule.note}</p>
        ${
          role.isCommander
            ? `<div class="rule-edit-grid">
              <label>规则名称<input data-rule-field="title" data-rule-id="${rule.id}" value="${escapeAttribute(rule.title)}" /></label>
              <label>DKP<input data-rule-field="delta" data-rule-id="${rule.id}" type="number" value="${rule.delta}" /></label>
              <label>范围<input data-rule-field="scope" data-rule-id="${rule.id}" value="${escapeAttribute(rule.scope)}" /></label>
              <label class="wide">说明<input data-rule-field="note" data-rule-id="${rule.id}" value="${escapeAttribute(rule.note)}" /></label>
            </div>
            <div class="rule-edit-actions">
              <button class="secondary-action" data-save-rule="${rule.id}" type="button">保存规则</button>
              <button class="secondary-action" data-delete-rule="${rule.id}" type="button">删除规则</button>
            </div>`
            : ""
        }
      </article>`;
    })
    .join("");
  qs("#rulesGrid").innerHTML = cards || `<div class="empty-state">暂无规则</div>`;
  qs("#rulesPagination").innerHTML = paginationMarkup(rulesPage, pageData.pageCount, pageData.total, "条规则", "rules");
  qs("#approvalRules").innerHTML = state.rules
    .map((rule) => {
      const tone = rule.delta >= 0 ? "positive" : "negative";
      return `<article class="rule-card">
        <header><h4>${rule.title}</h4><span class="delta-pill ${tone}">${rule.delta > 0 ? "+" : ""}${rule.delta}</span></header>
        <p><strong>${rule.scope}</strong> · ${rule.note}</p>
      </article>`;
    })
    .join("");
}

function renderRuleEditor() {
  qs("#rulesEditorPanel").hidden = !getCurrentRole().isCommander;
}

function getVisibleAttendanceLogs() {
  const role = getCurrentRole();
  if (!role.department || role.isCommander || role.isGuest) return [];
  return state.attendanceLogs
    .filter((log) => log.department === role.department)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
}

function resetExchangeNotice() {
  clearInterval(exchangeNoticeCountdownTimer);
  exchangeNoticeCountdownTimer = null;
  const scrollBox = qs("#exchangeNoticeScroll");
  const acceptButton = qs("#exchangeNoticeAccept");
  const status = qs("#exchangeNoticeStatus");
  if (!scrollBox || !acceptButton || !status) return;
  scrollBox.scrollTop = 0;
  acceptButton.disabled = true;
  status.textContent = "请先向下滚动浏览完整内容";
}

function startExchangeNoticeCountdown() {
  const acceptButton = qs("#exchangeNoticeAccept");
  const status = qs("#exchangeNoticeStatus");
  if (!acceptButton || !status || exchangeNoticeCountdownTimer || !acceptButton.disabled) return;
  let remaining = 5;
  status.textContent = `已浏览到底部，请等待 ${remaining} 秒`;
  exchangeNoticeCountdownTimer = setInterval(() => {
    remaining -= 1;
    if (remaining > 0) {
      status.textContent = `已浏览到底部，请等待 ${remaining} 秒`;
      return;
    }
    clearInterval(exchangeNoticeCountdownTimer);
    exchangeNoticeCountdownTimer = null;
    status.textContent = "可以确认进入兑换界面";
    acceptButton.disabled = false;
  }, 1000);
}

function handleExchangeNoticeScroll() {
  const scrollBox = qs("#exchangeNoticeScroll");
  if (!scrollBox) return;
  const reachedBottom = scrollBox.scrollTop + scrollBox.clientHeight >= scrollBox.scrollHeight - 4;
  if (reachedBottom) startExchangeNoticeCountdown();
}

function maybeShowExchangeNotice() {
  const dialog = qs("#exchangeNoticeModal");
  if (!dialog || exchangeNoticeAccepted || dialog.open) return;
  resetExchangeNotice();
  dialog.showModal();
  qs("#exchangeNoticeScroll")?.focus();
}

function setView(view) {
  if (getCurrentRole().isGuest && !guestViews.has(view)) view = "exchange";
  if (view === "attendance" && !canUseAttendance()) view = "dashboard";
  if (view === "approvals" && !canApproveTasks()) view = "dashboard";
  if (view === "exchangeManage" && !canManageExchangeItems()) view = "exchange";
  activeView = view;
  const titleMap = {
    dashboard: "总览",
    members: "成员积分",
    attendance: "考勤",
    tasks: "任务",
    approvals: "舰队长审批",
    exchange: "DKP 兑换",
    inventory: "库存管理",
    exchangeManage: "兑换物品管理",
    rules: "奖惩规则",
  };
  qs("#viewTitle").textContent = titleMap[view];
  qsa(".view").forEach((node) => node.classList.remove("active"));
  qs(`#${view}View`).classList.add("active");
  qsa(".nav-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === view));
  if (view === "exchange") maybeShowExchangeNotice();
}

function changeTaskStatus(taskId, status) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task) return;
  if (status === "submitted" && !canSubmitTask(task)) return;
  if (["approved", "rejected", "done"].includes(status) && !canApproveTasks()) return;
  if (status === "done" && !settleTaskDkp(task)) return;
  task.status = status;
  saveState();
  render();
}

function settleTaskDkp(task) {
  const points = Number(task.points);
  if (!Number.isFinite(points) || points <= 0) {
    showToast("任务 DKP 必须大于 0");
    return false;
  }

  const payer = state.members.find((member) => member.department === task.fromDepartment);
  const recipient = state.members.find((member) => member.department === task.toDepartment);
  const recipientIsCommand = isCommandTaskParty(task.toDepartment);
  if (!recipient && !recipientIsCommand) return false;

  if (!task.commandFunded) {
    if (!payer) return false;
    if (payer.dkp < points) {
      showToast(`${payer.name} DKP 不足，无法完成转账`);
      return false;
    }
    payer.dkp -= points;
    state.logs.unshift({
      id: makeId("l"),
      memberId: payer.id,
      department: payer.department,
      title: `${task.title} 任务支出`,
      delta: -points,
      operator: getCurrentRole().label,
      date: nowIso(),
    });
  }

  if (recipient) {
    recipient.dkp += points;
    state.logs.unshift({
      id: makeId("l"),
      memberId: recipient.id,
      department: recipient.department,
      title: task.commandFunded ? `${task.title} 指挥层任务奖励` : `${task.title} 任务收入`,
      delta: points,
      operator: getCurrentRole().label,
      date: nowIso(),
    });
  }
  return true;
}

function adjustMemberDkp(memberId, delta) {
  if (!canApproveTasks()) return;
  const member = state.members.find((item) => item.id === memberId);
  if (!member) return;
  applyDkpChange(member, Number(delta), Number(delta) > 0 ? "手动奖励" : "手动扣分", getCurrentRole().label);
}

function applyDkpChange(member, delta, reason, operator) {
  member.dkp += Number(delta);
  state.logs.unshift({
    id: makeId("l"),
    memberId: member.id,
    department: member.department,
    title: reason,
    delta: Number(delta),
    operator,
    date: nowIso(),
  });
  saveState();
  render();
}

function uploadDepartmentDkp(formData) {
  const role = getCurrentRole();
  const department = role.isCommander ? formData.department : role.department;
  const member = state.members.find((item) => item.department === department);
  const delta = Number(formData.delta);
  if (!member || !Number.isFinite(delta) || delta === 0) return;
  applyDkpChange(member, delta, formData.reason.trim(), role.label);
}

function recordPersonnelDkp(formData) {
  const role = getCurrentRole();
  if (role.isCommander) return;
  const department = role.department;
  const gameId = formData.gameId.trim();
  const delta = Number(formData.delta);
  if (!department || !gameId || !Number.isFinite(delta) || delta === 0) return;
  let personnel = state.personnel.find(
    (item) => item.department === department && item.gameId.toLowerCase() === gameId.toLowerCase(),
  );
  if (!personnel) {
    personnel = {
      id: makeId("p"),
      gameId,
      department,
      note: "",
      dkp: 0,
      active: true,
      createdBy: role.label,
      createdAt: nowIso(),
    };
    state.personnel.push(personnel);
  }
  if (!canManagePersonnelDepartment(personnel.department)) return;
  personnel.active = true;
  applyPersonnelDkpChange(personnel, delta, formData.reason.trim(), role.label);
}

function recordAttendance(formData) {
  const role = getCurrentRole();
  if (!canUseAttendance()) return;
  const gameId = formData.gameId.trim();
  const delta = Number(formData.delta);
  if (!gameId || !Number.isFinite(delta) || delta === 0) return;
  let personnel = state.personnel.find(
    (item) => item.department === role.department && item.gameId.toLowerCase() === gameId.toLowerCase(),
  );
  if (!personnel) {
    personnel = {
      id: makeId("p"),
      gameId,
      department: role.department,
      note: "",
      dkp: 0,
      active: true,
      createdBy: role.label,
      createdAt: nowIso(),
    };
    state.personnel.push(personnel);
  }
  personnel.active = true;
  const note = formData.note.trim();
  const reason = `考勤：${formData.activityType} · ${formData.status}${note ? ` · ${note}` : ""}`;
  personnel.dkp += delta;
  const departmentAccount = state.members.find((member) => member.department === personnel.department);
  if (departmentAccount) departmentAccount.dkp += delta;
  const date = nowIso();
  state.attendanceLogs.unshift({
    id: makeId("al"),
    personnelId: personnel.id,
    gameId: personnel.gameId,
    department: personnel.department,
    activityType: formData.activityType,
    status: formData.status,
    delta,
    note,
    operator: role.label,
    attendanceDate: formData.date,
    date,
  });
  state.personnelLogs.unshift({
    id: makeId("pl"),
    personnelId: personnel.id,
    gameId: personnel.gameId,
    department: personnel.department,
    title: reason,
    delta,
    operator: role.label,
    departmentTotal: departmentAccount?.dkp ?? 0,
    date,
  });
  state.logs.unshift({
    id: makeId("l"),
    personnelId: personnel.id,
    department: personnel.department,
    title: `${personnel.gameId} · ${reason}`,
    delta,
    operator: role.label,
    date,
  });
  saveState();
  render();
  showToast(`${personnel.gameId} 考勤已登记 ${delta > 0 ? "+" : ""}${delta} DKP`);
}

function applyPersonnelDkpChange(personnel, delta, reason, operator) {
  personnel.dkp += delta;
  const departmentAccount = state.members.find((member) => member.department === personnel.department);
  if (departmentAccount) departmentAccount.dkp += delta;
  const record = {
    id: makeId("pl"),
    personnelId: personnel.id,
    gameId: personnel.gameId,
    department: personnel.department,
    title: reason,
    delta,
    operator,
    departmentTotal: departmentAccount?.dkp ?? 0,
    date: nowIso(),
  };
  state.personnelLogs.unshift(record);
  state.logs.unshift({
    id: makeId("l"),
    personnelId: personnel.id,
    department: personnel.department,
    title: `${personnel.gameId} · ${record.title}`,
    delta,
    operator,
    date: nowIso(),
  });
  saveState();
  render();
  showToast(`${personnel.gameId} 已记账 ${delta > 0 ? "+" : ""}${delta} DKP，${personnel.department} 总账已同步`);
}

function addPersonnel(formData) {
  const role = getCurrentRole();
  if (role.isCommander) return;
  const department = role.department;
  if (!department || !canManagePersonnelDepartment(department)) return;
  const gameId = formData.gameId.trim();
  if (!gameId) return;
  const existing = state.personnel.find(
    (item) => item.department === department && item.gameId.toLowerCase() === gameId.toLowerCase(),
  );
  if (existing) {
    const oldNote = existing.note || "";
    const oldDkp = Number(existing.dkp || 0);
    existing.note = formData.note.trim();
    existing.dkp = Number(formData.dkp) || existing.dkp;
    existing.active = true;
    state.personnelLogs.unshift({
      id: makeId("pl"),
      personnelId: existing.id,
      gameId: existing.gameId,
      department: existing.department,
      title: `人员信息修改：备注 ${oldNote || "无"} → ${existing.note || "无"}，DKP ${oldDkp} → ${existing.dkp}`,
      delta: 0,
      operator: role.label,
      departmentTotal: state.members.find((member) => member.department === existing.department)?.dkp ?? 0,
      date: nowIso(),
    });
    saveState();
    render();
    showToast(`${gameId} 信息已更新`);
    return;
  }
  const personnel = {
    id: makeId("p"),
    gameId,
    department,
    note: formData.note.trim(),
    dkp: Number(formData.dkp) || 0,
    active: true,
    createdBy: role.label,
    createdAt: nowIso(),
  };
  state.personnel.push(personnel);
  state.personnelLogs.unshift({
    id: makeId("pl"),
    personnelId: personnel.id,
    gameId: personnel.gameId,
    department: personnel.department,
    title: `人员登记：初始 DKP ${personnel.dkp}${personnel.note ? `，备注 ${personnel.note}` : ""}`,
    delta: 0,
    operator: role.label,
    departmentTotal: state.members.find((member) => member.department === personnel.department)?.dkp ?? 0,
    date: nowIso(),
  });
  saveState();
  render();
  showToast(`${gameId} 已登记到 ${department}`);
}

function togglePersonnel(personnelId) {
  if (getCurrentRole().isCommander) return;
  const personnel = state.personnel.find((item) => item.id === personnelId);
  if (!personnel || !canManagePersonnelDepartment(personnel.department)) return;
  personnel.active = !personnel.active;
  saveState();
  render();
}

function editPersonnelNote(personnelId) {
  const personnel = state.personnel.find((item) => item.id === personnelId);
  if (!personnel || getCurrentRole().isCommander || !canManagePersonnelDepartment(personnel.department)) return;
  const note = prompt(`修改 ${personnel.gameId} 的备注`, personnel.note || "");
  if (note === null) return;
  const oldNote = personnel.note || "";
  personnel.note = note.trim();
  state.personnelLogs.unshift({
    id: makeId("pl"),
    personnelId: personnel.id,
    gameId: personnel.gameId,
    department: personnel.department,
    title: `备注修改：${oldNote || "无"} → ${personnel.note || "无"}`,
    delta: 0,
    operator: getCurrentRole().label,
    departmentTotal: state.members.find((member) => member.department === personnel.department)?.dkp ?? 0,
    date: nowIso(),
  });
  saveState();
  render();
  showToast(`${personnel.gameId} 备注已更新`);
}

function focusPersonnelDetails(personnelId) {
  const personnel = state.personnel.find((item) => item.id === personnelId);
  if (!personnel) return;
  const role = getCurrentRole();
  if (role.isCommander) {
    qs("#memberDepartmentFilter").value = personnel.department;
  }
  qs("#memberSearch").value = personnel.gameId;
  memberPage = 1;
  personnelLogPage = 1;
  renderMembers();
  showToast(`已筛选 ${personnel.gameId} 的记账明细`);
}

function getFilteredPersonnel() {
  const department = getVisiblePersonnelDepartment();
  const keyword = qs("#memberSearch").value.trim().toLowerCase();
  return state.personnel
    .filter((member) => department === "all" || member.department === department)
    .filter((member) => `${member.gameId} ${member.note || ""}`.toLowerCase().includes(keyword))
    .sort((a, b) => b.dkp - a.dkp);
}

function exportPersonnelExcel() {
  const rows = getFilteredPersonnel();
  if (!rows.length) {
    showToast("当前筛选下没有可导出的人员");
    return;
  }
  const department = getVisiblePersonnelDepartment();
  const date = todayIso();
  const tableRows = rows
    .map(
      (member, index) => `<tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(member.gameId)}</td>
        <td>${escapeHtml(member.department)}</td>
        <td>${Number(member.dkp)}</td>
        <td>${member.active ? "服役中" : "停用"}</td>
        <td>${escapeHtml(member.note || "")}</td>
        <td>${escapeHtml(member.createdBy || "")}</td>
        <td>${escapeHtml(member.createdAt || "")}</td>
      </tr>`,
    )
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8" /></head><body>
    <table border="1">
      <thead><tr><th>序号</th><th>游戏 ID</th><th>部门</th><th>个人 DKP</th><th>状态</th><th>备注</th><th>登记人</th><th>登记日期</th></tr></thead>
      <tbody>${tableRows}</tbody>
    </table>
  </body></html>`;
  const blob = new Blob(["\ufeff", html], { type: "application/vnd.ms-excel;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `人员名单_${department === "all" ? "全部部门" : department}_${date}.xls`;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("人员名单已导出");
}

function getFilteredPersonnelLogs() {
  const department = getVisiblePersonnelDepartment();
  const keyword = qs("#memberSearch").value.trim().toLowerCase();
  return state.personnelLogs
    .filter((log) => department === "all" || log.department === department)
    .filter((log) => `${log.gameId} ${log.title}`.toLowerCase().includes(keyword))
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
}

function exportPersonnelLogExcel() {
  const rows = getFilteredPersonnelLogs();
  if (!rows.length) {
    showToast("当前筛选下没有可导出的记账明细");
    return;
  }
  const department = getVisiblePersonnelDepartment();
  const date = todayIso();
  const tableRows = rows
    .map(
      (log, index) => `<tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(log.gameId)}</td>
        <td>${escapeHtml(log.department)}</td>
        <td>${Number(log.delta)}</td>
        <td>${escapeHtml(log.title)}</td>
        <td>${escapeHtml(log.operator || "")}</td>
        <td>${escapeHtml(log.date || "")}</td>
        <td>${Number(log.departmentTotal || 0)}</td>
      </tr>`,
    )
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8" /></head><body>
    <table border="1">
      <thead><tr><th>序号</th><th>游戏 ID</th><th>部门</th><th>DKP 变化</th><th>原因</th><th>操作人</th><th>日期</th><th>部门总账</th></tr></thead>
      <tbody>${tableRows}</tbody>
    </table>
  </body></html>`;
  const blob = new Blob(["\ufeff", html], { type: "application/vnd.ms-excel;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `部门记账明细_${department === "all" ? "全部部门" : department}_${date}.xls`;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("部门记账明细已导出");
}

function exportInventoryExcel() {
  if (!(getCurrentRole().isCommander || canOperateInventory())) return;
  const rows = getInventoryRows();
  const tableRows = rows
    .map(
      (item, index) => `<tr><td>${index + 1}</td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.category)}</td><td>${item.quantity}</td></tr>`,
    )
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8" /></head><body><table border="1">
    <thead><tr><th>序号</th><th>物品</th><th>分类</th><th>实时库存</th></tr></thead><tbody>${tableRows}</tbody>
  </table></body></html>`;
  const blob = new Blob(["\ufeff", html], { type: "application/vnd.ms-excel;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `实时库存_${todayIso()}.xls`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function exportInventoryLogExcel() {
  if (!canViewInventoryLogs()) return;
  const tableRows = state.inventoryLogs
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(
      (log, index) => `<tr>
        <td>${index + 1}</td><td>${log.type === "in" ? "入库" : "出库"}</td><td>${escapeHtml(log.itemName)}</td>
        <td>${escapeHtml(log.category)}</td><td>${log.quantity}</td><td>${log.before}</td><td>${log.after}</td>
        <td>${escapeHtml(log.target)}</td><td>${escapeHtml(log.note || "")}</td><td>${escapeHtml(log.operator)}</td><td>${escapeHtml(log.date)}</td>
      </tr>`,
    )
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8" /></head><body><table border="1">
    <thead><tr><th>序号</th><th>类型</th><th>物品</th><th>分类</th><th>数量</th><th>操作前库存</th><th>操作后库存</th><th>来源/去向</th><th>备注</th><th>操作人</th><th>时间</th></tr></thead><tbody>${tableRows}</tbody>
  </table></body></html>`;
  const blob = new Blob(["\ufeff", html], { type: "application/vnd.ms-excel;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `库存流水_${todayIso()}.xls`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function submitInventoryRecord(formData) {
  if (!canOperateInventory()) return;
  const item = getExchangeItems().find((exchangeItem) => exchangeItem.id === formData.itemId);
  const quantity = Number(formData.quantity);
  if (!item || !Number.isFinite(quantity) || quantity <= 0) return;
  const ok = applyInventoryChange(
    item,
    quantity,
    formData.type,
    formData.target.trim(),
    formData.note.trim(),
    getCurrentRole().label,
  );
  if (!ok) {
    showToast(`${item.name} 库存不足`);
    return;
  }
  saveState();
  render();
  showToast(`${item.name} ${formData.type === "in" ? "入库" : "出库"} ${quantity}，库存已更新`);
}

function applyInventoryChange(item, quantity, type, target, note, operator) {
  const before = Number(state.inventoryStock[item.id] || 0);
  const after = type === "in" ? before + quantity : before - quantity;
  if (after < 0) return false;
  state.inventoryStock[item.id] = after;
  state.inventoryLogs.unshift({
    id: makeId("il"),
    type,
    itemId: item.id,
    itemName: item.name,
    category: item.category,
    quantity,
    before,
    after,
    target,
    note,
    operator,
    date: nowIso(),
  });
  return true;
}

function addRule(formData) {
  if (!getCurrentRole().isCommander) return;
  state.rules.unshift({
    id: makeId("rule"),
    title: formData.title.trim(),
    delta: Number(formData.delta),
    scope: formData.scope.trim(),
    note: formData.note.trim(),
  });
  saveState();
  render();
}

function saveRule(ruleId) {
  if (!getCurrentRole().isCommander) return;
  const rule = state.rules.find((item) => item.id === ruleId);
  if (!rule) return;
  qsa(`[data-rule-id="${ruleId}"]`).forEach((input) => {
    rule[input.dataset.ruleField] = input.dataset.ruleField === "delta" ? Number(input.value) : input.value.trim();
  });
  saveState();
  render();
}

function deleteRule(ruleId) {
  if (!getCurrentRole().isCommander) return;
  state.rules = state.rules.filter((rule) => rule.id !== ruleId);
  saveState();
  render();
}

function markNotificationRead(noticeId) {
  const role = getCurrentRole();
  if (role.department !== "后勤部") return;
  const notice = state.notifications.find((item) => item.id === noticeId);
  if (!notice) return;
  notice.status = "read";
  notice.handledBy = role.label;
  notice.handledAt = todayIso();
  saveState();
  render();
  showToast("后勤消息已标记处理");
}

function saveExchangePrice(itemId) {
  if (!canEditExchangePrices()) return;
  const input = qs(`[data-price-input="${itemId}"]`);
  const value = Number(input?.value);
  const item = getExchangeItems().find((exchangeItem) => exchangeItem.id === itemId);
  if (!item || !Number.isFinite(value) || value < 0) return;
  state.exchangePrices[itemId] = value;
  saveState();
  renderExchange();
  renderExchangeManager();
  showToast(`${item.name} 兑换价格已更新为 ${value} DKP`);
}

function changeExchangePage(direction) {
  const total = getExchangeItems().filter((item) => exchangeFilter === "全部" || item.category === exchangeFilter).length;
  const pageCount = Math.max(1, Math.ceil(total / exchangePageSize));
  if (direction === "prev") exchangePage = Math.max(1, exchangePage - 1);
  if (direction === "next") exchangePage = Math.min(pageCount, exchangePage + 1);
  renderExchange();
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", reject);
    reader.readAsDataURL(file);
  });
}

async function addExchangeItem(form) {
  if (!canManageExchangeItems()) return;
  const data = new FormData(form);
  const file = data.get("imageFile");
  const imageUrl = data.get("imageUrl").trim();
  const cost = Number(data.get("cost"));
  const category = data.get("category") === "__custom__" ? data.get("customCategory").trim() : data.get("category");
  if (!Number.isFinite(cost) || cost < 0) return;
  if (!category) return;

  let image = imageUrl || placeholderRewardImage;
  if (file && file.size > 0) {
    if (file.size > maxRewardImageSize) {
      showToast("图片太大，请选择 1.5MB 以内的图片");
      return;
    }
    image = await readFileAsDataUrl(file);
  }

  const item = {
    id: makeId("reward"),
    name: data.get("name").trim(),
    category,
    cost,
    image,
    custom: true,
    createdBy: getCurrentRole().label,
    createdAt: nowIso(),
  };
  state.customExchangeItems.unshift(item);
  state.exchangePrices[item.id] = cost;
  saveState();
  form.reset();
  syncCustomRewardFields();
  exchangeFilter = "全部";
  exchangePage = 1;
  setView("exchangeManage");
  render();
  showToast(`${item.name} 已添加到兑换列表`);
}

function deleteExchangeItem(itemId) {
  if (!canManageExchangeItems()) return;
  const item = getExchangeItems().find((exchangeItem) => exchangeItem.id === itemId);
  if (!item) return;
  if (item.custom) {
    state.customExchangeItems = state.customExchangeItems.filter((exchangeItem) => exchangeItem.id !== itemId);
  } else if (!state.hiddenExchangeItems.includes(itemId)) {
    state.hiddenExchangeItems.push(itemId);
  }
  delete state.exchangePrices[itemId];
  saveState();
  render();
  showToast(`${item.name} 已从兑换列表移除`);
}

function restoreDefaultExchangeItems() {
  if (!canManageExchangeItems()) return;
  state.hiddenExchangeItems = [];
  saveState();
  render();
  showToast("默认兑换物品已恢复");
}

function redeemItem(itemId) {
  const member = getCurrentMember();
  const item = getExchangeItems().find((exchangeItem) => exchangeItem.id === itemId);
  if (!member || !item) return;
  const cost = getExchangeCost(item);
  if (Number(state.inventoryStock[item.id] || 0) <= 0) {
    showToast(`${item.name} 已售罄`);
    return;
  }
  if (member.dkp < cost) return;
  const inventoryOk = applyInventoryChange(
    item,
    1,
    "out",
    member.name,
    `DKP 兑换出库，消耗 ${cost} DKP`,
    member.name,
  );
  if (!inventoryOk) {
    showToast(`${item.name} 库存不足`);
    return;
  }
  member.dkp -= cost;
  state.redemptions.unshift({
    id: makeId("r"),
    itemId: item.id,
    itemName: item.name,
    category: item.category,
    cost,
    memberId: member.id,
    memberName: member.name,
    department: member.department,
    date: nowIso(),
  });
  if (member.department !== "后勤部") {
    state.notifications.unshift({
      id: makeId("n"),
      toDepartment: "后勤部",
      fromDepartment: member.department,
      requester: member.name,
      title: "兑换出库请求",
      message: `${member.name} 申请兑换 ${item.name}，分类：${item.category}，消耗 ${cost} DKP。`,
      itemName: item.name,
      cost,
      status: "unread",
      date: nowIso(),
    });
  }
  state.logs.unshift({
    id: makeId("l"),
    memberId: member.id,
    department: member.department,
    title: `兑换：${item.name}`,
    delta: -cost,
    operator: member.name,
    date: nowIso(),
  });
  saveState();
  render();
  showToast(member.department === "后勤部" ? `已兑换 ${item.name}` : `已兑换 ${item.name}，后勤部已收到出库消息`);
}

function syncCustomTaskFields() {
  const taskTypeSelect = qs('#taskForm select[name="taskType"]');
  const fixedActivitySelect = qs('#taskForm select[name="fixedActivity"]');
  const customTaskType = qs('[data-custom-field="taskType"]');
  const customFixedActivity = qs('[data-custom-field="fixedActivity"]');
  customTaskType.classList.toggle("active", taskTypeSelect.value === "__custom__");
  customFixedActivity.classList.toggle("active", fixedActivitySelect.value === "__custom__");
  qs('#taskForm input[name="customTaskType"]').required = taskTypeSelect.value === "__custom__";
  qs('#taskForm input[name="customFixedActivity"]').required = fixedActivitySelect.value === "__custom__";
}

function syncCustomRewardFields() {
  const categorySelect = qs('#rewardForm select[name="category"]');
  const customCategory = qs('[data-custom-field="rewardCategory"]');
  customCategory.classList.toggle("active", categorySelect.value === "__custom__");
  qs('#rewardForm input[name="customCategory"]').required = categorySelect.value === "__custom__";
}

function resolveTaskFormData(data) {
  const taskType = data.taskType === "__custom__" ? data.customTaskType.trim() : data.taskType;
  const fixedActivity = data.fixedActivity === "__custom__" ? data.customFixedActivity.trim() : data.fixedActivity;
  return {
    title: data.title,
    fromDepartment: data.fromDepartment,
    toDepartment: data.toDepartment,
    taskType,
    fixedActivity,
    points: Number(data.points),
    deadline: data.deadline,
    description: data.description,
  };
}

function syncRolePermissions() {
  const role = getCurrentRole();
  qsa(".nav-tab").forEach((node) => {
    node.hidden = false;
  });
  qsa(".commander-only").forEach((node) => {
    node.hidden = !role.isCommander;
  });
  qsa(".logistics-only").forEach((node) => {
    node.hidden = role.department !== "后勤部";
  });
  qsa(".minister-only").forEach((node) => {
    node.hidden = !canUseAttendance();
  });
  if (role.isGuest) {
    qsa(".nav-tab").forEach((node) => {
      node.hidden = !guestViews.has(node.dataset.view);
    });
    qs("#openTaskModal").hidden = true;
    qs("#seedDataBtn").hidden = true;
    if (!guestViews.has(activeView)) {
      setView("exchange");
      return;
    }
  } else {
    qs("#openTaskModal").hidden = false;
    qs("#seedDataBtn").hidden = false;
  }
  if (activeView === "approvals" && !role.isCommander) {
    setView("dashboard");
    return;
  }
  if (activeView === "exchangeManage" && role.department !== "后勤部") {
    setView("exchange");
    return;
  }
  if (activeView === "attendance" && !canUseAttendance()) {
    setView("dashboard");
    return;
  }

  const fromDepartmentSelect = qs('#taskForm select[name="fromDepartment"]');
  if (!fromDepartmentSelect) return;
  [...fromDepartmentSelect.options].forEach((option) => {
    option.disabled = !role.isCommander && option.value !== role.department;
  });
  if (!role.isCommander && role.department) {
    fromDepartmentSelect.value = role.department;
  }
}

function initAuth() {
  const savedAccount = sessionStorage.getItem("dkp.activeAccount");
  if (savedAccount) {
    const account = accounts.find((item) => item.value === savedAccount);
    if (account) loginAs(account);
  } else {
    document.body.classList.add("locked");
  }
}

function loginAs(account) {
  currentAccount = account;
  exchangeNoticeAccepted = false;
  resetExchangeNotice();
  sessionStorage.setItem("dkp.activeAccount", account.value);
  qs("#activeRole").value = account.value;
  qs("#activeRole").disabled = true;
  if (account.guest) activeView = "exchange";
  if (isCommandAccount(account.value)) {
    const memberDepartmentFilter = qs("#memberDepartmentFilter");
    if (memberDepartmentFilter) memberDepartmentFilter.value = "all";
  }
  document.body.classList.remove("locked");
  document.body.classList.remove("account-commander", "account-deputy");
  if (account.value === "commander") document.body.classList.add("account-commander");
  if (account.value === "deputy") document.body.classList.add("account-deputy");
  qs("#loginError").textContent = "";
  render();
  setView(activeView);
  showWelcome(account);
}

function logout() {
  currentAccount = null;
  exchangeNoticeAccepted = false;
  resetExchangeNotice();
  sessionStorage.removeItem("dkp.activeAccount");
  qs("#activeRole").disabled = false;
  document.body.classList.remove("account-commander", "account-deputy");
  document.body.classList.add("locked");
}

function bindEvents() {
  qs("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const account = accounts.find((item) => item.value === data.account);
    if (!account || account.password !== data.password) {
      qs("#loginError").textContent = "账号或密码不正确";
      return;
    }
    event.currentTarget.reset();
    loginAs(account);
  });
  qs("#guestLoginBtn").addEventListener("click", () => {
    qs("#loginForm").reset();
    qs("#loginError").textContent = "";
    loginAs(accounts.find((account) => account.guest));
  });
  qs("#exchangeNoticeScroll").addEventListener("scroll", handleExchangeNoticeScroll);
  qs("#exchangeNoticeModal").addEventListener("cancel", (event) => {
    if (!exchangeNoticeAccepted) event.preventDefault();
  });
  qs("#exchangeNoticeAccept").addEventListener("click", () => {
    exchangeNoticeAccepted = true;
    clearInterval(exchangeNoticeCountdownTimer);
    exchangeNoticeCountdownTimer = null;
    qs("#exchangeNoticeModal").close();
  });
  qs("#logoutBtn").addEventListener("click", logout);
  qsa(".nav-tab").forEach((tab) => tab.addEventListener("click", () => setView(tab.dataset.view)));
  qs("#activeRole").addEventListener("change", () => {
    syncRolePermissions();
    render();
  });
  qs("#logDepartmentFilter").addEventListener("change", () => {
    recentLogPage = 1;
    renderLogs();
  });
  qs("#memberDepartmentFilter").addEventListener("change", () => {
    memberPage = 1;
    personnelLogPage = 1;
    renderMembers();
  });
  qs("#memberSearch").addEventListener("input", () => {
    memberPage = 1;
    personnelLogPage = 1;
    renderMembers();
  });
  qs('#personnelLogForm select[name="department"]').addEventListener("change", renderPersonnelControls);
  qs("#exportPersonnelBtn").addEventListener("click", exportPersonnelExcel);
  qs("#exportPersonnelLogBtn").addEventListener("click", exportPersonnelLogExcel);
  qs("#exportInventoryBtn").addEventListener("click", exportInventoryExcel);
  qs("#exportInventoryLogBtn").addEventListener("click", exportInventoryLogExcel);
  qs("#inventoryForm").addEventListener("submit", (event) => {
    event.preventDefault();
    submitInventoryRecord(Object.fromEntries(new FormData(event.currentTarget)));
    event.currentTarget.reset();
  });
  qs("#personnelLogForm").addEventListener("submit", (event) => {
    event.preventDefault();
    recordPersonnelDkp(Object.fromEntries(new FormData(event.currentTarget)));
    event.currentTarget.reset();
    renderPersonnelControls();
  });
  qs("#attendanceForm").addEventListener("submit", (event) => {
    event.preventDefault();
    recordAttendance(Object.fromEntries(new FormData(event.currentTarget)));
    event.currentTarget.reset();
    event.currentTarget.elements.date.value = todayIso();
  });
  qs("#ruleForm").addEventListener("submit", (event) => {
    event.preventDefault();
    addRule(Object.fromEntries(new FormData(event.currentTarget)));
    event.currentTarget.reset();
  });
  qs("#rewardForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    await addExchangeItem(event.currentTarget);
  });
  qs("#restoreDefaultRewards").addEventListener("click", restoreDefaultExchangeItems);
  qs("#openTaskModal").addEventListener("click", () => {
    syncRolePermissions();
    qs("#taskModal").showModal();
  });
  qs("#openMemberModal").addEventListener("click", () => {
    const role = getCurrentRole();
    if (role.isCommander) return;
    const departmentSelect = qs('#memberForm select[name="department"]');
    [...departmentSelect.options].forEach((option) => {
      option.disabled = !role.isCommander && option.value !== role.department;
    });
    if (!role.isCommander && role.department) departmentSelect.value = role.department;
    qs("#memberModal").showModal();
  });
  qs("#seedDataBtn").addEventListener("click", () => {
    state = normalizeState(structuredClone(seedState));
    saveState();
    render();
  });

  qsa(".segment").forEach((segment) => {
    segment.addEventListener("click", () => {
      taskFilter = segment.dataset.status;
      taskPage = 1;
      qsa(".segment").forEach((item) => item.classList.toggle("active", item === segment));
      renderTasks();
    });
  });

  document.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.dataset.exchangeCategory) {
      exchangeFilter = target.dataset.exchangeCategory;
      exchangePage = 1;
      renderExchange();
    }
    if (target.dataset.taskPage) changeTaskPage(target.dataset.taskPage);
    if (target.dataset.recentLogPage) changeCompactPage("recentLog", target.dataset.recentLogPage);
    if (target.dataset.pendingTaskPage) changeCompactPage("pendingTask", target.dataset.pendingTaskPage);
    if (target.dataset.memberPage) changeCompactPage("member", target.dataset.memberPage);
    if (target.dataset.personnelLogPage) changeCompactPage("personnelLog", target.dataset.personnelLogPage);
    if (target.dataset.attendancePage) changeCompactPage("attendance", target.dataset.attendancePage);
    if (target.dataset.inventoryLogPage) changeCompactPage("inventoryLog", target.dataset.inventoryLogPage);
    if (target.dataset.logisticsPage) changeCompactPage("logistics", target.dataset.logisticsPage);
    if (target.dataset.approvalPage) changeCompactPage("approval", target.dataset.approvalPage);
    if (target.dataset.rulesPage) changeCompactPage("rules", target.dataset.rulesPage);
    if (target.dataset.exchangePage) changeExchangePage(target.dataset.exchangePage);
    if (target.dataset.savePrice) saveExchangePrice(target.dataset.savePrice);
    if (target.dataset.deleteReward) deleteExchangeItem(target.dataset.deleteReward);
    if (target.dataset.saveRule) saveRule(target.dataset.saveRule);
    if (target.dataset.deleteRule) deleteRule(target.dataset.deleteRule);
    if (target.dataset.markNotice) markNotificationRead(target.dataset.markNotice);
    if (target.dataset.submitTask) changeTaskStatus(target.dataset.submitTask, "submitted");
    if (target.dataset.approveTask) changeTaskStatus(target.dataset.approveTask, "approved");
    if (target.dataset.rejectTask) changeTaskStatus(target.dataset.rejectTask, "rejected");
    if (target.dataset.completeTask) changeTaskStatus(target.dataset.completeTask, "done");
    if (target.dataset.redeemItem) redeemItem(target.dataset.redeemItem);
    if (target.dataset.togglePersonnel) togglePersonnel(target.dataset.togglePersonnel);
    if (target.dataset.editPersonnelNote) editPersonnelNote(target.dataset.editPersonnelNote);
    if (target.dataset.focusPersonnel) focusPersonnelDetails(target.dataset.focusPersonnel);
    if (target.dataset.closeDialog) qs(`#${target.dataset.closeDialog}`).close();
    if (target.dataset.dkp) {
      const [memberId, delta] = target.dataset.dkp.split(":");
      adjustMemberDkp(memberId, Number(delta));
    }
  });

  qs("#taskForm").addEventListener("submit", (event) => {
    const submitterValue = event.submitter?.value;
    if (submitterValue === "cancel") return;
    event.preventDefault();
    const rawData = Object.fromEntries(new FormData(event.currentTarget));
    const data = resolveTaskFormData(rawData);
    const role = getCurrentRole();
    if (!role.isCommander && role.department) data.fromDepartment = role.department;
    state.tasks.unshift({
      id: makeId("t"),
      ...data,
      points: Number(data.points),
      commandFunded: role.isCommander,
      createdBy: role.label,
      status: submitterValue,
      createdAt: nowIso(),
    });
    saveState();
    event.currentTarget.reset();
    qs('#taskForm input[name="deadline"]').value = todayIso();
    syncCustomTaskFields();
    qs("#taskModal").close();
    setView("tasks");
    render();
  });

  qs("#memberForm").addEventListener("submit", (event) => {
    const submitterValue = event.submitter?.value;
    if (submitterValue === "cancel") return;
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    addPersonnel(data);
    event.currentTarget.reset();
    qs("#memberModal").close();
  });
}

initForms();
bindEvents();
initAuth();

window.addEventListener("storage", (event) => {
  if (event.key !== storageKey) return;
  state = loadState();
  render();
});
render();
