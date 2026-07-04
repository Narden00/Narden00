/* ========== AUTH CHECK ========== */
(function() {
  if (!localStorage.getItem('pd_logged')) window.location.href = 'login.html';
})();

/* ========== TRANSLATIONS ========== */
const i18n = {
  ar: {
    dir: 'rtl', lang: 'ar',
    dashboard: 'الرئيسية', projects: 'المشاريع', users: 'المستخدمون', settings: 'الإعدادات',
    welcome: 'مرحباً بك،',
    desc_projects: 'إدارة ومتابعة جميع المشاريع',
    desc_users: 'إدارة حسابات المستخدمين',
    desc_settings: 'تخصيص إعدادات لوحة التحكم',
    nav_label: 'القائمة الرئيسية',
    logo_sub: 'لوحة الإدارة الاحترافية',
    user_role: 'مدير النظام',
    profile: '👤 الملف الشخصي',
    settings_menu: '⚙️ الإعدادات',
    logout_btn: '🚪 تسجيل الخروج',
    dark_on: '🌙 الوضع الليلي', dark_off: '☀️ الوضع النهاري',
    search_ph: 'بحث...',
    notifications: 'الإشعارات',
    notif1_title: '✅ تم إضافة مشروع جديد', notif1_time: 'منذ 5 دقائق',
    notif2_title: '👤 مستخدم جديد: سارة أحمد', notif2_time: 'منذ ساعة',
    notif3_title: '⚠️ انخفاض أداء الخادم', notif3_time: 'منذ 3 ساعات',
    mark_read: 'تحديد الكل كمقروء',
    settings_account_title: '⚙️ إعدادات الحساب',
    stat1: 'إجمالي الإيرادات', stat2: 'المستخدمون النشطون', stat3: 'نسبة الإتمام', stat4: 'الطلبات الجديدة',
    up1: '↑ +12.5% من الشهر الماضي', up2: '↑ +8.2% مستخدم جديد', up3: '↑ +3% هذا الأسبوع', dn4: '↓ -2.1% هذا الشهر',
    chart_title: 'الإيرادات الشهرية',
    activity_title: 'النشاط الأخير', view_all: 'عرض الكل',
    act1: 'تم إضافة مشروع جديد "تطبيق التجارة"', act1t: 'منذ 5 دقائق',
    act2: 'اكتمل مشروع "لوحة الذكاء الاصطناعي"', act2t: 'منذ 30 دقيقة',
    act3: 'مستخدم جديد انضم: سارة أحمد', act3t: 'منذ ساعة',
    act4: 'تنبيه: انخفاض في أداء الخادم', act4t: 'منذ 3 ساعات',
    act5: 'تم تحديث إعدادات الأمان', act5t: 'منذ 5 ساعات',
    recent_projects: 'المشاريع الأخيرة',
    th_project: 'اسم المشروع', th_status: 'الحالة', th_progress: 'التقدم', th_team: 'الفريق', th_deadline: 'الموعد النهائي',
    all_projects: 'جميع المشاريع', add_project: '+ مشروع جديد',
    total_projects: 'إجمالي المشاريع', completed: 'مكتملة', in_progress: 'قيد التنفيذ',
    all_users: 'قائمة المستخدمين', add_user: '+ مستخدم جديد',
    total_users: 'إجمالي المستخدمين', new_users: 'جدد هذا الشهر', retention: 'معدل الاحتفاظ',
    th_name: 'الاسم', th_email: 'البريد الإلكتروني', th_role: 'الدور', th_state: 'الحالة', th_join: 'تاريخ الانضمام',
    settings_title: 'إعدادات الحساب',
    lbl_username: 'اسم المستخدم', lbl_email: 'البريد الإلكتروني', lbl_lang: 'اللغة',
    dark_label: 'الوضع الليلي', dark_desc: 'تغيير مظهر لوحة التحكم',
    save_btn: 'حفظ التغييرات',
    modal_add_project: 'إضافة مشروع جديد',
    lbl_proj_name: 'اسم المشروع', lbl_proj_status: 'الحالة', lbl_proj_team: 'عدد أعضاء الفريق', lbl_proj_deadline: 'الموعد النهائي',
    ph_proj_name: 'أدخل اسم المشروع', ph_proj_team: 'مثال: 3', ph_proj_deadline: 'مثال: يوليو 2026',
    s_new: 'جديد', s_progress: 'قيد التنفيذ', s_done: 'مكتمل', s_paused: 'متوقف',
    cancel: 'إلغاء', add: 'إضافة',
    modal_add_user: 'إضافة مستخدم جديد',
    lbl_full_name: 'الاسم الكامل', ph_full_name: 'أدخل الاسم', ph_email: 'example@email.com', lbl_role2: 'الدور',
    r_admin: 'مدير', r_dev: 'مطور', r_design: 'مصمم', r_analyst: 'محلل', r_user: 'مستخدم',
    logout_title: 'تسجيل الخروج', logout_msg: 'هل أنت متأكد إنك عايز تخرج من لوحة التحكم؟',
    confirm_logout: 'تأكيد الخروج',
    toast_saved: '✅ تم حفظ الإعدادات بنجاح',
    toast_project: '✅ تم إضافة المشروع بنجاح',
    toast_user: '✅ تم إضافة المستخدم بنجاح',
    toast_logout: '👋 جاري تسجيل الخروج...',
    toast_read: '✅ تم تحديد الكل كمقروء',
    toast_activity: '📋 عرض كل الأنشطة',
    months: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
    badge_done: 'مكتمل', badge_progress: 'قيد التنفيذ', badge_paused: 'متوقف', badge_new: 'جديد', badge_active: 'نشط', badge_inactive: 'غير نشط',
    proj1: 'تطبيق التجارة الإلكترونية', proj1d: 'منصة تسوق متكاملة',
    proj2: 'لوحة الذكاء الاصطناعي', proj2d: 'تحليلات متقدمة',
    proj3: 'تطبيق الجوال', proj3d: 'iOS وAndroid',
    proj4: 'نظام إدارة العملاء', proj4d: 'CRM متكامل',
    proj5: 'بوابة الدفع الإلكتروني',
    proj6: 'لوحة التقارير',
  },
  en: {
    dir: 'ltr', lang: 'en',
    dashboard: 'Dashboard', projects: 'Projects', users: 'Users', settings: 'Settings',
    welcome: 'Welcome,',
    desc_projects: 'Manage and track all projects',
    desc_users: 'Manage user accounts',
    desc_settings: 'Customize dashboard settings',
    nav_label: 'Main Menu',
    logo_sub: 'Professional Admin Panel',
    user_role: 'System Admin',
    profile: '👤 Profile',
    settings_menu: '⚙️ Settings',
    logout_btn: '🚪 Logout',
    dark_on: '🌙 Dark Mode', dark_off: '☀️ Light Mode',
    search_ph: 'Search...',
    notifications: 'Notifications',
    notif1_title: '✅ New project added', notif1_time: '5 minutes ago',
    notif2_title: '👤 New user: Sara Ahmed', notif2_time: '1 hour ago',
    notif3_title: '⚠️ Server performance drop', notif3_time: '3 hours ago',
    mark_read: 'Mark all as read',
    settings_account_title: '⚙️ Account Settings',
    stat1: 'Total Revenue', stat2: 'Active Users', stat3: 'Completion Rate', stat4: 'New Orders',
    up1: '↑ +12.5% from last month', up2: '↑ +8.2% new users', up3: '↑ +3% this week', dn4: '↓ -2.1% this month',
    chart_title: 'Monthly Revenue',
    activity_title: 'Recent Activity', view_all: 'View All',
    act1: 'New project added "Commerce App"', act1t: '5 minutes ago',
    act2: 'Project "AI Dashboard" completed', act2t: '30 minutes ago',
    act3: 'New user joined: Sara Ahmed', act3t: '1 hour ago',
    act4: 'Alert: Server performance drop', act4t: '3 hours ago',
    act5: 'Security settings updated', act5t: '5 hours ago',
    recent_projects: 'Recent Projects',
    th_project: 'Project', th_status: 'Status', th_progress: 'Progress', th_team: 'Team', th_deadline: 'Deadline',
    all_projects: 'All Projects', add_project: '+ New Project',
    total_projects: 'Total Projects', completed: 'Completed', in_progress: 'In Progress',
    all_users: 'User List', add_user: '+ New User',
    total_users: 'Total Users', new_users: 'New This Month', retention: 'Retention Rate',
    th_name: 'Name', th_email: 'Email', th_role: 'Role', th_state: 'Status', th_join: 'Joined',
    settings_title: 'Account Settings',
    lbl_username: 'Username', lbl_email: 'Email Address', lbl_lang: 'Language',
    dark_label: 'Dark Mode', dark_desc: 'Toggle dashboard appearance',
    save_btn: 'Save Changes',
    modal_add_project: 'Add New Project',
    lbl_proj_name: 'Project Name', lbl_proj_status: 'Status', lbl_proj_team: 'Team Size', lbl_proj_deadline: 'Deadline',
    ph_proj_name: 'Enter project name', ph_proj_team: 'e.g. 3', ph_proj_deadline: 'e.g. July 2026',
    s_new: 'New', s_progress: 'In Progress', s_done: 'Completed', s_paused: 'On Hold',
    cancel: 'Cancel', add: 'Add',
    modal_add_user: 'Add New User',
    lbl_full_name: 'Full Name', ph_full_name: 'Enter name', ph_email: 'example@email.com', lbl_role2: 'Role',
    r_admin: 'Admin', r_dev: 'Developer', r_design: 'Designer', r_analyst: 'Analyst', r_user: 'User',
    logout_title: 'Logout', logout_msg: 'Are you sure you want to leave the dashboard?',
    confirm_logout: 'Confirm Logout',
    toast_saved: '✅ Settings saved successfully',
    toast_project: '✅ Project added successfully',
    toast_user: '✅ User added successfully',
    toast_logout: '👋 Logging out...',
    toast_read: '✅ All marked as read',
    toast_activity: '📋 View all activities',
    months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    badge_done: 'Completed', badge_progress: 'In Progress', badge_paused: 'On Hold', badge_new: 'New', badge_active: 'Active', badge_inactive: 'Inactive',
    proj1: 'E-Commerce App', proj1d: 'Full shopping platform',
    proj2: 'AI Dashboard', proj2d: 'Advanced analytics',
    proj3: 'Mobile App', proj3d: 'iOS & Android',
    proj4: 'CRM System', proj4d: 'Customer management',
    proj5: 'Payment Gateway',
    proj6: 'Reports Dashboard',
  }
};

let currentLang = localStorage.getItem('pd_lang') || 'ar';
let t = i18n[currentLang];

/* ========== APPLY LANGUAGE ========== */
function applyLang(lang) {
  currentLang = lang;
  t = i18n[lang];
  localStorage.setItem('pd_lang', lang);

  // HTML dir & lang
  document.documentElement.lang = t.lang;
  document.documentElement.dir  = t.dir;

  // Logo
  document.querySelector('.logo-sub').textContent = t.logo_sub;

  // Nav labels — rebuild text node cleanly to avoid duplication
  document.querySelector('.nav-section-label').textContent = t.nav_label;
  document.querySelectorAll('.nav-item').forEach(n => {
    const sec = n.getAttribute('data-section');
    if (!sec || !t[sec]) return;
    const badge = n.querySelector('.nav-badge');
    const icon  = n.querySelector('svg');
    // Clear all child nodes then rebuild
    n.innerHTML = '';
    if (icon) n.appendChild(icon);
    n.appendChild(document.createTextNode(' ' + t[sec] + ' '));
    if (badge) n.appendChild(badge);
  });

  // Sidebar user
  document.querySelector('.user-role').textContent = t.user_role;

  // User menu
  const userMenuItems = document.querySelectorAll('#user-menu .dropdown-item');
  if (userMenuItems[0]) userMenuItems[0].textContent = t.profile;
  if (userMenuItems[1]) userMenuItems[1].textContent = t.settings_menu;
  if (userMenuItems[2]) userMenuItems[2].textContent = t.logout_btn;

  // Topbar dark button
  const isDark = document.body.classList.contains('dark');
  const darkBtn = document.getElementById('dark-menu-item');
  if (darkBtn) darkBtn.textContent = isDark ? t.dark_off : t.dark_on;
  const settingsDarkLabel = document.getElementById('settings-panel').querySelectorAll('.dropdown-item');
  if (settingsDarkLabel[1]) settingsDarkLabel[1].textContent = isDark ? t.dark_off : t.dark_on;

  // Search placeholder
  document.getElementById('search-input').placeholder = t.search_ph;

  // Notifications panel — use IDs for reliability
  const notifHeader = document.getElementById('notif-header');
  if (notifHeader) notifHeader.textContent = t.notifications;
  const n1t = document.getElementById('notif1-title'); if (n1t) n1t.textContent = t.notif1_title;
  const n1d = document.getElementById('notif1-time');  if (n1d) n1d.textContent = t.notif1_time;
  const n2t = document.getElementById('notif2-title'); if (n2t) n2t.textContent = t.notif2_title;
  const n2d = document.getElementById('notif2-time');  if (n2d) n2d.textContent = t.notif2_time;
  const n3t = document.getElementById('notif3-title'); if (n3t) n3t.textContent = t.notif3_title;
  const n3d = document.getElementById('notif3-time');  if (n3d) n3d.textContent = t.notif3_time;
  const markRead = document.getElementById('notif-mark-read');
  if (markRead) markRead.textContent = t.mark_read;

  // Settings topbar dropdown
  const spItems = document.querySelectorAll('#settings-panel .dropdown-item');
  if (spItems[0]) spItems[0].textContent = t.settings_account_title;
  if (spItems[2]) spItems[2].textContent = t.logout_btn;

  // Page title & desc — use active section
  const activeNav = document.querySelector('.nav-item.active');
  if (activeNav) {
    const sec = activeNav.getAttribute('data-section');
    document.getElementById('page-title').textContent = t[sec] || sec;
    if (sec === 'dashboard') {
      const user = localStorage.getItem('pd_user') || 'admin';
      document.getElementById('page-desc').textContent = t.welcome + ' ' + user + ' 👋';
    } else if (t['desc_' + sec]) {
      document.getElementById('page-desc').textContent = t['desc_' + sec];
    }
  }

  // Stat cards
  const statLabels = document.querySelectorAll('.stat-label');
  const statChanges = document.querySelectorAll('.stat-change');
  if (statLabels[0]) statLabels[0].textContent = t.stat1;
  if (statLabels[1]) statLabels[1].textContent = t.stat2;
  if (statLabels[2]) statLabels[2].textContent = t.stat3;
  if (statLabels[3]) statLabels[3].textContent = t.stat4;
  if (statChanges[0]) statChanges[0].textContent = t.up1;
  if (statChanges[1]) statChanges[1].textContent = t.up2;
  if (statChanges[2]) statChanges[2].textContent = t.up3;
  if (statChanges[3]) statChanges[3].textContent = t.dn4;

  // Chart title & months
  const chartTitle = document.querySelector('#section-dashboard .bottom-grid .card:first-child .card-title');
  if (chartTitle) chartTitle.textContent = t.chart_title;
  revenueChart.data.labels = t.months;
  revenueChart.update('none');

  // Activity
  const actTitle = document.querySelector('#section-dashboard .bottom-grid .card:last-child .card-title');
  if (actTitle) actTitle.textContent = t.activity_title;
  const actViewAll = document.querySelector('#section-dashboard .bottom-grid .card:last-child .card-action');
  if (actViewAll) actViewAll.onclick = () => showToast(t.toast_activity);
  const actTexts = document.querySelectorAll('.activity-text');
  const actTimes = document.querySelectorAll('.activity-time');
  const acts = ['act1','act2','act3','act4','act5'];
  acts.forEach((k, i) => { if (actTexts[i]) actTexts[i].textContent = t[k]; if (actTimes[i]) actTimes[i].textContent = t[k+'t']; });

  // Dashboard recent projects table headers
  const dashHeaders = document.querySelectorAll('#section-dashboard table thead th');
  if (dashHeaders.length) {
    dashHeaders[0].textContent = t.th_project;
    dashHeaders[1].textContent = t.th_status;
    dashHeaders[2].textContent = t.th_progress;
    dashHeaders[3].textContent = t.th_team;
    dashHeaders[4].textContent = t.th_deadline;
  }

  // Dashboard recent projects card
  const recentTitle = document.querySelector('#section-dashboard > .card .card-title');
  if (recentTitle) recentTitle.textContent = t.recent_projects;

  // Dashboard project rows
  const dashRows = document.querySelectorAll('#section-dashboard table tbody tr');
  const projKeys = [['proj1','proj1d'],['proj2','proj2d'],['proj3','proj3d'],['proj4','proj4d']];
  dashRows.forEach((row, i) => {
    if (!projKeys[i]) return;
    const pn = row.querySelector('.project-name'); if (pn) pn.textContent = t[projKeys[i][0]];
    const pd = row.querySelector('.project-desc'); if (pd) pd.textContent = t[projKeys[i][1]];
  });

  // Projects section
  const projSectionTitle = document.querySelector('#section-projects .card .card-title');
  if (projSectionTitle) projSectionTitle.textContent = t.all_projects;
  const addProjBtn = document.querySelector('#section-projects .card-action');
  if (addProjBtn) addProjBtn.textContent = t.add_project;
  const projHeaders = document.querySelectorAll('#section-projects table thead th');
  if (projHeaders.length) { projHeaders[0].textContent = t.th_project; projHeaders[1].textContent = t.th_status; projHeaders[2].textContent = t.th_progress; projHeaders[3].textContent = t.th_team; projHeaders[4].textContent = t.th_deadline; }
  const projMini = document.querySelectorAll('#section-projects .mini-stat-lbl');
  if (projMini[0]) projMini[0].textContent = t.total_projects;
  if (projMini[1]) projMini[1].textContent = t.completed;
  if (projMini[2]) projMini[2].textContent = t.in_progress;
  // Project rows in projects section
  const projRows = document.querySelectorAll('#projects-tbody tr');
  const allProjs = [['proj1'],['proj2'],['proj3'],['proj4'],['proj5'],['proj6']];
  projRows.forEach((row, i) => {
    if (!allProjs[i]) return;
    const pn = row.querySelector('.project-name'); if (pn) pn.textContent = t[allProjs[i][0]];
  });

  // Users section
  const userSectionTitle = document.querySelector('#section-users .card .card-title');
  if (userSectionTitle) userSectionTitle.textContent = t.all_users;
  const addUserBtn = document.querySelector('#section-users .card-action');
  if (addUserBtn) addUserBtn.textContent = t.add_user;
  const userHeaders = document.querySelectorAll('#section-users table thead th');
  if (userHeaders.length) { userHeaders[0].textContent = t.th_name; userHeaders[1].textContent = t.th_email; userHeaders[2].textContent = t.th_role; userHeaders[3].textContent = t.th_state; userHeaders[4].textContent = t.th_join; }
  const userMini = document.querySelectorAll('#section-users .mini-stat-lbl');
  if (userMini[0]) userMini[0].textContent = t.total_users;
  if (userMini[1]) userMini[1].textContent = t.new_users;
  if (userMini[2]) userMini[2].textContent = t.retention;

  // Settings section
  const settTitle = document.querySelector('#section-settings .card-title');
  if (settTitle) settTitle.textContent = t.settings_title;
  const lbls = document.querySelectorAll('#section-settings .form-label');
  if (lbls[0]) lbls[0].textContent = t.lbl_username;
  if (lbls[1]) lbls[1].textContent = t.lbl_email;
  if (lbls[2]) lbls[2].textContent = t.lbl_lang;
  const darkLabelText = document.getElementById('dark-label-text');
  if (darkLabelText) darkLabelText.textContent = t.dark_label;
  const darkDescText = document.getElementById('dark-desc-text');
  if (darkDescText) darkDescText.textContent = t.dark_desc;
  const saveBtn = document.getElementById('btn-save-settings');
  if (saveBtn) saveBtn.textContent = t.save_btn;
  const logoutSettBtn = document.getElementById('btn-logout-settings');
  if (logoutSettBtn) logoutSettBtn.textContent = t.logout_btn;

  // Lang select — set to current language
  const langSelEl = document.getElementById('lang-select');
  if (langSelEl) langSelEl.value = lang === 'en' ? 'English' : 'العربية';

  // Modals: Add Project
  const mpTitle = document.querySelector('#modal-add-project .modal-title');
  if (mpTitle) mpTitle.textContent = t.modal_add_project;
  const mpLabels = document.querySelectorAll('#form-add-project .form-label');
  if (mpLabels[0]) mpLabels[0].textContent = t.lbl_proj_name;
  if (mpLabels[1]) mpLabels[1].textContent = t.lbl_proj_status;
  if (mpLabels[2]) mpLabels[2].textContent = t.lbl_proj_team;
  if (mpLabels[3]) mpLabels[3].textContent = t.lbl_proj_deadline;
  const pjName = document.getElementById('proj-name'); if (pjName) pjName.placeholder = t.ph_proj_name;
  const pjTeam = document.getElementById('proj-team'); if (pjTeam) pjTeam.placeholder = t.ph_proj_team;
  const pjDead = document.getElementById('proj-deadline'); if (pjDead) pjDead.placeholder = t.ph_proj_deadline;
  const pjStatus = document.getElementById('proj-status');
  if (pjStatus) pjStatus.innerHTML = `<option>${t.s_new}</option><option>${t.s_progress}</option><option>${t.s_done}</option><option>${t.s_paused}</option>`;
  const mpBtns = document.querySelectorAll('#form-add-project button');
  if (mpBtns[0]) mpBtns[0].textContent = t.cancel;
  if (mpBtns[1]) mpBtns[1].textContent = t.add;

  // Modals: Add User
  const muTitle = document.querySelector('#modal-add-user .modal-title');
  if (muTitle) muTitle.textContent = t.modal_add_user;
  const muLabels = document.querySelectorAll('#form-add-user .form-label');
  if (muLabels[0]) muLabels[0].textContent = t.lbl_full_name;
  if (muLabels[1]) muLabels[1].textContent = t.lbl_email;
  if (muLabels[2]) muLabels[2].textContent = t.lbl_role2;
  const unInput = document.getElementById('user-name-input'); if (unInput) unInput.placeholder = t.ph_full_name;
  const ueInput = document.getElementById('user-email'); if (ueInput) ueInput.placeholder = t.ph_email;
  const roleSelect = document.getElementById('user-role-input');
  if (roleSelect) roleSelect.innerHTML = `<option>${t.r_admin}</option><option>${t.r_dev}</option><option>${t.r_design}</option><option>${t.r_analyst}</option><option>${t.r_user}</option>`;
  const muBtns = document.querySelectorAll('#form-add-user button');
  if (muBtns[0]) muBtns[0].textContent = t.cancel;
  if (muBtns[1]) muBtns[1].textContent = t.add;

  // Logout modal
  const loTitle = document.querySelector('#logout-overlay .modal-title');
  if (loTitle) loTitle.textContent = t.logout_title;
  const loMsg = document.querySelector('#logout-overlay p');
  if (loMsg) loMsg.textContent = t.logout_msg;
  const loBtns = document.querySelectorAll('#logout-overlay button');
  if (loBtns[0]) loBtns[0].textContent = t.cancel;
  if (loBtns[1]) loBtns[1].textContent = t.confirm_logout;

  // Lang select value
  const langSelect = document.getElementById('lang-select');
  if (langSelect) langSelect.value = lang === 'ar' ? 'العربية' : 'English';
}

/* ========== LOAD USER INFO ========== */
window.addEventListener('DOMContentLoaded', function() {
  const user = localStorage.getItem('pd_user') || 'admin';
  document.getElementById('sidebar-avatar').textContent = user.charAt(0).toUpperCase();
  document.getElementById('sidebar-username').textContent = user;

  const settingsUser = document.getElementById('settings-username');
  if (settingsUser) settingsUser.value = user;

  // dark mode
  if (localStorage.getItem('pd_dark') === '1') {
    document.body.classList.add('dark');
    updateDarkUI(true);
  }

  // language
  applyLang(currentLang);

  // Welcome message after lang applied
  document.getElementById('page-desc').textContent = t.welcome + ' ' + user + ' 👋';
});

/* ========== NAVIGATION ========== */
const sections = ['dashboard','projects','users','settings'];

function showSection(name) {
  sections.forEach(s => {
    document.getElementById('section-' + s).style.display = s === name ? '' : 'none';
  });
  document.getElementById('page-title').textContent = t[name] || name;
  if (name === 'dashboard') {
    const user = localStorage.getItem('pd_user') || 'admin';
    document.getElementById('page-desc').textContent = t.welcome + ' ' + user + ' 👋';
  } else {
    document.getElementById('page-desc').textContent = t['desc_' + name] || '';
  }
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.getAttribute('data-section') === name);
  });
  closeAllDropdowns();
}

/* ========== CHART ========== */
const ctx = document.getElementById('revenueChart').getContext('2d');
const revenueChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: i18n[currentLang].months,
    datasets: [
      { label:'Revenue', data:[12000,15500,18200,14800,24500,19000,21000,17500,22000,16000,23500,26000], backgroundColor:'#2563eb', borderRadius:6, borderSkipped:false },
      { label:'Expenses', data:[8000,9500,11000,9800,13500,12000,14000,11500,13000,10000,14500,15000], backgroundColor:'#bfdbfe', borderRadius:6, borderSkipped:false }
    ]
  },
  options: {
    responsive:true, maintainAspectRatio:false,
    plugins:{ legend:{ display:false } },
    scales:{
      x:{ grid:{display:false}, ticks:{font:{family:'Cairo',size:11},color:'#94a3b8'} },
      y:{ grid:{color:'rgba(128,128,128,0.1)'}, ticks:{font:{family:'Cairo',size:11},color:'#94a3b8', callback:v=>'$'+(v/1000).toFixed(0)+'k'} }
    }
  }
});

/* ========== DARK MODE ========== */
function toggleDark() {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('pd_dark', isDark ? '1' : '0');
  updateDarkUI(isDark);
}

function updateDarkUI(isDark) {
  const toggleBtn = document.getElementById('dark-toggle-btn');
  if (toggleBtn) toggleBtn.textContent = isDark ? '☀️' : '🌙';
  const menuItem = document.getElementById('dark-menu-item');
  if (menuItem) menuItem.textContent = isDark ? t.dark_off : t.dark_on;
  const sw = document.getElementById('settings-dark-toggle');
  if (sw) sw.classList.toggle('on', isDark);
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  revenueChart.options.scales.y.grid.color = gridColor;
  revenueChart.update('none');
}

document.getElementById('dark-toggle-btn').addEventListener('click', function(e) {
  e.stopPropagation(); toggleDark();
});

/* ========== LOGOUT ========== */
function confirmLogout() {
  closeAllDropdowns();
  openModal('logout-overlay');
}
function doLogout() {
  closeModal('logout-overlay');
  showToast(t.toast_logout);
  setTimeout(() => {
    localStorage.removeItem('pd_logged');
    localStorage.removeItem('pd_user');
    window.location.href = 'login.html';
  }, 1000);
}

/* ========== MODAL ========== */
function openModal(id)  { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) {
  document.getElementById(id).style.display = 'none';
  // clear validation errors when closing
  const form = document.querySelector('#' + id + ' form');
  if (form) v.clearForm(form);
}
document.querySelectorAll('.modal-backdrop').forEach(m => {
  m.addEventListener('click', function(e) { if (e.target === this) closeModal(this.id); });
});

/* ========== DROPDOWNS ========== */
function closeAllDropdowns() {
  ['notif-panel','settings-panel','user-menu','search-results'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
}
function toggleDropdown(id) {
  const el = document.getElementById(id);
  const isOpen = el.style.display === 'block';
  closeAllDropdowns();
  if (!isOpen) el.style.display = 'block';
}
document.getElementById('btn-notif').addEventListener('click', function(e) { e.stopPropagation(); toggleDropdown('notif-panel'); });
document.getElementById('btn-settings-topbar').addEventListener('click', function(e) { e.stopPropagation(); toggleDropdown('settings-panel'); });
document.getElementById('user-card-btn').addEventListener('click', function(e) { e.stopPropagation(); toggleDropdown('user-menu'); });
document.addEventListener('click', closeAllDropdowns);
document.querySelectorAll('.dropdown-menu').forEach(d => { d.addEventListener('click', e => e.stopPropagation()); });

/* ========== SEARCH ========== */
const searchInput   = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
searchInput.addEventListener('click', e => e.stopPropagation());
searchInput.addEventListener('input', function() {
  const q = this.value.trim();
  if (!q) { searchResults.style.display = 'none'; return; }
  const data = [
    {title: t.proj1, section:'projects'},{title: t.proj2, section:'projects'},
    {title: t.proj3, section:'projects'},{title: t.proj4, section:'projects'},
    {title: t.proj5, section:'projects'},{title: t.proj6, section:'projects'},
    {title: 'أحمد محمد', section:'users'},{title: 'سارة علي', section:'users'},
    {title: 'Ahmed Mohamed', section:'users'},{title: 'Sara Ali', section:'users'},
    {title: t.settings, section:'settings'},{title: t.projects, section:'projects'},{title: t.users, section:'users'},
  ];
  const found = data.filter(d => d.title.toLowerCase().includes(q.toLowerCase()));
  if (!found.length) { searchResults.style.display = 'none'; return; }
  searchResults.innerHTML = found.map(d => `
    <div class="search-result-item" onclick="goSearch('${d.section}')">
      <span>${d.title}</span><span class="search-tag">${t[d.section]}</span>
    </div>`).join('');
  searchResults.style.display = 'block';
});
function goSearch(sec) { showSection(sec); searchInput.value = ''; searchResults.style.display = 'none'; }

/* ========== VALIDATION HELPERS ========== */
const v = {
  msgs: {
    ar: {
      required:    'هذا الحقل مطلوب',
      minLen:      (n) => `الحد الأدنى ${n} أحرف`,
      maxLen:      (n) => `الحد الأقصى ${n} حرفاً`,
      numOnly:     'أدخل رقماً صحيحاً',
      minNum:      (n) => `الحد الأدنى ${n}`,
      maxNum:      (n) => `الحد الأقصى ${n}`,
      emailFmt:    'البريد الإلكتروني غير صحيح',
      nameFmt:     'لا يجوز إدخال أرقام أو رموز',
      deadlineFmt: 'مثال صحيح: يوليو 2026 أو July 2026',
      emailExists: 'هذا البريد مستخدم بالفعل',
      usernameMin: 'اسم المستخدم 3 أحرف على الأقل',
    },
    en: {
      required:    'This field is required',
      minLen:      (n) => `Minimum ${n} characters`,
      maxLen:      (n) => `Maximum ${n} characters`,
      numOnly:     'Enter a valid number',
      minNum:      (n) => `Minimum value is ${n}`,
      maxNum:      (n) => `Maximum value is ${n}`,
      emailFmt:    'Invalid email address',
      nameFmt:     'No numbers or special characters allowed',
      deadlineFmt: 'Example: July 2026 or يوليو 2026',
      emailExists: 'This email is already used',
      usernameMin: 'Username must be at least 3 characters',
    }
  },

  // get message in current lang — reads currentLang at call time, not at init
  m(key, arg) {
    const lang = (typeof currentLang !== 'undefined' && currentLang === 'en') ? 'en' : 'ar';
    const fn = this.msgs[lang][key];
    return typeof fn === 'function' ? fn(arg) : fn;
  },

  // show error under input
  setError(input, msg) {
    input.classList.add('input-error');
    let err = input.parentElement.querySelector('.field-error');
    if (!err) {
      err = document.createElement('div');
      err.className = 'field-error';
      input.parentElement.appendChild(err);
    }
    err.textContent = msg;
  },

  // clear error
  clearError(input) {
    input.classList.remove('input-error');
    const err = input.parentElement.querySelector('.field-error');
    if (err) err.remove();
  },

  // clear all errors in a form
  clearForm(form) {
    form.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
    form.querySelectorAll('.field-error').forEach(el => el.remove());
  },

  // validate one field — returns true if valid
  check(input, rules) {
    const val = input.value.trim();

    if (rules.required && !val) {
      this.setError(input, this.m('required')); return false;
    }
    if (val && rules.minLen && val.length < rules.minLen) {
      this.setError(input, this.m('minLen', rules.minLen)); return false;
    }
    if (val && rules.maxLen && val.length > rules.maxLen) {
      this.setError(input, this.m('maxLen', rules.maxLen)); return false;
    }
    if (val && rules.numOnly && isNaN(val)) {
      this.setError(input, this.m('numOnly')); return false;
    }
    if (val && rules.minNum !== undefined && Number(val) < rules.minNum) {
      this.setError(input, this.m('minNum', rules.minNum)); return false;
    }
    if (val && rules.maxNum !== undefined && Number(val) > rules.maxNum) {
      this.setError(input, this.m('maxNum', rules.maxNum)); return false;
    }
    if (val && rules.emailFmt && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      this.setError(input, this.m('emailFmt')); return false;
    }
    if (val && rules.nameFmt && /[0-9!@#$%^&*()_+=\[\]{};':"\\|,.<>\/?]/.test(val)) {
      this.setError(input, this.m('nameFmt')); return false;
    }
    if (val && rules.deadlineFmt && !/^[\u0600-\u06FFa-zA-Z][\u0600-\u06FFa-zA-Z\s]+ \d{4}$/.test(val)) {
      this.setError(input, this.m('deadlineFmt')); return false;
    }
    if (val && rules.emailExists) {
      const emails = [...document.querySelectorAll('#users-tbody td:nth-child(2)')].map(td => td.textContent.trim().toLowerCase());
      if (emails.includes(val.toLowerCase())) {
        this.setError(input, this.m('emailExists')); return false;
      }
    }
    this.clearError(input); return true;
  }
};

// live clear error on input
function liveValidate(input, rules) {
  input.addEventListener('input', () => {
    if (input.value.trim()) v.clearError(input);
  });
  input.addEventListener('blur', () => {
    if (input.value.trim()) v.check(input, rules);
  });
}

/* ========== ADD PROJECT ========== */
(function() {
  const fName     = document.getElementById('proj-name');
  const fTeam     = document.getElementById('proj-team');
  const fDeadline = document.getElementById('proj-deadline');
  liveValidate(fName,     { required: true, minLen: 3, maxLen: 60 });
  liveValidate(fTeam,     { required: true, numOnly: true, minNum: 1, maxNum: 100 });
  liveValidate(fDeadline, { required: true, deadlineFmt: true });
})();

document.getElementById('form-add-project').addEventListener('submit', function(e) {
  e.preventDefault();
  const fName     = document.getElementById('proj-name');
  const fTeam     = document.getElementById('proj-team');
  const fDeadline = document.getElementById('proj-deadline');

  const ok = [
    v.check(fName,     { required: true, minLen: 3, maxLen: 60 }),
    v.check(fTeam,     { required: true, numOnly: true, minNum: 1, maxNum: 100 }),
    v.check(fDeadline, { required: true, deadlineFmt: true }),
  ].every(Boolean);

  if (!ok) return;

  const status = document.getElementById('proj-status').value;
  const map = { [t.s_done]:'badge-green', [t.s_progress]:'badge-blue', [t.s_paused]:'badge-amber', [t.s_new]:'badge-red' };
  const row = `<tr>
    <td><div class="project-name">${fName.value.trim()}</div></td>
    <td><span class="badge ${map[status]||'badge-blue'}">${status}</span></td>
    <td><div class="progress-wrap"><div class="progress-bar"><div class="progress-fill" style="width:5%"></div></div><span class="progress-pct">5%</span></div></td>
    <td>${fTeam.value.trim()}</td>
    <td>${fDeadline.value.trim()}</td>
  </tr>`;
  document.getElementById('projects-tbody').insertAdjacentHTML('afterbegin', row);
  v.clearForm(this);
  this.reset();
  closeModal('modal-add-project');
  showToast(t.toast_project);
});

/* ========== ADD USER ========== */
(function() {
  const fName  = document.getElementById('user-name-input');
  const fEmail = document.getElementById('user-email');
  liveValidate(fName,  { required: true, minLen: 3, maxLen: 50, nameFmt: true });
  liveValidate(fEmail, { required: true, emailFmt: true });
})();

document.getElementById('form-add-user').addEventListener('submit', function(e) {
  e.preventDefault();
  const fName  = document.getElementById('user-name-input');
  const fEmail = document.getElementById('user-email');
  const fRole  = document.getElementById('user-role-input');

  const ok = [
    v.check(fName,  { required: true, minLen: 3, maxLen: 50, nameFmt: true }),
    v.check(fEmail, { required: true, emailFmt: true, emailExists: true }),
  ].every(Boolean);

  if (!ok) return;

  const now = new Date();
  const month = t.months[now.getMonth()];
  const row = `<tr>
    <td><div class="project-name">${fName.value.trim()}</div></td>
    <td style="color:var(--text-muted)">${fEmail.value.trim()}</td>
    <td>${fRole.value}</td>
    <td><span class="badge badge-green">${t.badge_active}</span></td>
    <td>${month} ${now.getFullYear()}</td>
  </tr>`;
  document.getElementById('users-tbody').insertAdjacentHTML('afterbegin', row);
  v.clearForm(this);
  this.reset();
  closeModal('modal-add-user');
  showToast(t.toast_user);
});

/* ========== LANGUAGE SELECT — live change ========== */
document.addEventListener('DOMContentLoaded', function() {
  const langSel = document.getElementById('lang-select');
  if (langSel) {
    langSel.addEventListener('change', function() {
      const chosen = this.value === 'English' ? 'en' : 'ar';
      applyLang(chosen);
    });
  }
});

/* ========== SAVE SETTINGS ========== */
document.getElementById('btn-save-settings').addEventListener('click', function() {
  const inp = document.getElementById('settings-username');
  const newName = inp.value.trim();

  // validate username
  if (!newName) {
    v.setError(inp, v.m('required')); return;
  }
  if (newName.length < 3) {
    v.setError(inp, v.m('usernameMin')); return;
  }
  v.clearError(inp);

  // validate email
  const emailInp = document.getElementById('settings-email');
  const email = emailInp.value.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    v.setError(emailInp, v.m('emailFmt')); return;
  }
  v.clearError(emailInp);

  localStorage.setItem('pd_user', newName);
  document.getElementById('sidebar-username').textContent = newName;
  document.getElementById('sidebar-avatar').textContent = newName.charAt(0).toUpperCase();
  showToast(t.toast_saved);
});

// live clear on settings inputs
document.getElementById('settings-username').addEventListener('input', function() { v.clearError(this); });
document.getElementById('settings-email').addEventListener('blur', function() {
  const val = this.value.trim();
  if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) v.setError(this, v.m('emailFmt'));
  else v.clearError(this);
});

/* ========== TOAST ========== */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.display = 'block';
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.style.display = 'none', 400); }, 2500);
}
