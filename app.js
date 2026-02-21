const authUsers = [
  {
    email: "manager@example.com",
    password: "Pass1234",
    displayName: "千葉 管理者",
    role: "管理者"
  },
  {
    email: "pm@example.com",
    password: "Pass1234",
    displayName: "千葉 PM",
    role: "プロジェクト責任者"
  }
];

const SESSION_KEY = "engineer-skill-app-session";
const ENGINEERS_STORAGE_KEY = "engineer-skill-app-engineers";

const initialEngineers = [
  {
    id: 1,
    name: "佐藤 健",
    team: "AIソリューション",
    currentStatus: "2月末で現案件完了",
    availableFrom: "2026-03",
    aiExperienceYears: 6,
    skills: [
      { name: "Python", level: 5 },
      { name: "Java", level: 4 },
      { name: "TypeScript", level: 3 }
    ],
    certifications: ["AWS Solutions Architect - Associate", "G検定"],
    projectHistory: [
      {
        client: "製造業A社",
        system: "需要予測AI基盤",
        role: "テックリード",
        period: "2024/04 - 2026/02",
        summary: "需要予測モデルの刷新とMLOpsパイプラインの構築。"
      },
      {
        client: "物流B社",
        system: "配送最適化システム",
        role: "機械学習エンジニア",
        period: "2022/01 - 2024/03",
        summary: "配送ルート最適化アルゴリズムを導入しコストを削減。"
      }
    ]
  },
  {
    id: 2,
    name: "高橋 美咲",
    team: "クラウド開発",
    currentStatus: "稼働中（来月から調整可）",
    availableFrom: "2026-03",
    aiExperienceYears: 4,
    skills: [
      { name: "Python", level: 4 },
      { name: "Go", level: 3 },
      { name: "JavaScript", level: 4 }
    ],
    certifications: ["応用情報技術者", "AWS DevOps Engineer"],
    projectHistory: [
      {
        client: "金融C社",
        system: "不正検知API",
        role: "バックエンドエンジニア",
        period: "2023/05 - 2026/02",
        summary: "リアルタイム不正検知APIの設計・運用を担当。"
      }
    ]
  },
  {
    id: 3,
    name: "中村 翔",
    team: "エンタープライズ開発",
    currentStatus: "長期案件参画中",
    availableFrom: "2026-06",
    aiExperienceYears: 2,
    skills: [
      { name: "Java", level: 5 },
      { name: "Kotlin", level: 4 },
      { name: "SQL", level: 5 }
    ],
    certifications: ["PMP", "Oracle Master Silver"],
    projectHistory: [
      {
        client: "小売D社",
        system: "基幹システム再構築",
        role: "アプリケーションアーキテクト",
        period: "2024/07 - 2026/05",
        summary: "受発注基幹システムの再構築を推進。"
      }
    ]
  },
  {
    id: 4,
    name: "山田 彩",
    team: "AIソリューション",
    currentStatus: "即日参画可能",
    availableFrom: "2026-02",
    aiExperienceYears: 8,
    skills: [
      { name: "Python", level: 5 },
      { name: "R", level: 4 },
      { name: "SQL", level: 4 }
    ],
    certifications: ["E資格", "データベーススペシャリスト"],
    projectHistory: [
      {
        client: "医療E社",
        system: "画像診断支援AI",
        role: "データサイエンティスト",
        period: "2022/10 - 2026/01",
        summary: "画像分類モデルの精度向上と実運用移行を担当。"
      },
      {
        client: "保険F社",
        system: "解約予測モデル",
        role: "MLエンジニア",
        period: "2021/01 - 2022/09",
        summary: "解約予測モデルにより施策対象抽出を高度化。"
      }
    ]
  },
  {
    id: 5,
    name: "伊藤 亮",
    team: "モバイル開発",
    currentStatus: "来々月から参画可能",
    availableFrom: "2026-04",
    aiExperienceYears: 3,
    skills: [
      { name: "Swift", level: 5 },
      { name: "Kotlin", level: 4 },
      { name: "Python", level: 3 }
    ],
    certifications: ["基本情報技術者", "Google Associate Android Developer"],
    projectHistory: [
      {
        client: "通信G社",
        system: "顧客向けスーパーアプリ",
        role: "モバイルリード",
        period: "2024/03 - 2026/03",
        summary: "iOS/Android共通アーキテクチャを設計。"
      }
    ]
  },
  {
    id: 6,
    name: "木村 恵",
    team: "AIソリューション",
    currentStatus: "3月中旬以降で参画可能",
    availableFrom: "2026-03",
    aiExperienceYears: 5,
    skills: [
      { name: "Python", level: 4 },
      { name: "TypeScript", level: 5 },
      { name: "JavaScript", level: 5 }
    ],
    certifications: ["情報処理安全確保支援士", "Azure AI Engineer Associate"],
    projectHistory: [
      {
        client: "WebサービスH社",
        system: "レコメンド基盤",
        role: "フルスタックエンジニア",
        period: "2023/01 - 2026/02",
        summary: "推論APIと管理画面を統合した推薦基盤を構築。"
      }
    ]
  }
];

let engineers = loadEngineers();

const elements = {
  authRoot: document.querySelector("#authRoot"),
  appRoot: document.querySelector("#appRoot"),
  loginForm: document.querySelector("#loginForm"),
  loginEmail: document.querySelector("#loginEmail"),
  loginPassword: document.querySelector("#loginPassword"),
  loginError: document.querySelector("#loginError"),
  logoutBtn: document.querySelector("#logoutBtn"),
  sessionInfo: document.querySelector("#sessionInfo"),
  adminPanel: document.querySelector("#adminPanel"),
  adminEngineerList: document.querySelector("#adminEngineerList"),
  adminListSearch: document.querySelector("#adminListSearch"),
  addEngineerBtn: document.querySelector("#addEngineerBtn"),
  adminForm: document.querySelector("#adminForm"),
  adminFormTitle: document.querySelector("#adminFormTitle"),
  adminEngineerId: document.querySelector("#adminEngineerId"),
  adminName: document.querySelector("#adminName"),
  adminTeamSelect: document.querySelector("#adminTeamSelect"),
  adminTeamCustomWrap: document.querySelector("#adminTeamCustomWrap"),
  adminTeamCustom: document.querySelector("#adminTeamCustom"),
  adminStatusPreset: document.querySelector("#adminStatusPreset"),
  adminCurrentStatus: document.querySelector("#adminCurrentStatus"),
  adminAvailableFrom: document.querySelector("#adminAvailableFrom"),
  adminAiYears: document.querySelector("#adminAiYears"),
  adminSkillName: document.querySelector("#adminSkillName"),
  adminSkillLevel: document.querySelector("#adminSkillLevel"),
  adminAddSkillBtn: document.querySelector("#adminAddSkillBtn"),
  adminSkillList: document.querySelector("#adminSkillList"),
  adminCertInput: document.querySelector("#adminCertInput"),
  adminAddCertBtn: document.querySelector("#adminAddCertBtn"),
  adminCertList: document.querySelector("#adminCertList"),
  adminProjectClient: document.querySelector("#adminProjectClient"),
  adminProjectSystem: document.querySelector("#adminProjectSystem"),
  adminProjectRole: document.querySelector("#adminProjectRole"),
  adminProjectPeriod: document.querySelector("#adminProjectPeriod"),
  adminProjectSummary: document.querySelector("#adminProjectSummary"),
  adminAddProjectBtn: document.querySelector("#adminAddProjectBtn"),
  adminProjectList: document.querySelector("#adminProjectList"),
  adminClearBtn: document.querySelector("#adminClearBtn"),
  adminDeleteBtn: document.querySelector("#adminDeleteBtn"),
  adminMessage: document.querySelector("#adminMessage"),
  form: document.querySelector("#filterForm"),
  targetMonth: document.querySelector("#targetMonth"),
  aiYearsMin: document.querySelector("#aiYearsMin"),
  language: document.querySelector("#language"),
  minLevel: document.querySelector("#minLevel"),
  certKeyword: document.querySelector("#certKeyword"),
  team: document.querySelector("#team"),
  resetBtn: document.querySelector("#resetBtn"),
  presetBtn: document.querySelector("#presetBtn"),
  list: document.querySelector("#engineerList"),
  resultCount: document.querySelector("#resultCount"),
  template: document.querySelector("#engineerCardTemplate")
};

let appInitialized = false;
let adminInitialized = false;
let currentSession = null;
let editingEngineerId = null;
let adminDraftSkills = [];
let adminDraftCerts = [];
let adminDraftProjects = [];

initialize();

function initialize() {
  bindAuthEvents();

  const session = readSession();

  if (session) {
    showApp(session);
    setupApp();
    return;
  }

  showAuth();
}

function bindAuthEvents() {
  elements.loginForm.addEventListener("submit", handleLogin);
  elements.logoutBtn.addEventListener("click", handleLogout);
}

function handleLogin(event) {
  event.preventDefault();

  const email = elements.loginEmail.value.trim().toLowerCase();
  const password = elements.loginPassword.value;
  const user = authenticate(email, password);

  if (!user) {
    elements.loginError.textContent = "メールアドレスまたはパスワードが正しくありません。";
    return;
  }

  const session = saveSession(user);
  elements.loginError.textContent = "";
  elements.loginForm.reset();

  showApp(session);
  setupApp();
}

function handleLogout() {
  sessionStorage.removeItem(SESSION_KEY);
  currentSession = null;
  editingEngineerId = null;
  showAuth();
}

function authenticate(email, password) {
  return authUsers.find((user) => user.email === email && user.password === password) || null;
}

function saveSession(user) {
  const session = {
    email: user.email,
    displayName: user.displayName,
    role: user.role
  };

  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));

  return session;
}

function readSession() {
  const raw = sessionStorage.getItem(SESSION_KEY);

  if (!raw) {
    return null;
  }

  try {
    const session = JSON.parse(raw);
    const user = authUsers.find((item) => item.email === session.email);

    if (!user) {
      return null;
    }

    return {
      email: user.email,
      displayName: user.displayName,
      role: user.role
    };
  } catch {
    return null;
  }
}

function showAuth() {
  elements.authRoot.classList.remove("hidden");
  elements.appRoot.classList.add("hidden");
  elements.loginError.textContent = "";
}

function showApp(session) {
  currentSession = session;
  elements.authRoot.classList.add("hidden");
  elements.appRoot.classList.remove("hidden");
  elements.sessionInfo.textContent = `${session.displayName} / ${session.role}`;
  elements.adminPanel.classList.toggle("hidden", !isAdminUser());
}

function isAdminUser() {
  return currentSession?.role === "管理者";
}

function setupApp() {
  if (!appInitialized) {
    bindAppEvents();
    appInitialized = true;
  }

  renderFilterOptions();
  applyPreset();
  render();
  setupAdmin();
}

function bindAppEvents() {
  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    render();
  });

  elements.resetBtn.addEventListener("click", () => {
    elements.form.reset();
    elements.targetMonth.value = "";
    elements.language.value = "";
    elements.team.value = "";
    render();
  });

  elements.presetBtn.addEventListener("click", () => {
    applyPreset();
    render();
  });
}

function setupAdmin() {
  if (!isAdminUser()) {
    editingEngineerId = null;
    return;
  }

  if (!adminInitialized) {
    bindAdminEvents();
    adminInitialized = true;
  }

  elements.adminListSearch.value = "";
  clearAdminForm();
  setAdminMessage("");
}

function bindAdminEvents() {
  elements.addEngineerBtn.addEventListener("click", handleAdminAddNew);
  elements.adminForm.addEventListener("submit", handleAdminSave);
  elements.adminClearBtn.addEventListener("click", handleAdminClear);
  elements.adminDeleteBtn.addEventListener("click", handleAdminDeleteFromForm);
  elements.adminEngineerList.addEventListener("click", handleAdminListClick);
  elements.adminTeamSelect.addEventListener("change", handleAdminTeamSelectChange);
  elements.adminStatusPreset.addEventListener("change", handleAdminStatusPresetChange);
  elements.adminListSearch.addEventListener("input", renderAdminList);
  elements.adminAddSkillBtn.addEventListener("click", handleAdminAddSkill);
  elements.adminSkillList.addEventListener("click", handleAdminSkillListClick);
  elements.adminAddCertBtn.addEventListener("click", handleAdminAddCert);
  elements.adminCertList.addEventListener("click", handleAdminCertListClick);
  elements.adminAddProjectBtn.addEventListener("click", handleAdminAddProject);
  elements.adminProjectList.addEventListener("click", handleAdminProjectListClick);
  elements.adminSkillName.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAdminAddSkill();
    }
  });
  elements.adminCertInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAdminAddCert();
    }
  });
}

function handleAdminTeamSelectChange() {
  toggleAdminTeamCustomVisibility();

  if (elements.adminTeamSelect.value === "__new__") {
    elements.adminTeamCustom.focus();
  }
}

function handleAdminStatusPresetChange() {
  const preset = elements.adminStatusPreset.value;

  if (preset) {
    elements.adminCurrentStatus.value = preset;
  }
}

function handleAdminAddSkill() {
  if (!isAdminUser()) {
    return;
  }

  const name = elements.adminSkillName.value.trim();
  const level = Number(elements.adminSkillLevel.value);

  if (!name) {
    setAdminMessage("スキル名を入力してください。", "error");
    return;
  }

  if (!Number.isInteger(level) || level < 1 || level > 5) {
    setAdminMessage("スキル熟練度は1-5で選択してください。", "error");
    return;
  }

  const existingIndex = adminDraftSkills.findIndex(
    (skill) => skill.name.toLowerCase() === name.toLowerCase()
  );

  if (existingIndex >= 0) {
    adminDraftSkills[existingIndex].name = name;
    adminDraftSkills[existingIndex].level = level;
    setAdminMessage(`${name} の熟練度を更新しました。`, "success");
  } else {
    adminDraftSkills.push({ name, level });
    setAdminMessage(`${name} をスキルに追加しました。`, "success");
  }

  elements.adminSkillName.value = "";
  elements.adminSkillLevel.value = "3";
  renderAdminSkillList();
}

function handleAdminSkillListClick(event) {
  const button = event.target.closest("button[data-remove-skill]");

  if (!button || !isAdminUser()) {
    return;
  }

  const index = Number(button.dataset.removeSkill);

  if (!Number.isInteger(index) || index < 0 || index >= adminDraftSkills.length) {
    return;
  }

  const removed = adminDraftSkills.splice(index, 1)[0];
  renderAdminSkillList();

  if (removed) {
    setAdminMessage(`${removed.name} をスキルから削除しました。`);
  }
}

function handleAdminAddCert() {
  if (!isAdminUser()) {
    return;
  }

  const cert = elements.adminCertInput.value.trim();

  if (!cert) {
    setAdminMessage("資格名を入力してください。", "error");
    return;
  }

  const exists = adminDraftCerts.some((item) => item.toLowerCase() === cert.toLowerCase());

  if (exists) {
    setAdminMessage("同じ資格がすでに追加されています。", "error");
    return;
  }

  adminDraftCerts.push(cert);
  elements.adminCertInput.value = "";
  renderAdminCertList();
  setAdminMessage(`${cert} を資格に追加しました。`, "success");
}

function handleAdminCertListClick(event) {
  const button = event.target.closest("button[data-remove-cert]");

  if (!button || !isAdminUser()) {
    return;
  }

  const index = Number(button.dataset.removeCert);

  if (!Number.isInteger(index) || index < 0 || index >= adminDraftCerts.length) {
    return;
  }

  const removed = adminDraftCerts.splice(index, 1)[0];
  renderAdminCertList();

  if (removed) {
    setAdminMessage(`${removed} を資格から削除しました。`);
  }
}

function handleAdminAddProject() {
  if (!isAdminUser()) {
    return;
  }

  const project = {
    client: elements.adminProjectClient.value.trim(),
    system: elements.adminProjectSystem.value.trim(),
    role: elements.adminProjectRole.value.trim(),
    period: elements.adminProjectPeriod.value.trim(),
    summary: elements.adminProjectSummary.value.trim()
  };

  if (!project.client || !project.system || !project.role || !project.period || !project.summary) {
    setAdminMessage("経歴を追加する場合は、顧客・システム・役割・期間・概要をすべて入力してください。", "error");
    return;
  }

  adminDraftProjects.push(project);
  clearProjectInputFields();
  renderAdminProjectList();
  setAdminMessage("プロジェクト履歴を追加しました。", "success");
}

function handleAdminProjectListClick(event) {
  const button = event.target.closest("button[data-remove-project]");

  if (!button || !isAdminUser()) {
    return;
  }

  const index = Number(button.dataset.removeProject);

  if (!Number.isInteger(index) || index < 0 || index >= adminDraftProjects.length) {
    return;
  }

  adminDraftProjects.splice(index, 1);
  renderAdminProjectList();
  setAdminMessage("プロジェクト履歴を削除しました。");
}

function handleAdminListClick(event) {
  const button = event.target.closest("button[data-action]");

  if (!button || !isAdminUser()) {
    return;
  }

  const id = Number(button.dataset.id);

  if (!Number.isInteger(id)) {
    return;
  }

  const action = button.dataset.action;

  if (action === "edit") {
    openAdminEditor(id);
    return;
  }

  if (action === "delete") {
    deleteEngineerById(id);
  }
}

function handleAdminAddNew() {
  if (!isAdminUser()) {
    return;
  }

  clearAdminForm();
  setAdminMessage("新規追加モードです。必要項目を入力して保存してください。");
  elements.adminName.focus();
}

function handleAdminClear() {
  if (!isAdminUser()) {
    return;
  }

  clearAdminForm();
  setAdminMessage("入力内容をクリアしました。");
}

function handleAdminSave(event) {
  event.preventDefault();

  if (!isAdminUser()) {
    return;
  }

  const collected = collectAdminFormInput();

  if (!collected.ok) {
    setAdminMessage(collected.error, "error");
    return;
  }

  const isNewRecord = editingEngineerId === null;
  const payload = collected.value;
  let targetId = editingEngineerId;

  if (isNewRecord) {
    targetId = getNextEngineerId();
    engineers.push({
      id: targetId,
      ...payload
    });
  } else {
    const index = engineers.findIndex((engineer) => engineer.id === editingEngineerId);

    if (index === -1) {
      setAdminMessage("編集対象の社員が見つかりません。", "error");
      return;
    }

    engineers[index] = {
      ...engineers[index],
      ...payload
    };
  }

  try {
    persistEngineers();
  } catch {
    setAdminMessage("保存に失敗しました。ブラウザ設定をご確認ください。", "error");
    return;
  }

  renderFilterOptions();
  render();
  openAdminEditor(targetId);

  const target = engineers.find((engineer) => engineer.id === targetId);

  if (target) {
    setAdminMessage(`${target.name} を${isNewRecord ? "追加" : "更新"}しました。`, "success");
  }
}

function handleAdminDeleteFromForm() {
  if (!isAdminUser()) {
    return;
  }

  if (editingEngineerId === null) {
    setAdminMessage("削除する社員を先に選択してください。", "error");
    return;
  }

  deleteEngineerById(editingEngineerId);
}

function openAdminEditor(id) {
  const engineer = engineers.find((item) => item.id === id);

  if (!engineer) {
    setAdminMessage("対象の社員データが見つかりません。", "error");
    return;
  }

  editingEngineerId = engineer.id;
  elements.adminEngineerId.value = String(engineer.id);
  elements.adminFormTitle.textContent = `編集: ${engineer.name}`;
  elements.adminName.value = engineer.name;
  elements.adminCurrentStatus.value = engineer.currentStatus;
  elements.adminAvailableFrom.value = engineer.availableFrom;
  elements.adminAiYears.value = String(engineer.aiExperienceYears);
  renderAdminTeamOptions(engineer.team);
  syncStatusPresetSelection(engineer.currentStatus);
  adminDraftSkills = cloneData(engineer.skills);
  adminDraftCerts = cloneData(engineer.certifications);
  adminDraftProjects = cloneData(engineer.projectHistory);
  renderAdminDraftLists();
  elements.adminDeleteBtn.disabled = false;

  renderAdminList();
}

function clearAdminForm() {
  if (!isAdminUser()) {
    return;
  }

  editingEngineerId = null;
  elements.adminEngineerId.value = "";
  elements.adminFormTitle.textContent = "新規社員を追加";
  elements.adminForm.reset();
  elements.adminAvailableFrom.value = toMonthString(new Date());
  elements.adminAiYears.value = "0";
  elements.adminSkillLevel.value = "3";
  renderAdminTeamOptions("");
  syncStatusPresetSelection("");
  adminDraftSkills = [];
  adminDraftCerts = [];
  adminDraftProjects = [];
  renderAdminDraftLists();
  elements.adminDeleteBtn.disabled = true;

  renderAdminList();
}

function renderAdminDraftLists() {
  renderAdminSkillList();
  renderAdminCertList();
  renderAdminProjectList();
  clearProjectInputFields();
}

function renderAdminSkillList() {
  elements.adminSkillList.innerHTML = "";

  if (adminDraftSkills.length === 0) {
    elements.adminSkillList.innerHTML = `<li class="empty">スキルが未登録です。1件以上追加してください。</li>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  adminDraftSkills.forEach((skill, index) => {
    const item = document.createElement("li");
    item.className = "admin-chip-item";
    item.innerHTML = `
      <span>${escapeHtml(skill.name)} / Lv.${skill.level}</span>
      <button type="button" data-remove-skill="${index}">削除</button>
    `;
    fragment.appendChild(item);
  });

  elements.adminSkillList.appendChild(fragment);
}

function renderAdminCertList() {
  elements.adminCertList.innerHTML = "";

  if (adminDraftCerts.length === 0) {
    elements.adminCertList.innerHTML = `<li class="empty">資格は未登録です（任意）。</li>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  adminDraftCerts.forEach((cert, index) => {
    const item = document.createElement("li");
    item.className = "admin-chip-item";
    item.innerHTML = `
      <span>${escapeHtml(cert)}</span>
      <button type="button" data-remove-cert="${index}">削除</button>
    `;
    fragment.appendChild(item);
  });

  elements.adminCertList.appendChild(fragment);
}

function renderAdminProjectList() {
  elements.adminProjectList.innerHTML = "";

  if (adminDraftProjects.length === 0) {
    elements.adminProjectList.innerHTML = `<li class="empty">プロジェクト履歴は未登録です（任意）。</li>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  adminDraftProjects.forEach((project, index) => {
    const item = document.createElement("li");
    item.className = "admin-project-item";
    item.innerHTML = `
      <div class="admin-project-item-head">
        <span class="admin-project-item-title">${escapeHtml(project.client)} / ${escapeHtml(project.system)}</span>
        <button type="button" class="danger" data-remove-project="${index}">削除</button>
      </div>
      <p class="admin-project-item-meta">役割: ${escapeHtml(project.role)} / 期間: ${escapeHtml(project.period)}</p>
      <p>${escapeHtml(project.summary)}</p>
    `;
    fragment.appendChild(item);
  });

  elements.adminProjectList.appendChild(fragment);
}

function clearProjectInputFields() {
  elements.adminProjectClient.value = "";
  elements.adminProjectSystem.value = "";
  elements.adminProjectRole.value = "";
  elements.adminProjectPeriod.value = "";
  elements.adminProjectSummary.value = "";
}

function deleteEngineerById(id) {
  const target = engineers.find((engineer) => engineer.id === id);

  if (!target) {
    setAdminMessage("削除対象の社員が見つかりません。", "error");
    return;
  }

  const confirmed = window.confirm(`${target.name} を削除します。よろしいですか？`);

  if (!confirmed) {
    return;
  }

  engineers = engineers.filter((engineer) => engineer.id !== id);

  try {
    persistEngineers();
  } catch {
    setAdminMessage("削除結果を保存できませんでした。", "error");
    return;
  }

  renderFilterOptions();
  render();

  if (editingEngineerId === id) {
    clearAdminForm();
  } else {
    renderAdminList();
  }

  setAdminMessage(`${target.name} を削除しました。`, "success");
}

function renderAdminList() {
  if (!isAdminUser()) {
    return;
  }

  elements.adminEngineerList.innerHTML = "";

  if (engineers.length === 0) {
    elements.adminEngineerList.innerHTML = `<li class="empty">社員データがありません。新規追加してください。</li>`;
    return;
  }

  const keyword = elements.adminListSearch.value.trim().toLowerCase();
  const fragment = document.createDocumentFragment();
  const sorted = [...engineers]
    .sort((a, b) => a.id - b.id)
    .filter((engineer) => {
      if (!keyword) {
        return true;
      }

      return (
        engineer.name.toLowerCase().includes(keyword) ||
        engineer.team.toLowerCase().includes(keyword)
      );
    });

  if (sorted.length === 0) {
    elements.adminEngineerList.innerHTML = `<li class="empty">検索条件に一致する社員がいません。</li>`;
    return;
  }

  for (const engineer of sorted) {
    const item = document.createElement("li");
    item.className = "admin-engineer-item";

    if (engineer.id === editingEngineerId) {
      item.classList.add("active");
    }

    item.innerHTML = `
      <div class="admin-engineer-title">${escapeHtml(engineer.name)}</div>
      <p class="admin-engineer-meta">${escapeHtml(engineer.team)} / 参画可能: ${escapeHtml(formatMonthLabel(engineer.availableFrom))}</p>
      <div class="admin-inline-actions">
        <button type="button" data-action="edit" data-id="${engineer.id}">編集</button>
        <button type="button" class="danger" data-action="delete" data-id="${engineer.id}">削除</button>
      </div>
    `;

    fragment.appendChild(item);
  }

  elements.adminEngineerList.appendChild(fragment);
}

function getAvailableTeams() {
  return [...new Set(engineers.map((engineer) => engineer.team))]
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, "ja"));
}

function renderAdminTeamOptions(selectedTeam = "") {
  const teams = getAvailableTeams();
  elements.adminTeamSelect.innerHTML = "";

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "選択してください";
  elements.adminTeamSelect.appendChild(defaultOption);

  for (const team of teams) {
    const option = document.createElement("option");
    option.value = team;
    option.textContent = team;
    elements.adminTeamSelect.appendChild(option);
  }

  const newOption = document.createElement("option");
  newOption.value = "__new__";
  newOption.textContent = "+ 新規チームを入力";
  elements.adminTeamSelect.appendChild(newOption);

  if (selectedTeam && teams.includes(selectedTeam)) {
    elements.adminTeamSelect.value = selectedTeam;
    elements.adminTeamCustom.value = "";
  } else if (selectedTeam) {
    elements.adminTeamSelect.value = "__new__";
    elements.adminTeamCustom.value = selectedTeam;
  } else {
    elements.adminTeamSelect.value = "";
    elements.adminTeamCustom.value = "";
  }

  toggleAdminTeamCustomVisibility();
}

function toggleAdminTeamCustomVisibility() {
  const isCustom = elements.adminTeamSelect.value === "__new__";
  elements.adminTeamCustomWrap.classList.toggle("hidden", !isCustom);
  elements.adminTeamCustom.required = isCustom;

  if (!isCustom) {
    elements.adminTeamCustom.value = "";
  }
}

function resolveAdminTeamValue() {
  if (elements.adminTeamSelect.value === "__new__") {
    return elements.adminTeamCustom.value.trim();
  }

  return elements.adminTeamSelect.value.trim();
}

function syncStatusPresetSelection(status) {
  const options = Array.from(elements.adminStatusPreset.options).map((option) => option.value);

  if (options.includes(status)) {
    elements.adminStatusPreset.value = status;
    return;
  }

  elements.adminStatusPreset.value = "";
}

function collectAdminFormInput() {
  const name = elements.adminName.value.trim();
  const team = resolveAdminTeamValue();
  const currentStatus = elements.adminCurrentStatus.value.trim();
  const availableFrom = elements.adminAvailableFrom.value;
  const aiYears = Number(elements.adminAiYears.value);

  if (!name) {
    return { ok: false, error: "氏名は必須です。" };
  }

  if (!team) {
    return { ok: false, error: "所属チームを選択するか、新規チーム名を入力してください。" };
  }

  if (!currentStatus) {
    return { ok: false, error: "現在の稼働状況は必須です。" };
  }

  if (!/^\d{4}-\d{2}$/.test(availableFrom)) {
    return { ok: false, error: "参画可能時期は年月を指定してください。" };
  }

  if (!Number.isFinite(aiYears) || aiYears < 0) {
    return { ok: false, error: "AI経験は0以上の数値で入力してください。" };
  }

  if (adminDraftSkills.length === 0) {
    return { ok: false, error: "スキルは1件以上追加してください。" };
  }

  if (hasPartialProjectInput()) {
    return { ok: false, error: "未追加のプロジェクト入力があります。経歴追加を押すか入力を消してください。" };
  }

  return {
    ok: true,
    value: {
      name,
      team,
      currentStatus,
      availableFrom,
      aiExperienceYears: aiYears,
      skills: cloneData(adminDraftSkills),
      certifications: cloneData(adminDraftCerts),
      projectHistory: cloneData(adminDraftProjects)
    }
  };
}

function hasPartialProjectInput() {
  return (
    elements.adminProjectClient.value.trim() ||
    elements.adminProjectSystem.value.trim() ||
    elements.adminProjectRole.value.trim() ||
    elements.adminProjectPeriod.value.trim() ||
    elements.adminProjectSummary.value.trim()
  );
}

function setAdminMessage(message, type = "") {
  elements.adminMessage.className = "admin-message full";

  if (type) {
    elements.adminMessage.classList.add(type);
  }

  elements.adminMessage.textContent = message;
}

function getNextEngineerId() {
  return engineers.reduce((max, engineer) => Math.max(max, engineer.id), 0) + 1;
}

function persistEngineers() {
  localStorage.setItem(ENGINEERS_STORAGE_KEY, JSON.stringify(engineers));
}

function loadEngineers() {
  const raw = localStorage.getItem(ENGINEERS_STORAGE_KEY);

  if (!raw) {
    return cloneData(initialEngineers);
  }

  try {
    const parsed = JSON.parse(raw);

    if (isValidEngineerArray(parsed)) {
      return parsed;
    }

    return cloneData(initialEngineers);
  } catch {
    return cloneData(initialEngineers);
  }
}

function isValidEngineerArray(value) {
  if (!Array.isArray(value)) {
    return false;
  }

  return value.every((engineer) => {
    return (
      engineer &&
      Number.isInteger(engineer.id) &&
      typeof engineer.name === "string" &&
      typeof engineer.team === "string" &&
      typeof engineer.currentStatus === "string" &&
      typeof engineer.availableFrom === "string" &&
      typeof engineer.aiExperienceYears === "number" &&
      Array.isArray(engineer.skills) &&
      engineer.skills.every(
        (skill) => skill && typeof skill.name === "string" && typeof skill.level === "number"
      ) &&
      Array.isArray(engineer.certifications) &&
      engineer.certifications.every((cert) => typeof cert === "string") &&
      Array.isArray(engineer.projectHistory) &&
      engineer.projectHistory.every(
        (project) =>
          project &&
          typeof project.client === "string" &&
          typeof project.system === "string" &&
          typeof project.role === "string" &&
          typeof project.period === "string" &&
          typeof project.summary === "string"
      )
    );
  });
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function applyPreset() {
  elements.targetMonth.value = toMonthString(addMonths(new Date(), 1));
  elements.aiYearsMin.value = "3";
  elements.language.value = "";
  elements.minLevel.value = "3";
  elements.certKeyword.value = "";
  elements.team.value = "";
}

function renderFilterOptions() {
  const previousLanguage = elements.language.value;
  const previousTeam = elements.team.value;
  const previousAdminTeam = isAdminUser() ? resolveAdminTeamValue() : "";

  const languages = [...new Set(engineers.flatMap((engineer) => engineer.skills.map((skill) => skill.name)))].sort((a, b) =>
    a.localeCompare(b, "ja")
  );

  const teams = getAvailableTeams();

  elements.language.innerHTML = "<option value=\"\">指定なし</option>";
  elements.team.innerHTML = "<option value=\"\">指定なし</option>";

  for (const language of languages) {
    const option = document.createElement("option");
    option.value = language;
    option.textContent = language;
    elements.language.appendChild(option);
  }

  for (const team of teams) {
    const option = document.createElement("option");
    option.value = team;
    option.textContent = team;
    elements.team.appendChild(option);
  }

  if (languages.includes(previousLanguage)) {
    elements.language.value = previousLanguage;
  }

  if (teams.includes(previousTeam)) {
    elements.team.value = previousTeam;
  }

  if (isAdminUser()) {
    renderAdminTeamOptions(previousAdminTeam);
  }
}

function render() {
  const filtered = filterEngineers();
  elements.list.innerHTML = "";

  if (filtered.length === 0) {
    elements.list.innerHTML = `<div class="empty">条件に合うエンジニアが見つかりませんでした。条件を緩めて再検索してください。</div>`;
  } else {
    const fragment = document.createDocumentFragment();

    for (const engineer of filtered) {
      const card = createEngineerCard(engineer);
      fragment.appendChild(card);
    }

    elements.list.appendChild(fragment);
  }

  elements.resultCount.textContent = `検索結果: ${filtered.length}名`;
}

function filterEngineers() {
  const targetMonth = elements.targetMonth.value;
  const aiYearsMin = Number(elements.aiYearsMin.value || 0);
  const language = elements.language.value;
  const minLevel = Number(elements.minLevel.value || 1);
  const certKeyword = elements.certKeyword.value.trim().toLowerCase();
  const team = elements.team.value;

  return engineers.filter((engineer) => {
    if (targetMonth && engineer.availableFrom > targetMonth) {
      return false;
    }

    if (engineer.aiExperienceYears < aiYearsMin) {
      return false;
    }

    if (team && engineer.team !== team) {
      return false;
    }

    if (language) {
      const skill = engineer.skills.find((item) => item.name === language);
      if (!skill || skill.level < minLevel) {
        return false;
      }
    }

    if (certKeyword) {
      const hasCert = engineer.certifications.some((cert) => cert.toLowerCase().includes(certKeyword));
      if (!hasCert) {
        return false;
      }
    }

    return true;
  });
}

function createEngineerCard(engineer) {
  const node = elements.template.content.firstElementChild.cloneNode(true);

  const nameEl = node.querySelector(".engineer-name");
  const statusEl = node.querySelector(".status-badge");
  const metaEl = node.querySelector(".engineer-meta");
  const skillListEl = node.querySelector(".skill-list");
  const certListEl = node.querySelector(".cert-list");
  const historyListEl = node.querySelector(".history-list");

  const status = evaluateStatus(engineer.availableFrom);

  nameEl.textContent = engineer.name;
  statusEl.textContent = status.label;
  statusEl.classList.add(status.className);

  metaEl.textContent = [
    `所属: ${engineer.team}`,
    `現在の稼働状況: ${engineer.currentStatus}`,
    `参画可能時期: ${formatMonthLabel(engineer.availableFrom)}`,
    `AI経験: ${engineer.aiExperienceYears}年`
  ].join(" / ");

  for (const skill of engineer.skills) {
    const item = document.createElement("li");
    item.innerHTML = `
      <div class="skill-row">
        <span>${escapeHtml(skill.name)}</span>
        <span class="level">Lv.${skill.level}</span>
      </div>
    `;
    skillListEl.appendChild(item);
  }

  for (const cert of engineer.certifications) {
    const chip = document.createElement("span");
    chip.className = "cert";
    chip.textContent = cert;
    certListEl.appendChild(chip);
  }

  for (const project of engineer.projectHistory) {
    const item = document.createElement("li");
    item.innerHTML = `
      <span class="project-client">${escapeHtml(project.client)}</span>
      <span>案件: ${escapeHtml(project.system)}</span>
      <span>役割: ${escapeHtml(project.role)}</span>
      <span>期間: ${escapeHtml(project.period)}</span>
      <span>${escapeHtml(project.summary)}</span>
    `;
    historyListEl.appendChild(item);
  }

  return node;
}

function evaluateStatus(availableFrom) {
  const thisMonth = toMonthString(new Date());
  const nextMonth = toMonthString(addMonths(new Date(), 1));

  if (availableFrom <= thisMonth) {
    return { label: "参画可能", className: "available" };
  }

  if (availableFrom <= nextMonth) {
    return { label: "まもなく可", className: "soon" };
  }

  return { label: "先行調整", className: "busy" };
}

function addMonths(date, amount) {
  const copy = new Date(date);
  copy.setMonth(copy.getMonth() + amount);
  return copy;
}

function toMonthString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function formatMonthLabel(value) {
  const [year, month] = value.split("-");

  if (!year || !month) {
    return value;
  }

  return `${year}年${Number(month)}月`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
