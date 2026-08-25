// ===== 页面元数据（名称 + 面包屑路径） =====
const pageMeta = {
  // 首页
  'home': { name: '首页', path: [] },
  // 作业过程管控（隶属现场作业管理）
  'job-monitor': { name: '作业实时监控', path: ['现场作业管理', '作业过程管控'] },
  'job-alert': { name: '作业预警处置', path: ['现场作业管理', '作业过程管控'] },
  'job-alert-detail': { name: '作业预警详情', path: ['现场作业管理', '作业过程管控', '作业预警处置'] },
  'job-alert-dispose': { name: '预警处置', path: ['现场作业管理', '作业过程管控', '作业预警处置'] },
  // 日常监测预警
  'daily-monitor': { name: '日常实时监控', path: ['日常监测预警'] },
  'daily-alert': { name: '日常预警处置', path: ['日常监测预警'] },
  'daily-alert-detail': { name: '日常预警详情', path: ['日常监测预警', '日常预警处置'] },
  'daily-alert-dispose': { name: '预警处置', path: ['日常监测预警', '日常预警处置'] },
  // 设备与算法管理
  'video-device': { name: '视频设备管理', path: ['设备与算法管理'] },
  'video-device-add': { name: '新增视频设备', path: ['设备与算法管理', '视频设备管理'] },
  'sensor': { name: '传感器管理', path: ['设备与算法管理'] },
  'sensor-add': { name: '新增传感器', path: ['设备与算法管理', '传感器管理'] },
  'algo-box': { name: '算法盒子管理', path: ['设备与算法管理'] },
  'algobox-add': { name: '新增算法盒子', path: ['设备与算法管理', '算法盒子管理'] },
  // 现场作业管理
  'plan-maintain': { name: '作业计划维护', path: ['现场作业管理', '作业计划管理'] },
  'plan-maintain-add': { name: '新增作业计划', path: ['现场作业管理', '作业计划管理', '作业计划维护'] },
  'plan-approve': { name: '作业计划审批', path: ['现场作业管理', '作业计划管理'] },
  'plan-detail': { name: '作业计划详情', path: ['现场作业管理', '作业计划管理'] },
  'record-apply': { name: '作业备案申请', path: ['现场作业管理', '现场作业备案'] },
  'record-apply-add': { name: '新增作业备案', path: ['现场作业管理', '现场作业备案', '作业备案申请'] },
  'record-approve': { name: '作业备案审批', path: ['现场作业管理', '现场作业备案'] },
  'record-detail': { name: '作业备案详情', path: ['现场作业管理', '现场作业备案'] },
  'ticket-manage': { name: '作业票管理', path: ['现场作业管理', '智能作业票'] },
  'ticket-template': { name: '作业票模板库', path: ['现场作业管理', '智能作业票'] },
  'ticket-generate': { name: '作业票生成', path: ['现场作业管理', '智能作业票', '作业票管理'] },
  'field-list': { name: '现场作业清单', path: ['现场作业管理', '作业过程管控'] },
  'field-history': { name: '历史作业信息', path: ['现场作业管理', '作业过程管控'] },
  'personnel': { name: '作业人员管理', path: ['现场作业管理'] },
  'personnel-add': { name: '新增作业人员', path: ['现场作业管理', '作业人员管理'] },
  'alert-config': { name: '作业预警配置', path: ['现场作业管理'] },
  'alert-config-add': { name: '新增预警规则', path: ['现场作业管理', '作业预警配置'] },
};

// ===== 页面导航 =====
function navTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (navItem) navItem.classList.add('active');
  // 展开父级菜单
  if (navItem) {
    let parent = navItem.parentElement;
    while (parent && parent.classList.contains('nav-sub')) {
      if (!parent.classList.contains('show')) {
        parent.classList.add('show');
        const trigger = parent.previousElementSibling;
        if (trigger) trigger.classList.add('expanded');
      }
      parent = parent.parentElement;
    }
  }
  const pg = document.getElementById('page-' + pageId);
  if (pg) {
    pg.classList.add('active');
  } else {
    showPlaceholderPage(pageId);
  }
  // 更新面包屑
  const meta = pageMeta[pageId];
  const bc = document.getElementById('breadcrumb');
  if (meta) {
    let html = '';
    meta.path.forEach(p => { html += `<span>${p}</span><span class="sep">/</span>`; });
    html += `<span class="current">${meta.name}</span>`;
    bc.innerHTML = html;
  }
  // 滚动到顶部
  const content = document.querySelector('.content');
  if (content) content.scrollTop = 0;
}

// ===== 新页签打开页面 =====
function openPageInNewTab(pageId) {
  var base = window.location.pathname.split('?')[0].split('#')[0];
  var url = base + '?page=' + encodeURIComponent(pageId);
  window.open(url, '_blank');
}

// ===== 根据 URL 参数初始化页面 =====
function initPageFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const pageId = params.get('page');
  if (pageId && document.getElementById('page-' + pageId)) {
    navTo(pageId);
  }
}

// ===== 占位页面（其他模块） =====
function showPlaceholderPage(pageId) {
  const meta = pageMeta[pageId];
  if (!meta) return;
  let placeholder = document.getElementById('page-placeholder');
  if (!placeholder) {
    placeholder = document.createElement('div');
    placeholder.id = 'page-placeholder';
    placeholder.className = 'page';
    document.querySelector('.content').appendChild(placeholder);
  }
  const moduleName = meta.path[0] || '管控平台';
  placeholder.innerHTML = `
    <div class="placeholder-page" style="padding-top:0;">
      <div class="pp-icon">
        <svg viewBox="0 0 1024 1024" fill="currentColor"><path d="M942.2 486.2C847.4 286.5 704.1 186 512 186c-192.2 0-335.4 100.5-430.2 300.3a60.3 60.3 0 0 0 0 51.5C176.6 737.5 319.9 838 512 838c192.2 0 335.4-100.5 430.2-300.3 7.7-16.2 7.7-35 0-51.5zM512 766c-161.3 0-279.4-81.8-362.7-254C232.6 339.8 350.7 258 512 258c161.3 0 279.4 81.8 362.7 254C791.5 684.2 673.4 766 512 766zm-4-430c-97.2 0-176 78.8-176 176s78.8 176 176 176 176-78.8 176-176-78.8-176-176-176zm0 288c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z"/></svg>
      </div>
      <div class="pp-title">${meta.name}</div>
      <div class="pp-desc">该功能属于「${moduleName}」模块，当前原型重点展示「作业过程管控」「日常监测预警」「设备与算法管理」「智能作业票」等模块。其他功能将在后续版本中建设。</div>
      <div class="pp-features">
        <div class="pp-feature">
          <div class="pf-circle"><svg viewBox="0 0 1024 1024" width="22" height="22" fill="currentColor"><path d="M942.2 486.2C847.4 286.5 704.1 186 512 186c-192.2 0-335.4 100.5-430.2 300.3a60.3 60.3 0 0 0 0 51.5C176.6 737.5 319.9 838 512 838c192.2 0 335.4-100.5 430.2-300.3 7.7-16.2 7.7-35 0-51.5z"/></svg></div>
          <div class="pf-name">功能规划中</div>
        </div>
        <div class="pp-feature">
          <div class="pf-circle"><svg viewBox="0 0 1024 1024" width="22" height="22" fill="currentColor"><path d="M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32z"/></svg></div>
          <div class="pf-name">待需求设计</div>
        </div>
        <div class="pp-feature">
          <div class="pf-circle"><svg viewBox="0 0 1024 1024" width="22" height="22" fill="currentColor"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"/></svg></div>
          <div class="pf-name">后续建设</div>
        </div>
      </div>
    </div>`;
  placeholder.classList.add('active');
}

// ===== 多级菜单折叠 =====
document.querySelectorAll('.nav-item[data-nav]').forEach(item => {
  item.addEventListener('click', (e) => {
    e.stopPropagation();
    item.classList.toggle('expanded');
    const sub = item.nextElementSibling;
    if (sub && sub.classList.contains('nav-sub')) {
      sub.classList.toggle('show');
    }
  });
});

// ===== 页面导航点击 =====
document.querySelectorAll('.nav-item[data-page]').forEach(item => {
  item.addEventListener('click', (e) => {
    e.stopPropagation();
    navTo(item.dataset.page);
  });
});

// ===== 模态框 =====
function showModal(id) { document.getElementById(id).classList.add('show'); }
function hideModal(id) { document.getElementById(id).classList.remove('show'); }
// 兼容作业票模块的弹窗函数别名
function openModal(id) { showModal(id); }
function closeModal(id) { hideModal(id); }

// ===== 详情页 tabs 切换 =====
function switchTab(scopeId, idx) {
  let root = document.getElementById(scopeId)
    || document.getElementById('page-' + scopeId)
    || document.getElementById('modal-' + scopeId);
  if (!root) return;
  root.querySelectorAll('.detail-tab').forEach((t, i) => t.classList.toggle('active', i === idx));
  root.querySelectorAll('.detail-pane').forEach((p, i) => p.classList.toggle('active', i === idx));
}

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('show'); });
});

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
  initPageFromUrl();
  // 渲染作业票台账表格
  if (typeof renderLedgerTable === 'function') renderLedgerTable();
  // 初始化作业票生成步骤摘要
  if (typeof initStepSummaries === 'function') initStepSummaries();
});
