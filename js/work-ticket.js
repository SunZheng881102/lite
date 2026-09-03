// ===== 智能作业票模块 =====

const WORK_TYPE_CATALOG = [
  { id: 'hotwork', code: 'DH', name: '动火作业', shortName: '动火', certType: '焊工证', tagClass: 'tag-danger' },
  { id: 'confined', code: 'SX', name: '受限空间作业', shortName: '受限空间', certType: '有限空间作业证', tagClass: 'tag-warning' },
  { id: 'blindPlate', code: 'MB', name: '盲板抽堵作业', shortName: '盲板抽堵', certType: '盲板抽堵作业培训合格', tagClass: 'tag-purple' },
  { id: 'height', code: 'GC', name: '高处作业', shortName: '高处', certType: '高处作业证', tagClass: 'tag-info' },
  { id: 'lifting', code: 'DZ', name: '吊装作业', shortName: '吊装', certType: '起重司索指挥证', tagClass: 'tag-success' },
  { id: 'temporaryPower', code: 'YD', name: '临时用电作业', shortName: '临时用电', certType: '低压电工作业证', tagClass: 'tag-default' },
  { id: 'excavation', code: 'DT', name: '动土作业', shortName: '动土', certType: '动土作业培训合格', tagClass: 'tag-warning' },
  { id: 'roadClosure', code: 'DL', name: '断路作业', shortName: '断路', certType: '断路作业培训合格', tagClass: 'tag-info' }
];

function getWorkType(id) {
  return WORK_TYPE_CATALOG.find(function(item) { return item.id === id; }) || null;
}

// ===== 行业规则包数据模型 =====
const RULE_PACKAGES = {
  hazardous: {
    name: '危化 GB 30871-2022',
    description: '危险化学品企业八类特殊作业标准',
    templateCount: 8,
    mandatoryCount: 68,
    templates: {
      hotwork: { mandatoryMeasures: 8, totalMeasures: 12, approvalLevel: '三级', validity: '特级/一级≤8h，二级≤72h', keyFields: ['气体分析', '动火等级', '消防器材'] },
      confined: { mandatoryMeasures: 10, totalMeasures: 15, approvalLevel: '三级', validity: '≤24h', keyFields: ['气体检测', '救援三脚架', '监护人'] },
      height: { mandatoryMeasures: 6, totalMeasures: 10, approvalLevel: '二级', validity: '≤7天', keyFields: ['作业高度', '防坠系统', '气象条件'] },
      blindPlate: { mandatoryMeasures: 7, totalMeasures: 11, approvalLevel: '三级', validity: '≤24h', keyFields: ['盲板编号', '隔离确认', '泄压置换'] },
      lifting: { mandatoryMeasures: 8, totalMeasures: 12, approvalLevel: '二级', validity: '当班有效', keyFields: ['吊装等级', '索具载荷', '试吊结果'] },
      temporaryPower: { mandatoryMeasures: 7, totalMeasures: 11, approvalLevel: '二级', validity: '≤24h', keyFields: ['漏电保护器', '接地方式', '电工资质'] },
      excavation: { mandatoryMeasures: 8, totalMeasures: 12, approvalLevel: '三级', validity: '≤72h', keyFields: ['地下设施确认', '支护方案', '临边防护'] },
      roadClosure: { mandatoryMeasures: 6, totalMeasures: 10, approvalLevel: '三级', validity: '≤24h', keyFields: ['导改方案', '警示设施', '交通疏导'] }
    }
  },
  industrial: {
    name: '工贸通用',
    description: '工贸企业有限空间及通用安全标准',
    templateCount: 6,
    mandatoryCount: 52,
    templates: {
      hotwork: { mandatoryMeasures: 6, totalMeasures: 10, approvalLevel: '二级', validity: '≤8h', keyFields: ['气体分析', '消防准备', '监护人'] },
      confined: { mandatoryMeasures: 8, totalMeasures: 14, approvalLevel: '三级', validity: '≤24h', keyFields: ['有限空间台账', '作业前检测', '通风', '应急装备'] },
      height: { mandatoryMeasures: 5, totalMeasures: 9, approvalLevel: '二级', validity: '≤7天', keyFields: ['作业高度', '安全带', '气象条件'] },
      lifting: { mandatoryMeasures: 7, totalMeasures: 11, approvalLevel: '二级', validity: '当班有效', keyFields: ['设备检验', '司索指挥', '警戒区'] },
      temporaryPower: { mandatoryMeasures: 6, totalMeasures: 10, approvalLevel: '二级', validity: '≤24h', keyFields: ['电工资质', '漏电保护', '线路防护'] },
      excavation: { mandatoryMeasures: 7, totalMeasures: 11, approvalLevel: '三级', validity: '≤72h', keyFields: ['地下设施', '支护放坡', '临边防护'] }
    }
  },
  enterprise: {
    name: '企业自定义',
    description: '继承上层规则包，企业可追加更严格要求',
    templateCount: 10,
    mandatoryCount: 76,
    templates: {
      hotwork: { mandatoryMeasures: 10, totalMeasures: 14, approvalLevel: '三级+安全总监', validity: '特级≤4h，一级≤6h，二级≤48h', keyFields: ['气体分析', '动火等级', '消防', '安全总监审批'] },
      confined: { mandatoryMeasures: 12, totalMeasures: 17, approvalLevel: '三级+安全总监', validity: '≤16h', keyFields: ['气体检测', '救援装备', '监护人', '安全总监审批'] },
      height: { mandatoryMeasures: 7, totalMeasures: 11, approvalLevel: '二级+安全总监', validity: '≤5天', keyFields: ['作业高度', '防坠系统', '气象', '安全总监审批'] },
      blindPlate: { mandatoryMeasures: 8, totalMeasures: 12, approvalLevel: '三级', validity: '≤20h', keyFields: ['盲板编号', '隔离确认', '泄压置换', '介质分析'] },
      lifting: { mandatoryMeasures: 9, totalMeasures: 13, approvalLevel: '二级+安全总监', validity: '当班有效', keyFields: ['吊装等级', '索具载荷', '试吊', '安全总监审批'] },
      temporaryPower: { mandatoryMeasures: 8, totalMeasures: 12, approvalLevel: '二级', validity: '≤20h', keyFields: ['漏电保护器', '接地方式', '电工资质', '负荷校验'] },
      excavation: { mandatoryMeasures: 9, totalMeasures: 13, approvalLevel: '三级', validity: '≤60h', keyFields: ['地下设施确认', '支护方案', '临边防护', '雨后复检'] },
      roadClosure: { mandatoryMeasures: 7, totalMeasures: 11, approvalLevel: '三级', validity: '≤20h', keyFields: ['导改方案', '警示设施', '交通疏导', '道路管理方确认'] },
      other1: { mandatoryMeasures: 5, totalMeasures: 8, approvalLevel: '二级', validity: '≤24h', keyFields: ['企业自定义字段1', '企业自定义字段2'] },
      other2: { mandatoryMeasures: 4, totalMeasures: 7, approvalLevel: '二级', validity: '≤48h', keyFields: ['企业自定义字段1'] }
    }
  }
};

let currentRulePackage = 'hazardous';

function switchRulePackage(packageId) {
  currentRulePackage = packageId;
  const pkg = RULE_PACKAGES[packageId];
  
  // Update tab styles
  document.querySelectorAll('.rule-tab').forEach(tab => {
    if (tab.dataset.package === packageId) {
      tab.style.background = '#1890ff';
      tab.style.color = '#fff';
      tab.style.borderColor = '#1890ff';
    } else {
      tab.style.background = '#fff';
      tab.style.color = '#595959';
      tab.style.borderColor = '#d9d9d9';
    }
  });
  
  // Update package info
  document.getElementById('rule-package-count').textContent = `${pkg.templateCount}个模板`;
  document.getElementById('rule-package-mandatory').textContent = `强制措施共${pkg.mandatoryCount}项`;
  
  // Update template cards
  updateTemplateCardsForPackage(packageId);
  
  // Update filter result count
  const visibleCards = document.querySelectorAll('.template-card[style!=\"display: none;\"]').length;
  document.getElementById('template-result-count').textContent = `${pkg.templateCount} 个模板`;
}

function updateTemplateCardsForPackage(packageId) {
  const pkg = RULE_PACKAGES[packageId];
  const cards = document.querySelectorAll('.template-card');
  
  cards.forEach(card => {
    const type = card.dataset.templateType;
    const templateData = pkg.templates[type];
    
    if (templateData) {
      card.style.display = '';
      // Update mandatory measures badge
      const badge = card.querySelector('.tc-badge .tag');
      if (badge) {
        badge.textContent = `强制措施${templateData.mandatoryMeasures}项`;
      }
      // Update info items
      const infoItems = card.querySelectorAll('.tc-info-item');
      if (infoItems.length >= 3) {
        infoItems[0].querySelector('.tc-info-value').textContent = `${templateData.totalMeasures}项`;
        infoItems[1].querySelector('.tc-info-value').textContent = templateData.approvalLevel;
        infoItems[2].querySelector('.tc-info-value').innerHTML = templateData.validity.replace(/，/g, '<br>');
      }
    } else {
      // Hide cards not in this package
      card.style.display = 'none';
    }
  });
}

// ===== Data: 作业票管理 =====
const ledgerData = [
  {no:'DH-2026-0811-001', type:'动火作业', typeIcon:'<svg class="svg-icon-sm"><use xlink:href="#i-fire"/></svg>', content:'一车间东侧DN100蒸汽管道焊接', location:'一车间东侧', applicant:'张伟', applyTime:'08-11 07:45', expire:'08-11 12:00', risk:'high', riskText:'较大', status:'pending', statusText:'待审批', approver:'李明（安全监管）'},
  {no:'DH-2026-0810-003', type:'动火作业', typeIcon:'<svg class="svg-icon-sm"><use xlink:href="#i-fire"/></svg>', content:'二车间喷涂区管道切割', location:'二车间喷涂区', applicant:'李强', applyTime:'08-10 14:20', expire:'08-10 18:00', risk:'high', riskText:'较大', status:'executing', statusText:'执行中', approver:'—'},
  {no:'SX-2026-0810-002', type:'受限空间作业', typeIcon:'', content:'二车间污水池清淤作业', location:'二车间污水池', applicant:'王磊', applyTime:'08-10 09:15', expire:'08-10 18:00', risk:'high', riskText:'重大', status:'executing', statusText:'执行中', approver:'—'},
  {no:'GC-2026-0810-001', type:'高处作业', typeIcon:'', content:'原料仓库屋顶采光板更换', location:'原料仓库屋顶', applicant:'赵刚', applyTime:'08-10 08:00', expire:'08-17 08:00', risk:'medium', riskText:'中等', status:'executing', statusText:'执行中', approver:'—'},
  {no:'DH-2026-0809-005', type:'动火作业', typeIcon:'<svg class="svg-icon-sm"><use xlink:href="#i-fire"/></svg>', content:'罐区2号储罐法兰焊接', location:'罐区2号储罐', applicant:'张伟', applyTime:'08-09 10:30', expire:'08-09 16:00', risk:'high', riskText:'重大', status:'completed', statusText:'已完成', approver:'—'},
  {no:'SX-2026-0809-001', type:'受限空间作业', typeIcon:'', content:'动力车间反应釜内部检修', location:'动力车间反应釜', applicant:'王磊', applyTime:'08-09 08:00', expire:'08-09 16:00', risk:'high', riskText:'较大', status:'completed', statusText:'已完成', approver:'—'},
  {no:'DH-2026-0811-002', type:'动火作业', typeIcon:'<svg class="svg-icon-sm"><use xlink:href="#i-fire"/></svg>', content:'成品仓库货架焊接加固', location:'成品仓库', applicant:'李强', applyTime:'08-11 08:00', expire:'08-11 14:00', risk:'medium', riskText:'中等', status:'pending', statusText:'待审批', approver:'李明（安全监管）'},
  {no:'DZ-2026-0810-004', type:'吊装作业', typeIcon:'<svg class="svg-icon-sm"><use xlink:href="#i-file"/></svg>', content:'一车间吊装更换电机', location:'一车间机房', applicant:'陈勇', applyTime:'08-10 13:00', expire:'08-10 17:00', risk:'low', riskText:'一般', status:'completed', statusText:'已完成', approver:'—'},
  {no:'GC-2026-0808-002', type:'高处作业', typeIcon:'', content:'动力车间烟囱防腐处理', location:'动力车间烟囱', applicant:'赵刚', applyTime:'08-08 08:00', expire:'08-15 08:00', risk:'medium', riskText:'中等', status:'completed', statusText:'已完成', approver:'—'},
  {no:'DH-2026-0807-001', type:'动火作业', typeIcon:'<svg class="svg-icon-sm"><use xlink:href="#i-fire"/></svg>', content:'一车间原管道打磨除锈', location:'一车间管道区', applicant:'张伟', applyTime:'08-07 09:00', expire:'08-07 15:00', risk:'medium', riskText:'中等', status:'voided', statusText:'已作废', approver:'—'},
  {no:'MB-2026-0812-001', type:'盲板抽堵作业', typeIcon:'', content:'P-101出口管线盲板抽堵', location:'一车间P-101出口管线', applicant:'陈勇', applyTime:'08-12 07:30', expire:'08-12 12:00', risk:'high', riskText:'较大', status:'pending', statusText:'待审批', approver:'李明（安全监管）'},
  {no:'DZ-2026-0812-002', type:'吊装作业', typeIcon:'', content:'一车间吊装更换循环泵电机', location:'一车间机房', applicant:'李强', applyTime:'08-12 08:15', expire:'08-12 15:00', risk:'medium', riskText:'中等', status:'executing', statusText:'执行中', approver:'—'},
  {no:'YD-2026-0812-003', type:'临时用电作业', typeIcon:'', content:'二车间检维修临时接电', location:'二车间检维修区', applicant:'刘洋', applyTime:'08-12 07:45', expire:'08-12 17:00', risk:'low', riskText:'一般', status:'executing', statusText:'执行中', approver:'—'},
  {no:'DT-2026-0813-001', type:'动土作业', typeIcon:'', content:'雨水管网检修开挖', location:'厂区西侧雨水管网', applicant:'周强', applyTime:'08-13 07:30', expire:'08-13 17:00', risk:'medium', riskText:'中等', status:'pending', statusText:'待审批', approver:'李明（安全监管）'},
  {no:'DL-2026-0813-002', type:'断路作业', typeIcon:'', content:'厂区东侧主干道封闭导改', location:'厂区东侧主干道', applicant:'王磊', applyTime:'08-13 06:45', expire:'08-13 18:00', risk:'medium', riskText:'中等', status:'pending', statusText:'待审批', approver:'李明（安全监管）'},
  {no:'DZ-2026-0810-005', type:'吊装作业', typeIcon:'', content:'成品仓库货架吊装就位', location:'成品仓库', applicant:'马强', applyTime:'08-10 09:00', expire:'08-10 16:00', risk:'low', riskText:'一般', status:'completed', statusText:'已完成', approver:'—'},
  {no:'DT-2026-0810-006', type:'动土作业', typeIcon:'', content:'三车间电缆沟开挖', location:'三车间北侧', applicant:'吴建', applyTime:'08-10 08:00', expire:'08-10 17:00', risk:'medium', riskText:'中等', status:'completed', statusText:'已完成', approver:'—'},
];

// ===== Status Tag =====
function statusTag(status) {
  const map = {
    draft: '<span class="tag tag-default"><span class="tag-dot" style="background:#bfbfbf"></span>草稿</span>',
    pending: '<span class="tag tag-warning"><span class="tag-dot" style="background:#faad14"></span>待审批</span>',
    approved: '<span class="tag tag-info"><span class="tag-dot" style="background:#1890ff"></span>已审批</span>',
    executing: '<span class="tag tag-success"><span class="tag-dot" style="background:#52c41a"></span>执行中</span>',
    completed: '<span class="tag tag-default"><span class="tag-dot" style="background:#8c8c8c"></span>已完成</span>',
    rejected: '<span class="tag tag-danger"><span class="tag-dot" style="background:#ff4d4f"></span>已驳回</span>',
    voided: '<span class="tag tag-danger"><span class="tag-dot" style="background:#ff4d4f"></span>已作废</span>',
  };
  return map[status] || map.draft;
}

function riskClass(level) {
  return { high: 'risk-high', medium: 'risk-medium', low: 'risk-low' }[level] || '';
}

function workLevel(ticket, index) {
  if (ticket.type === '动火作业') return ['特级', '一级', '二级', '三级'][index % 4];
  if (ticket.type === '高处作业') return index % 2 ? '二级' : '一级';
  if (ticket.type === '吊装作业') return index % 2 ? '二级' : '一级';
  return '一级';
}

function typeTag(type) {
  const w = 'display:inline-block;text-align:center;min-width:64px;';
  const workType = WORK_TYPE_CATALOG.find(function(item) { return item.name === type; });
  if (workType) return '<span class="tag ' + workType.tagClass + '" style="'+w+'">' + workType.shortName + '</span>';
  if (type === '其他作业') return '<span class="tag tag-purple" style="'+w+'">其他</span>';
  return '<span class="tag tag-default" style="'+w+'">未知</span>';
}

// ===== Monitor ticket (jump to real-time monitoring) =====
function monitorTicket() {
  alert('跳转至实时监控页面\n\n展示该作业票对应的五维监控数据：\n\u2022 视频算法监控（实时画面+违规识别）\n\u2022 人员定位（作业人员位置轨迹）\n\u2022 环境监测（气体浓度/温湿度）\n\u2022 气象数据（风力/温度/湿度）\n\u2022 设备运行状态');
}

// ===== Render Tables =====
function renderLedgerTable() {
  const tbody = document.getElementById('ledger-tbody');
  tbody.innerHTML = ledgerData.map((t, i) => {
    var detailModal = 'modal-ticket-detail';
    if (t.type === '受限空间作业') detailModal = 'modal-ticket-detail-confined';
    else if (t.type === '高处作业') detailModal = 'modal-ticket-detail-height';
    var viewAction = ticketSnapshots[t.no] ? "viewTicketFromLedger('" + t.no + "')" : "openModal('" + detailModal + "')";
    return `
    <tr>
      <td>${i+1}</td>
      <td class="mono">${t.no}</td>
      <td>${typeTag(t.type)}</td>
      <td><span style="font-weight:500">${t.content}</span></td>
      <td>${t.location}</td>
      <td>${t.applicant}</td>
      <td class="mono">${t.applyTime}</td>
      <td class="mono">${t.expire}</td>
      <td class="center"><span class="tag tag-info">${workLevel(t, i)}</span></td>
      <td class="center">${statusTag(t.status)}</td>
      <td>${t.approver}</td>
      <td class="center action-cell">
        <button class="btn-text" onclick="${viewAction}">查看</button>
        ${ticketSnapshots[t.no] ? '<button class="btn-text" onclick="showTicketAlerts(\'' + t.no + '\')">预警规则</button>' : ''}
        ${t.status === 'executing' ? '<button class="btn-text" onclick="monitorTicket()">监控</button>' : ''}
        ${t.status !== 'voided' && t.status !== 'pending' ? '<button class="btn-text" onclick="closeModal(\'modal-ticket-detail\');showModal(\'modal-ticket-device\')">设备</button>' : ''}
        ${t.status === 'pending' || t.status === 'executing' ? '<button class="btn-text danger">作废</button>' : ''}
      </td>
    </tr>
  `;}).join('');
}

// ===== Wizard: Work Type Change =====

// 作业计划数据
const workPlans = {
  'WP-001': { type: 'hotwork', location: '一车间东侧管道区', content: '在一车间东侧管道上进行焊接作业，更换DN100蒸汽管道腐蚀管段，涉及DN100蒸汽管道', start: '2026-08-11T08:00', end: '2026-08-11T12:00', applyUnit: '一车间', reporter: '张伟', constructionUnit: '机修车间维修班', contactInfo: '138****8001', leader: '张伟（班组长·焊工证有效期2027-06）' },
  'WP-002': { type: 'confined', location: '污水处理池', content: '污水处理池清淤作业，清理池底沉积物并进行内部防腐层检查', start: '2026-08-11T09:00', end: '2026-08-11T16:00', applyUnit: '二车间', reporter: '王磊', constructionUnit: '环保运维班', contactInfo: '138****8002', leader: '王磊（班组长·有限空间作业证有效期2027-09）' },
  'WP-003': { type: 'height', location: '二车间外墙', content: '二车间外墙防水维修及涂层修补作业，涉及高处作业面约12米', start: '2026-08-11T08:30', end: '2026-08-11T17:00', applyUnit: '二车间', reporter: '赵刚', constructionUnit: '外墙维修外包队', contactInfo: '138****8003', leader: '赵刚（班组长·高处作业证有效期2027-09）' },
  'WP-004': { type: 'hotwork', location: '储罐区V-204', content: '储罐V-204进出口管道焊接更换作业，涉及DN150法兰对接焊缝', start: '2026-08-11T14:00', end: '2026-08-11T18:00', applyUnit: '储运车间', reporter: '张伟', constructionUnit: '机修车间维修班', contactInfo: '138****8004', leader: '张伟（班组长·焊工证有效期2027-06）' },
  'WP-005': { type: 'blindPlate', location: '一车间P-101出口管线', content: 'P-101出口管线盲板抽堵及隔离确认', start: '2026-08-12T08:00', end: '2026-08-12T12:00', applyUnit: '一车间', reporter: '陈勇', constructionUnit: '设备维修班', contactInfo: '138****8005', leader: '陈勇（班组长·盲板抽堵培训合格）',
    extraFields: { 'blind-plate-equipment': 'P-101 出口管线', 'blind-plate-tag': 'P-101', 'blind-plate-medium': '丙烯', 'blind-plate-medium-type': '易燃气体', 'blind-plate-params': 'DN100 / 0.6MPa / 40℃', 'blind-plate-number': 'MB-2026-001', 'blind-plate-spec': 'DN100 / 316L', 'blind-plate-action-type': '堵盲板', 'blind-plate-valves': '上游V-101已关闭挂牌，下游V-102已关闭', 'blind-plate-isolation': '已泄压、排空并置换合格' }
  },
  'WP-006': { type: 'lifting', location: '一车间机房', content: '吊装更换循环泵电机，吊物重量1.2吨', start: '2026-08-12T09:00', end: '2026-08-12T15:00', applyUnit: '一车间', reporter: '李强', constructionUnit: '设备维修班', contactInfo: '138****8006', leader: '李强（吊装负责人）',
    extraFields: { 'lifting-equipment': '汽车吊 QY-25A', 'lifting-inspection-date': '2027-03-15', 'lifting-load-name': '循环泵电机', 'lifting-load-weight': '1.2', 'lifting-load-size': '1.2m×0.8m×1.0m / 重心居中', 'lifting-sling': '钢丝绳Φ20 / 额定3.0t', 'lifting-level': '二级（较重）', 'lifting-radius': '8', 'lifting-signalman': '马强（起重司索指挥证）', 'lifting-trial': '试吊正常，可继续作业', 'lifting-weather': '风力3级/晴/无雨雪' }
  },
  'WP-007': { type: 'temporaryPower', location: '二车间检维修区', content: '检维修区域临时接入380V电源', start: '2026-08-12T08:00', end: '2026-08-12T17:00', applyUnit: '二车间', reporter: '刘洋', constructionUnit: '电仪班', contactInfo: '138****8007', leader: '刘洋（低压电工证有效）',
    extraFields: { 'temporary-power-source': '二车间配电室DP-02', 'temporary-power-voltage': '380V', 'temporary-power-box': 'PX-二车间-003', 'temporary-power-load': '15kW', 'temporary-power-rcd': '已配置且测试合格', 'temporary-power-grounding': 'TN-S', 'temporary-power-route': '沿墙敷设/穿管保护/架空2.5m', 'temporary-power-operator': '刘洋（持证电工）', 'temporary-power-devices': '电焊机1台/角磨机2台' }
  },
  'WP-008': { type: 'excavation', location: '厂区西侧雨水管网', content: '雨水管网检修开挖，深度1.8米', start: '2026-08-13T08:00', end: '2026-08-13T17:00', applyUnit: '公用工程车间', reporter: '周强', constructionUnit: '土建维修班', contactInfo: '138****8008', leader: '周强（动土负责人）',
    extraFields: { 'excavation-depth': '1.8', 'excavation-size': '5m×2m', 'excavation-soil': '黏土', 'excavation-method': '人工开挖/挖掘机PC-60', 'excavation-facility': '已完成资料核验和现场探测', 'excavation-support': '放坡1:1', 'excavation-protection': '已设置围挡和通道', 'excavation-dump': '距坑边≥1m', 'excavation-review': '2026-08-13 支护无变形，已复查' }
  },
  'WP-009': { type: 'roadClosure', location: '厂区东侧主干道', content: '道路封闭并导改，配合设备吊装进场', start: '2026-08-13T07:00', end: '2026-08-13T18:00', applyUnit: '储运车间', reporter: '王磊', constructionUnit: '综合保障班', contactInfo: '138****8009', leader: '王磊（断路负责人）',
    extraFields: { 'road-closure-road-name': '厂区东侧主干道', 'road-closure-area': '东门至北门段', 'road-closure-type': '全封闭', 'road-closure-impact': '200㎡ / 07:00-18:00', 'road-closure-plan': '车辆绕行南门-西门路线，设导改标识3处', 'road-closure-diversion': '南门→二车间→西门', 'road-closure-warning': '反光锥+围挡+警示灯已配置', 'road-closure-admin': '已确认', 'road-closure-guider': '李伟（交通协调人）', 'road-closure-restore': '待验收' }
  }
};

var EXTRA_FIELD_IDS = [
  'blind-plate-equipment','blind-plate-tag','blind-plate-medium','blind-plate-medium-type','blind-plate-params','blind-plate-number','blind-plate-spec','blind-plate-action-type','blind-plate-valves','blind-plate-isolation',
  'lifting-equipment','lifting-inspection-date','lifting-load-name','lifting-load-weight','lifting-load-size','lifting-sling','lifting-level','lifting-radius','lifting-signalman','lifting-trial','lifting-weather',
  'temporary-power-source','temporary-power-voltage','temporary-power-box','temporary-power-load','temporary-power-rcd','temporary-power-grounding','temporary-power-route','temporary-power-operator','temporary-power-devices',
  'excavation-depth','excavation-size','excavation-soil','excavation-method','excavation-facility','excavation-support','excavation-protection','excavation-dump','excavation-review',
  'road-closure-road-name','road-closure-area','road-closure-type','road-closure-impact','road-closure-plan','road-closure-diversion','road-closure-warning','road-closure-admin','road-closure-guider','road-closure-restore'
];
var ticketSnapshots = {};
var currentTicketSnapshot = null;
var selectedHistoryTicketNo = '';
var selectedHistoryMeasures = [];

var HISTORICAL_TICKET_MEASURES = {
  'DH-2026-0728-003': [
    { name: '作业现场已设置警戒线', source: '复用自 DH-2026-0728-003' },
    { name: '已设置应急疏散通道', source: '复用自 DH-2026-0728-003' }
  ],
  'DH-2026-0615-001': [
    { name: '视频监控已覆盖作业区域', source: '复用自 DH-2026-0615-001' },
    { name: '作业点周边设置专人疏导', source: '复用自 DH-2026-0615-001' }
  ]
};

function clearExtraFields() {
  EXTRA_FIELD_IDS.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) { el.value = ''; el.classList.remove('auto-filled'); }
  });
}

function viewTicketFromLedger(number) {
  var snapshot = ticketSnapshots[number];
  if (!snapshot) return;
  currentTicketSnapshot = snapshot;
  renderTicketPreview(snapshot);
  navTo('ticket-generate');
  switchWizardStep(3);
}

function showTicketAlerts(number) {
  var snapshot = ticketSnapshots[number];
  if (!snapshot || !snapshot.alerts || !snapshot.alerts.length) return;
  document.getElementById('alert-rules-ticket').textContent = '作业票：' + snapshot.number;
  document.getElementById('alert-rules-list').innerHTML = snapshot.alerts.map(function(alertRule, index) {
    return '<li><span class="modal-rule-index">' + (index + 1) + '</span><span class="modal-rule-content"><b>' + escapeTicketHtml(alertRule.name) + '</b>：' + escapeTicketHtml(alertRule.action) + '</span></li>';
  }).join('');
  showModal('modal-alert-rules');
}

function onWorkPlanSelect() {
  const planId = document.getElementById('work-plan-select').value;
  const hint = document.getElementById('plan-hint');
  briefingRecipientsManuallyAdjusted = false;
  selectedBriefingRecipientIds = [];

  if (!planId) {
    // 清空所有字段
    document.getElementById('work-type-select').value = '';
    document.getElementById('apply-unit').value = '';
    document.getElementById('work-location').value = '';
    syncApplicant('李明', '李明（安全工程师·一车间）');
    document.getElementById('work-content').value = '';
    document.getElementById('plan-start').value = '';
    document.getElementById('plan-end').value = '';
    document.getElementById('construction-unit').value = '';
    document.getElementById('contact-info').value = '';
    document.getElementById('leader-name').textContent = '点击选择作业负责人';
    document.getElementById('leader-name').className = 'person-placeholder';
    document.getElementById('supervisor-name').textContent = '点击选择（按监护证筛选）';
    document.getElementById('supervisor-name').className = 'person-placeholder';
    document.getElementById('leader-selector').classList.remove('auto-filled');
    document.getElementById('supervisor-selector').classList.remove('auto-filled');
    document.querySelectorAll('#wizard-content-1 .form-item input, #wizard-content-1 .form-item select, #wizard-content-1 .form-item textarea').forEach(el => { el.classList.remove('auto-filled'); });
    clearExtraFields();
    hint.textContent = '选择作业计划后，作业类型、申请单位、作业地点、作业内容、作业时间、作业负责人等9项基础信息将自动带出';
    hint.style.color = '';
    onWorkTypeChange();
    updateAcceptBriefing();
    return;
  }

  const plan = workPlans[planId];
  if (!plan) return;

  // 自动带出9项基础信息（不含监护人，监护人从人员管理模块按监护证筛选选择）
  document.getElementById('work-type-select').value = plan.type;
  document.getElementById('apply-unit').value = plan.applyUnit;
  document.getElementById('work-location').value = plan.location;
  // 申请人默认取当前登录用户，不随作业计划报备人覆盖
  syncApplicant('李明', '李明（安全工程师·一车间）');
  document.getElementById('work-content').value = plan.content;
  document.getElementById('plan-start').value = plan.start;
  document.getElementById('plan-end').value = plan.end;
  document.getElementById('construction-unit').value = plan.constructionUnit;
  document.getElementById('contact-info').value = plan.contactInfo;
  document.getElementById('leader-name').textContent = plan.leader;
  document.getElementById('leader-name').className = 'person-name';

  // 高亮自动带出的字段
  ['work-type-select', 'apply-unit', 'work-location', 'reporter', 'work-content', 'plan-start', 'plan-end', 'construction-unit', 'contact-info'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('auto-filled');
  });
  document.getElementById('leader-selector').classList.add('auto-filled');
  updateAcceptBriefing();

  // 自动带出作业类型专有字段
  clearExtraFields();
  if (plan.extraFields) {
    Object.keys(plan.extraFields).forEach(function(fieldId) {
      var el = document.getElementById(fieldId);
      if (el) {
        el.value = plan.extraFields[fieldId];
        el.classList.add('auto-filled');
      }
    });
  }

  // 更新提示
  hint.innerHTML = '<span style="color:var(--success);">已从作业计划 <b>' + planId + '</b> 自动带出9项基础信息（绿色高亮）。监护人请从下方人员选择控件中按监护证资质筛选选择</span>';

  // 触发作业类型变更
  onWorkTypeChange();
}

// ===== Worker Picker (作业人员多选) =====
// 人员资质数据库
const personnelDB = [
  // 焊工证（动火作业）
  { id:'W001', name:'王刚', certType:'焊工证', certNo:'HGD-2021-0388', certExpiry:'2027-03-15', valid:true, role:'焊工' },
  { id:'W002', name:'刘洋', certType:'焊工证', certNo:'HGD-2020-0512', certExpiry:'2026-11-20', valid:true, role:'焊工' },
  { id:'W003', name:'赵明', certType:'焊工证', certNo:'HGD-2022-0107', certExpiry:'2028-01-10', valid:true, role:'高级焊工' },
  { id:'W004', name:'陈勇', certType:'焊工证', certNo:'HGD-2021-0633', certExpiry:'2027-09-05', valid:true, role:'焊工' },
  { id:'W005', name:'孙强', certType:'焊工证', certNo:'HGD-2019-0221', certExpiry:'2025-08-01', valid:false, role:'焊工' },
  // 有限空间作业证
  { id:'W006', name:'李伟', certType:'有限空间作业证', certNo:'YXK-2022-0045', certExpiry:'2027-06-30', valid:true, role:'作业人员' },
  { id:'W007', name:'周强', certType:'有限空间作业证', certNo:'YXK-2021-0089', certExpiry:'2028-03-15', valid:true, role:'作业人员' },
  { id:'W008', name:'吴军', certType:'有限空间作业证', certNo:'YXK-2020-0156', certExpiry:'2026-09-20', valid:true, role:'高级作业人员' },
  { id:'W009', name:'郑波', certType:'有限空间作业证', certNo:'YXK-2019-0203', certExpiry:'2025-10-30', valid:false, role:'作业人员' },
  // 高处作业证
  { id:'W010', name:'孙明', certType:'高处作业证', certNo:'GCZ-2022-0067', certExpiry:'2027-12-20', valid:true, role:'高空作业人员' },
  { id:'W011', name:'吴刚', certType:'高处作业证', certNo:'GCZ-2021-0093', certExpiry:'2026-10-30', valid:true, role:'高空作业人员' },
  { id:'W012', name:'冯磊', certType:'高处作业证', certNo:'GCZ-2022-0118', certExpiry:'2028-05-15', valid:true, role:'高级高空作业' },
  { id:'W013', name:'钱伟', certType:'高处作业证', certNo:'GCZ-2019-0145', certExpiry:'2025-06-01', valid:false, role:'高空作业人员' },
  // 盲板抽堵作业培训合格
  { id:'W017', name:'陈勇', certType:'盲板抽堵作业培训合格', certNo:'MB-2022-0156', certExpiry:'2027-08-30', valid:true, role:'盲板作业负责人' },
  { id:'W018', name:'刘涛', certType:'盲板抽堵作业培训合格', certNo:'MB-2021-0089', certExpiry:'2026-11-15', valid:true, role:'工艺确认人' },
  // 起重司索指挥证（吊装作业）
  { id:'W019', name:'马强', certType:'起重司索指挥证', certNo:'QZ-2022-0034', certExpiry:'2028-01-20', valid:true, role:'起重指挥' },
  { id:'W020', name:'胡军', certType:'起重司索指挥证', certNo:'QZ-2020-0067', certExpiry:'2026-12-05', valid:true, role:'司索工' },
  { id:'W021', name:'孙亮', certType:'起重司索指挥证', certNo:'QZ-2019-0098', certExpiry:'2025-09-10', valid:false, role:'司索工' },
  // 低压电工作业证（临时用电）
  { id:'W022', name:'刘洋', certType:'低压电工作业证', certNo:'DDG-2022-0045', certExpiry:'2027-12-20', valid:true, role:'持证电工' },
  { id:'W023', name:'杨明', certType:'低压电工作业证', certNo:'DDG-2021-0078', certExpiry:'2026-10-30', valid:true, role:'持证电工' },
  // 动土作业培训合格
  { id:'W024', name:'周强', certType:'动土作业培训合格', certNo:'DT-2022-0012', certExpiry:'2027-11-25', valid:true, role:'动土作业负责人' },
  { id:'W025', name:'吴建', certType:'动土作业培训合格', certNo:'DT-2021-0056', certExpiry:'2026-09-08', valid:true, role:'地下设施确认人' },
  // 断路作业培训合格
  { id:'W026', name:'王磊', certType:'断路作业培训合格', certNo:'DL-2022-0023', certExpiry:'2028-02-15', valid:true, role:'断路作业负责人' },
  { id:'W027', name:'李伟', certType:'断路作业培训合格', certNo:'DL-2021-0045', certExpiry:'2026-12-30', valid:true, role:'交通协调人' },
  // 多资质人员
  { id:'W014', name:'张伟', certType:'焊工证', certNo:'HGD-2021-0001', certExpiry:'2027-06-15', valid:true, role:'班组长' },
  { id:'W015', name:'赵刚', certType:'高处作业证', certNo:'GCZ-2021-0003', certExpiry:'2027-09-10', valid:true, role:'班组长' },
  { id:'W016', name:'王磊', certType:'有限空间作业证', certNo:'YXK-2021-0007', certExpiry:'2027-09-25', valid:true, role:'班组长' },
];

// 作业类型 → 所需资质映射
const certTypeMap = Object.fromEntries(WORK_TYPE_CATALOG.map(function(item) { return [item.id, item.certType]; }));

let selectedWorkerIds = [];
let selectedBriefingRecipientIds = [];
let briefingRecipientsManuallyAdjusted = false;

function renderWorkerList(searchTerm) {
  const workType = document.getElementById('work-type-select').value;
  const certType = certTypeMap[workType];
  const badge = document.getElementById('wp-filter-badge');

  // 更新筛选标签
  if (certType) {
    badge.innerHTML = '<svg class="svg-icon-sm" style="width:12px;height:12px;"><use xlink:href="#i-shield"/></svg> 已按' + certType + '资质筛选';
    badge.classList.remove('warn');
  } else {
    badge.innerHTML = '<svg class="svg-icon-sm" style="width:12px;height:12px;"><use xlink:href="#i-warning"/></svg> 请先选择作业类型';
    badge.classList.add('warn');
  }

  // 筛选人员
  let list = personnelDB;
  if (certType) {
    list = list.filter(function(p) { return p.certType === certType; });
  }

  // 搜索过滤
  if (searchTerm) {
    var term = searchTerm.toLowerCase();
    list = list.filter(function(p) {
      return p.name.toLowerCase().indexOf(term) > -1 || p.certNo.toLowerCase().indexOf(term) > -1;
    });
  }

  // 渲染列表
  var container = document.getElementById('wp-list');
  if (list.length === 0) {
    container.innerHTML = '<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:13px;">暂无符合条件的人员</div>';
  } else {
    container.innerHTML = list.map(function(p) {
      var isSelected = selectedWorkerIds.indexOf(p.id) > -1;
      var isDisabled = !p.valid;
      var cls = 'wp-item' + (isSelected ? ' selected' : '') + (isDisabled ? ' disabled' : '');
      var click = isDisabled ? '' : 'onclick="toggleWorker(\'' + p.id + '\')"';
      var certCls = p.valid ? 'valid' : 'expired';
      var certText = p.valid ? '有效期至 ' + p.certExpiry : '已于 ' + p.certExpiry + ' 过期';
      return '<div class="' + cls + '" ' + click + '>' +
        '<div class="wp-cb"></div>' +
        '<div class="wp-info">' +
          '<span class="wp-name">' + p.name + '</span>' +
          '<span class="wp-cert ' + certCls + '"><span class="wp-cert-dot ' + certCls + '"></span>' + p.certType + '</span>' +
          '<span class="wp-expiry">' + certText + '</span>' +
          '<span class="wp-cert ' + certCls + '" style="opacity:0.8;">证书编号：' + p.certNo + '</span>' +
        '</div>' +
        '<span class="wp-role">' + p.role + '</span>' +
      '</div>';
    }).join('');
  }

  updateSelectedDisplay();
}

function toggleWorker(id) {
  var person = personnelDB.find(function(p) { return p.id === id; });
  if (!person || !person.valid) return;

  var idx = selectedWorkerIds.indexOf(id);
  if (idx > -1) {
    selectedWorkerIds.splice(idx, 1);
  } else {
    selectedWorkerIds.push(id);
  }

  // 重新渲染（保持搜索状态）
  var searchInput = document.getElementById('wp-search-input');
  renderWorkerList(searchInput ? searchInput.value : '');

  // 标记为已填写
  var picker = document.getElementById('worker-picker');
  if (selectedWorkerIds.length > 0) {
    picker.classList.add('auto-filled');
  } else {
    picker.classList.remove('auto-filled');
  }

  // 更新接受交底人
  updateAcceptBriefing();
}

function filterWorkers(term) {
  renderWorkerList(term);
}

function selectAllWorkers() {
  var workType = document.getElementById('work-type-select').value;
  var certType = certTypeMap[workType];
  var list = certType ? personnelDB.filter(function(p) { return p.certType === certType && p.valid; }) : [];

  // 保持搜索过滤
  var searchInput = document.getElementById('wp-search-input');
  var term = searchInput ? searchInput.value.toLowerCase() : '';
  if (term) {
    list = list.filter(function(p) {
      return p.name.toLowerCase().indexOf(term) > -1 || p.certNo.toLowerCase().indexOf(term) > -1;
    });
  }

  list.forEach(function(p) {
    if (selectedWorkerIds.indexOf(p.id) === -1) {
      selectedWorkerIds.push(p.id);
    }
  });

  renderWorkerList(term);
  if (selectedWorkerIds.length > 0) {
    document.getElementById('worker-picker').classList.add('auto-filled');
  }
  updateAcceptBriefing();
}

function clearWorkers() {
  selectedWorkerIds = [];
  var searchInput = document.getElementById('wp-search-input');
  if (searchInput) searchInput.value = '';
  renderWorkerList('');
  document.getElementById('worker-picker').classList.remove('auto-filled');
  updateAcceptBriefing();
}

function removeWorker(id) {
  var idx = selectedWorkerIds.indexOf(id);
  if (idx > -1) selectedWorkerIds.splice(idx, 1);
  var searchInput = document.getElementById('wp-search-input');
  renderWorkerList(searchInput ? searchInput.value : '');
  if (selectedWorkerIds.length === 0) {
    document.getElementById('worker-picker').classList.remove('auto-filled');
  }
  updateAcceptBriefing();
}

function updateSelectedDisplay() {
  var container = document.getElementById('wp-selected');
  var countEl = document.getElementById('wp-count');

  if (selectedWorkerIds.length === 0) {
    container.innerHTML = '<span class="wp-placeholder">请选择作业人员（系统根据作业类型自动筛选具备有效资质证书的人员）</span>';
    countEl.textContent = '已选 0 人';
    return;
  }

  var chips = selectedWorkerIds.map(function(id) {
    var p = personnelDB.find(function(item) { return item.id === id; });
    if (!p) return '';
    return '<span class="wp-chip">' +
      '<span class="wp-chip-name">' + p.name + '</span>' +
      '<span class="wp-chip-cert">' + p.certType + '</span>' +
      '<span class="wp-chip-remove" onclick="removeWorker(\'' + p.id + '\');event.stopPropagation();"><svg class="svg-icon-sm" style="width:12px;height:12px;"><use xlink:href="#i-close-circle"/></svg></span>' +
    '</span>';
  }).join('');

  container.innerHTML = chips;
  countEl.textContent = '已选 ' + selectedWorkerIds.length + ' 人';
}

function getSelectedWorkerNames() {
  return selectedWorkerIds.map(function(id) {
    var p = personnelDB.find(function(item) { return item.id === id; });
    return p ? p.name + '(' + p.certType + '\u00b7' + p.certExpiry + '到期)' : '';
  }).filter(function(s) { return s; });
}

// ===== Person Selector =====
// 监护人资质数据库（安全员+监护证）
const supervisorDB = [
  { id:'S001', name:'孙磊', role:'安全员', certType:'监护证', certNo:'JH-2022-0001', certExpiry:'2027-12-15', valid:true },
  { id:'S002', name:'周杰', role:'安全员', certType:'监护证', certNo:'JH-2021-0035', certExpiry:'2028-03-20', valid:true },
  { id:'S003', name:'吴敏', role:'安全员', certType:'监护证', certNo:'JH-2022-0078', certExpiry:'2027-06-30', valid:true },
  { id:'S004', name:'陈刚', role:'车间安全员', certType:'监护证', certNo:'JH-2021-0099', certExpiry:'2026-11-15', valid:true },
  { id:'S005', name:'赵强', role:'车间安全员', certType:'监护证', certNo:'JH-2020-0156', certExpiry:'2025-09-01', valid:false }
];

function selectPerson(target) {
  if (target === 'leader') {
    var workType = document.getElementById('work-type-select').value;
    var requiredCert = certTypeMap[workType];
    var candidates = requiredCert
      ? personnelDB.filter(function(p) { return p.certType === requiredCert && p.valid; })
      : personnelDB.filter(function(p) { return p.valid; });
    var leaderData = candidates.map(function(p) {
      return { id: p.id, name: p.name, tag: p.role + '·' + p.certType + '有效期' + p.certExpiry };
    });
    var title = requiredCert ? '请选择作业负责人（已筛选：' + requiredCert + '有效）' : '请选择作业负责人';
    openTransferModal('leader', title, leaderData, true);
  } else if (target === 'supervisor') {
    var supData = supervisorDB.filter(function(s) { return s.valid; }).map(function(s) {
      return { id:s.id, name:s.name, tag:s.role + '·监护证' + s.certNo + '·有效期' + s.certExpiry };
    });
    openTransferModal('supervisor', '请选择监护人（已筛选：安全员+监护证有效）', supData, true);
  }
}

// 接受交底人默认随作业人员带入，支持在人员选择器中调整
function updateAcceptBriefing() {
  if (!briefingRecipientsManuallyAdjusted) {
    var defaultIds = [];
    selectedWorkerIds.forEach(function(id) {
      if (defaultIds.indexOf(id) === -1) defaultIds.push(id);
    });
    selectedBriefingRecipientIds = defaultIds;
  }

  var recipientData = getBriefingRecipientData();
  var names = selectedBriefingRecipientIds.map(function(id) {
    var person = recipientData.find(function(item) { return item.id === id; });
    return person ? person.name : '';
  }).filter(function(name) { return name; });
  var el = document.getElementById('accept-briefing-name');
  var selector = document.getElementById('accept-briefing-selector');
  if (!el || !selector) return;
  if (names.length) {
    el.textContent = names.join('、');
    el.className = 'person-name';
    selector.classList.add('auto-filled');
  } else {
    el.textContent = '请选择接受交底人';
    el.className = 'person-placeholder';
    selector.classList.remove('auto-filled');
  }
}

function getBriefingRecipientData() {
  var data = personnelDB.filter(function(p) { return p.valid; }).map(function(p) {
    return { id: p.id, name: p.name, tag: p.role + '·' + p.certType };
  });
  supervisorDB.filter(function(p) { return p.valid; }).forEach(function(p) {
    data.push({ id: p.id, name: p.name, tag: p.role + '·' + p.certType });
  });
  return data;
}

function selectBriefingRecipients() {
  openTransferModal('briefingRecipients', '调整接受交底人', getBriefingRecipientData(), false, selectedBriefingRecipientIds);
}

function selectApplicant() {
  var applicantData = [
    { id:'A001', name:'李明', tag:'安全工程师·一车间' },
    { id:'A002', name:'王华', tag:'安全工程师·二车间' },
    { id:'A003', name:'张勇', tag:'安全工程师·储运车间' },
    { id:'A004', name:'陈静', tag:'安全工程师·安全环保部' }
  ];
  openTransferModal('applicant', '请选择申请人', applicantData, true);
}

/*
 * 兼容原票面逻辑：申请人以隐藏字段提供给生成和校验流程；
 * 页面展示统一使用人员选择控件。
 */
function syncApplicant(value, displayText) {
  var reporter = document.getElementById('reporter');
  var name = document.getElementById('applicant-name');
  if (reporter) reporter.value = value;
  if (name) {
    name.textContent = displayText || value;
    name.className = 'person-name';
  }
  var selector = document.getElementById('applicant-selector');
  if (selector) selector.classList.add('auto-filled');
}

function onWorkTypeChange() {
  const val = document.getElementById('work-type-select').value;
  var extraSections = { hotwork: 'hotwork-extra', confined: 'confined-extra', blindPlate: 'blind-plate-extra', height: 'height-extra', lifting: 'lifting-extra', temporaryPower: 'temporary-power-extra', excavation: 'excavation-extra', roadClosure: 'road-closure-extra' };
  Object.keys(extraSections).forEach(function(type) {
    var section = document.getElementById(extraSections[type]);
    if (section) section.style.display = type === val ? '' : 'none';
  });
  var rulePack = document.getElementById('rule-pack-display');
  // rule-pack-display 已移除，规则摘要卡直接在 updateRuleSummaryCard 中处理
  // 动火措施初审人仅在动火作业时显示（GB 30871动火安全作业票专有字段）
  var reviewerItem = document.getElementById('initial-reviewer-item');
  if (reviewerItem) reviewerItem.style.display = val === 'hotwork' ? '' : 'none';
  // 作业类型变更时，清空已选作业人员和搜索条件并重新渲染列表
  selectedWorkerIds = [];
  var searchInput = document.getElementById('wp-search-input');
  if (searchInput) searchInput.value = '';
  renderWorkerList('');
  var picker = document.getElementById('worker-picker');
  if (picker) picker.classList.remove('auto-filled');
  // 触发AI字段提取
  if (val === 'hotwork') {
    aiExtractHotworkLevel();
    aiExtractHotworkMethod();
  } else if (val === 'confined') {
    aiExtractConfinedType();
    aiExtractConfinedName();
  } else if (val === 'height') {
    aiExtractHeightLevel();
  } else if (val === 'lifting') {
    aiExtractLiftingLevel();
  } else if (val === 'excavation') {
    aiExtractExcavationDepth();
  }
  updateAcceptBriefing();
  // 更新规则摘要卡
  updateRuleSummaryCard(val);
  refreshTicketScenarioOptions(val);
}

function refreshTicketScenarioOptions(workType) {
  var item = document.getElementById('ticket-scenario-item');
  var select = document.getElementById('ticket-scenario-select');
  var optionList = document.getElementById('ticket-scenario-options');
  if (!item || !select || !optionList) return;
  select.innerHTML = '';
  optionList.innerHTML = '';
  if (!workType) { item.style.display = 'none'; return; }
  var options = SCENARIO_CATALOG.filter(function(scenario) { return !scenario.workType || scenario.workType === workType; });
  options.forEach(function(scenario) {
    var option = document.createElement('option');
    option.value = scenario.id;
    option.textContent = scenario.name + ' · ' + scenario.description;
    select.appendChild(option);
    var label = document.createElement('label');
    label.className = 'scenario-picker-option';
    label.innerHTML = '<input type="checkbox" value="' + escapeTicketHtml(scenario.id) + '"><span><b>' + escapeTicketHtml(scenario.name) + '</b><small>' + escapeTicketHtml(scenario.description) + '</small></span>';
    label.querySelector('input').addEventListener('change', function() { syncScenarioPicker(); });
    optionList.appendChild(label);
  });
  var search = document.getElementById('ticket-scenario-search');
  if (search) {
    search.value = '';
    search.oninput = function() {
      var query = String(search.value || '').trim().toLowerCase();
      optionList.querySelectorAll('.scenario-picker-option').forEach(function(option) {
        option.hidden = query && option.textContent.toLowerCase().indexOf(query) < 0;
      });
    };
  }
  item.style.display = options.length ? '' : 'none';
  syncScenarioPicker();
}

function onTicketScenarioChange() {
  var workType = document.getElementById('work-type-select').value;
  if (workType) updateRuleSummaryCard(workType);
}

function syncScenarioPicker() {
  var select = document.getElementById('ticket-scenario-select');
  var selected = document.getElementById('ticket-scenario-selected');
  var optionList = document.getElementById('ticket-scenario-options');
  if (!select || !selected || !optionList) return;
  var checked = Array.from(optionList.querySelectorAll('input:checked')).map(function(input) { return input.value; });
  Array.from(select.options).forEach(function(option) { option.selected = checked.indexOf(option.value) >= 0; });
  selected.innerHTML = '';
  if (!checked.length) { selected.innerHTML = '<span class="person-placeholder">请选择适用场景</span>'; }
  var countEl = document.getElementById('ticket-scenario-count');
  if (countEl) countEl.textContent = '已选 ' + checked.length + ' 项';
  checked.forEach(function(id) {
    var scenario = SCENARIO_CATALOG.find(function(item) { return item.id === id; });
    if (!scenario) return;
    var chip = document.createElement('span');
    chip.className = 'scenario-chip';
    chip.innerHTML = escapeTicketHtml(scenario.name) + ' <button type="button" aria-label="移除' + escapeTicketHtml(scenario.name) + '">×</button>';
    chip.querySelector('button').addEventListener('click', function() {
      var checkbox = optionList.querySelector('input[value="' + CSS.escape(id) + '"]');
      if (checkbox) checkbox.checked = false;
      syncScenarioPicker();
      onTicketScenarioChange();
    });
    selected.appendChild(chip);
  });
  onTicketScenarioChange();
}

function selectAllTicketScenarios() {
  var optionList = document.getElementById('ticket-scenario-options');
  if (!optionList) return;
  optionList.querySelectorAll('.scenario-picker-option input').forEach(function(input) { if (!input.closest('label').hidden) input.checked = true; });
  syncScenarioPicker();
}

function clearTicketScenarios() {
  var optionList = document.getElementById('ticket-scenario-options');
  if (!optionList) return;
  optionList.querySelectorAll('.scenario-picker-option input').forEach(function(input) { input.checked = false; });
  syncScenarioPicker();
}

function collectSelectedTicketScenarios() {
  var select = document.getElementById('ticket-scenario-select');
  if (!select) return [];
  return Array.from(select.selectedOptions).map(function(option) { return option.value; });
}

function onTicketRulePackChange() {
  var workType = document.getElementById('work-type-select').value;
  if (workType) updateRuleSummaryCard(workType);
}

function updateRuleSummaryCard(workType) {
  const container = document.getElementById('rule-summary-card-container');
  if (!container) return;
  
  if (!workType) {
    container.style.display = 'none';
    return;
  }
  
  var profile = getEffectiveTicketProfile(workType, { rulePack: getConfiguredEnterpriseRulePack(), scenarios: collectSelectedTicketScenarios() });
  var templateData = profile.template;
  const workTypeObj = getWorkType(workType);
  
  if (!templateData || !workTypeObj) {
    container.style.display = 'none';
    return;
  }
  
  container.style.display = '';
  
  // Update package name
  document.getElementById('rule-summary-package').textContent = profile.rulePackLabel + '（企业开通配置）';
  
  // Update work type name
  document.getElementById('rule-summary-type').textContent = workTypeObj.name;
  
  document.getElementById('rule-summary-fields').textContent = profile.requiredFields + '项';
  
  // Update mandatory measures count
  document.getElementById('rule-summary-measures').textContent = profile.requiredMeasures + '项';
  
  // Update approval level
  document.getElementById('rule-summary-approval').textContent = profile.approvalChain.join(' → ');
  
  // Update validity
  document.getElementById('rule-summary-validity').textContent = profile.validity;
  
  // Update associated work types (simplified mapping)
  const associatedMap = {
    hotwork: '高处、受限空间、临时用电、盲板抽堵',
    confined: '动火、临时用电、盲板抽堵',
    height: '动火、吊装、临时用电、断路',
    blindPlate: '受限空间、动火、临时用电',
    lifting: '高处、断路、临时用电',
    temporaryPower: '全部作业类型',
    excavation: '断路、临时用电、吊装',
    roadClosure: '吊装、动土、高处'
  };
  document.getElementById('rule-summary-associated').textContent = associatedMap[workType] || '无';
  var scenarioEl = document.getElementById('rule-summary-scenarios');
  if (scenarioEl) scenarioEl.textContent = profile.scenarioNames.length ? profile.scenarioNames.join('、') : '无';
  var evidenceEl = document.getElementById('rule-summary-evidence');
  if (evidenceEl) evidenceEl.textContent = profile.evidenceRequirements.length ? profile.evidenceRequirements.join('、') : '无额外要求';
  var evidenceItem = document.getElementById('evidence-confirm-item');
  if (evidenceItem) evidenceItem.style.display = profile.evidenceRequirements.length ? '' : 'none';
}

function showRuleDetails() {
  var workType = document.getElementById('work-type-select') ? document.getElementById('work-type-select').value : '';
  var profile = getEffectiveTicketProfile(workType, { rulePack: getConfiguredEnterpriseRulePack(), scenarios: collectSelectedTicketScenarios() });
  var snapshot = currentTicketSnapshot || {};
  var sources = buildRuleEvidenceSummary(workType, profile, {
    historyTicketNo: selectedHistoryTicketNo,
    historyCount: snapshot.measureSources ? snapshot.measureSources.history : selectedHistoryMeasures.length,
    aiCount: snapshot.measureSources ? snapshot.measureSources.ai : 0,
    customCount: snapshot.measureSources ? snapshot.measureSources.custom : 0,
    totalCount: snapshot.measures ? snapshot.measures.length : 0
  });
  var aiMeasures = (snapshot.measures || []).filter(function(item) { return item.aiOrigin || /^AI/.test(item.source || ''); });
  var aiSection = '';
  if (!currentTicketSnapshot) {
    aiSection = '<div class="rule-evidence-empty rule-evidence-empty-panel">AI补充建议将在点击“AI生成作业票”后产生。大模型会结合本次作业信息、标准模板、已选场景和历史复用措施识别尚未覆盖的风险。</div>';
  } else if (!aiMeasures.length) {
    aiSection = '<div class="rule-evidence-empty rule-evidence-empty-panel">本次未产生AI补充建议，标准措施和场景措施已覆盖当前识别出的主要风险。</div>';
  } else {
    aiSection = aiMeasures.map(function(item) {
      var evidence = item.evidence || {};
      var inputs = (evidence.inputs || []).join('、') || '本次作业信息';
      return '<div class="ai-evidence-item"><div class="ai-evidence-name"><b>' + escapeTicketHtml(item.name) + '</b><span>' + escapeTicketHtml(item.source) + '</span></div>' +
        '<div class="ai-evidence-line"><strong>生成依据</strong><span>' + escapeTicketHtml(evidence.reason || '基于本次作业风险分析识别出的补充管控要求') + '</span></div>' +
        '<div class="ai-evidence-line"><strong>参考信息</strong><span>' + escapeTicketHtml(inputs) + '</span></div>' +
        '<div class="ai-evidence-meta"><span>' + escapeTicketHtml(evidence.reference || '本次作业票上下文') + '</span><time>' + escapeTicketHtml(item.generatedAt || snapshot.createdAt || '') + '</time></div></div>';
    }).join('');
  }
  var body = document.querySelector('#modal-rule-details .modal-body');
  var title = document.querySelector('#modal-rule-details .modal-title');
  if (title) title.textContent = '本次措施来源';
  if (body) {
    body.innerHTML = '<div class="rule-evidence-header"><b>' + escapeTicketHtml(sources.workType) + '</b><span>' + escapeTicketHtml(sources.template ? sources.template.name : '标准作业票') + '</span></div>' +
      '<div class="rule-evidence-grid"><div><span>标准措施</span><b>' + sources.standardMeasures + ' 项</b></div><div><span>最终措施</span><b>' + sources.totalMeasures + ' 项</b></div><div class="ai-stat"><span>AI补充建议</span><b>' + sources.aiCount + ' 项</b></div><div><span>人工补充</span><b>' + sources.customCount + ' 项</b></div></div>' +
      '<div class="rule-evidence-section"><div class="rule-evidence-section-title">已选场景</div>' + (sources.scenarios.length ? sources.scenarios.map(function(item) { return '<div class="rule-evidence-row"><span>' + escapeTicketHtml(item.name) + '</span><b>' + item.count + ' 项追加措施</b></div>'; }).join('') : '<div class="rule-evidence-empty">未选择场景</div>') + '</div>' +
      '<div class="rule-evidence-section"><div class="rule-evidence-section-title">历史复用</div>' + (sources.history ? '<div class="rule-evidence-row"><span>来源：' + escapeTicketHtml(sources.history.ticketNo) + '</span><b>' + sources.history.count + ' 项补充措施</b></div>' : '<div class="rule-evidence-empty">未复用历史作业票</div>') + '</div>' +
      '<div class="rule-evidence-section"><div class="rule-evidence-section-heading"><div><div class="rule-evidence-section-title">AI补充建议</div><small>大模型只补充标准、场景和历史措施尚未覆盖的风险</small></div>' + (currentTicketSnapshot ? '<button class="btn btn-sm" onclick="goToTicketMeasureReview()">前往票面调整</button>' : '') + '</div>' + aiSection + '</div>';
  }
  openModal('modal-rule-details');
}

function goToTicketMeasureReview() {
  if (!currentTicketSnapshot) return;
  closeModal('modal-rule-details');
  switchWizardStep(3);
  setTimeout(function() {
    var section = document.querySelector('#wizard-content-3 .ticket-measures');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
}

// ===== AI字段提取函数 =====
// 动火等级AI推断：基于作业地点+作业内容关键词
function aiExtractHotworkLevel() {
  var location = (document.getElementById('work-location').value || '').toLowerCase();
  var content = (document.getElementById('work-content').value || '').toLowerCase();
  var combined = location + ' ' + content;
  var level = '';
  var reason = '';
  if (/储罐|反应釜|容器|塔|管道/.test(combined) && /运行|带压|不置换|在线/.test(combined)) {
    level = '特级动火';
    reason = '作业地点含"储罐/反应釜/容器"等设备且涉及"运行/带压/不置换"';
  } else if (/储罐区|装置区|管廊|甲类|乙类|火灾爆炸/.test(combined)) {
    level = '一级动火';
    reason = '作业地点位于"储罐区/装置区/管廊"等火灾爆炸危险场所';
  } else if (/停车|清洗|置换|分析合格|隔离/.test(combined)) {
    level = '二级动火';
    reason = '作业内容含"停车/清洗/置换/分析合格"，符合二级动火条件';
  } else if (/车间|辅助|一般/.test(combined)) {
    level = '二级动火';
    reason = '作业地点位于"车间/辅助区域"等非火灾爆炸危险场所';
  }
  if (level) {
    var sel = document.getElementById('hotwork-level');
    if (sel) {
      sel.value = level;
      sel.classList.add('auto-filled');
      var hint = document.getElementById('hotwork-level-hint');
      if (hint) hint.innerHTML = '<span style="color:var(--success);">AI推断：' + level + '（' + reason + '），请确认</span>';
      onHotworkLevelChange();
    }
  }
}

// 动火方式AI提取：基于作业内容关键词
function aiExtractHotworkMethod() {
  var content = (document.getElementById('work-content').value || '').toLowerCase();
  var method = '';
  if (/焊接|焊缝|焊|电焊/.test(content)) method = '电焊';
  else if (/气焊|气割/.test(content)) method = '气焊';
  else if (/切割|割/.test(content)) method = '切割';
  else if (/打磨|抛光/.test(content)) method = '打磨';
  if (method) {
    var sel = document.getElementById('hotwork-method');
    if (sel) {
      sel.value = method;
      sel.classList.add('auto-filled');
    }
  }
}

// 有限空间类型AI提取：基于作业地点关键词
function aiExtractConfinedType() {
  var location = (document.getElementById('work-location').value || '').toLowerCase();
  var type = '';
  if (/污水池|沉淀池|水池/.test(location)) type = '污水池';
  else if (/储罐|罐/.test(location)) type = '储罐';
  else if (/管道|管廊/.test(location)) type = '管道';
  else if (/地下室|地窖|地下/.test(location)) type = '地下室';
  else if (/反应釜|釜/.test(location)) type = '反应釜';
  if (type) {
    var sel = document.getElementById('confined-type');
    if (sel) {
      sel.value = type;
      sel.classList.add('auto-filled');
    }
  }
}

// 受限空间名称AI提取：从作业地点提取
function aiExtractConfinedName() {
  var location = document.getElementById('work-location').value || '';
  if (location) {
    var el = document.getElementById('confined-name');
    if (el) {
      el.value = location;
      el.classList.add('auto-filled');
    }
  }
}

// 作业高度AI提取：从作业内容中提取数值
function aiExtractHeightLevel() {
  var content = document.getElementById('work-content').value || '';
  var match = content.match(/(\d+(?:\.\d+)?)\s*[米m]/);
  if (match) {
    var height = parseFloat(match[1]);
    var level = '';
    if (height < 5) level = '2-5m（一级）';
    else if (height < 15) level = '5-15m（二级）';
    else if (height < 30) level = '15-30m（三级）';
    else level = '≥30m（特级）';
    var sel = document.getElementById('height-level');
    if (sel) {
      sel.value = level;
      sel.classList.add('auto-filled');
    }
  }
}

// 吊装等级AI推断：基于吊物重量和内容关键词
function aiExtractLiftingLevel() {
  var content = document.getElementById('work-content').value || '';
  var weightMatch = content.match(/(\d+(?:\.\d+)?)\s*[吨tT]/);
  var level = '';
  var reason = '';
  if (weightMatch) {
    var weight = parseFloat(weightMatch[1]);
    if (weight >= 100) { level = '三级（大型/复杂）'; reason = '吊物重量≥100吨，属于大型吊装'; }
    else if (weight >= 40) { level = '二级（较重）'; reason = '吊物重量40-100吨，属于较重吊装'; }
    else { level = '一级（一般）'; reason = '吊物重量<40吨，属于一般吊装'; }
  }
  if (/复杂|大型|异形|精密/.test(content) && !level) {
    level = '三级（大型/复杂）';
    reason = '作业内容含"复杂/大型"关键词';
  }
  if (level) {
    var sel = document.getElementById('lifting-level');
    if (sel) {
      sel.value = level;
      sel.classList.add('auto-filled');
    }
    var weightEl = document.getElementById('lifting-load-weight');
    if (weightEl && weightMatch) {
      weightEl.value = weightMatch[1];
      weightEl.classList.add('auto-filled');
    }
  }
}

// 动土深度AI提取：基于作业内容关键词
function aiExtractExcavationDepth() {
  var content = document.getElementById('work-content').value || '';
  var match = content.match(/(\d+(?:\.\d+)?)\s*[米m]/);
  if (match) {
    var depthEl = document.getElementById('excavation-depth');
    if (depthEl) {
      depthEl.value = match[1];
      depthEl.classList.add('auto-filled');
    }
  }
  if (/雨水|管网|管道|电缆/.test(content)) {
    var facilityEl = document.getElementById('excavation-facility');
    if (facilityEl && !facilityEl.value) {
      facilityEl.value = '已完成资料核验和现场探测';
      facilityEl.classList.add('auto-filled');
    }
  }
}

// 特级动火等级变更：显示/隐藏录像要求提示
function onHotworkLevelChange() {
  var sel = document.getElementById('hotwork-level');
  var alert = document.getElementById('special-level-alert');
  if (sel && alert) {
    alert.style.display = sel.value === '特级动火' ? '' : 'none';
  }
}

// 涉及其他特殊作业变更：填充关联作业票下拉选项
function onRelatedWorkChange() {
  var type = document.getElementById('related-work-type').value;
  var ticketSel = document.getElementById('related-ticket-no');
  ticketSel.innerHTML = '';
  if (!type) {
    ticketSel.innerHTML = '<option value="">请先选择涉及作业类型</option>';
    return;
  }
  var workType = getWorkType(type);
  var prefix = workType ? workType.code : 'QT';
  var typeLabel = workType ? workType.name : '其他作业';
  // 模拟检索同日期同地点的对应类型作业票
  var tickets = [
    { no: prefix + '-2026-0811-001', desc: typeLabel + '·一车间东侧·今日08:00-12:00·张伟' },
    { no: prefix + '-2026-0811-002', desc: typeLabel + '·二车间外墙·今日08:30-17:00·赵刚' },
    { no: prefix + '-2026-0810-003', desc: typeLabel + '·储罐区V-204·昨日14:00-18:00·张伟' }
  ];
  var html = '<option value="">请选择关联作业票</option>';
  tickets.forEach(function(t) {
    html += '<option value="' + t.no + '">' + t.no + '（' + t.desc + '）</option>';
  });
  ticketSel.innerHTML = html;
  ticketSel.classList.add('auto-filled');
}

// 关联安全作业证编号选择
function onRelatedTicketSelect() {
  var sel = document.getElementById('related-ticket-no');
  if (sel.value) {
    sel.classList.add('auto-filled');
  } else {
    sel.classList.remove('auto-filled');
  }
}

// 安全交底人选择（单独指定）
function selectBriefingPerson() {
  var briefingData = [
    { id:'B001', name:'李明', tag:'安全工程师·一车间现场负责人' },
    { id:'B002', name:'王华', tag:'安全工程师·二车间现场负责人' },
    { id:'B003', name:'张勇', tag:'安全工程师·储运车间现场负责人' }
  ];
  openTransferModal('briefing', '请选择安全交底人', briefingData, true);
}

// 编制人选择（默认当前登录用户，支持修改）
function selectCompiler() {
  var compilerData = [
    { id:'C001', name:'李明', tag:'安全工程师·一车间' },
    { id:'C002', name:'王华', tag:'安全工程师·二车间' },
    { id:'C003', name:'张勇', tag:'安全工程师·储运车间' },
    { id:'C004', name:'陈静', tag:'安全工程师·安全环保部' }
  ];
  openTransferModal('compiler', '请选择编制人', compilerData, true);
}

// 动火措施初审人选择（按申请单位匹配车间安全员，支持修改）
function selectReviewer() {
  var applyUnit = document.getElementById('apply-unit').value || '';
  var reviewerData = [
    { id:'R001', name:'赵强', tag:'车间安全员·一车间' },
    { id:'R002', name:'刘洋', tag:'车间安全员·二车间' },
    { id:'R003', name:'孙磊', tag:'车间安全员·储运车间' }
  ];
  var title = '请选择动火措施初审人';
  if (applyUnit) title += '（当前申请单位：' + applyUnit + '）';
  openTransferModal('reviewer', title, reviewerData, true);
}

// ===== Wizard: Step Navigation =====
function resetWizard() {
  switchWizardStep(1);
  // Reset AI steps
  document.getElementById('ai-step-6').className = 'ai-step';
  document.getElementById('btn-view-ticket').style.display = 'none';
  document.getElementById('gen-timer').textContent = '00:00';
  document.getElementById('gen-progress').textContent = '0%';
  selectedHistoryTicketNo = '';
  selectedHistoryMeasures = [];
}

function selectGenMode(mode) {
  const scratch = document.getElementById('gm-scratch');
  const reference = document.getElementById('gm-reference');
  const outputText = document.getElementById('similar-output-text');
  
  if (mode === 'scratch') {
    scratch.classList.add('active');
    reference.classList.remove('active');
    // Cards: reference only, no "引用此票" buttons
    ['sim-card-1', 'sim-card-2'].forEach(id => {
      const card = document.getElementById(id);
      card.style.borderColor = '#d9d9d9';
      card.style.cursor = 'default';
    });
    ['sim-action-1', 'sim-action-2'].forEach(id => {
      document.getElementById(id).innerHTML = '<span class="sc-tag" style="background:var(--text-muted);color:#fff;">仅供参考</span>';
    });
    outputText.innerHTML = '<b>输出：</b>已选择「从零生成」模式，AI将完全自主生成作业票，历史票仅作参考展示';
  } else {
    scratch.classList.remove('active');
    reference.classList.add('active');
    // Cards: selectable with "引用此票" buttons
    ['sim-card-1', 'sim-card-2'].forEach(id => {
      const card = document.getElementById(id);
      card.style.borderColor = '#b7eb8f';
      card.style.cursor = 'pointer';
    });
    document.getElementById('sim-action-1').innerHTML = '<span class="sc-tag">✓ 可引用</span> <button class="btn btn-sm btn-primary" style="height:22px;font-size:11px;padding:0 8px;" onclick="event.stopPropagation();selectRefTicket(1)">引用此票</button>';
    document.getElementById('sim-action-2').innerHTML = '<span class="sc-tag">✓ 可引用</span> <button class="btn btn-sm" style="height:22px;font-size:11px;padding:0 8px;" onclick="event.stopPropagation();selectRefTicket(2)">引用此票</button>';
    outputText.innerHTML = '<b>输出：</b>已选择「引用历史票为基底」模式，请点击「引用此票」选择一张作为基底，AI将在其基础上微调生成';
  }
}

function selectRefTicket(cardIndex) {
  const noMap = {1: 'DH-2026-0728-003', 2: 'DH-2026-0615-001'};
  const outputText = document.getElementById('similar-output-text');
  selectedHistoryTicketNo = noMap[cardIndex] || '';
  selectedHistoryMeasures = (HISTORICAL_TICKET_MEASURES[selectedHistoryTicketNo] || []).map(function(item) { return Object.assign({}, item); });
  // Highlight selected card
  ['sim-card-1', 'sim-card-2'].forEach((id, i) => {
    const card = document.getElementById(id);
    if (i + 1 === cardIndex) {
      card.style.borderColor = 'var(--primary)';
      card.style.boxShadow = '0 0 0 2px rgba(24,144,255,0.2)';
    } else {
      card.style.borderColor = '#d9d9d9';
      card.style.boxShadow = 'none';
    }
  });
  outputText.innerHTML = '<b>输出：</b>将从 <b>' + selectedHistoryTicketNo + '</b> 复用 ' + selectedHistoryMeasures.length + ' 项补充措施，当前标准模板和作业基础信息保持不变';
}

function switchWizardStep(step) {
  // If going to step 3, show skeleton first
  if (step === 3) {
    // Hide all contents
    for (let i = 1; i <= 3; i++) {
      document.getElementById('wizard-content-' + i).style.display = 'none';
    }
    // Show skeleton
    document.getElementById('wizard-content-skeleton').style.display = '';
    // Update step bar to show step 2 done, step 3 active
    for (let i = 1; i <= 3; i++) {
      const el = document.getElementById('wizard-step-' + i);
      el.classList.remove('active', 'done');
      if (i < 3) el.classList.add('done');
      if (i === 3) el.classList.add('active');
    }
    document.getElementById('conn-1').classList.add('done');
    document.getElementById('conn-2').classList.add('done');
    // After 1.5s, hide skeleton and show actual content
    setTimeout(() => {
      document.getElementById('wizard-content-skeleton').style.display = 'none';
      document.getElementById('wizard-content-3').style.display = '';
    }, 1500);
    return;
  }
  // Normal step switching
  // Hide skeleton if visible
  document.getElementById('wizard-content-skeleton').style.display = 'none';
  // Update step bar
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById('wizard-step-' + i);
    el.classList.remove('active', 'done');
    if (i < step) el.classList.add('done');
    if (i === step) el.classList.add('active');
  }
  // Update connectors
  document.getElementById('conn-1').classList.toggle('done', step > 1);
  document.getElementById('conn-2').classList.toggle('done', step > 2);
  // Show content
  for (let i = 1; i <= 3; i++) {
    document.getElementById('wizard-content-' + i).style.display = i === step ? '' : 'none';
  }
}

// ===== Wizard: AI Generation Animation =====
let genTimerInterval = null;
let genSeconds = 0;

// Step summaries for collapsed display
const stepSummaries = {
  'ai-step-1': '12字段已填充',
  'ai-step-2': '3类风险，D=70',
  'ai-step-similar': '从零生成模式',
  'ai-step-3': '12项措施，8项锁定',
  'ai-step-4': '3项指标全部合格',
  'ai-step-5': '3人全部合格',
  'ai-step-6': 'GB 30871格式已生成'
};

function initStepSummaries() {
  Object.keys(stepSummaries).forEach(id => {
    const step = document.getElementById(id);
    if (step) {
      const title = step.querySelector('.ai-step-title');
      if (title) {
        if (!title.querySelector('.step-summary')) {
          const summary = document.createElement('span');
          summary.className = 'step-summary';
          summary.textContent = ' — ' + stepSummaries[id];
          title.appendChild(summary);
        }
      }
    }
  });
}

function toggleAiStep(stepId) {
  var step = document.getElementById(stepId);
  if (step && step.classList.contains('done')) {
    step.classList.toggle('collapsed');
  }
}

function collapseAllDoneSteps(exceptId) {
  document.querySelectorAll('.ai-step.done').forEach(step => {
    if (step.id !== exceptId) {
      step.classList.add('collapsed');
    } else {
      step.classList.remove('collapsed');
    }
  });
}

function startAIGeneration() {
  var workTypeControl = document.getElementById('work-type-select');
  var form = collectTicketForm();
  var profile = getEffectiveTicketProfile(workTypeControl ? workTypeControl.value : '', { rulePack: getConfiguredEnterpriseRulePack(), scenarios: collectSelectedTicketScenarios() });
  var validation = validateTicketGeneration(form, profile);
  if (!validation.passed) {
    alert('暂不能生成作业票：\n' + validation.blockers.map(function(item) { return '• ' + item; }).join('\n'));
    return;
  }
  currentTicketSnapshot = buildTicketSnapshot(form, profile, { number: createTicketNumber(profile.template.code), createdAt: formatTicketTime(), historyMeasures: selectedHistoryMeasures, historyTicketNo: selectedHistoryTicketNo });
  updateGenerationRuleContent(profile);
  renderTicketPreview(currentTicketSnapshot);
  switchWizardStep(2);
  genSeconds = 0;
  let progress = 0;
  
  // Reset step 6 (票面生成)
  document.getElementById('ai-step-6').className = 'ai-step processing';
  document.getElementById('btn-view-ticket').style.display = 'none';
  
  // Collapse earlier completed steps, keep step 6 expanded
  collapseAllDoneSteps('ai-step-6');
  
  // Timer
  if (genTimerInterval) clearInterval(genTimerInterval);
  genTimerInterval = setInterval(() => {
    genSeconds++;
    const mm = String(Math.floor(genSeconds / 60)).padStart(2, '0');
    const ss = String(genSeconds % 60).padStart(2, '0');
    document.getElementById('gen-timer').textContent = `${mm}:${ss}`;
  }, 1000);
  
  // Simulate step 6 completion after 3s
  setTimeout(() => {
    document.getElementById('ai-step-6').className = 'ai-step done';
    document.getElementById('btn-view-ticket').style.display = '';
    progress = 100;
    document.getElementById('gen-progress').textContent = progress + '%';
    if (genTimerInterval) { clearInterval(genTimerInterval); genTimerInterval = null; }
    // Collapse all done steps
    collapseAllDoneSteps(null);
  }, 3000);
  
  // Progress animation
  let progInterval = setInterval(() => {
    if (progress < 90) {
      progress += 10;
      document.getElementById('gen-progress').textContent = Math.min(progress, 90) + '%';
    } else {
      clearInterval(progInterval);
    }
  }, 300);
}

function submitTicket() {
  if (!currentTicketSnapshot) {
    alert('请先完成作业票生成并核对票面。');
    return;
  }
  ticketSnapshots[currentTicketSnapshot.number] = currentTicketSnapshot;
  ledgerData.unshift({
    no: currentTicketSnapshot.number,
    type: getWorkType(currentTicketSnapshot.form.workType).name,
    content: currentTicketSnapshot.form.content,
    location: currentTicketSnapshot.form.location,
    applicant: currentTicketSnapshot.form.reporter,
    applyTime: currentTicketSnapshot.createdAt.slice(5),
    expire: currentTicketSnapshot.validity,
    risk: 'medium', riskText: '中等', status: 'pending', statusText: '待审批',
    approver: currentTicketSnapshot.approvalChain.slice(-1)[0] || '安全管理人员'
  });
  document.getElementById('submit-success-detail').innerHTML =
    '<div class="modal-result-row"><span class="modal-result-label">作业票编号</span><span class="modal-result-value">' + escapeTicketHtml(currentTicketSnapshot.number) + '</span></div>' +
    '<div class="modal-result-row"><span class="modal-result-label">适用模板</span><span class="modal-result-value">' + escapeTicketHtml(currentTicketSnapshot.template.name) + ' ' + escapeTicketHtml(currentTicketSnapshot.template.version) + '</span></div>' +
    '<div class="modal-result-row"><span class="modal-result-label">规则包</span><span class="modal-result-value">' + escapeTicketHtml(currentTicketSnapshot.rulePackLabel) + '</span></div>' +
    '<div class="modal-result-row"><span class="modal-result-label">审批链</span><span class="modal-result-value">' + escapeTicketHtml(currentTicketSnapshot.approvalChain.join(' → ')) + '</span></div>';
  showModal('modal-submit-success');
}

function hideSubmitSuccessModal() {
  hideModal('modal-submit-success');
  navTo('ticket-manage');
  renderLedgerTable();
}

function collectTicketForm() {
  function value(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  var evidence = document.getElementById('photo-evidence-confirmed');
  return { workType: value('work-type-select'), applyUnit: value('apply-unit'), location: value('work-location'), reporter: value('reporter'), content: value('work-content'), evidenceConfirmed: !!(evidence && evidence.checked) };
}

function createTicketNumber(code) {
  var today = '2026-0819';
  var count = ledgerData.filter(function(item) { return item.no.indexOf(code + '-' + today) === 0; }).length + 1;
  return code + '-' + today + '-' + String(count).padStart(3, '0');
}

function formatTicketTime() {
  return '2026-08-19 09:00';
}

function escapeTicketHtml(value) {
  return String(value || '').replace(/[&<>"']/g, function(char) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]; });
}

function renderTicketPreview(snapshot) {
  var container = document.querySelector('#wizard-content-3 .ticket-preview');
  if (!container || !snapshot) return;
  var workType = getWorkType(snapshot.form.workType) || { name: '作业' };
  var measures = snapshot.measures.map(function(item, index) {
    var sourceClass = item.aiOrigin || /^AI/.test(item.source || '') ? ' ai-supplement' : /^人工修订/.test(item.source || '') ? ' revised' : '';
    var actions = item.locked ? '' : '<div class="measure-actions"><button class="ma-btn" aria-label="编辑' + escapeTicketHtml(item.name) + '" title="编辑补充措施" onclick="editTicketMeasure(' + index + ')"><svg class="svg-icon-sm"><use xlink:href="#i-edit"></use></svg></button><button class="ma-btn danger" aria-label="删除' + escapeTicketHtml(item.name) + '" title="删除补充措施" onclick="removeTicketMeasure(' + index + ')"><svg class="svg-icon-sm"><use xlink:href="#i-delete"></use></svg></button></div>';
    return '<div class="measure-item' + (item.locked ? '' : ' editable') + '"><div class="measure-check' + (item.locked ? ' locked' : '') + '">✓</div><div class="measure-text">' + escapeTicketHtml(item.name) + '<span class="measure-badge' + sourceClass + '">' + escapeTicketHtml(item.source) + '</span></div><div class="measure-confirmer">待现场确认</div>' + actions + '</div>';
  }).join('');
  var approvals = snapshot.approvalChain.map(function(node) { return '<div class="signature-box"><div class="sig-label">' + escapeTicketHtml(node) + '</div><div class="sig-area">待签字</div><div class="sig-name text-muted">—</div></div>'; }).join('');
  var fields = (snapshot.specialFields || []).map(function(item) { return '<span class="tag tag-default" style="margin:0 6px 6px 0;">' + escapeTicketHtml(item.name) + '</span>'; }).join('');
  var checks = (snapshot.startChecks || []).map(function(item) { return '<li><b>' + escapeTicketHtml(item.role) + '</b>：' + escapeTicketHtml(item.qualification) + '</li>'; }).join('');
  var alerts = (snapshot.alerts || []).map(function(item) { return '<li><b>' + escapeTicketHtml(item.name) + '</b>：' + escapeTicketHtml(item.action) + '</li>'; }).join('');
  var ruleSummary = '<div class="ticket-measures" style="padding-top:4px;"><div class="ticket-measures-title">开工强校验 <span style="font-size:12px;font-weight:400;color:var(--text-muted);margin-left:8px;">标准规则锁定</span></div><div style="font-size:12px;line-height:1.9;color:var(--text-secondary);">专有字段：' + fields + '<ul style="margin:6px 0 0;padding-left:18px;">' + checks + '</ul></div></div><div class="ticket-measures" style="padding-top:4px;"><div class="ticket-measures-title">作业期间预警</div><ul style="margin:4px 0 0;padding-left:18px;font-size:12px;line-height:1.9;color:var(--text-secondary);">' + alerts + '</ul></div>';
  container.innerHTML = '<div id="ticket-preview-profile" style="padding:10px 16px;background:#f0f5ff;border-bottom:1px solid #91d5ff;font-size:12px;color:#1d4ed8;line-height:1.6;">' + escapeTicketHtml(snapshot.rulePackLabel) + ' · ' + escapeTicketHtml(snapshot.template.name) + ' ' + escapeTicketHtml(snapshot.template.version) + ' · 有效期：' + escapeTicketHtml(snapshot.validity) + '</div><div class="ticket-header"><div class="ticket-type">' + escapeTicketHtml(workType.name) + '安全作业票（证）</div><div class="ticket-no">编号：' + escapeTicketHtml(snapshot.number) + '</div></div><div class="ticket-body" style="padding:0;"><div class="ticket-row"><div class="ticket-cell label-cell">申请单位</div><div class="ticket-cell">' + escapeTicketHtml(snapshot.form.applyUnit) + '</div><div class="ticket-cell label-cell">申请人</div><div class="ticket-cell">' + escapeTicketHtml(snapshot.form.reporter) + '</div></div><div class="ticket-row"><div class="ticket-cell label-cell">作业地点</div><div class="ticket-cell">' + escapeTicketHtml(snapshot.form.location) + '</div><div class="ticket-cell label-cell">作业时间</div><div class="ticket-cell">' + escapeTicketHtml(snapshot.validity) + '</div></div><div class="ticket-row"><div class="ticket-cell label-cell">作业内容</div><div class="ticket-cell" style="flex:3;">' + escapeTicketHtml(snapshot.form.content) + '</div></div></div><div class="ticket-measures"><div class="ticket-measures-title">安全措施确认清单 <span style="font-size:12px;font-weight:400;color:var(--text-muted);margin-left:8px;">共' + snapshot.measures.length + '项 · 标准项和场景项锁定</span></div><div class="measure-list">' + measures + '</div><div class="add-measure-btn" onclick="addTicketMeasureFromPreview()"><svg class="svg-icon-sm"><use xlink:href="#i-plus"></use></svg> 补充安全措施</div></div>' + ruleSummary + '<div class="signature-area"><div class="ticket-measures-title" style="margin-bottom:12px;">审批签字栏</div><div class="signature-grid">' + approvals + '</div></div>';
}

function refreshTicketMeasureSources(snapshot) {
  snapshot.measureSources = snapshot.measures.reduce(function(counts, item) {
    var source = item.source || '其他';
    if (/^国标/.test(source)) counts.standard += 1;
    else if (/^场景/.test(source)) counts.scenario += 1;
    else if (/^复用/.test(source)) counts.history += 1;
    else if (item.aiOrigin || /^AI/.test(source)) counts.ai += 1;
    else if (/^人工/.test(source)) counts.custom += 1;
    return counts;
  }, { standard: 0, scenario: 0, history: 0, ai: 0, custom: 0 });
}

function addTicketMeasureFromPreview() {
  if (!currentTicketSnapshot) return;
  document.getElementById('add-measure-input').value = '';
  showModal('modal-add-measure');
  setTimeout(function() { document.getElementById('add-measure-input').focus(); }, 100);
}

function confirmAddMeasure() {
  var name = document.getElementById('add-measure-input').value.trim();
  if (!name) return;
  currentTicketSnapshot.measures = addCustomTicketMeasure(currentTicketSnapshot.measures, name);
  refreshTicketMeasureSources(currentTicketSnapshot);
  renderTicketPreview(currentTicketSnapshot);
  hideModal('modal-add-measure');
}

function editTicketMeasure(index) {
  if (!currentTicketSnapshot || !currentTicketSnapshot.measures[index] || currentTicketSnapshot.measures[index].locked) return;
  var item = currentTicketSnapshot.measures[index];
  var name = window.prompt('修改安全措施', item.name);
  if (!name || !String(name).trim()) return;
  item.name = String(name).trim();
  if (item.aiOrigin || /^AI/.test(item.source || '')) {
    item.aiOrigin = true;
    item.source = '人工修订（源自AI补充建议）';
    item.editedAt = formatTicketTime();
  }
  refreshTicketMeasureSources(currentTicketSnapshot);
  renderTicketPreview(currentTicketSnapshot);
}

function removeTicketMeasure(index) {
  if (!currentTicketSnapshot || !currentTicketSnapshot.measures[index]) return;
  var item = currentTicketSnapshot.measures[index];
  if (!window.confirm('确认删除“' + item.name + '”吗？删除后本次措施来源统计将同步更新。')) return;
  currentTicketSnapshot.measures = removeEditableTicketMeasure(currentTicketSnapshot.measures, index);
  refreshTicketMeasureSources(currentTicketSnapshot);
  renderTicketPreview(currentTicketSnapshot);
}


// ===== Template Edit Mode =====
function toggleTplEdit(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.toggle('tpl-editing');
}
function saveTpl(modalId) {
  alert('模板修改已保存！\n\n变更内容：\n\u2022 安全措施清单已更新\n\u2022 模板配置已更新\n\u2022 AI智能体将使用最新模板生成作业票');
  toggleTplEdit(modalId);
  closeModal(modalId);
}

function updateGenerationRuleContent(profile) {
  if (!profile || !profile.template || typeof document === 'undefined') return;
  var sourceEl = document.getElementById('ai-rule-source');
  if (sourceEl) sourceEl.textContent = profile.rulePackLabel;
  var measureSummary = document.getElementById('ai-measure-summary');
  if (measureSummary) measureSummary.textContent = ' — ' + profile.requiredMeasures + '项必选措施，' + profile.baseMeasures + '项标准锁定';
  var measureBody = document.getElementById('ai-measure-body');
  if (measureBody) measureBody.textContent = '按' + profile.rulePackLabel + '匹配' + profile.template.name + '必选安全措施；已叠加' + (profile.scenarioNames.length ? profile.scenarioNames.join('、') : '无场景') + '。';
  var ticketSummary = document.getElementById('ai-ticket-summary');
  if (ticketSummary) ticketSummary.textContent = ' — ' + profile.template.name + '已生成';
  var ticketBody = document.getElementById('ai-ticket-body');
  if (ticketBody) ticketBody.textContent = '正在按' + profile.rulePackLabel + '生成电子作业票，包含' + profile.requiredFields + '项强制字段、' + profile.requiredMeasures + '项必选措施、审批链：' + profile.approvalChain.join(' → ') + '。';
  var previewProfile = document.getElementById('ticket-preview-profile');
  if (previewProfile) previewProfile.textContent = profile.rulePackLabel + ' · ' + profile.template.name + ' ' + profile.template.version + ' · 审批：' + profile.approvalChain.join(' → ') + ' · 有效期：' + profile.validity;
}

// ===== Template Library Filters =====
function filterTemplateCards(root) {
  var scope = root || (typeof document !== 'undefined' ? document : null);
  if (!scope || typeof scope.querySelector !== 'function') return 0;

  var grid = scope.querySelector('#template-card-grid');
  if (!grid || typeof grid.querySelectorAll !== 'function') return 0;

  function controlValue(selector) {
    var control = scope.querySelector(selector);
    return control && typeof control.value !== 'undefined' ? String(control.value).trim().toLowerCase() : '';
  }

  var type = controlValue('#template-filter-type');
  var level = controlValue('#template-filter-level');
  var status = controlValue('#template-filter-status');
  var name = controlValue('#template-filter-name').replace(/\s+/g, '').toLowerCase();
  var visibleCount = 0;

  Array.prototype.forEach.call(grid.querySelectorAll('.template-card'), function(card) {
    var data = card.dataset || {};
    var cardName = String(data.templateName || '').replace(/\s+/g, '').toLowerCase();
    var matches = (!type || data.templateType === type) &&
      (!level || data.templateLevel === level) &&
      (!status || data.templateStatus === status) &&
      (!name || cardName.indexOf(name) >= 0);

    card.hidden = !matches;
    if (typeof card.setAttribute === 'function') card.setAttribute('aria-hidden', String(!matches));
    if (matches) visibleCount += 1;
  });

  var resultCount = scope.querySelector('#template-result-count');
  if (resultCount) resultCount.textContent = visibleCount + ' 个模板';
  renderScenarioCounts();
  return visibleCount;
}

function resetTemplateCardFilters() {
  if (typeof document === 'undefined') return 0;
  ['#template-filter-type', '#template-filter-level', '#template-filter-status', '#template-filter-name'].forEach(function(selector) {
    var control = document.querySelector(selector);
    if (control) control.value = '';
  });
  return filterTemplateCards();
}

function initTemplateLibraryFilters() {
  if (typeof document === 'undefined') return;
  ['#template-filter-type', '#template-filter-level', '#template-filter-status', '#template-filter-name'].forEach(function(selector) {
    var control = document.querySelector(selector);
    if (!control) return;
    control.addEventListener(selector === '#template-filter-name' ? 'input' : 'change', filterTemplateCards);
  });
  filterTemplateCards();
}

// ===== Template Validation =====
function validateTemplate(template) {
  template = template || {};
  var blockers = [];
  var fields = template.fields || {};
  var measures = template.measures || [];
  var roles = template.roles || [];
  var approvalNodes = template.approvalNodes || [];

  (template.requiredFields || []).forEach(function(field) {
    var fieldId = typeof field === 'string' ? field : field.id;
    var value = fields[fieldId];
    if (value === undefined || value === null || value === '') {
      blockers.push('Missing required field: ' + fieldId);
    }
  });

  (template.requiredMeasures || []).forEach(function(measureId) {
    if (!measures.some(function(measure) { return measure && measure.id === measureId; })) {
      blockers.push('Missing required measure: ' + measureId);
    }
  });

  (template.requiredRoles || []).forEach(function(roleId) {
    if (!roles.some(function(role) { return role && role.id === roleId; })) {
      blockers.push('Missing required role: ' + roleId);
    }
  });

  if (!approvalNodes.some(function(node) { return node && node.system === true; })) {
    blockers.push('Missing system approval node');
  }

  return { blockers: blockers, passed: blockers.length === 0 };
}

// ===== Init =====
if (typeof document !== 'undefined') {
  renderLedgerTable();
  initStepSummaries();
  renderWorkerList('');
  initTemplateLibraryFilters();
  setTimeout(renderScenarioCounts, 0);
  var scenarioSelectAll = document.getElementById('ticket-scenario-select-all');
  var scenarioClear = document.getElementById('ticket-scenario-clear');
  if (scenarioSelectAll) scenarioSelectAll.addEventListener('click', selectAllTicketScenarios);
  if (scenarioClear) scenarioClear.addEventListener('click', clearTicketScenarios);
}

    // ===== Transfer Modal (Person Selector) =====
    var transferState = { target: '', dataSource: [], selectedLeft: [], selectedRight: [], singleSelect: true };

    function openTransferModal(target, title, dataSource, singleSelect, presetSelected) {
      transferState.target = target;
      transferState.dataSource = dataSource;
      transferState.selectedLeft = [];
      transferState.selectedRight = (presetSelected || []).slice();
      transferState.singleSelect = singleSelect !== false;

      document.getElementById('transfer-title').textContent = title;
      document.getElementById('transfer-overlay').classList.add('active');
      renderTransferLeft('');
      renderTransferRight();
    }

    function closeTransferModal() {
      document.getElementById('transfer-overlay').classList.remove('active');
    }

    function renderTransferLeft(searchTerm) {
      var list = transferState.dataSource.filter(function(p) {
        if (!searchTerm) return true;
        return p.name.indexOf(searchTerm) >= 0 || (p.tag && p.tag.indexOf(searchTerm) >= 0);
      });
      var html = '';
      list.forEach(function(p) {
        var isChecked = transferState.selectedLeft.indexOf(p.id) >= 0;
        html += '<div class="transfer-list-item' + (isChecked ? ' checked' : '') + '" onclick="toggleTransferLeft(\'' + p.id + '\')">';
        html += '<div class="checkbox"></div>';
        html += '<span class="item-name">' + p.name + '</span>';
        if (p.tag) html += '<span class="item-tag">' + p.tag + '</span>';
        html += '</div>';
      });
      var container = document.getElementById('transfer-left-list');
      container.innerHTML = html || '<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">无匹配数据</div>';
      document.getElementById('transfer-left-count').textContent = transferState.selectedLeft.length + '项';
      updateTransferButtons();
    }

    function renderTransferRight() {
      var html = '';
      transferState.selectedRight.forEach(function(id) {
        var p = transferState.dataSource.find(function(item) { return item.id === id; });
        if (p) {
          html += '<div class="transfer-list-item checked" onclick="toggleTransferRight(\'' + p.id + '\')">';
          html += '<div class="checkbox"></div>';
          html += '<span class="item-name">' + p.name + '</span>';
          if (p.tag) html += '<span class="item-tag">' + p.tag + '</span>';
          html += '</div>';
        }
      });
      var container = document.getElementById('transfer-right-list');
      container.innerHTML = html || '<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">暂无数据</div>';
      document.getElementById('transfer-right-count').textContent = transferState.selectedRight.length + '项';
      updateTransferButtons();
    }

    function toggleTransferLeft(id) {
      if (transferState.singleSelect) {
        transferState.selectedLeft = transferState.selectedLeft[0] === id ? [] : [id];
      } else {
        var idx = transferState.selectedLeft.indexOf(id);
        if (idx >= 0) transferState.selectedLeft.splice(idx, 1);
        else transferState.selectedLeft.push(id);
      }
      var searchTerm = document.getElementById('transfer-search-input').value;
      renderTransferLeft(searchTerm);
    }

    function toggleTransferRight(id) {
      var idx = transferState.selectedRight.indexOf(id);
      if (idx >= 0) transferState.selectedRight.splice(idx, 1);
      renderTransferRight();
    }

    function transferToRight() {
      transferState.selectedLeft.forEach(function(id) {
        if (transferState.selectedRight.indexOf(id) < 0) {
          if (transferState.singleSelect) {
            transferState.selectedRight = [id];
          } else {
            transferState.selectedRight.push(id);
          }
        }
      });
      transferState.selectedLeft = [];
      var searchTerm = document.getElementById('transfer-search-input').value;
      renderTransferLeft(searchTerm);
      renderTransferRight();
    }

    function transferToLeft() {
      transferState.selectedRight = [];
      renderTransferRight();
      var searchTerm = document.getElementById('transfer-search-input').value;
      renderTransferLeft(searchTerm);
    }

    function updateTransferButtons() {
      var rightBtn = document.getElementById('transfer-btn-right');
      var leftBtn = document.getElementById('transfer-btn-left');
      rightBtn.disabled = transferState.selectedLeft.length === 0;
      // For single select, left button removes all
      leftBtn.disabled = transferState.selectedRight.length === 0;
    }

    function confirmTransfer() {
      if (transferState.selectedRight.length === 0 && transferState.target !== 'briefingRecipients') {
        alert('请至少选择一位人员');
        return;
      }
      var target = transferState.target;
      var selected = transferState.selectedRight.map(function(id) {
        var p = transferState.dataSource.find(function(item) { return item.id === id; });
        return p ? p.name + (p.tag ? '（' + p.tag + '）' : '') : '';
      }).filter(function(s) { return s; });

      var displayText = selected.join('、');

      if (target === 'leader') {
        document.getElementById('leader-name').textContent = displayText;
        document.getElementById('leader-name').className = 'person-name';
        document.getElementById('leader-selector').classList.add('auto-filled');
      } else if (target === 'supervisor') {
        document.getElementById('supervisor-name').textContent = displayText;
        document.getElementById('supervisor-name').className = 'person-name';
        document.getElementById('supervisor-selector').classList.add('auto-filled');
      } else if (target === 'briefing') {
        document.getElementById('briefing-name').textContent = displayText;
        document.getElementById('briefing-name').className = 'person-name';
        document.getElementById('briefing-selector').classList.add('auto-filled');
      } else if (target === 'compiler') {
        document.getElementById('compiler-name').textContent = displayText;
        document.getElementById('compiler-name').className = 'person-name';
        document.getElementById('compiler-selector').classList.add('auto-filled');
      } else if (target === 'applicant') {
        var applicant = transferState.dataSource.find(function(item) { return item.id === transferState.selectedRight[0]; });
        if (applicant) syncApplicant(applicant.name, displayText);
      } else if (target === 'briefingRecipients') {
        selectedBriefingRecipientIds = transferState.selectedRight.slice();
        briefingRecipientsManuallyAdjusted = true;
      } else if (target === 'reviewer') {
        document.getElementById('reviewer-name').textContent = displayText;
        document.getElementById('reviewer-name').className = 'person-name';
        document.getElementById('reviewer-selector').classList.add('auto-filled');
      }

      updateAcceptBriefing();
      closeTransferModal();
    }

    function searchTransfer(val) {
      renderTransferLeft(val);
    }
    
// ===== Structured Template Editor =====
var templateEditorState = { id: 'hotwork', section: 'basic', changed: [], scenarios: [], enterpriseControls: [] };
var templateEditorData = {
  hotwork: { workType: 'hotwork', code: 'DH', rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', industryScope: '危险化学品企业', name: '动火安全作业票', version: 'V1.3', scope: '焊接、切割、打磨等明火作业', level: '一级', measures: 8, fields: 18, validity: '特级/一级≤8h，二级≤72h', role: '监护人（持监护资格）', approval: '班组长 → 安全监管 → 总负责人', parentTemplate: '危化动火通用规则 V1.0' },
  confined: { workType: 'confined', code: 'SX', rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', industryScope: '危险化学品企业', name: '受限空间安全作业票', version: 'V1.2', scope: '污水池、储罐、管道等受限空间作业', level: '二级', measures: 10, fields: 20, validity: '≤24h', role: '监护人（有限空间监护资格）', approval: '班组长 → 安全监管 → 总负责人', parentTemplate: '工贸有限空间通用规则 V1.0' },
  height: { workType: 'height', code: 'GC', rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', industryScope: '危险化学品企业', name: '高处安全作业票', version: 'V1.1', scope: '2米以上高处作业', level: '三级', measures: 6, fields: 16, validity: '≤7天', role: '作业人员（高处作业证）', approval: '班组长 → 安全监管' },
  blindPlate: { workType: 'blindPlate', code: 'MB', rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', industryScope: '危险化学品企业', name: '盲板抽堵安全作业票', version: 'V1.0', scope: '生产装置、管线和设备盲板抽堵作业', level: '通用', measures: 7, fields: 18, validity: '≤24h', role: '监护人（盲板抽堵培训合格）', approval: '班组长 → 工艺确认 → 安全监管' },
  lifting: { workType: 'lifting', code: 'DZ', rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', industryScope: '危险化学品企业', name: '吊装安全作业票', version: 'V1.0', scope: '设备、物料和构件吊装作业', level: '通用', measures: 8, fields: 18, validity: '当班有效', role: '指挥人员（起重司索指挥证）', approval: '班组长 → 安全监管' },
  temporaryPower: { workType: 'temporaryPower', code: 'YD', rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', industryScope: '危险化学品企业', name: '临时用电安全作业票', version: 'V1.0', scope: '检维修和施工作业临时供电', level: '通用', measures: 7, fields: 16, validity: '≤24h', role: '持证电工（低压电工作业证）', approval: '班组长 → 安全监管' },
  excavation: { workType: 'excavation', code: 'DT', rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', industryScope: '危险化学品企业', name: '动土安全作业票', version: 'V1.0', scope: '厂区开挖、钻孔和地面破除作业', level: '通用', measures: 8, fields: 18, validity: '≤72h', role: '监护人（动土作业培训合格）', approval: '班组长 → 属地确认 → 安全监管' },
  roadClosure: { workType: 'roadClosure', code: 'DL', rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', industryScope: '危险化学品企业', name: '断路安全作业票', version: 'V1.0', scope: '厂区道路封闭、占道和交通导改作业', level: '通用', measures: 6, fields: 15, validity: '≤24h', role: '现场监护人（断路作业培训合格）', approval: '班组长 → 属地协调 → 安全监管' },
  other: { workType: 'other', code: 'QT', rulePack: 'enterprise-custom', rulePackLabel: '企业自定义', industryScope: '企业自定义场景', name: '企业自定义作业票', version: 'V1.0', scope: '企业补充的非常规作业', level: '通用', measures: 4, fields: 12, validity: '按作业风险设定', role: '作业负责人（特种作业证）', approval: '班组长 → 安全监管' }
};
var templateEditorSections = [['basic','基本信息'],['scenarios','关联场景'],['rules','规则清单']];
function openTemplateEditor(templateId) { var saved = savedTemplateProfiles[templateId] || {}; templateEditorState = { id: templateId, section: 'basic', changed: [], scenarios: (saved.scenarios || []).slice(), enterpriseControls: (saved.enterpriseControls || []).slice() }; renderTemplateEditor(); openModal('modal-template-editor'); }
function setTemplateEditorSection(section) { templateEditorState.section = section; renderTemplateEditor(); }
function markTemplateChanged(section) { if (templateEditorState.changed.indexOf(section) < 0) templateEditorState.changed.push(section); renderTemplateEditor(); }
function renderTemplateEditor() {
  if (typeof document === 'undefined') return;
  var data = templateEditorData[templateEditorState.id]; if (!data) return;
  document.getElementById('template-editor-title').textContent = data.name + ' · 模板配置';
  document.getElementById('template-editor-nav').innerHTML = templateEditorSections.map(function(item) { return '<button class="' + (item[0] === templateEditorState.section ? 'active' : '') + '" onclick="setTemplateEditorSection(\'' + item[0] + '\')">' + item[1] + '</button>'; }).join('');
  document.getElementById('template-editor-panel').innerHTML = renderTemplateSection(data);
  var changedText = templateEditorState.changed.length ? templateEditorState.changed.map(function(key) { return templateEditorSections.filter(function(item) { return item[0] === key; })[0][1]; }).join('、') : '尚无修改';
  var sourceCounts = {};
  if (data.fieldRules) data.fieldRules.forEach(function(r) { sourceCounts[r.source] = (sourceCounts[r.source] || 0) + 1; });
  var sourceText = Object.keys(sourceCounts).map(function(k) { return k + ' ' + sourceCounts[k] + ' 项'; }).join(' · ') || '暂无数据';
  var standardCount = data.measureRules ? data.measureRules.filter(function(r) { return r.group === '标准必选'; }).length : 0;
  var conditionalCount = data.measureRules ? data.measureRules.filter(function(r) { return r.group === '条件必选'; }).length : 0;
  var optionalCount = data.measureRules ? data.measureRules.filter(function(r) { return r.group === '可选补充'; }).length : 0;
  var measuresText = standardCount + ' 项标准必选受控';
  if (conditionalCount) measuresText += ' · ' + conditionalCount + ' 项条件必选';
  if (optionalCount) measuresText += ' · ' + optionalCount + ' 项可选补充';
  var hasEmptyFields = data.fieldRules ? data.fieldRules.some(function(r) { return !r.source || !r.required; }) : false;
  var hasEmptyMeasures = data.measureRules ? data.measureRules.some(function(r) { return !r.requirement || !r.verify; }) : false;
  var hasEmptyRoles = data.roleRules ? data.roleRules.some(function(r) { return !r.check; }) : false;
  var hasEmptyApproval = data.approvalRules ? data.approvalRules.some(function(r) { return !r.name; }) : false;
  var allComplete = !hasEmptyFields && !hasEmptyMeasures && !hasEmptyRoles && !hasEmptyApproval;
  var checkHtml = allComplete ? '<span class="template-summary-ok">✓ 必填字段、必选措施、资质与审批规则完整</span>' : '<span class="template-summary-warn">✗ 存在未配置项，请检查各分区</span>';
  var roleCount = data.roleRules ? data.roleRules.length : 0;
  var approvalCount = data.approvalRules ? data.approvalRules.length : 0;
  
  // 规则叠加面板
  var ruleStackHtml = '<div class="template-summary-item" style="background:#f7f9fc;padding:12px;border-radius:6px;margin-top:12px;">' +
    '<div style="font-weight:600;margin-bottom:8px;color:#1a1a2e;">规则叠加</div>' +
    '<div style="font-size:12px;color:#6b7280;margin-bottom:8px;">当前模板：' + data.name + ' · ' + data.level + '</div>' +
    '<div style="border-left:2px solid #e8e8e8;padding-left:12px;">' +
      '<div style="margin-bottom:6px;"><span style="color:#ff4d4f;font-weight:600;">●</span> 国家/强制要求 <span style="color:#6b7280;float:right;">' + (data.measures || 8) + ' 项锁定</span></div>' +
      '<div style="margin-bottom:6px;"><span style="color:#fa8c16;font-weight:600;">●</span> 行业规则包 <span style="color:#6b7280;float:right;">4 项锁定</span></div>' +
      '<div style="margin-bottom:6px;"><span style="color:#faad14;font-weight:600;">●</span> 园区/地方规则 <span style="color:#6b7280;float:right;">2 项</span></div>' +
      '<div><span style="color:#1890ff;font-weight:600;">●</span> 企业制度 <span style="color:#6b7280;float:right;">3 项可配置</span></div>' +
    '</div>' +
    '<div style="margin-top:10px;padding-top:10px;border-top:1px dashed #d9d9d9;font-size:11px;color:#6b7280;">' +
      '<div style="margin-bottom:4px;"><span style="display:inline-block;width:8px;height:8px;background:#ff4d4f;border-radius:50%;margin-right:4px;"></span>标准强制：红色锁定，不可删除或放宽</div>' +
      '<div style="margin-bottom:4px;"><span style="display:inline-block;width:8px;height:8px;background:#fa8c16;border-radius:50%;margin-right:4px;"></span>行业规则：橙色，行业包维护</div>' +
      '<div style="margin-bottom:4px;"><span style="display:inline-block;width:8px;height:8px;background:#faad14;border-radius:50%;margin-right:4px;"></span>地方/园区规则：黄色，可按区域启用</div>' +
      '<div><span style="display:inline-block;width:8px;height:8px;background:#1890ff;border-radius:50%;margin-right:4px;"></span>企业制度：蓝色，可配置但只能加严</div>' +
    '</div>' +
  '</div>';
  
  document.getElementById('template-editor-summary').innerHTML = '<div class="template-summary-title">模板规则摘要</div><div class="template-summary-item"><b>完整性校验</b><br>' + checkHtml + '</div><div class="template-summary-item"><b>字段来源</b><br>' + sourceText + '</div><div class="template-summary-item"><b>安全措施</b><br>' + measuresText + '</div><div class="template-summary-item"><b>人员角色</b><br>' + roleCount + ' 个角色已配置</div><div class="template-summary-item"><b>审批节点</b><br>' + approvalCount + ' 个节点已配置</div><div class="template-summary-item"><b>当前版本</b><br>' + data.version + ' · 变更：' + changedText + '</div><div class="template-summary-item"><b>生效影响</b><br>仅影响后续新建作业票</div>' + ruleStackHtml;
}
// (old renderTemplateSection removed - see corrected version below)
/* REMOVED_OLD
function renderTemplateSection(data) {
  var s = templateEditorState.section;
  if (s === 'basic') return '<h4>模板适用范围</h4><p class="editor-tip">按"作业类型 - 地点标签 - 等级"匹配后续新建作业票的推荐模板。</p> class="form-grid two-col-layout"><div class="form-item"><label>模板名称</label><input value="' + data.name + '" onchange="markTemplateChanged(\'basic\')"></div><div class="form-item"><label>作业等级</label><select onchange="markTemplateChanged(\'basic\')"><option selected>' + data.level + '</option><option>一级</option><option>二级</option><option>三级</option></select></div><div class="form-item full-row"><label>适用范围</label><textarea onchange="markTemplateChanged(\'basic\')">' + data.scope + '</textarea></div></div>';
  if (s === 'fields') return '<h4>字段与预填规则</h4><p class="editor-tip">受控字段不可删除；人工可修改字段可在新建作业票时审核调整。</p><table class="template-config-table"><tr><th>票面字段</th><th>数据来源</th><th>必填</th><th>人工修改</th><th>适用条件</th></tr><tr><td>作业名称 <span class="tag tag-default">受控</span></td><td>计划带出</td><td>是</td><td>允许</td><td>全部</td></tr><tr><td>作业等级</td><td>AI 推断</td><td>是</td><td>允许</td><td>按作业类型</td></tr><tr><td>气体分析记录</td><td>系统关联</td><td>是</td><td>重新选择</td><td>动火/有限空间</td></tr><tr><td>现场补充说明</td><td>人工填写</td><td><select onchange="markTemplateChanged(\'fields\')"><option>否</option><option>是</option></select></td><td>允许</td><td>全部</td></tr></table>';
  if (s === 'measures') return '<h4>安全措施</h4><p class="editor-tip">标准必选措施遵循 GB 30871，只能调整执行要求，不能删除或降低要求。</p><div class="template-measure-group"><div class="template-measure-heading">标准必选措施 <span class="tag tag-warning">' + data.measures + ' 项受控</span></div><div class="template-measure-row"><span class="measure-name">动火点周边可燃物已清除或隔离</span><span class="locked-note">锁定 · 可编辑执行要求</span></div><div class="template-measure-row"><span class="measure-name">监护人到位并全程在岗</span><span class="locked-note">锁定 · 可编辑执行要求</span></div></div><div class="template-measure-group"><div class="template-measure-heading">条件必选措施</div><div class="template-measure-row"><span class="measure-name">气体分析合格后方可作业</span><span class="tag tag-info">动火/有限空间</span></div></div><div class="template-measure-group"><div class="template-measure-heading">可选补充措施</div><div class="template-measure-row"><span class="measure-name">视频监控覆盖作业区域</span><button class="btn btn-sm" onclick="markTemplateChanged(\'measures\')">编辑</button><button class="btn btn-sm" onclick="this.parentNode.remove();markTemplateChanged(\'measures\')">删除</button></div></div>';
  if (s === 'people') return '<h4>人员与资质</h4><p class="editor-tip">创建作业票时将按角色校验证书类型、有效期和最小人数。</p><table class="template-config-table"><tr><th>角色</th><th>资质要求</th><th>人数</th><th>校验</th></tr><tr><td>作业负责人</td><td>安全生产培训合格</td><td>1 人</td><td>证书有效期</td></tr><tr><td>监护人 <span class="tag tag-default">受控</span></td><td>' + data.role + '</td><td>1 人</td><td>全程在岗</td></tr><tr><td>作业人员</td><td>按工种匹配</td><td>≥1 人</td><td>特种作业证</td></tr></table>';
  if (s === 'approval') return '<h4>审批与有效期</h4><p class="editor-tip">系统审批节点及标准有效期上限不可删除或放宽。</p><div class="template-measure-group"><div class="template-measure-heading">审批流程</div><div class="template-measure-row"><span class="measure-name">' + data.approval + '</span><span class="locked-note">系统节点受控</span></div></div><div class="form-grid two-col-layout"><div class="form-item"><label>有效期规则</label><input value="' + data.validity + '" readonly></div><div class="form-item"><label>到期提醒</label><select onchange="markTemplateChanged(\'approval\')"><option>提前 30 分钟</option><option>提前 1 小时</option></select></div></div>';
  return '<h4>生成校验</h4><p class="editor-tip">发布前检查模板是否可用于 AI 生成及人工确认。</p><div class="template-save-impact"><b>✓ 校验通过</b><br>必填字段完整、' + data.measures + ' 项必选措施受控、人员资质与系统审批节点已配置。</div><div class="template-version-note">模板发布后立即用于后续新建作业票；已生成作业票保留其创建时引用的模板版本和规则快照。</div>';
}

function renderMeasureText(row, prop) {
  if (row.controlled && prop === 'name') return '<span>' + row[prop] + '</span>';
  return '<textarea aria-label="' + prop + '" onchange="updateTemplateValue(\'measureRules\',\'' + row.key + '\',\'' + prop + '\',this.value,\'measures\')">' + row[prop] + '</textarea>';
}
*/
function renderNumberControl(row) {
  if (row.controlled) return '<span>' + row.count + '</span>';
  var value = parseInt(row.count, 10) || 1;
  return '<input type="number" min="1" step="1" value="' + value + '" aria-label="最小人数" onchange="updateTemplateValue(\'roleRules\',\'' + row.key + '\',\'count\',this.value + \' 人\',\'people\')">';
}
function renderQualificationControl(row) {
  return editableSelect('roleRules', row, 'qualification', ['安全生产培训合格','焊工证','高处作业证','有限空间作业证','气体分析资格','按工种匹配特种作业证'], 'people');
}
function renderConditionControl(row) {
  if (row.controlled) return '<span>' + row.condition + '</span>';
  var enumChoices = ['全部', '按作业类型', '按作业等级', '按作业类型+等级', '动火/有限空间'];
  if (row.conditionType === 'custom' || enumChoices.indexOf(row.condition) < 0) {
    return '<input aria-label="适用条件自定义规则" value="' + row.condition + '" onchange="updateTemplateValue(\'fieldRules\',\'' + row.key + '\',\'condition\',this.value,\'fields\')">';
  }
  return editableSelect('fieldRules', row, 'condition', enumChoices, 'fields');
}

function saveTemplateDraft() { alert('模板草稿已保存，尚未影响后续新建作业票。'); }
function openTemplateSaveConfirm() { var data = templateEditorData[templateEditorState.id]; var next = data.version.replace(/(\d+)$/, function(value) { return Number(value) + 1; }); document.getElementById('template-save-confirm-content').innerHTML = '<div class="template-save-impact"><b>' + data.name + '</b><br>当前版本：' + data.version + '<br>生效后版本：' + next + '<br>变更内容：' + (templateEditorState.changed.length ? '已更新 ' + templateEditorState.changed.length + ' 个配置分区' : '未修改配置') + '</div><div class="template-version-note"><b>生效影响：</b>保存后立即生效，仅用于后续新建作业票；已生成作业票继续保留原模板版本。</div>'; document.getElementById('template-confirm-save-btn').disabled = false; openModal('modal-template-save-confirm'); }
function confirmTemplateSave() { var data = templateEditorData[templateEditorState.id]; data.version = data.version.replace(/(\d+)$/, function(value) { return Number(value) + 1; }); activeTemplateByContext[data.rulePack + '|' + data.workType] = templateEditorState.id; savedTemplateProfiles[data.workType] = { rulePack: data.rulePack, scenarios: templateEditorState.scenarios.slice(), enterpriseControls: templateEditorState.enterpriseControls.slice() }; templateEditorState.changed = []; closeModal('modal-template-save-confirm'); renderTemplateEditor(); var workTypeControl = document.getElementById('work-type-select'); if (workTypeControl && workTypeControl.value === data.workType) updateRuleSummaryCard(data.workType); alert('模板已生效，当前版本：' + data.version + '。后续新建作业票将使用该版本。'); }

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WORK_TYPE_CATALOG: WORK_TYPE_CATALOG, getWorkType: getWorkType, getSpecialWorkRule: getSpecialWorkRule, getTemplateDefinition: getTemplateDefinition, getScenarioProfile: getScenarioProfile, getEffectiveTicketProfile: getEffectiveTicketProfile, createEnterpriseTemplate: createEnterpriseTemplate, validateTicketGeneration: validateTicketGeneration, buildTicketSnapshot: buildTicketSnapshot, mergeTicketMeasures: mergeTicketMeasures, addCustomTicketMeasure: addCustomTicketMeasure, removeEditableTicketMeasure: removeEditableTicketMeasure, normalizeScenarioBatch: normalizeScenarioBatch, buildRuleEvidenceSummary: buildRuleEvidenceSummary, getConfiguredEnterpriseRulePack: getConfiguredEnterpriseRulePack, validateTemplate: validateTemplate, filterTemplateCards: filterTemplateCards };
}

// Editable demo data for the template library. Controlled items remain locked.
Object.keys(templateEditorData).forEach(function(id) {
  var item = templateEditorData[id];
  item.fieldRules = [
    { key:'workName', name:'作业名称', source:'计划带出', required:'是', editable:'允许', condition:'全部', conditionType:'enum', controlled:true },
    { key:'workLevel', name:'作业等级', source:'AI 推断', required:'是', editable:'允许', condition:'按作业类型', conditionType:'enum' },
    { key:'gasRecord', name:'气体分析记录', source:'系统关联', required:'是', editable:'重新选择', condition:'动火/有限空间', conditionType:'enum' },
    { key:'briefing', name:'安全技术交底', source:'人工填写', required:'是', editable:'允许', condition:'全部', conditionType:'enum' },
    { key:'remark', name:'现场补充说明', source:'人工填写', required:'否', editable:'允许', condition:'全部', conditionType:'enum' }
  ];
  item.measureRules = [
    { key:'combustible', name:'清除或隔离作业点周边可燃物', group:'标准必选', requirement:'作业点10米范围内完成清理或隔离', verify:'现场确认 + 照片', role:'监护人', controlled:true },
    { key:'guardian', name:'监护人到位并全程在岗', group:'标准必选', requirement:'监护人不得兼任其他作业', verify:'人员定位 + 签字', role:'作业负责人', controlled:true },
    { key:'gas', name:'气体分析合格后方可作业', group:'条件必选', requirement:'LEL、O2、CO等指标合格', verify:'关联检测记录', role:'分析人', condition:'动火/有限空间' },
    { key:'video', name:'视频监控覆盖作业区域', group:'可选补充', requirement:'匹配最近摄像头并在线', verify:'设备状态', role:'监护人' }
  ];
  item.roleRules = [
    { key:'leader', role:'作业负责人', qualification:'安全生产培训合格', count:'1 人', check:'培训记录有效', condition:'全部', controlled:true },
    { key:'guardian', role:'监护人', qualification:item.role, count:'1 人', check:'证书有效期 + 在岗', condition:'全部', controlled:true },
    { key:'worker', role:'作业人员', qualification:'按工种匹配特种作业证', count:'≥1 人', check:'证书有效期', condition:'全部' },
    { key:'analyst', role:'分析人', qualification:'气体分析资格', count:'1 人', check:'证书有效期', condition:'动火/有限空间' }
  ];
  item.approvalRules = [
    { key:'system', name:item.approval, type:'系统审批流', reminderTrigger:'到达节点时', reminderValue:0, reminderUnit:'分钟', controlled:true },
    { key:'extra', name:'属地负责人复核', type:'追加节点', reminderTrigger:'到达节点后', reminderValue:15, reminderUnit:'分钟' }
  ];
  item.expiryReminderTrigger = '到期前';
  item.expiryReminderValue = 30;
  item.expiryReminderUnit = '分钟';
});

function applyHazchemTemplateRules(templateId, fields, measures, roles) {
  var item = templateEditorData[templateId];
  if (!item) return;
  item.fieldRules = fields.concat(item.fieldRules.filter(function(field) { return field.key === 'workName' || field.key === 'briefing'; }));
  item.measureRules = measures.concat(item.measureRules.filter(function(measure) { return measure.group === '可选补充'; }));
  item.roleRules = roles.concat(item.roleRules.filter(function(role) { return role.key === 'leader'; }));
  item.approvalRules[0] = { key: 'system', name: item.approval, type: '系统审批流', reminderTrigger: '到达节点时', reminderValue: 0, reminderUnit: '分钟', controlled: true };
}

applyHazchemTemplateRules('blindPlate', [
  { key: 'blindNumber', name: '盲板编号', source: '系统关联', required: '是', editable: '重新选择', condition: '全部', controlled: true },
  { key: 'isolation', name: '隔离确认', source: '人工填写', required: '是', editable: '不允许', condition: '全部', controlled: true },
  { key: 'medium', name: '介质名称', source: '系统关联', required: '是', editable: '允许', condition: '全部', controlled: true }
], [
  { key: 'depressurize', name: '泄压、排空和置换确认完成', group: '标准必选', requirement: '按介质风险完成泄压、排空、吹扫或置换', verify: '现场确认 + 照片', role: '作业负责人', controlled: true },
  { key: 'blindLedger', name: '盲板台账与现场点位一致', group: '标准必选', requirement: '盲板编号、位置和状态与台账一致', verify: '电子签字', role: '监护人', controlled: true }
], [
  { key: 'guardian', role: '监护人', qualification: '盲板抽堵作业培训合格', count: '1 人', check: '培训记录有效', condition: '全部', controlled: true },
  { key: 'process', role: '工艺确认人', qualification: '安全生产培训合格', count: '1 人', check: '培训记录有效', condition: '全部', controlled: true }
]);

applyHazchemTemplateRules('lifting', [
  { key: 'loadWeight', name: '吊物重量', source: '人工填写', required: '是', editable: '不允许', condition: '全部', controlled: true },
  { key: 'liftingEquipment', name: '起重机械', source: '系统关联', required: '是', editable: '重新选择', condition: '全部', controlled: true },
  { key: 'signalman', name: '指挥人员', source: '系统关联', required: '是', editable: '重新选择', condition: '全部', controlled: true }
], [
  { key: 'trialLift', name: '试吊确认完成', group: '标准必选', requirement: '确认吊物、索具、制动和重心状态正常', verify: '现场确认 + 照片', role: '作业负责人', controlled: true },
  { key: 'guardZone', name: '吊装警戒区已设置', group: '标准必选', requirement: '吊物下方及回转半径内禁止无关人员进入', verify: '现场确认 + 照片', role: '监护人', controlled: true }
], [
  { key: 'signalman', role: '指挥人员', qualification: '起重司索指挥证', count: '1 人', check: '证书有效期 + 在岗', condition: '全部', controlled: true },
  { key: 'rigger', role: '司索工', qualification: '起重司索指挥证', count: '1 人', check: '证书有效期 + 在岗', condition: '全部', controlled: true }
]);

applyHazchemTemplateRules('temporaryPower', [
  { key: 'powerSource', name: '接入电源点', source: '系统关联', required: '是', editable: '重新选择', condition: '全部', controlled: true },
  { key: 'distributionBox', name: '配电箱编号', source: '系统关联', required: '是', editable: '重新选择', condition: '全部', controlled: true },
  { key: 'load', name: '用电负荷', source: '人工填写', required: '是', editable: '允许', condition: '全部', controlled: true }
], [
  { key: 'electricianCheck', name: '持证电工完成接线与验收', group: '标准必选', requirement: '接线、送停电和验收由持证电工执行', verify: '电子签字', role: '作业负责人', controlled: true },
  { key: 'leakageProtection', name: '漏电保护和接地检查合格', group: '标准必选', requirement: '保护装置和接地检查记录完整', verify: '关联检测记录', role: '监护人', controlled: true }
], [
  { key: 'electrician', role: '持证电工', qualification: '低压电工作业证', count: '1 人', check: '证书有效期 + 在岗', condition: '全部', controlled: true }
]);

applyHazchemTemplateRules('excavation', [
  { key: 'depth', name: '开挖深度', source: '人工填写', required: '是', editable: '不允许', condition: '全部', controlled: true },
  { key: 'undergroundConfirm', name: '地下设施确认', source: '系统关联', required: '是', editable: '重新选择', condition: '全部', controlled: true },
  { key: 'support', name: '支护或放坡措施', source: '人工填写', required: '是', editable: '允许', condition: '全部', controlled: true }
], [
  { key: 'undergroundSurvey', name: '地下管线和电缆探测确认完成', group: '标准必选', requirement: '资料核验和现场探测结果已确认', verify: '关联检测记录', role: '作业负责人', controlled: true },
  { key: 'edgeProtection', name: '临边防护和安全通道已设置', group: '标准必选', requirement: '按开挖条件设置围挡、通道和防护', verify: '现场确认 + 照片', role: '监护人', controlled: true }
], [
  { key: 'guardian', role: '现场监护人', qualification: '动土作业培训合格', count: '1 人', check: '培训记录有效', condition: '全部', controlled: true },
  { key: 'facility', role: '地下设施确认人', qualification: '安全生产培训合格', count: '1 人', check: '培训记录有效', condition: '全部', controlled: true }
]);

applyHazchemTemplateRules('roadClosure', [
  { key: 'closureArea', name: '封闭范围', source: '人工填写', required: '是', editable: '不允许', condition: '全部', controlled: true },
  { key: 'trafficPlan', name: '交通组织方案', source: '人工填写', required: '是', editable: '不允许', condition: '全部', controlled: true },
  { key: 'restoreCheck', name: '恢复通行验收', source: '人工填写', required: '是', editable: '不允许', condition: '全部', controlled: true }
], [
  { key: 'diversion', name: '导改和警示设施已布置', group: '标准必选', requirement: '围挡、反光标识、警示灯和导改路线设置完整', verify: '现场确认 + 照片', role: '监护人', controlled: true },
  { key: 'restore', name: '恢复通行前完成现场验收', group: '标准必选', requirement: '清理障碍物并确认道路设施满足通行条件', verify: '电子签字', role: '作业负责人', controlled: true }
], [
  { key: 'traffic', role: '交通协调人', qualification: '断路作业培训合格', count: '1 人', check: '培训记录有效', condition: '全部', controlled: true },
  { key: 'guardian', role: '现场监护人', qualification: '断路作业培训合格', count: '1 人', check: '培训记录有效', condition: '全部', controlled: true }
]);

// 八类特殊作业标准规则目录：字段、强制措施、角色校验和过程预警来自首期危化规则基线。
var SPECIAL_WORK_RULES = {
  hotwork: {
    fields: ['动火点位置', '动火等级', '动火方式', '可燃气体浓度', '有毒气体浓度', '氧含量', '分析时间'],
    measures: ['动火前进行可燃气体、有毒气体和氧含量分析', '特级动火连续监测，一级每2小时复测', '配备足够消防器材，消防水带接通', '清除动火点周围15米内可燃物', '火花飞溅区域采取遮挡措施', '设专人监护，监护人不得离开', '监护人佩戴明显标识，携带通讯工具', '动火结束后清理现场，确认无残留火种'],
    roles: [['作业负责人', '安全生产培训合格'], ['动火人', '焊工证'], ['监护人', '监护资格'], ['气体分析人', '气体分析资格'], ['审批人', '按动火等级匹配']],
    alerts: [['可燃气体浓度≥10%LEL', '立即停止动火，撤离人员'], ['有毒气体浓度超限', '立即停止作业，启动应急'], ['监护人离开作业区域', '暂停作业，监护人返回后复工'], ['作业票超过有效期', '重新办理作业票']]
  },
  confined: {
    fields: ['空间名称/编号', '空间类型', '原有介质名称', '介质危险特性', '氧含量', '可燃气体浓度', '有毒气体浓度', '检测频次', '救援三脚架', '正压式呼吸器'],
    measures: ['进入前进行氧含量、可燃气体、有毒气体检测', '作业中连续监测或定时复测', '与空间相连的管线加盲板隔离', '相关设备断电挂牌', '强制通风，禁止通纯氧', '配备救援三脚架、正压式呼吸器、安全绳', '外部设专人监护，与内部人员保持联络'],
    roles: [['作业负责人', '安全生产培训合格'], ['进入人员', '有限空间作业证'], ['外部监护人', '监护资格'], ['气体检测人', '气体分析资格'], ['审批人', '按空间等级匹配']],
    alerts: [['氧含量<19.5%或>23.5%', '立即撤离，通风后复测'], ['可燃气体≥10%LEL', '立即撤离，通风后复测'], ['有毒气体浓度超限', '立即撤离，启动应急'], ['内外联络中断', '外部监护人立即呼救'], ['作业超过24小时', '重新办理作业票']]
  },
  height: {
    fields: ['作业高度', '高处等级', '作业面描述', '登高方式', '安全带类型', '锚固点位置', '风力', '雨雪/雷电'],
    measures: ['正确佩戴和使用安全带', '安全带高挂低用，锚固点承重≥15kN', 'Ⅲ级以上高处作业配备防坠器', '作业面稳固，无塌陷、滑动风险', '临边设置防护栏杆和踢脚板', '工具放入工具袋，大件工具系防坠绳', '风力≥5级、雨雪、雷电时停止作业'],
    roles: [['作业负责人', '安全生产培训合格'], ['高处作业人员', '高处作业证'], ['监护人', '监护资格'], ['审批人', '按高处等级匹配']],
    alerts: [['风力≥5级', '停止高处作业'], ['雨雪、雷电', '停止高处作业'], ['监护人离开', '暂停作业'], ['安全带未正确佩戴', '立即纠正，否则停止作业'], ['作业票超过有效期', '重新办理作业票']]
  },
  blindPlate: {
    fields: ['管线/设备名称', '位号', '介质名称', '介质危险特性', '管径/压力/温度', '盲板编号', '盲板规格/材质', '抽堵类型', '隔离确认', '泄压/置换方式'],
    measures: ['核对盲板台账和作业点位', '确认上下游阀门关闭并挂牌', '完成泄压、排空、吹扫、置换', '按介质风险配置通风、检测、静电控制', '防泄漏、吸附/收集、冲洗措施到位', '现场设置警戒，无关人员禁止进入', '回填盲板状态，恢复台账'],
    roles: [['作业负责人', '安全生产培训合格'], ['监护人', '盲板抽堵作业培训合格'], ['工艺/设备确认人', '工艺或设备确认资格'], ['分析人', '气体分析资格'], ['审批人', '车间负责人']],
    alerts: [['气体检测超时或不合格', '停止作业，重新检测'], ['管线压力异常升高', '停止作业，排查原因'], ['介质风险与防护不匹配', '升级防护措施'], ['盲板状态未回填', '提醒负责人回填']]
  },
  lifting: {
    fields: ['起重机械', '检验有效期', '司机资质', '吊物名称', '吊物重量', '索具型号与额定载荷', '吊装等级', '吊装半径/幅度', '试吊结果', '现场风力/气象'],
    measures: ['核验起重机械检验有效期', '核验索具额定载荷与吊物重量匹配', '核验司机、司索工、指挥人员资质', '进行作业交底和试吊', '设专人指挥，统一指挥信号', '划定警戒区，禁止人员在吊物下方停留', '大风、雷雨等恶劣天气停止吊装'],
    roles: [['吊装负责人', '安全生产培训合格'], ['起重司机', '起重机械操作证'], ['司索工', '司索证'], ['指挥人员', '指挥证'], ['监护人', '监护资格'], ['审批人', '安全部门']],
    alerts: [['大风、雷雨', '停止吊装作业'], ['人员进入警戒区', '警告并驱离'], ['起重机械状态异常', '停止作业，检修后复工'], ['吊物路径与其他作业冲突', '协调作业顺序']]
  },
  temporaryPower: {
    fields: ['接入电源点', '供电电压', '用电负荷', '配电箱编号', '漏电保护器', '接地/接零方式', '线路走向和电缆防护', '送停电责任人'],
    measures: ['持证电工实施接线、验收和送停电', '配电系统、保护装置和接地检查', '线路绝缘、防压、防浸水、防绊倒', '跨路保护，架空高度满足要求', '配电箱防护、标识和上锁', '潮湿、受限空间、易燃区域追加防护', '拆除临时线路，断电回收，现场复位'],
    roles: [['申请人', '安全生产培训合格'], ['持证电工', '低压电工作业证'], ['用电负责人', '安全生产培训合格'], ['现场监护人', '监护资格'], ['审批人', '安全部门']],
    alerts: [['漏电保护器检查缺失', '停止用电，配置漏保'], ['接地检查不合格', '停止用电，重新接地'], ['用电超过24小时', '重新办理作业票'], ['未经授权送电', '立即断电，追责'], ['完工后临时线路未拆除', '提醒负责人拆除']]
  },
  excavation: {
    fields: ['开挖深度', '开挖长度×宽度', '土质', '作业方式/机械设备', '地下设施确认', '地下管线/电缆确认', '支护或放坡方式', '临边防护和安全通道', '弃土/材料堆放位置', '雨后/复工复查记录'],
    measures: ['开工前完成地下设施交底和资料核验', '现场探测，不明设施按高风险处置', '按深度、土质配置放坡、支护', '设置排水、围挡、临边防护和安全通道', '挖掘机械作业半径内隔离人员', '弃土和物料与坑边保持安全距离', '雨后、停工复工、支护变形时复检'],
    roles: [['作业负责人', '安全生产培训合格'], ['现场监护人', '监护资格'], ['地下设施确认人', '相关确认资格'], ['机械操作人员', '相应操作证'], ['审批人', '车间负责人']],
    alerts: [['未完成地下设施确认即开工', '立即停工，确认后方可复工'], ['坑边堆载超过限值', '清理堆载'], ['暴雨或坑内积水', '排水后检查支护'], ['支护变形或位移', '撤离人员，加固支护'], ['关联断路票失效', '停止作业，确认关联票']]
  },
  roadClosure: {
    fields: ['道路名称', '封闭范围', '封闭类型', '交通组织方案', '导改路线', '警示标志/围挡/照明', '道路管理方确认', '现场交通疏导人员', '恢复通行验收'],
    measures: ['交通组织/绕行方案经道路管理方确认', '设置警示标志、围挡、照明', '夜间设置警示灯', '设专人疏导交通', '清理障碍，恢复通行前验收', '通知道路管理方，解除封闭'],
    roles: [['作业负责人', '安全生产培训合格'], ['交通疏导人员', '交通疏导培训合格'], ['监护人', '监护资格'], ['审批人', '车间负责人']],
    alerts: [['警示标志/围挡缺失', '立即补充'], ['封闭超过24小时', '重新办理或解除封闭'], ['周边交通严重拥堵', '增派疏导人员'], ['未验收即开放通行', '立即封闭，完成验收']]
  }
};

function getSpecialWorkRule(workType) {
  var rule = SPECIAL_WORK_RULES[workType];
  if (!rule) return null;
  return {
    fields: rule.fields.map(function(name) { return { name: name }; }),
    measures: rule.measures.map(function(name) { return { name: name }; }),
    roles: rule.roles.map(function(item) { return { role: item[0], qualification: item[1] }; }),
    alerts: rule.alerts.map(function(item) { return { name: item[0], action: item[1] }; })
  };
}

function installSpecialWorkRules() {
  Object.keys(SPECIAL_WORK_RULES).forEach(function(workType) {
    var rule = SPECIAL_WORK_RULES[workType];
    var template = templateEditorData[workType];
    if (!template) return;
    template.fieldRules = rule.fields.map(function(name, index) {
      return { key: 'specialField' + index, name: name, source: '标准规则库', required: '是', editable: '允许', condition: '全部', controlled: true };
    });
    template.measureRules = rule.measures.map(function(name, index) {
      return { key: 'specialMeasure' + index, name: name, group: '标准必选', requirement: name, verify: '现场确认 + 电子签字', role: '作业负责人', controlled: true };
    });
    template.roleRules = rule.roles.map(function(item, index) {
      return { key: 'specialRole' + index, role: item[0], qualification: item[1], count: '1 人', check: '资质有效 + 在岗确认', condition: '全部', controlled: true };
    });
  });
}

installSpecialWorkRules();

function getTemplateDefinition(workType, rulePack) {
  var activeId = activeTemplateByContext[(rulePack || '') + '|' + workType];
  if (activeId && templateEditorData[activeId]) return templateEditorData[activeId];
  return Object.values(templateEditorData).find(function(template) {
    return template.workType === workType && template.rulePack === rulePack;
  }) || null;
}

var SCENARIO_CATALOG = [
  { id: 'contractor', name: '承包商作业', description: '追加承包商交底与入场确认', rules: [{ name: '承包商资质与交底确认', source: '企业制度', type: 'enterprise' }] },
  { id: 'night', name: '夜间作业', description: '追加照明、反光和夜间监护', rules: [{ name: '夜间照明与反光警示', source: '场景触发', type: 'measure' }] },
  { id: 'near-road', name: '临近道路', description: '追加断路关联与交通协调', rules: [{ name: '断路关联与交通协调', source: '场景触发', type: 'field' }, { name: '交通警戒与人员疏导', source: '场景触发', type: 'measure' }, { name: '作业区车辆隔离', source: '场景触发', type: 'measure' }], approval: '属地负责人' },
  { id: 'flammable', name: '易燃易爆区域', description: '追加防爆与气体检测要求', rules: [{ name: '防爆工器具与气体检测确认', source: '行业规则', type: 'measure' }] },
  { id: 'combined', name: '联合作业', description: '追加关联票与交叉作业确认', rules: [{ name: '关联特殊作业票有效性确认', source: '场景触发', type: 'measure' }] }
];

var ENTERPRISE_CONTROL_CATALOG = [
  { id: 'extraApproval', name: '增加企业审批节点', approval: '企业安全负责人' },
  { id: 'shortenValidity', name: '缩短有效期', validitySuffix: '（缩短执行时长）' },
  { id: 'photoEvidence', name: '要求现场照片或视频', evidence: '现场影像证据' }
];
var ENTERPRISE_SCENARIO_MEASURES = {};

var savedTemplateProfiles = {};
var activeTemplateByContext = {};
var RULE_PACK_LABELS = {
  'hazchem-gb30871': '危化 GB 30871-2022',
  'industrial-general': '工贸通用',
  'enterprise-custom': '企业自定义'
};

function getScenarioProfile(workType, scenarioIds, rulePack) {
  var template = getTemplateDefinition(workType, rulePack || 'hazchem-gb30871');
  var baseFields = template && template.workType === 'lifting' ? 3 : 2;
  var baseMeasures = template && template.measureRules ? template.measureRules.filter(function(rule) { return rule.group === '标准必选'; }).length : 2;
  var approvalChain = ['作业负责人', '安全管理人员'];
  var additionalRules = [];
  (scenarioIds || []).forEach(function(id) {
    var scenario = SCENARIO_CATALOG.find(function(item) { return item.id === id; });
    if (!scenario) return;
    (scenario.rules || []).forEach(function(rule) { additionalRules.push(rule); });
    if (scenario.approval && approvalChain.indexOf(scenario.approval) < 0) approvalChain.splice(1, 0, scenario.approval);
  });
  return {
    requiredFields: baseFields + additionalRules.filter(function(rule) { return rule.type === 'field'; }).length,
    requiredMeasures: baseMeasures + additionalRules.filter(function(rule) { return rule.type === 'measure'; }).length,
    approvalChain: approvalChain,
    additionalRules: additionalRules
  };
}

function getEffectiveTicketProfile(workType, options) {
  options = options || {};
  var saved = savedTemplateProfiles[workType] || {};
  var rulePack = options.rulePack || saved.rulePack || 'hazchem-gb30871';
  var scenarios = options.scenarios || saved.scenarios || [];
  var enterpriseControls = options.enterpriseControls || saved.enterpriseControls || [];
  var template = getTemplateDefinition(workType, rulePack) || getTemplateDefinition(workType, 'hazchem-gb30871');
  if (!template) return { template: null, requiredFields: 0, requiredMeasures: 0, baseMeasures: 0, approvalChain: [], validity: '', evidenceRequirements: [], scenarioNames: [], enterpriseControlNames: [], activeRules: [] };

  var scenarioProfile = getScenarioProfile(workType, scenarios, rulePack);
  var packageKey = rulePack === 'hazchem-gb30871' ? 'hazardous' : rulePack === 'industrial-general' ? 'industrial' : 'enterprise';
  var packageTemplate = RULE_PACKAGES[packageKey] && RULE_PACKAGES[packageKey].templates[workType];
  var approvalChain = scenarioProfile.approvalChain.slice();
  var evidenceRequirements = [];
  var validity = packageTemplate ? packageTemplate.validity : template.validity;
  var enterpriseControlNames = [];
  var activeRules = scenarioProfile.additionalRules.slice();

  enterpriseControls.forEach(function(id) {
    var control = ENTERPRISE_CONTROL_CATALOG.find(function(item) { return item.id === id; });
    if (!control) return;
    enterpriseControlNames.push(control.name);
    activeRules.push({ name: control.name, source: '企业制度', type: 'enterprise' });
    if (control.approval && approvalChain.indexOf(control.approval) < 0) approvalChain.splice(approvalChain.length - 1, 0, control.approval);
    if (control.evidence) evidenceRequirements.push(control.evidence);
    if (control.validitySuffix) validity = '企业加严：' + validity + control.validitySuffix;
  });

  return {
    template: template,
    rulePack: rulePack,
    rulePackLabel: RULE_PACK_LABELS[rulePack] || template.rulePackLabel,
    requiredFields: scenarioProfile.requiredFields,
    requiredMeasures: scenarioProfile.requiredMeasures,
    baseMeasures: scenarioProfile.requiredMeasures - scenarioProfile.additionalRules.filter(function(rule) { return rule.type === 'measure'; }).length,
    approvalChain: approvalChain,
    validity: validity,
    evidenceRequirements: evidenceRequirements,
    scenarioNames: scenarios.map(function(id) { var item = SCENARIO_CATALOG.find(function(scenario) { return scenario.id === id; }); return item ? item.name : ''; }).filter(Boolean),
    enterpriseControlNames: enterpriseControlNames,
    activeRules: activeRules
  };
}

function createEnterpriseTemplate(definition) {
  definition = definition || {};
  var source = templateEditorData[definition.sourceId];
  if (!source) throw new Error('Missing source template: ' + definition.sourceId);
  if (!definition.id || !definition.name || !definition.workType || !definition.rulePack) throw new Error('Template definition is incomplete');

  var template = JSON.parse(JSON.stringify(source));
  template.id = definition.id;
  template.workType = definition.workType;
  template.code = (getWorkType(definition.workType) || {}).code || source.code;
  template.name = definition.name;
  template.version = definition.version || 'V1.0';
  template.scope = definition.scope || source.scope;
  template.level = definition.level || source.level;
  template.rulePack = definition.rulePack;
  template.rulePackLabel = RULE_PACK_LABELS[definition.rulePack] || definition.rulePack;
  template.industryScope = template.rulePackLabel;
  template.parentTemplate = source.name + ' ' + source.version;
  templateEditorData[definition.id] = template;
  activeTemplateByContext[definition.rulePack + '|' + definition.workType] = definition.id;
  savedTemplateProfiles[definition.workType] = {
    rulePack: definition.rulePack,
    scenarios: (definition.scenarios || []).slice(),
    enterpriseControls: (definition.enterpriseControls || []).slice()
  };
  return template;
}

function validateTicketGeneration(form, profile) {
  form = form || {};
  profile = profile || {};
  var blockers = [];
  [
    ['workType', '作业类型'], ['applyUnit', '作业申请单位'], ['location', '作业地点'],
    ['reporter', '申请人'], ['content', '作业内容']
  ].forEach(function(item) {
    if (!form[item[0]]) blockers.push('Missing required field: ' + item[1]);
  });
  (profile.evidenceRequirements || []).forEach(function(requirement) {
    if (!form.evidenceConfirmed) blockers.push('Missing required evidence: ' + requirement);
  });
  return { blockers: blockers, passed: blockers.length === 0 };
}

function generateAiSupplementMeasures(form, profile, options) {
  options = options || {};
  var workType = form.workType || '';
  var workTypeName = (getWorkType(workType) || {}).name || '本次作业';
  var scenarioNames = (profile.scenarioNames || []).slice();
  var recommendationMap = {
    hotwork: { name: '确认作业区域应急疏散通道保持畅通', reason: '本次作业涉及动火，需补充火情发生后的人员快速疏散条件' },
    confined: { name: '作业期间保持强制通风并持续监测气体浓度', reason: '本次作业位于受限空间，需补充作业过程中的环境持续监测要求' },
    height: { name: '工具采取防坠落措施并隔离作业下方区域', reason: '本次作业涉及高处操作，需补充工具坠落和下方人员暴露风险控制' },
    blindPlate: { name: '拆装前复核管线介质、压力和盲板编号', reason: '本次作业涉及盲板抽堵，需补充管线状态与盲板位置复核要求' },
    lifting: { name: '吊装回转半径内设置警戒并安排专人监护', reason: '本次作业涉及起重吊装，需补充吊物回转区域的人员隔离要求' },
    temporaryPower: { name: '移动电气设备落实一机一闸一漏一箱', reason: '本次作业涉及临时用电，需补充末端配电和漏电保护要求' },
    excavation: { name: '开挖前复核地下管线定位并设置现场监护', reason: '本次作业涉及动土开挖，需补充地下设施误损风险控制' },
    roadClosure: { name: '设置交通导向标识并保留现场应急通道', reason: '本次作业涉及断路，需补充车辆绕行和应急通行安排' }
  };
  var recommendation = recommendationMap[workType] || { name: '确认现场应急通道畅通并保持视频监控覆盖', reason: '根据本次作业内容和地点，需补充现场应急与过程留痕要求' };
  var inputs = ['作业类型：' + workTypeName];
  if (form.content) inputs.push('作业内容：' + form.content);
  if (form.location) inputs.push('作业地点：' + form.location);
  if (scenarioNames.length) inputs.push('适用场景：' + scenarioNames.join('、'));
  if (options.historyTicketNo) inputs.push('历史作业票：' + options.historyTicketNo);
  return [{
    name: recommendation.name,
    source: 'AI补充建议',
    aiOrigin: true,
    locked: false,
    generatedAt: options.createdAt || formatTicketTime(),
    evidence: {
      reason: recommendation.reason,
      inputs: inputs,
      reference: (profile.template ? profile.template.name + ' ' + profile.template.version : '标准作业票') + '及本次作业上下文'
    }
  }];
}

function buildTicketSnapshot(form, profile, options) {
  options = options || {};
  var template = profile.template || {};
  var standardRule = getSpecialWorkRule(form.workType) || { fields: [], roles: [], alerts: [] };
  var standardMeasures = (template.measureRules || []).filter(function(rule) { return rule.controlled; }).map(function(rule) {
    return { name: rule.name, source: '国标强制', locked: true };
  });
  var scenarioMeasures = (profile.activeRules || []).filter(function(rule) {
    return rule && rule.name && (!rule.type || rule.type === 'measure') && (/^场景/.test(rule.source || '') || rule.source === '场景触发');
  }).map(function(rule) {
    return { name: rule.name, source: rule.source, locked: true };
  });
  var generatedMeasures = Object.prototype.hasOwnProperty.call(options, 'aiMeasures') ? (options.aiMeasures || []) : generateAiSupplementMeasures(form, profile, options);
  var historyMeasures = (options.historyMeasures || []).map(function(rule) {
    return { name: rule.name || rule, source: rule.source || ('复用自 ' + (options.historyTicketNo || '历史作业票')), locked: false };
  });
  var customMeasures = (options.customMeasures || []).map(function(rule) {
    return { name: rule.name || rule, source: rule.source || '人工补充', locked: false };
  });
  var measures = mergeTicketMeasures({ standard: standardMeasures, scenario: scenarioMeasures, history: historyMeasures, ai: generatedMeasures, custom: customMeasures });
  (profile.evidenceRequirements || []).forEach(function(requirement) {
    measures.push({ name: requirement, source: '企业制度', locked: true });
  });
  return {
    number: options.number || ((template.code || 'ZY') + '-2026-0819-001'),
    createdAt: options.createdAt || '2026-08-19 09:00',
    form: Object.assign({}, form),
    template: { id: template.id || template.workType, name: template.name, version: template.version, code: template.code },
    rulePack: profile.rulePack,
    rulePackLabel: profile.rulePackLabel,
    requiredFields: profile.requiredFields,
    requiredMeasures: profile.requiredMeasures,
    approvalChain: (profile.approvalChain || []).slice(),
    validity: profile.validity,
    scenarioNames: (profile.scenarioNames || []).slice(),
    evidenceRequirements: (profile.evidenceRequirements || []).slice(),
    measures: measures,
    measureSources: measures.reduce(function(counts, item) {
      var source = item.source || '其他';
      if (/^国标/.test(source)) counts.standard += 1;
      else if (/^场景/.test(source)) counts.scenario += 1;
      else if (/^复用/.test(source)) counts.history += 1;
      else if (item.aiOrigin || /^AI/.test(source)) counts.ai += 1;
      else if (/^人工/.test(source)) counts.custom += 1;
      return counts;
    }, { standard: 0, scenario: 0, history: 0, ai: 0, custom: 0 }),
    specialFields: standardRule.fields.slice(),
    startChecks: standardRule.roles.slice(),
    alerts: standardRule.alerts.slice()
  };
}

function normalizeTicketMeasure(item, fallbackSource, fallbackLocked) {
  var value = typeof item === 'string' ? { name: item } : Object.assign({}, item || {});
  value.name = String(value.name || '').trim();
  if (!value.name) return null;
  if (!value.source) value.source = fallbackSource;
  if (typeof value.locked !== 'boolean') value.locked = !!fallbackLocked;
  return value;
}

function mergeTicketMeasures(groups) {
  groups = groups || {};
  var result = [];
  var seen = Object.create(null);
  [['standard', '国标强制', true], ['scenario', '场景措施', true], ['history', '历史复用', false], ['ai', 'AI补充建议', false], ['custom', '人工补充', false]].forEach(function(spec) {
    (groups[spec[0]] || []).forEach(function(item) {
      var normalized = normalizeTicketMeasure(item, spec[1], spec[2]);
      if (!normalized || seen[normalized.name]) return;
      seen[normalized.name] = true;
      result.push(normalized);
    });
  });
  return result;
}

function addCustomTicketMeasure(measures, name) {
  var next = (measures || []).slice();
  var normalized = normalizeTicketMeasure({ name: name, source: '人工补充', locked: false }, '人工补充', false);
  if (!normalized) throw new Error('measure name is required');
  if (!next.some(function(item) { return item.name === normalized.name; })) next.push(normalized);
  return next;
}

function removeEditableTicketMeasure(measures, index, rejectLocked) {
  var next = (measures || []).slice();
  var item = next[index];
  if (!item) return next;
  if (item.locked) {
    if (rejectLocked) throw new Error('locked measure cannot be removed');
    return next;
  }
  next.splice(index, 1);
  return next;
}

function normalizeScenarioBatch(items) {
  var seen = Object.create(null);
  return (items || []).map(function(item) {
    var workType = String(item && item.workType || '').trim();
    var name = String(item && item.name || '').trim();
    var measures = (item && item.measures || []).map(function(measure) { return String(measure || '').trim(); }).filter(Boolean);
    if (!workType || !name) throw new Error('scenario name is required');
    if (!measures.length) throw new Error('scenario measure is required');
    var key = workType + '|' + name;
    if (seen[key]) throw new Error('duplicate scenario');
    seen[key] = true;
    return { workType: workType, name: name, measures: measures };
  });
}

function getConfiguredEnterpriseRulePack() {
  return 'hazchem-gb30871';
}

function buildRuleEvidenceSummary(workType, profile, options) {
  options = options || {};
  profile = profile || {};
  var workTypeData = getWorkType(workType) || { name: workType || '作业' };
  var scenarioCounts = {};
  (profile.activeRules || []).filter(function(rule) { return rule && rule.type === 'measure' && /^场景/.test(rule.source || ''); }).forEach(function(rule) {
    var source = rule.source.replace(/^场景：?/, '') || '场景措施';
    scenarioCounts[source] = (scenarioCounts[source] || 0) + 1;
  });
  var scenarios = (profile.scenarioNames || []).map(function(name) { return { name: name, count: scenarioCounts[name] || 0 }; });
  return {
    workType: workTypeData.name,
    template: profile.template ? { name: profile.template.name, version: profile.template.version } : null,
    standardMeasures: Math.max(0, (profile.baseMeasures || 0)),
    totalMeasures: options.totalCount || profile.requiredMeasures || 0,
    scenarios: scenarios,
    history: options.historyTicketNo ? { ticketNo: options.historyTicketNo, count: options.historyCount || 0 } : null,
    aiCount: options.aiCount || 0,
    customCount: options.customCount || 0
  };
}

function toggleTemplateScenario(scenarioId) {
  var selected = templateEditorState.scenarios;
  var index = selected.indexOf(scenarioId);
  if (index >= 0) selected.splice(index, 1);
  else selected.push(scenarioId);
  markTemplateChanged('scenarios');
}

function toggleEnterpriseControl(controlId) {
  var selected = templateEditorState.enterpriseControls;
  var index = selected.indexOf(controlId);
  if (index >= 0) selected.splice(index, 1);
  else selected.push(controlId);
  markTemplateChanged('scenarios');
}

function updateTemplateValue(collection, key, prop, value, section) {
  var data = templateEditorData[templateEditorState.id];
  var row = data[collection].filter(function(item) { return item.key === key; })[0];
  if (!row || row.controlled) return;
  row[prop] = value;
  if (templateEditorState.changed.indexOf(section) < 0) templateEditorState.changed.push(section);
  renderTemplateEditor();
}
function editableSelect(collection, row, prop, choices, section) {
  if (row.controlled) return '<span>' + row[prop] + '</span>';
  return '<select data-' + collection + '-key="' + row.key + '" onchange="updateTemplateValue(\'' + collection + '\',\'' + row.key + '\',\'' + prop + '\',this.value,\'' + section + '\')">' + choices.map(function(choice) { return '<option' + (choice === row[prop] ? ' selected' : '') + '>' + choice + '</option>'; }).join('') + '</select>';
}
function editableInput(collection, row, prop, section) {
  if (row.controlled) return '<span>' + row[prop] + '</span>';
  return '<input type="text" data-' + collection + '-key="' + row.key + '" value="' + row[prop] + '" onchange="updateTemplateValue(\'' + collection + '\',\'' + row.key + '\',\'' + prop + '\',this.value,\'' + section + '\')">';
}
function renderReminderControls(row) {
  var trigger = row.reminderTrigger || '到达节点时';
  var value = row.reminderValue != null ? row.reminderValue : 0;
  var unit = row.reminderUnit || '分钟';
  var showValueAndUnit = trigger !== '到达节点时';
  return '<div><select onchange="updateTemplateValue(\'approvalRules\',\'' + row.key + '\',\'reminderTrigger\',this.value,\'approval\')"><option' + (trigger === '到达节点时' ? ' selected' : '') + '>到达节点时</option><option' + (trigger === '到达节点后' ? ' selected' : '') + '>到达节点后</option></select>' + (showValueAndUnit ? '<input type="number" min="0" value="' + value + '" onchange="updateTemplateValue(\'approvalRules\',\'' + row.key + '\',\'reminderValue\',parseInt(this.value)||0,\'approval\')"><select onchange="updateTemplateValue(\'approvalRules\',\'' + row.key + '\',\'reminderUnit\',this.value,\'approval\')"><option' + (unit === '分钟' ? ' selected' : '') + '>分钟</option><option' + (unit === '小时' ? ' selected' : '') + '>小时</option></select>' : '') + '</div>';
}
function addOptionalMeasure() {
  var data = templateEditorData[templateEditorState.id];
  var key = 'opt_' + Date.now();
  data.measureRules.push({ key: key, name: '新补充措施', group: '可选补充', requirement: '请输入执行要求', verify: '现场确认 + 照片', role: '监护人' });
  markTemplateChanged('measures');
}
function addApprovalNode() {
  var data = templateEditorData[templateEditorState.id];
  var key = 'custom_' + Date.now();
  data.approvalRules.push({ key: key, name: '属地负责人复核', type: '业务节点', controlled: false, reminderTrigger: '到达节点时', reminderValue: 0, reminderUnit: '分钟' });
  markTemplateChanged('approval');
}
function deleteApprovalNode(key) {
  var data = templateEditorData[templateEditorState.id];
  var idx = data.approvalRules.findIndex(function(r) { return r.key === key; });
  if (idx >= 0 && !data.approvalRules[idx].controlled) {
    data.approvalRules.splice(idx, 1);
    markTemplateChanged('approval');
  }
}
function renderTemplateSection(data) {
  var s = templateEditorState.section;
  if (s === 'basic') {
    // 模板继承关系
    var inheritanceHtml = '<div class="form-item full-row" style="background:#f0f5ff;padding:10px 12px;border-radius:6px;border:1px solid #91d5ff;margin-bottom:12px;">' +
      '<div style="font-size:12px;color:#6b7280;margin-bottom:6px;">模板继承关系</div>' +
      '<div style="display:flex;align-items:center;gap:12px;font-size:13px;">' +
        '<div><span style="color:#6b7280;">父模板：</span><span style="font-weight:600;color:#1a1a2e;">' + (data.parentTemplate || '独立模板（无继承关系）') + '</span></div>' +
        '<span style="color:#d9d9d9;">→</span>' +
        '<div><span style="color:#6b7280;">本模板：</span><span style="font-weight:600;color:#1890ff;">' + data.name + ' ' + data.version + '</span></div>' +
      '</div>' +
      (data.parentTemplate ? '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed #d9d9d9;font-size:11px;color:#6b7280;">继承自父模板的强制规则不可删除，企业可在父模板基础上追加更严格要求</div>' : '') +
    '</div>';
    
    return '<h4>模板适用范围</h4><p class="editor-tip">基础信息用于匹配后续新建作业票。修改后将纳入保存影响摘要。</p>' + inheritanceHtml + '<div class="form-grid two-col-layout"><div class="form-item"><label>模板名称</label><input value="' + data.name + '" onchange="templateEditorData[templateEditorState.id].name=this.value;markTemplateChanged(\'basic\')"></div><div class="form-item"><label>适用等级</label><select onchange="templateEditorData[templateEditorState.id].level=this.value;markTemplateChanged(\'basic\')"><option' + (data.level === '一级' ? ' selected' : '') + '>一级</option><option' + (data.level === '二级' ? ' selected' : '') + '>二级</option><option' + (data.level === '三级' ? ' selected' : '') + '>三级</option><option' + (data.level === '通用' ? ' selected' : '') + '>通用</option></select></div><div class="form-item full-row"><label>适用范围</label><textarea onchange="templateEditorData[templateEditorState.id].scope=this.value;markTemplateChanged(\'basic\')">' + data.scope + '</textarea></div></div>';
  }
  if (s === 'fields') return '<h4>字段与预填规则</h4><p class="editor-tip">数据来源、必填、人工修改和适用条件都是枚举规则时使用下拉框；只有自定义条件才允许文字输入。受控字段仅展示规则。</p><table class="template-config-table"><colgroup><col style="width:22%"><col style="width:20%"><col style="width:12%"><col style="width:16%"><col style="width:30%"></colgroup><tr><th>票面字段</th><th>数据来源</th><th>必填</th><th>人工修改</th><th>适用条件</th></tr>' + data.fieldRules.map(function(row) { return '<tr><td>' + row.name + (row.controlled ? ' <span class="tag tag-default">受控</span>' : '') + '</td><td>' + editableSelect('fieldRules', row, 'source', ['计划带出','AI 推断','历史模板推荐','系统关联','人工填写'], 'fields') + '</td><td>' + editableSelect('fieldRules', row, 'required', ['是','否'], 'fields') + '</td><td>' + editableSelect('fieldRules', row, 'editable', ['允许','不允许','重新选择'], 'fields') + '</td><td>' + renderConditionControl(row) + '</td></tr>'; }).join('') + '</table>';
  if (s === 'measures') return '<h4>安全措施</h4><p class="editor-tip">标准必选措施不可删除，但执行要求、验证方式和确认角色可维护；条件和可选措施均可修改。</p>' + ['标准必选','条件必选','可选补充'].map(function(group) { var rows = data.measureRules.filter(function(row) { return row.group === group; }); return '<div class="template-measure-group"><div class="template-measure-heading">' + group + (group === '可选补充' ? ' <button class="btn btn-sm" style="margin-left:auto" onclick="addOptionalMeasure()">+ 添加补充措施</button>' : '') + '</div>' + rows.map(function(row) { var editableRow = { key: row.key, verify: row.verify, role: row.role, condition: row.condition }; return '<div class="template-measure-row"><span class="measure-name">' + row.name + (row.controlled ? ' <span class="tag tag-default">受控</span>' : '') + '</span><input class="measure-req" aria-label="执行要求" value="' + row.requirement + '" onchange="updateTemplateValue(\'measureRules\',\'' + row.key + '\',\'requirement\',this.value,\'measures\')">' + editableSelect('measureRules', editableRow, 'verify', ['现场确认+照片','关联检测记录','设备状态','电子签字'], 'measures') + editableSelect('measureRules', editableRow, 'role', ['监护人','作业负责人','分析人','安全管理人员'], 'measures') + (row.condition ? '<span class="measure-cond">' + editableSelect('measureRules', editableRow, 'condition', ['动火/有限空间','动火作业','有限空间作业','高处作业','全部'], 'measures') + '</span>' : '<span class="measure-cond"></span>') + (group === '可选补充' && !row.controlled ? '<button class="btn btn-sm measure-del" onclick="this.parentNode.remove();markTemplateChanged(\'measures\')">删除</button>' : '<span class="measure-del"></span>') + '</div>'; }).join('') + '</div>'; }).join('');
  if (s === 'people') return '<h4>人员与资质</h4><p class="editor-tip">资质类型和校验方式是标准枚举，使用下拉框；人数使用数字输入。适用条件表示该角色规则在哪些作业类型下生效。</p><table class="template-config-table"><colgroup><col style="width:16%"><col style="width:28%"><col style="width:14%"><col style="width:22%"><col style="width:20%"></colgroup><tr><th>角色</th><th>资质要求</th><th>最小人数</th><th>校验方式</th><th>适用条件</th></tr>' + data.roleRules.map(function(row) { return '<tr><td>' + row.role + (row.controlled ? ' <span class="tag tag-default">受控</span>' : '') + '</td><td>' + renderQualificationControl(row) + '</td><td>' + renderNumberControl(row) + '</td><td>' + editableSelect('roleRules', row, 'check', ['证书有效期','培训记录有效','证书有效期 + 在岗'], 'people') + '</td><td>' + (row.controlled ? '<span>' + row.condition + '</span>' : editableSelect('roleRules', row, 'condition', ['全部','按作业类型','动火/有限空间','高处作业'], 'people')) + '</td></tr>'; }).join('') + '</table>';
  if (s === 'approval') return '<h4>审批与有效期</h4><p class="editor-tip">系统审批流不可删除；可追加业务节点（从预定义角色中选择）。提醒规则拆分为触发时机、时间值和时间单位三个参数，便于程序结构化存储。</p><table class="template-config-table"><colgroup><col style="width:35%"><col style="width:18%"><col style="width:42%"><col style="width:5%"></colgroup><tr><th>审批节点</th><th>类型</th><th>提醒规则</th><th></th></tr>' + data.approvalRules.map(function(row) { var deleteBtn = row.controlled ? '' : '<button class="btn btn-sm measure-del" onclick="deleteApprovalNode(\'' + row.key + '\')" title="删除此节点">×</button>'; var nodeName = row.controlled ? '<span>' + row.name + '</span>' : editableSelect('approvalRules', row, 'name', ['属地负责人复核','安全总监审批','分管副总审批','设备主管确认','环保主管确认','消防主管确认','第三方检测确认'], 'approval'); return '<tr><td>' + nodeName + (row.controlled ? ' <span class="tag tag-default">系统节点</span>' : '') + '</td><td>' + row.type + '</td><td class="td-reminder">' + renderReminderControls(row) + '</td><td>' + deleteBtn + '</td></tr>'; }).join('') + '</table><div style="margin-top:8px;"><button class="btn btn-sm" onclick="addApprovalNode()">+ 追加审批节点</button></div><div class="form-grid two-col-layout" style="margin-top:14px"><div class="form-item"><label>标准有效期上限</label><input type="text" value="' + data.validity + '" readonly></div><div class="form-item"><label>到期提醒</label><div class="reminder-inline"><select onchange="templateEditorData[templateEditorState.id].expiryReminderTrigger=this.value;markTemplateChanged(\'approval\')"><option' + (data.expiryReminderTrigger === '到期前' ? ' selected' : '') + '>到期前</option><option' + (data.expiryReminderTrigger === '到期时' ? ' selected' : '') + '>到期时</option></select><input type="number" min="0" value="' + data.expiryReminderValue + '" onchange="templateEditorData[templateEditorState.id].expiryReminderValue=parseInt(this.value)||0;markTemplateChanged(\'approval\')"><select onchange="templateEditorData[templateEditorState.id].expiryReminderUnit=this.value;markTemplateChanged(\'approval\')"><option' + (data.expiryReminderUnit === '分钟' ? ' selected' : '') + '>分钟</option><option' + (data.expiryReminderUnit === '小时' ? ' selected' : '') + '>小时</option></select></div></div></div>';
  return '<h4>生成校验</h4><p class="editor-tip">发布前检查所有模拟配置是否完整。</p><div class="template-save-impact"><b>✓ 校验通过</b><br>字段规则 ' + data.fieldRules.length + ' 项，安全措施 ' + data.measureRules.length + ' 项，人员角色 ' + data.roleRules.length + ' 项，审批节点 ' + data.approvalRules.length + ' 项均已配置。</div><div class="template-version-note">保存后立即生效，仅用于后续新建作业票；已生成作业票继续保留原模板版本。</div>';
}

/* ===== 新增自定义模板（含继承） ===== */
var TEMPLATE_NAME_MAP = {
  hotwork: '动火安全作业票', confined: '有限空间安全作业票', height: '高处安全作业票',
  blindPlate: '盲板抽堵安全作业票', lifting: '吊装安全作业票', temporaryPower: '临时用电安全作业票',
  excavation: '动土安全作业票', roadClosure: '断路安全作业票', other: '其他安全作业票'
};

function selectCreateMethod(method) {
  var inheritCard = document.getElementById('method-inherit');
  var blankCard = document.getElementById('method-blank');
  var inheritSection = document.getElementById('inherit-config-section');
  var blankSection = document.getElementById('blank-config-section');
  var step3Title = document.getElementById('step3-title');

  if (method === 'inherit') {
    inheritCard.style.borderColor = '#1890ff';
    inheritCard.style.background = '#e6f7ff';
    blankCard.style.borderColor = '#e8e8e8';
    blankCard.style.background = '#fff';
    inheritSection.style.display = 'block';
    blankSection.style.display = 'none';
    step3Title.textContent = 'Step 3 · 模板基本信息';
  } else {
    blankCard.style.borderColor = '#1890ff';
    blankCard.style.background = '#e6f7ff';
    inheritCard.style.borderColor = '#e8e8e8';
    inheritCard.style.background = '#fff';
    inheritSection.style.display = 'none';
    blankSection.style.display = 'block';
    step3Title.textContent = 'Step 2 · 模板基本信息';
  }
}

function updateInheritPreview() {
  var sourceId = document.getElementById('inherit-source-select').value;
  var previewEl = document.getElementById('inherit-preview-content');
  if (!sourceId) {
    previewEl.innerHTML = '<span style="color:#fa8c16;">请选择源模板查看继承内容预览…</span>';
    return;
  }

  var pkg = RULE_PACKAGES.hazardous;
  var tplData = pkg.templates[sourceId];
  var tplName = TEMPLATE_NAME_MAP[sourceId] || sourceId;

  var inheritItems = [];
  var checkboxes = document.querySelectorAll('#inherit-config-section input[type=checkbox]');
  checkboxes.forEach(function(cb) {
    if (cb.checked) {
      var label = cb.parentElement.querySelector('span[style*="font-size:13px"]');
      if (label) inheritItems.push(label.textContent.trim());
    }
  });

  var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">';
  html += '<div style="padding:8px 10px;background:#fff;border-radius:4px;border:1px solid #e8e8e8;"><div style="font-size:11px;color:#6b7280;margin-bottom:2px;">源模板</div><div style="font-size:13px;font-weight:600;color:#1a1a2e;">' + tplName + '</div></div>';
  html += '<div style="padding:8px 10px;background:#fff;border-radius:4px;border:1px solid #e8e8e8;"><div style="font-size:11px;color:#6b7280;margin-bottom:2px;">规则包</div><div style="font-size:13px;font-weight:600;color:#1a1a2e;">危化 GB 30871-2022</div></div>';
  if (tplData) {
    html += '<div style="padding:8px 10px;background:#fff;border-radius:4px;border:1px solid #e8e8e8;"><div style="font-size:11px;color:#6b7280;margin-bottom:2px;">强制安全措施</div><div style="font-size:13px;font-weight:600;color:#ff4d4f;">' + tplData.mandatoryMeasures + ' 项 <span style="font-size:10px;font-weight:400;color:#6b7280;">（不可删除）</span></div></div>';
    html += '<div style="padding:8px 10px;background:#fff;border-radius:4px;border:1px solid #e8e8e8;"><div style="font-size:11px;color:#6b7280;margin-bottom:2px;">总安全措施</div><div style="font-size:13px;font-weight:600;color:#1a1a2e;">' + tplData.totalMeasures + ' 项</div></div>';
    html += '<div style="padding:8px 10px;background:#fff;border-radius:4px;border:1px solid #e8e8e8;"><div style="font-size:11px;color:#6b7280;margin-bottom:2px;">审批层级</div><div style="font-size:13px;font-weight:600;color:#1a1a2e;">' + tplData.approvalLevel + '</div></div>';
    html += '<div style="padding:8px 10px;background:#fff;border-radius:4px;border:1px solid #e8e8e8;"><div style="font-size:11px;color:#6b7280;margin-bottom:2px;">有效期</div><div style="font-size:13px;font-weight:600;color:#1a1a2e;">' + tplData.validity + '</div></div>';
  }
  html += '</div>';

  if (inheritItems.length > 0) {
    html += '<div style="font-size:12px;color:#1a1a2e;margin-top:8px;"><b>将继承以下内容：</b></div>';
    html += '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;">';
    inheritItems.forEach(function(item) {
      html += '<span class="tag tag-success" style="font-size:11px;">' + item + '</span>';
    });
    html += '</div>';
  }

  html += '<div style="margin-top:10px;padding:8px 10px;background:#fffbe6;border:1px solid #ffe58f;border-radius:4px;font-size:11px;color:#8c6d1f;line-height:1.6;">';
  html += '<b>继承规则说明：</b>强制安全措施（🔒标记项）将自动继承且不可删除；非强制措施可在模板编辑器中增删改；审批流程节点继承后可追加但不可删除系统节点；有效期规则可收紧但不可放宽。';
  html += '</div>';

  previewEl.innerHTML = html;
}

function confirmCreateTemplate() {
  var items = Array.from(document.querySelectorAll('#scenario-batch-list .scenario-batch-item')).map(function(row) {
    return { workType: row.querySelector('.scenario-work-type').value, name: row.querySelector('.scenario-name').value, measures: row.querySelector('.scenario-measures').value.split(/\r?\n/) };
  });
  var batch;
  try { batch = normalizeScenarioBatch(items); } catch (error) { alert(error.message.indexOf('duplicate') >= 0 ? '场景名称重复，请修改后再保存' : '请完整填写每个场景名称和至少一项安全措施'); return; }
  var existingKey = Object.create(null);
  SCENARIO_CATALOG.forEach(function(item) { existingKey[item.workType + '|' + item.name] = true; });
  if (batch.some(function(item) { return existingKey[item.workType + '|' + item.name]; })) { alert('存在已配置的同名场景，请修改后再保存'); return; }
  batch.forEach(function(item, index) {
    var scenario = { id: 'enterprise-scenario-' + Date.now() + '-' + index, workType: item.workType, name: item.name, description: '企业追加安全措施', rules: item.measures.map(function(measure) { return { name: measure, source: '场景：' + item.name, type: 'measure' }; }) };
    SCENARIO_CATALOG.push(scenario);
    ENTERPRISE_SCENARIO_MEASURES[scenario.id] = item.measures.slice();
    appendScenarioCard(item.workType, scenario);
  });
  closeModal('modal-template-add');
  document.getElementById('scenario-batch-list').innerHTML = document.querySelector('#scenario-batch-list .scenario-batch-item').outerHTML;
  document.querySelectorAll('#scenario-batch-list input, #scenario-batch-list textarea').forEach(function(input) { input.value = ''; });
  alert('已保存 ' + batch.length + ' 个场景。创建对应作业票时即可选择。');
}

function addScenarioBatchItem() {
  var list = document.getElementById('scenario-batch-list');
  var first = list && list.querySelector('.scenario-batch-item');
  if (!list || !first) return;
  var next = first.cloneNode(true);
  next.querySelector('.scenario-name').value = '';
  next.querySelector('.scenario-measures').value = '';
  list.appendChild(next);
}

function appendScenarioCard(workType, scenario) {
  var card = document.querySelector('[data-template-type="' + workType + '"]');
  if (!card) return;
  var count = parseInt(card.getAttribute('data-scenario-count') || '0', 10) + 1;
  card.setAttribute('data-scenario-count', count);
  var summary = card.querySelector('.scenario-count');
  if (!summary) {
    summary = document.createElement('span');
    summary.className = 'scenario-count';
    var footer = card.querySelector('.tc-footer-left');
    if (footer) footer.appendChild(summary);
  }
  summary.textContent = '已配置场景 ' + count + ' 个';
}

function renderScenarioCounts() {
  if (typeof document === 'undefined' || typeof SCENARIO_CATALOG === 'undefined') return;
  document.querySelectorAll('#template-card-grid .template-card').forEach(function(card) {
    var workType = card.getAttribute('data-template-type');
    var count = SCENARIO_CATALOG.filter(function(item) { return item.workType === workType || (!item.workType && workType); }).length;
    card.setAttribute('data-scenario-count', count);
    var summary = card.querySelector('.scenario-count');
    if (!summary) {
      summary = document.createElement('span');
      summary.className = 'scenario-count';
      var footer = card.querySelector('.tc-footer-left');
      if (footer) footer.appendChild(summary);
    }
    summary.textContent = '已配置场景 ' + count + ' 个';
  });
}

function appendEnterpriseTemplateCard(template) {
  var grid = document.getElementById('template-card-grid');
  if (!grid) return;
  var workType = getWorkType(template.workType) || { name: '企业自定义作业', shortName: '自定义', tagClass: 'tag-default' };
  var card = document.createElement('div');
  card.className = 'template-card';
  card.setAttribute('role', 'listitem');
  card.dataset.templateType = template.workType;
  card.dataset.templateLevel = template.level || 'general';
  card.dataset.templateStatus = 'enabled';
  card.dataset.templateName = template.name;
  card.innerHTML = '<div class="tc-header"><span class="tag ' + workType.tagClass + '">' + workType.shortName + '</span><span class="tag tag-success">企业生效</span></div><div class="tc-title">' + escapeTicketHtml(template.name) + '</div><div class="tc-desc">' + escapeTicketHtml(template.rulePackLabel) + ' · 继承自 ' + escapeTicketHtml(template.parentTemplate) + '</div><div class="tc-footer"><div class="tc-footer-left">' + escapeTicketHtml(template.version) + '</div><div class="tc-footer-actions"><button class="btn btn-sm btn-primary" onclick="event.stopPropagation();openTemplateEditor(\'' + template.id + '\')">编辑</button></div></div>';
  card.onclick = function() { openTemplateEditor(template.id); };
  grid.prepend(card);
  filterTemplateCards();
}

function sourceTag(source) {
  var map = { '国标强制': 'rule-source-national', '行业规则': 'rule-source-industry', '场景触发': 'rule-source-scenario', '企业制度': 'rule-source-enterprise' };
  return '<span class="rule-source-tag ' + (map[source] || 'rule-source-enterprise') + '">' + source + '</span>';
}

function renderTemplateSection(data) {
  var section = templateEditorState.section;
  var profile = getScenarioProfile(data.workType, templateEditorState.scenarios);
  if (section === 'basic') {
    return '<h4>模板基本信息</h4><p class="editor-tip">作业类型、规则包和标准票面由系统控制；企业仅维护名称和适用场所。</p><div class="template-basic-grid"><div class="template-readonly"><span>作业类型</span><b>' + data.name + '（' + data.code + '）</b></div><div class="template-readonly"><span>适用规则包</span><b>' + data.rulePackLabel + '</b></div><div class="template-readonly"><span>行业范围</span><b>' + data.industryScope + '</b></div><div class="template-readonly"><span>父模板</span><b>' + (data.rulePack === 'hazchem-gb30871' ? '危化特殊作业标准模板' : '工贸有限空间通用规则') + '</b></div><div class="form-item full-row"><label>企业模板名称</label><input value="' + data.name + '" onchange="templateEditorData[templateEditorState.id].name=this.value;markTemplateChanged(\'basic\')"></div><div class="form-item full-row"><label>适用组织或场所</label><textarea onchange="templateEditorData[templateEditorState.id].scope=this.value;markTemplateChanged(\'basic\')">' + data.scope + '</textarea></div></div>';
  }
  if (section === 'scenarios') {
    var scenarios = SCENARIO_CATALOG.map(function(item) { var checked = templateEditorState.scenarios.indexOf(item.id) >= 0; return '<label class="scenario-option' + (checked ? ' selected' : '') + '"><input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="toggleTemplateScenario(\'' + item.id + '\')"><span><b>' + item.name + '</b><small>' + item.description + '</small></span></label>'; }).join('');
    return '<h4>适用场景</h4><p class="editor-tip">选择场景后系统自动追加对应的安全措施。标准措施始终保留，场景只负责增加要求。</p><div class="scenario-grid">' + scenarios + '</div><div class="profile-result"><b>自动加载结果</b><span>强制字段 ' + profile.requiredFields + ' 项</span><span>必选措施 ' + profile.requiredMeasures + ' 项</span><span>审批：' + profile.approvalChain.join(' → ') + '</span></div>';
  }
  var baseRules = [];
  (data.fieldRules || []).filter(function(rule) { return rule.controlled; }).forEach(function(rule) { baseRules.push({ name: rule.name, source: '国标强制', kind: '字段' }); });
  (data.measureRules || []).filter(function(rule) { return rule.controlled; }).forEach(function(rule) { baseRules.push({ name: rule.name, source: '国标强制', kind: '措施' }); });
  (data.roleRules || []).filter(function(rule) { return rule.controlled; }).forEach(function(rule) { baseRules.push({ name: rule.role + '：' + rule.qualification, source: '行业规则', kind: '角色' }); });
  profile.additionalRules.forEach(function(rule) { baseRules.push({ name: rule.name, source: rule.source, kind: rule.type === 'field' ? '字段' : '措施' }); });
  return '<h4>规则清单</h4><p class="editor-tip">规则按来源叠加。国标和行业规则为系统锁定项，场景规则会随适用场景自动生效。</p><div class="rule-stack"><div>' + sourceTag('国标强制') + '<span>不可删除、不可放宽</span></div><div>' + sourceTag('行业规则') + '<span>行业规则包维护</span></div><div>' + sourceTag('场景触发') + '<span>随勾选场景自动生效</span></div></div><div class="rule-list">' + baseRules.map(function(rule) { return '<div class="rule-row"><span class="rule-kind">' + rule.kind + '</span><span class="rule-name">' + rule.name + '</span>' + sourceTag(rule.source) + (rule.source === '国标强制' ? '<span class="rule-lock">锁定</span>' : '') + '</div>'; }).join('') + '</div>';
}
