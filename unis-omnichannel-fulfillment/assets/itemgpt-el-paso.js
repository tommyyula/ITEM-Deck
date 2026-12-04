/* Recorded ItemGPT conversations supplied for slide 26. */
window.itemGptElPaso = t => [
  {
    scene: 0, model: 'GPT-6.2 Sol', timestamp: '10:30 AM', steps: 17,
    title: t('已到场待收货 TBM 报表', 'Arrived TBMs pending receipt'),
    request: t(
      '<p>请把已在 UNIS 有 ET 到场记录、仍待收货的 TBM 做成报表。用 TCL Model Master 判定归属 4 号楼还是 5 号楼，并列出柜号与货品。Walmart 和 Best Buy 归 5 号楼，其余归 4 号楼。</p>',
      '<p>Create a report of the TBMs pending receipt that already have an ET arrival at UNIS. Use the TCL Model Master to tell which belong to Building 4 and which to Building 5, with container number and item. Remember: Walmart and Best Buy are Building 5, all others are Building 4.</p>'
    ),
    workbook: {
      name: 'El_Paso_TBM_Arrived_Pending_Receipt_Summary.xlsx',
      columns: [t('分组','Group'), 'TBMs', t('待收货件数','Pieces pending receipt')],
      rows: [[t('合计（去重）','Total (unique)'),47,13497],[t('4 号楼','Building 4'),21,2853],[t('5 号楼','Building 5'),27,10644]],
      note: t('有 1 个 TBM 同时出现在两栋楼的工作表里，合计去重，货品件数未重复计入。','One TBM appears on both building tabs. The overall TBM count is deduplicated and pieces are counted once.')
    },
    reply: t(
      '<p>Excel 报表汇总了 UNIS El Paso <strong>47 个有 ET 到场记录的 TBM，合计 13,497 件待收货</strong>。</p><ul><li><strong>4 号楼</strong>（其余零售商）：21 个 TBM，2,853 件。</li><li><strong>5 号楼</strong>（Walmart 和 Best Buy）：27 个 TBM，10,644 件。</li></ul><p>报表列出柜号、TBM、ET、货品和待收货数量。按 TCL Model Master 分楼，共有 1 个 TBM 横跨两栋楼，合计时货品只计一次。</p><p class="ig-cutoff">取数时间：2026 年 11 月 28 日 10:28（El Paso 时间）。ET 用于确认到场，车辆是否仍在场内需另查。</p>',
      '<p>The Excel report includes <strong>47 TBMs with an ET arrival at UNIS El Paso and 13,497 pieces pending receipt</strong>.</p><ul><li><strong>Building 4</strong> with all other retailers: 21 TBMs, 2,853 pieces.</li><li><strong>Building 5</strong> with Walmart and Best Buy: 27 TBMs, 10,644 pieces.</li></ul><p>The report lists container number, TBM, ET, item and pending quantity, with buildings assigned using the TCL Model Master. One TBM appears on both tabs and its pieces are counted once.</p><p class="ig-cutoff">Cutoff: November 28, 2026, 10:28 AM El Paso time. ET confirms arrival. Current yard presence requires a separate check.</p>'
    )
  },
  {
    scene: 1, model: 'GPT-6.1 Sol', timestamp: '5:53 PM', steps: 13,
    title: t('B4/B5 待卸货队列', 'B4/B5 inbound ready to offload'),
    request: t(
      '<p>生成 El Paso Yard 4、5 号楼入库待卸货报表。只取状态为 Full to Offload 的入库货柜和拖车，并列出：</p><ul><li>RN、柜号或拖车号</li><li>零售商／客户和主要货品</li><li>总件数和承运商</li><li>场位、到场时间和等待天数</li><li>分配月台和收货异常</li></ul><p>排除空设备、出库载荷、已卸完和正在卸货的记录。</p>',
      '<p>Create the El Paso Yard – Inbound Ready to Offload report. Pull only inbound containers and trailers in “Full to Offload” status for Buildings 4 and 5. For each load, show:</p><ul><li>RN / container or trailer number</li><li>Retailer / customer and top items inside</li><li>Total eaches and carrier</li><li>Yard location, arrival time and days waiting</li><li>Assigned dock and any receiving exceptions</li></ul><p>Exclude empty equipment, outbound loads, completed offloads and loads already in progress.</p>'
    ),
    workbook: {
      name: 'El_Paso_B4_B5_Full_to_Offload_Summary.xlsx',
      columns: [t('分组','Report tab'), t('载荷数','Loads')],
      rows: [['OFFLOAD NOW',25],['CLERK REVIEW – MATCH NEEDED',36],['DO NOT OFFLOAD – NOT ACTIVE',14],[t('合计','Total reviewed'),75]],
      note: t('可卸货的 25 个载荷按到场时间从早到晚排。另有 36 个待匹配收货单，14 个已经不在可作业范围。','The 25 ready loads are sorted oldest first. Another 36 need receipt matching and 14 are inactive.')
    },
    reply: t(
      '<p><strong>El Paso 4、5 号楼待卸货报表</strong>已生成。核对了 YMS 的 <strong>75 条</strong>排队记录，匹配 WMS 收货单，并分成三张工作表：</p><ul><li><strong>立即卸货</strong>：25 个载荷，最早到场的先排。</li><li><strong>文员核对</strong>：36 个仍在场内、待匹配 WMS 收货单（RN），标明原因、后续动作和负责人。</li><li><strong>停止作业</strong>：14 个已不在可作业范围内。</li></ul><p>报表保留 RN、柜号或拖车号、零售商、货品、总件数、承运商、场位、到场时间和等待天数。</p>',
      '<p>The <strong>El Paso Buildings 4–5 Full to Offload report</strong> is ready. ItemGPT reviewed <strong>75</strong> YMS records, matched them to WMS receipts and arranged them in three tabs:</p><ul><li><strong>OFFLOAD NOW:</strong> 25 loads, oldest arrivals first.</li><li><strong>CLERK REVIEW – MATCH NEEDED:</strong> 36 yard loads awaiting WMS receipt/RN matching, with the reason, next action and owner.</li><li><strong>DO NOT OFFLOAD – NOT ACTIVE:</strong> 14 loads outside the active worklist.</li></ul><p>Each row includes the RN, container or trailer, retailer, items, eaches, carrier, yard location, arrival time and days waiting.</p>'
    )
  },
  {
    scene: 1, model: 'GPT-6.2 Sol', timestamp: '12:10 PM', steps: 4,
    title: t('更新 72 小时卸货优先报表定时任务', 'Update 72-hour offload automation'),
    request: t(
      '<p>更新现有的 <strong>El Paso 72-Hour Offload Priority Report</strong> 定时任务。在 To 字段追加运营经理和 TCL El Paso 团队邮箱。</p><p>保留现有收件人、每 6 小时的计划、YMS/WMS 实时刷新、报表格式和 Excel 附件。两位收件人都加到今后的报表邮件后，请确认。</p>',
      '<p>Please update the existing automation called <strong>El Paso 72-Hour Offload Priority Report</strong>. Add two recipients in the To field: the Operations Manager and the TCL El Paso team mailbox.</p><p>Keep every current recipient, the existing 6-hour schedule, the live YMS/WMS refresh, the report format, and the Excel attachment. Please confirm once both have been added to all future report emails.</p>'
    ),
    reply: t(
      '<p>已将以下两位加到 <strong>El Paso 72-Hour Offload Priority Report</strong> 今后邮件的 To 字段：</p><ul><li>运营经理</li><li>TCL El Paso 团队邮箱</li></ul><p>原有 <strong>11 位收件人</strong>全部保留，任务继续<strong>每 6 小时</strong>运行，沿用 YMS/WMS 实时刷新、报表格式及 Excel 附件。本次仅更新配置，邮件发送次数为 0。</p>',
      '<p>Confirmed. Both recipients were added to the <strong>To</strong> field for future El Paso 72-Hour Offload Priority Report emails:</p><ul><li>Operations Manager</li><li>TCL El Paso team mailbox</li></ul><p>All <strong>11 existing recipients</strong> were retained, along with the <strong>6-hour schedule</strong>, live YMS/WMS refresh, report format, and Excel attachment. The update was configuration-only, with zero emails sent.</p>'
    )
  }
];
