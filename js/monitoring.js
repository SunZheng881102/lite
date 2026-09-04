// ===== 监测预警模块 =====

// 模态框快捷函数
function showAlarmDetail() { showModal('modal-alarm-detail'); }
function showPlatformJump() { showModal('modal-platform'); }
function showSwitchJob() { renderJobList(); showModal('modal-switch-job'); }

// 系统内跳转：作业预警详情
function openJobAlertDetail(source) {
  var isTicket = source === 'ticket';
  var tab = document.getElementById('job-alert-source-tab');
  var title = document.getElementById('job-alert-source-title');
  var badge = document.getElementById('job-alert-source-badge');
  var extra = document.getElementById('job-alert-ticket-extra');
  var section = document.getElementById('job-alert-source-section');
  if (tab) tab.textContent = isTicket ? '作业票信息' : '备案信息';
  if (title) title.textContent = isTicket ? '作业票信息' : '备案信息';
  if (badge) { badge.textContent = '来源：' + (isTicket ? '智能作业票' : '作业备案'); badge.className = 'tag ' + (isTicket ? 'tag-purple' : 'tag-info'); }
  if (extra) extra.style.display = isTicket ? 'block' : 'none';
  if (section) section.classList.toggle('ticket-source', isTicket);
  navTo('job-alert-detail');
}

// 系统内跳转：日常预警详情
function openDailyAlertDetail() {
  navTo('daily-alert-detail');
}

// 打开作业预警处置弹窗
function openJobAlertDispose() {
  showModal('modal-job-alert-dispose');
}

// ===== 公共图标 / 渲染助手（组件化复用） =====
// 摄像头图标（与 SVG sprite #i-eye 同源）
var CAMERA_ICON = '<svg viewBox="0 0 1024 1024" fill="currentColor"><path d="M942.2 486.2C847.4 286.5 704.1 186 512 186c-192.2 0-335.4 100.5-430.2 300.3a60.3 60.3 0 0 0 0 51.5C176.6 737.5 319.9 838 512 838c192.2 0 335.4-100.5 430.2-300.3 7.7-16.2 7.7-35 0-51.5zM512 766c-161.3 0-279.4-81.8-362.7-254C232.6 339.8 350.7 258 512 258c161.3 0 279.4 81.8 362.7 254C791.5 684.2 673.4 766 512 766zm-4-430c-97.2 0-176 78.8-176 176s78.8 176 176 176 176-78.8 176-176-78.8-176-176-176zm0 288c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z"></path></svg>';

// 报警缩略图图标
var ALARM_THUMB_ICON = '<svg viewBox="0 0 1024 1024" fill="currentColor"><path d="M942.2 486.2C847.4 286.5 704.1 186 512 186c-192.2 0-335.4 100.5-430.2 300.3a60.3 60.3 0 0 0 0 51.5C176.6 737.5 319.9 838 512 838c192.2 0 335.4-100.5 430.2-300.3 7.7-16.2 7.7-35 0-51.5z"></path></svg>';

// 构建监控点位（摄像头）DOM 字符串，供作业/日常监控复用
function buildMonitorPointHTML(cam, idx, opts) {
  opts = opts || {};
  var statusColor = cam.status === 'alarm' ? 'var(--danger)' : (cam.status === 'online' ? 'var(--success)' : 'var(--text-muted)');
  var alarmBadge = cam.status === 'alarm' ? '<span class="point-alarm">' + (cam.alarmType || '报警') + '</span>' : '';
  var algosHtml = (cam.algos || []).map(function(a) { return '<span class="point-algo">' + a + '</span>'; }).join('');
  var classes = 'monitor-point' + (idx === 0 ? ' active' : '') + (cam.status === 'alarm' ? ' alarm' : '');
  var attr = opts.working !== undefined ? ' data-working="' + opts.working + '"' : '';
  var alarmLine = opts.alarmLine ? '<div class="point-alarm-line">' + opts.alarmLine + '</div>' : '';
  return '<div class="' + classes + '"' + attr + ' onclick="selectPoint(this)">' +
    '<div class="point-icon">' + CAMERA_ICON + '</div>' +
    '<div class="point-info">' +
      '<div class="point-name">' + cam.name + '</div>' +
      '<div class="point-code">' + cam.code + '<span class="point-divider">·</span>' + cam.position + '<span class="point-divider">·</span>' + cam.device + '</div>' +
      '<div class="point-meta">' + algosHtml + alarmBadge + '</div>' +
      alarmLine +
    '</div>' +
    '<div class="point-status" style="background:' + statusColor + '"></div>' +
  '</div>';
}

// 构建报警信息流条目 DOM 字符串
function buildAlarmFeedItemHTML(alarm, onClickAttr) {
  var thumbStyle = alarm.color ? 'style="background:' + alarm.color + '"' : '';
  return '<div class="alarm-feed-item"' + (onClickAttr ? ' ' + onClickAttr : '') + '>' +
    '<div class="alarm-thumb" ' + thumbStyle + '>' + ALARM_THUMB_ICON + '</div>' +
    '<div class="alarm-info"><div class="alarm-type">' + alarm.type + '</div><div class="alarm-meta">' + alarm.loc + '</div></div>' +
    '<div class="alarm-time">' + alarm.time + '</div>' +
  '</div>';
}

// ===== 切换作业 =====
var currentJobId = 'job-001';
var jobData = [
  {
    id: 'job-001', type: '动火作业', typeColor: 'var(--orange)',
    title: '焊接车间B管线维修', ticket: 'ZY-2026-0813-001',
    manager: '张明', guardian: '李强', time: '08:00 - 17:00',
    cameras: [
      { name: '车间B-焊接区', code: 'CAM_001', position: '一楼东侧', device: '智能球形摄像机', status: 'alarm', algos: ['安全帽检测','烟火检测','人员闯入检测'], alarmType: '安全帽未佩戴' },
      { name: '车间B-出入口', code: 'CAM_003', position: '仓库区主通道', device: '智能球形摄像机', status: 'online', algos: ['工服检测','漏油检测','人员闯入检测'] },
      { name: '2号车间出口', code: 'CAM_002', position: '一楼西侧', device: '智能球形摄像机', status: 'offline', algos: ['工服检测','人员闯入检测'] }
    ],
    videoTitle: '车间B-焊接区', videoCode: 'CAM_001', videoPosition: '一楼东侧', videoDevice: '智能球形摄像机',
    alarms: [
      { type: '安全帽未佩戴', loc: '车间B-焊接区 · Cam-008', time: '10:23', color: '' },
      { type: '安全帽未佩戴', loc: '车间B-焊接区 · Cam-008', time: '09:45', color: 'linear-gradient(135deg,#ffa39e,#ff7875)' }
    ]
  },
  {
    id: 'job-002', type: '有限空间作业', typeColor: 'var(--purple)',
    title: '污水处理池清淤作业', ticket: 'ZY-2026-0814-002',
    manager: '王伟', guardian: '刘洋', time: '09:00 - 16:00',
    cameras: [
      { name: '污水池-入口', code: 'CAM_012', position: '污水池东侧', device: '枪型摄像机', status: 'online', algos: ['人员进出','安全帽检测'] },
      { name: '污水池-内部', code: 'CAM_013', position: '污水池内部', device: '防爆摄像机', status: 'online', algos: ['人员聚集','滞留检测'] }
    ],
    videoTitle: '污水池-入口', videoCode: 'CAM_012', videoPosition: '污水池东侧', videoDevice: '枪型摄像机',
    alarms: [
      { type: '人员滞留预警', loc: '污水池-内部 · Cam-013', time: '10:05', color: 'linear-gradient(135deg,#ffd591,#ffa940)' }
    ]
  },
  {
    id: 'job-003', type: '高处作业', typeColor: 'var(--cyan)',
    title: '车间A屋顶防水维修', ticket: 'ZY-2026-0814-003',
    manager: '陈刚', guardian: '赵磊', time: '08:30 - 12:00',
    cameras: [
      { name: '车间A-屋顶北侧', code: 'CAM_005', position: '屋顶北侧', device: '球型摄像机', status: 'online', algos: ['安全帽检测','高处坠落'] },
      { name: '车间A-屋顶南侧', code: 'CAM_006', position: '屋顶南侧', device: '球型摄像机', status: 'online', algos: ['安全帽检测','区域入侵'] },
      { name: '车间A-地面通道', code: 'CAM_007', position: '地面通道', device: '枪型摄像机', status: 'offline', algos: ['人员聚集','安全帽检测'] }
    ],
    videoTitle: '车间A-屋顶北侧', videoCode: 'CAM_005', videoPosition: '屋顶北侧', videoDevice: '球型摄像机',
    alarms: []
  }
];

function renderJobList() {
  var tbody = document.getElementById('switch-job-tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  jobData.forEach(function(job, idx) {
    var tr = document.createElement('tr');
    if (job.id === currentJobId) tr.style.background = 'var(--primary-light)';
    var actionHtml = job.id === currentJobId
      ? '<span class="tag tag-success">当前</span>'
      : '<button class="btn btn-primary btn-sm" onclick="switchJob(\'' + job.id + '\')">切换</button>';
    tr.innerHTML =
      '<td class="center">' + (idx + 1) + '</td>' +
      '<td><span class="tag" style="background:' + job.typeColor + '1a;color:' + job.typeColor + ';border:1px solid ' + job.typeColor + '33">' + job.type + '</span></td>' +
      '<td>' + job.title + '</td>' +
      '<td>' + job.ticket + '</td>' +
      '<td>' + job.manager + '</td>' +
      '<td>' + job.guardian + '</td>' +
      '<td>' + job.time + '</td>' +
      '<td class="center">' + actionHtml + '</td>';
    tbody.appendChild(tr);
  });
}

function switchJob(jobId) {
  var job = jobData.find(function(j) { return j.id === jobId; });
  if (!job) return;
  currentJobId = jobId;

  // 更新作业横幅
  var banner = document.querySelector('#page-job-monitor .job-banner');
  if (banner) {
    banner.querySelector('.job-title').textContent = job.type + ' - ' + job.title;
    var metas = banner.querySelectorAll('.job-meta');
    metas[0].textContent = '作业票编号：' + job.ticket;
    metas[1].textContent = '负责人：' + job.manager;
    metas[2].textContent = '监护人：' + job.guardian;
    metas[3].textContent = '作业时间：' + job.time;
  }

  // 更新摄像头列表
  var camHeader = document.querySelector('#page-job-monitor .monitor-left-header');
  if (camHeader) {
    camHeader.innerHTML = '<svg viewBox="0 0 1024 1024" width="16" height="16" fill="var(--primary)"><path d="M942.2 486.2C847.4 286.5 704.1 186 512 186c-192.2 0-335.4 100.5-430.2 300.3a60.3 60.3 0 0 0 0 51.5C176.6 737.5 319.9 838 512 838c192.2 0 335.4-100.5 430.2-300.3 7.7-16.2 7.7-35 0-51.5z"/></svg>已绑定摄像头（' + job.cameras.length + '）';
  }
  var camList = document.querySelector('#page-job-monitor .monitor-left-list');
  if (camList) {
    camList.innerHTML = job.cameras.map(function(cam, idx) { return buildMonitorPointHTML(cam, idx); }).join('');
  }

  // 更新视频面板标题与信息
  var videoTitle = document.querySelector('#page-job-monitor .monitor-right-title');
  if (videoTitle) videoTitle.textContent = job.videoTitle + ' · 实时监控';
  var videoInfoCode = document.getElementById('job-video-code');
  var videoInfoPosition = document.getElementById('job-video-position');
  var videoInfoDevice = document.getElementById('job-video-device');
  var videoInfoStatus = document.getElementById('job-video-status');
  if (videoInfoCode) videoInfoCode.textContent = job.videoCode || '—';
  if (videoInfoPosition) videoInfoPosition.textContent = job.videoPosition || '—';
  if (videoInfoDevice) videoInfoDevice.textContent = job.videoDevice || '—';
  if (videoInfoStatus) videoInfoStatus.textContent = '在线';

  // 更新摄像头信息区算法标签
  var mciAlgos = document.querySelector('#page-job-monitor .mci-algos');
  if (mciAlgos && job.cameras.length > 0) {
    var firstCam = job.cameras[0];
    var algoHtml = '<span class="text-sm text-muted">已启用算法</span>';
    (firstCam.algos || []).forEach(function(a) {
      algoHtml += '<span class="tag tag-info">' + a + '</span>';
    });
    mciAlgos.innerHTML = algoHtml;
  }

  // 更新报警信息流
  var alarmFeed = document.querySelector('#page-job-monitor .alarm-feed');
  if (alarmFeed) {
    var alarmCount = job.alarms.length;
    var html = '<div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:8px;display:flex;align-items:center;gap:6px"><svg viewBox="0 0 1024 1024" width="14" height="14" fill="var(--danger)"><path d="M832 64H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32z"/></svg>作业期间报警（' + alarmCount + '条）</div>';
    if (alarmCount === 0) {
      html += '<div style="text-align:center;padding:24px 0;color:var(--text-muted);font-size:13px">暂无报警记录</div>';
    } else {
      job.alarms.forEach(function(alarm) {
        html += buildAlarmFeedItemHTML(alarm, 'onclick="openJobAlertDetail()"');
      });
    }
    alarmFeed.innerHTML = html;
  }

  hideModal('modal-switch-job');
}

// ===== 监控点位选择 =====
function selectPoint(el) {
  el.parentElement.querySelectorAll('.monitor-point').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
}

// ===== 来源标签切换（通用） =====
function switchSourceTab(btn) {
  btn.parentElement.querySelectorAll('.source-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

// ===== 视频设备类型字段切换 =====
function toggleVDFields() {
  const type = document.getElementById('vd-type-select').value;
  const nvrBlock = document.getElementById('vd-fields-nvr');
  const ipcBlock = document.getElementById('vd-fields-ipc');
  const ballBlock = document.getElementById('vd-fields-ball');
  if (nvrBlock) nvrBlock.style.display = type === 'nvr' ? 'block' : 'none';
  if (ipcBlock) ipcBlock.style.display = type === 'ipc' ? 'block' : 'none';
  if (ballBlock) ballBlock.style.display = type === 'ball' ? 'block' : 'none';
}

// ===== 传感器型号及采集报警字段联动 =====
var SENSOR_MODEL_OPTIONS = {
  combustible: ['HK400(LoRa)', 'GT-GDC810', 'KG800B'],
  oxygen: ['O2-200', 'MIC-500-O2'],
  toxic: ['CO-100', 'H2S-200'],
  temperature: ['通用-001', 'RS-WS-N01', 'TH-100'],
  smoke: ['DH-HY-SA2GA-A', 'JTY-GF-JBF-VS10C（移动）', 'JTY-GF-JBF-VS11C', 'JBF-VH76N', 'JTY-GD-01', 'HM-610'],
  liquid: ['NP-FSS101', 'NT8162C', 'MD-S401X', 'BW-LS05'],
  
  pressure: ['BW-PS016', 'MD-S122', 'NT8161C', 'NP-FSS100'],
  flow: ['通用-001', 'LUGB-DN50'],
  tilt: ['EN100-C-S'],
  pm: ['JYYCNEW01'],
  power: ['DH-HY-SDM32A-1N', 'DH-HY-SDM32A-2', 'DH-HY-SDM32A-3N', 'DH-HY-SDM32A-4'],
  
};

var SENSOR_CONFIG_FIELDS = {
  combustible:
    '<div class="form-item"><label>报警条件<span class="req">*</span></label><select><option>大于等于</option><option>大于</option></select></div>' +
    '<div class="form-item"><label>一级报警阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="20" min="0" step="0.1"><span>%LEL</span></div></div>' +
    '<div class="form-item"><label>二级报警阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="40" min="0" step="0.1"><span>%LEL</span></div></div>',
  oxygen:
    '<div class="form-item"><label>低限报警阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="19.5" min="0" step="0.1"><span>%</span></div></div>' +
    '<div class="form-item"><label>高限报警阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="23.5" min="0" step="0.1"><span>%</span></div></div>',
  toxic:
    '<div class="form-item full"><div class="sensor-config-header"><div><label>气体测点配置<span class="req">*</span></label><div class="hint">一个传感器可配置多个气体测点，各气体分别设置报警条件和阈值</div></div><button class="btn btn-sm" type="button" onclick="addToxicGasRow()">＋ 添加气体</button></div>' +
    '<div class="sensor-config-table-wrap"><table class="sensor-config-table"><thead><tr><th>气体类型</th><th>报警条件</th><th>报警阈值</th><th>恢复阈值</th><th style="width:64px">操作</th></tr></thead><tbody id="toxic-gas-rows"></tbody></table></div></div>',
  temperature:
    '<div class="form-item"><label>温度下限</label><div class="input-unit"><input type="number" value="-10" step="0.1"><span>℃</span></div></div>' +
    '<div class="form-item"><label>温度上限</label><div class="input-unit"><input type="number" value="50" step="0.1"><span>℃</span></div></div>' +
    '<div class="form-item"><label>湿度下限</label><div class="input-unit"><input type="number" value="20" min="0" step="0.1"><span>%RH</span></div></div>' +
    '<div class="form-item"><label>湿度上限</label><div class="input-unit"><input type="number" value="80" min="0" step="0.1"><span>%RH</span></div></div>',
  smoke:
    '<div class="form-item"><label>报警条件<span class="req">*</span></label><select><option>检测到烟雾</option></select></div>' +
    '<div class="form-item"><label>持续时长<span class="req">*</span></label><div class="input-unit"><input type="number" value="5" min="0" step="1"><span>秒</span></div><div class="hint">持续达到该时长后触发报警</div></div>',
  
  liquid:
    '<div class="form-item"><label>液位报警条件<span class="req">*</span></label><select><option>高于</option><option>低于</option><option>区间外</option></select></div>' +
    '<div class="form-item"><label>液位阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="4.5" min="0" step="0.1"><span>m</span></div></div>' +
    '<div class="form-item"><label>倾角报警条件<span class="req">*</span></label><select><option>大于</option><option>大于等于</option></select></div>' +
    '<div class="form-item"><label>倾角阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="10" min="0" step="0.1"><span>°</span></div></div>',
  
  pressure:
    '<div class="form-item"><label>压力下限</label><div class="input-unit"><input type="number" value="0.2" min="0" step="0.01"><span>MPa</span></div></div>' +
    '<div class="form-item"><label>压力上限</label><div class="input-unit"><input type="number" value="1.0" min="0" step="0.01"><span>MPa</span></div></div>',
  flow:
    '<div class="form-item"><label>流量报警条件<span class="req">*</span></label><select><option>大于等于</option><option>小于等于</option><option>区间外</option></select></div>' +
    '<div class="form-item"><label>流量阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="10" min="0" step="0.1"><span>m³/h</span></div></div>',
  tilt:
    '<div class="form-item"><label>倾角报警条件<span class="req">*</span></label><select><option>大于等于</option><option>大于</option></select></div>' +
    '<div class="form-item"><label>倾角阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="10" min="0" step="0.1"><span>°</span></div></div>',
  pm:
    '<div class="form-item"><label>颗粒物类型<span class="req">*</span></label><select><option>PM2.5</option><option>PM10</option><option>TSP</option></select></div>' +
    '<div class="form-item"><label>报警阈值<span class="req">*</span></label><div class="input-unit"><input type="number" value="75" min="0" step="0.1"><span>μg/m³</span></div></div>',
  power:
    '<div class="form-item full"><div class="sensor-config-header"><div><label>用电测点配置<span class="req">*</span></label><div class="hint">一个监测模块可包含多个电气测点，各参数分别设置报警条件和阈值</div></div><button class="btn btn-sm" type="button" onclick="addPowerPointRow()">＋ 添加测点</button></div>' +
    '<div class="sensor-config-table-wrap"><table class="sensor-config-table"><thead><tr><th>监测参数</th><th>报警条件</th><th>报警阈值</th><th>恢复阈值</th><th style="width:64px">操作</th></tr></thead><tbody id="power-point-rows"></tbody></table></div></div>',
};

var toxicGasRows = [
  { gas: 'co', customGas: '', condition: '大于等于', alarm: 20, recover: 15, unit: 'ppm' },
  { gas: 'h2s', customGas: '', condition: '大于等于', alarm: 10, recover: 5, unit: 'ppm' },
  { gas: 'nh3', customGas: '', condition: '大于等于', alarm: 25, recover: 20, unit: 'ppm' }
];

var powerPointRows = [
  { key: 'residual', condition: '大于等于', alarm: 300, recover: 200, unit: 'mA' },
  { key: 'temperature', condition: '大于等于', alarm: 70, recover: 60, unit: '℃' },
  { key: 'voltage', condition: '大于等于', alarm: 250, recover: 230, unit: 'V' }
];

function renderGasTypeCell(row, idx, gasNames) {
  if (row.gas === 'other') {
    return '<div class="gas-custom-input"><input type="text" value="' + (row.customGas || '') + '" placeholder="请输入气体名称" onchange="updateToxicGasRow(' + idx + ', \'customGas\', this.value)"><button class="btn-text" type="button" onclick="updateToxicGasRow(' + idx + ', \'gas\', \'co\'); renderToxicGasRows()">选择</button></div>';
  }
  return '<select onchange="updateToxicGasRow(' + idx + ', \'gas\', this.value); renderToxicGasRows()">' +
    Object.keys(gasNames).map(function(key) { return '<option value="' + key + '"' + (row.gas === key ? ' selected' : '') + '>' + gasNames[key] + '</option>'; }).join('') +
    '</select>';
}

function renderToxicGasRows() {
  var tbody = document.getElementById('toxic-gas-rows');
  if (!tbody) return;
  var gasNames = { co: '一氧化碳（CO）', h2s: '硫化氢（H₂S）', nh3: '氨气（NH₃）', other: '其他气体' };
  tbody.innerHTML = toxicGasRows.map(function(row, idx) {
    return '<tr>' +
      '<td>' + renderGasTypeCell(row, idx, gasNames) + '</td>' +
      '<td><select onchange="updateToxicGasRow(' + idx + ', \'condition\', this.value)"><option' + (row.condition === '大于等于' ? ' selected' : '') + '>大于等于</option><option' + (row.condition === '大于' ? ' selected' : '') + '>大于</option><option' + (row.condition === '小于等于' ? ' selected' : '') + '>小于等于</option><option' + (row.condition === '小于' ? ' selected' : '') + '>小于</option></select></td>' +
      '<td><div class="input-unit"><input type="number" min="0" step="0.1" value="' + row.alarm + '" onchange="updateToxicGasRow(' + idx + ', \'alarm\', this.value)"><span>' + row.unit + '</span></div></td>' +
      '<td><div class="input-unit"><input type="number" min="0" step="0.1" value="' + row.recover + '" onchange="updateToxicGasRow(' + idx + ', \'recover\', this.value)"><span>' + row.unit + '</span></div></td>' +
      '<td class="center"><button class="btn-text danger" type="button" onclick="removeToxicGasRow(' + idx + ')">删除</button></td>' +
    '</tr>';
  }).join('');
}

function updateToxicGasRow(index, field, value) {
  if (!toxicGasRows[index]) return;
  toxicGasRows[index][field] = field === 'alarm' || field === 'recover' ? Number(value) : value;
}

function addToxicGasRow() {
  toxicGasRows.push({ gas: 'other', customGas: '', condition: '大于等于', alarm: 20, recover: 15, unit: 'ppm' });
  renderToxicGasRows();
}

function removeToxicGasRow(index) {
  if (toxicGasRows.length <= 1) { alert('至少保留一个气体测点'); return; }
  toxicGasRows.splice(index, 1);
  renderToxicGasRows();
}

function renderPowerPointRows() {
  var tbody = document.getElementById('power-point-rows');
  if (!tbody) return;
  var parameters = { residual: ['剩余电流', 'mA'], temperature: ['温度', '℃'], voltage: ['电压', 'V'], current: ['电流', 'A'], power: ['功率', 'kW'], other: ['其他参数', ''] };
  tbody.innerHTML = powerPointRows.map(function(row, idx) {
    var paramOptions = Object.keys(parameters).map(function(key) { return '<option value="' + key + '"' + (row.key === key ? ' selected' : '') + '>' + parameters[key][0] + '</option>'; }).join('');
    var parameterCell = row.key === 'other'
      ? '<div class="gas-custom-input"><input type="text" value="' + (row.customParameter || '') + '" placeholder="请输入监测参数" onchange="updatePowerPointRow(' + idx + ', \'customParameter\', this.value)"></div>'
      : '<select onchange="updatePowerPointRow(' + idx + ', \'key\', this.value); renderPowerPointRows()">' + paramOptions + '</select>';
    return '<tr><td>' + parameterCell + '</td>' +
      '<td><select onchange="updatePowerPointRow(' + idx + ', \'condition\', this.value)"><option' + (row.condition === '大于等于' ? ' selected' : '') + '>大于等于</option><option' + (row.condition === '大于' ? ' selected' : '') + '>大于</option><option' + (row.condition === '小于等于' ? ' selected' : '') + '>小于等于</option><option' + (row.condition === '小于' ? ' selected' : '') + '>小于</option></select></td>' +
      '<td><div class="input-unit"><input type="number" min="0" step="0.1" value="' + row.alarm + '" onchange="updatePowerPointRow(' + idx + ', \'alarm\', this.value)"><span>' + row.unit + '</span></div></td>' +
      '<td><div class="input-unit"><input type="number" min="0" step="0.1" value="' + row.recover + '" onchange="updatePowerPointRow(' + idx + ', \'recover\', this.value)"><span>' + row.unit + '</span></div></td>' +
      '<td class="center"><button class="btn-text danger" type="button" onclick="removePowerPointRow(' + idx + ')">删除</button></td></tr>';
  }).join('');
}

function updatePowerPointRow(index, field, value) {
  if (!powerPointRows[index]) return;
  powerPointRows[index][field] = field === 'alarm' || field === 'recover' ? Number(value) : value;
  var units = { residual: 'mA', temperature: '℃', voltage: 'V', current: 'A', power: 'kW', other: '' };
  if (field === 'key') powerPointRows[index].unit = units[value] || '';
}

function addPowerPointRow() {
  powerPointRows.push({ key: 'other', customParameter: '', condition: '大于等于', alarm: 0, recover: 0, unit: '' });
  renderPowerPointRows();
}

function removePowerPointRow(index) {
  if (powerPointRows.length <= 1) { alert('至少保留一个用电测点'); return; }
  powerPointRows.splice(index, 1);
  renderPowerPointRows();
}

function updateSensorConfigFields() {
  var typeSelect = document.getElementById('sensor-type-select');
  var modelSelect = document.getElementById('sensor-model-select');
  var dynamicFields = document.getElementById('sensor-dynamic-fields');
  if (!typeSelect || !modelSelect || !dynamicFields) return;

  var type = typeSelect.value;
  var currentModel = modelSelect.value;
  var models = SENSOR_MODEL_OPTIONS[type] || [];
  modelSelect.innerHTML = '<option value="">' + (type ? '请选择设备型号' : '请先选择传感器类型') + '</option>' +
    models.map(function(model) { return '<option value="' + model + '">' + model + '</option>'; }).join('');
  if (models.indexOf(currentModel) !== -1) modelSelect.value = currentModel;

  dynamicFields.innerHTML = SENSOR_CONFIG_FIELDS[type] ||
    '<div class="form-item full"><div class="hint">请选择传感器类型，系统将展示对应的报警条件和阈值配置</div></div>';
  if (type === 'toxic') renderToxicGasRows();
  if (type === 'power') {
    powerPointRows = [
      { key: 'residual', parameter: '剩余电流', condition: '大于等于', alarm: 300, recover: 200, unit: 'mA' },
      { key: 'temperature', parameter: '温度', condition: '大于等于', alarm: 70, recover: 60, unit: '℃' },
      { key: 'voltage', parameter: '电压', condition: '大于等于', alarm: 250, recover: 230, unit: 'V' }
    ];
    renderPowerPointRows();
  }
}

// ===== 布控球气体监测字段切换 =====
function toggleBallGasFields() {
  const has = document.getElementById('ball-gas-select').value === 'yes';
  const gasFields = document.getElementById('ball-gas-fields');
  if (gasFields) gasFields.style.display = has ? 'block' : 'none';
}

function updateBallGasCount() {
  var picker = document.querySelector('#ball-gas-fields .gas-picker');
  var count = document.getElementById('ball-gas-count');
  if (!picker || !count) return;
  var selected = picker.querySelectorAll('.gas-option[aria-pressed="true"]').length;
  count.textContent = '已选 ' + selected + ' 项';
}

function toggleBallGasOption(button) {
  var selected = button.getAttribute('aria-pressed') === 'true';
  button.setAttribute('aria-pressed', String(!selected));
  button.classList.toggle('selected', !selected);
  updateBallGasCount();
}

// 智能布控球算法、云台和气体标定在厂商平台完成，本平台只负责免密跳转。
function openBallVendorPlatform() {
  var url = 'https://ivms.example.com:8443';
  var target = window.open(url, '_blank', 'noopener,noreferrer');
  if (!target) window.location.href = url;
  if (typeof hideModal === 'function') hideModal('modal-ball-platform');
}

// ===== 接入方式字段切换（NVR / IPC 共用） =====
function toggleAccessFields(prefix) {
  const method = document.getElementById(prefix + '-access-method').value;
  ['gb28181', 'onvif', 'rtsp'].forEach(m => {
    const el = document.getElementById(prefix + '-fields-' + m);
    if (el) el.style.display = m === method ? 'block' : 'none';
  });
  if (method === 'sdk') {
    const onvifEl = document.getElementById(prefix + '-fields-onvif');
    if (onvifEl) onvifEl.style.display = 'block';
  }
}

// 通道数量控制业务平台可配置的通道上限；SIP等接入参数由视频底座维护。
function updateChannelQuota() {
  var input = document.getElementById('nvr-channel-count');
  var progress = document.getElementById('channel-config-progress');
  var button = document.getElementById('btn-config-channel');
  if (!input || !progress || !button) return;
  var configured = 2;
  var total = Math.max(0, Number(input.value) || 0);
  progress.textContent = '已配置 ' + configured + ' / ' + total;
  button.disabled = total <= configured;
  button.title = total <= configured ? '已达到接入通道数量上限' : '';
  populateAvailableChannels(total, configured);
}

function populateAvailableChannels(total, configured) {
  var select = document.getElementById('channel-number-select');
  if (!select) return;
  var options = '<option value="">请选择未配置通道</option>';
  for (var i = configured + 1; i <= total; i += 1) options += '<option value="' + i + '">' + i + '</option>';
  select.innerHTML = options;
}

function openChannelModal() {
  updateChannelQuota();
  if (typeof showModal === 'function') showModal('modal-camera-add');
}

function openIPCChannelModal() {
  var select = document.getElementById('channel-number-select');
  updateIPCChannelQuota();
  if (typeof showModal === 'function') showModal('modal-camera-add');
}

function updateIPCChannelQuota() {
  var input = document.getElementById('ipc-channel-count');
  var progress = document.getElementById('ipc-channel-config-progress');
  var button = document.getElementById('btn-config-ipc-channel');
  var select = document.getElementById('channel-number-select');
  if (!input || !progress || !button) return;
  var configured = 0;
  var total = Math.max(0, Number(input.value) || 0);
  progress.textContent = '已配置 ' + configured + ' / ' + total;
  button.disabled = total <= configured;
  if (!select) return;
  var options = '<option value="">请选择未配置通道</option>';
  for (var i = configured + 1; i <= total; i += 1) options += '<option value="' + i + '">' + i + '</option>';
  select.innerHTML = options;
}

// ===== 日常实时监控摄像头快速筛选 =====
function filterDailyCameras(filter, btn) {
  const list = document.getElementById('daily-camera-list');
  if (!list) return;
  const buttons = btn.parentElement.querySelectorAll('.filter-tab');
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  list.querySelectorAll('.monitor-point').forEach(function(item) {
    const working = item.getAttribute('data-working') === 'true';
    if (filter === 'all') {
      item.style.display = '';
    } else if (filter === 'working') {
      item.style.display = working ? '' : 'none';
    } else if (filter === 'idle') {
      item.style.display = working ? 'none' : '';
    }
  });
}

// ===== 日常预警处置：当前页弹窗 =====
function showDailyAlertDisposeModal() {
  if (typeof showModal === 'function') {
    showModal('modal-daily-alert-dispose');
  } else {
    navTo('daily-alert-dispose');
  }
}
