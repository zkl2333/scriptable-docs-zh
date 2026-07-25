import { readFileSync } from 'node:fs';

// API 侧边栏分组与中文副标题。slug 顺序即组内顺序。
// 未列出的 slug（如同步新增的上游页面）会自动进入“其他”分组，
// 保证侧边栏永远覆盖 translation-status.json 中的全部页面。
const GROUPS = [
  {
    label: '开始',
    en: 'Getting started',
    collapsed: false,
    items: { overview: 'API 概述' },
  },
  {
    label: '小组件',
    en: 'Widgets',
    collapsed: false,
    items: {
      listwidget: '列表组件',
      widgetstack: '堆叠容器',
      widgettext: '组件文本',
      widgetimage: '组件图片',
      widgetspacer: '组件间距',
      widgetdate: '组件日期',
      sfsymbol: 'SF 符号图标',
    },
  },
  {
    label: '界面与交互',
    en: 'UI & interaction',
    collapsed: true,
    items: {
      alert: '弹窗',
      uitable: '表格',
      uitablecell: '表格单元格',
      uitablerow: '表格行',
      textfield: '文本输入框',
      datepicker: '日期选择器',
      documentpicker: '文档选择器',
      quicklook: '快速预览',
      sharesheet: '分享面板',
      webview: '网页视图',
      safari: 'Safari 浏览器',
      speech: '语音合成',
      dictation: '语音听写',
    },
  },
  {
    label: '数据与存储',
    en: 'Data & storage',
    collapsed: true,
    items: {
      filemanager: '文件管理器',
      keychain: '钥匙串',
      pasteboard: '剪贴板',
      data: '二进制数据',
      path: '路径',
      uuid: '唯一标识符',
      xmlparser: 'XML 解析器',
    },
  },
  {
    label: '图形与媒体',
    en: 'Graphics & media',
    collapsed: true,
    items: {
      color: '颜色',
      font: '字体',
      image: '图像',
      lineargradient: '线性渐变',
      drawcontext: '绘图上下文',
      point: '点',
      rect: '矩形',
      size: '尺寸',
      photos: '相册',
    },
  },
  {
    label: '系统与服务',
    en: 'System & services',
    collapsed: true,
    items: {
      device: '设备信息',
      location: '定位',
      notification: '通知',
      timer: '定时器',
      calendar: '日历',
      calendarevent: '日历事件',
      reminder: '提醒事项',
      recurrencerule: '重复规则',
      contact: '联系人',
      contactscontainer: '联系人容器',
      contactsgroup: '联系人分组',
      mail: '邮件',
      message: '信息',
      request: '网络请求',
      urlscheme: 'URL 方案',
      callbackurl: '回调 URL',
    },
  },
  {
    label: '脚本运行时',
    en: 'Script runtime',
    collapsed: true,
    items: {
      script: '脚本控制',
      module: '模块',
      importmodule: '导入模块',
      config: '全局配置',
      console: '控制台',
      args: '启动参数',
      dateformatter: '日期格式化',
      relativedatetimeformatter: '相对时间格式化',
    },
  },
];

// 个别页面的上游标题不适合直接作为中文侧边栏标签，在此覆盖
const ZH_TITLE_OVERRIDES = { overview: 'Scriptable 文档' };

const toEntry = (slug, title, zh) => ({
  slug: `api/${slug}`,
  label: zh ? `${ZH_TITLE_OVERRIDES[slug] ?? title} · ${zh}` : title,
  translations: { 'en-US': title },
});

export const buildApiSidebar = () => {
  const statusPath = new URL('../../data/translation-status.json', import.meta.url);
  const status = JSON.parse(readFileSync(statusPath, 'utf8'));
  const titles = new Map(status.pages.map((page) => [page.slug, page.title]));
  const assigned = new Set();

  const groups = GROUPS.map((group) => {
    const items = Object.entries(group.items)
      .filter(([slug]) => titles.has(slug))
      .map(([slug, zh]) => {
        assigned.add(slug);
        return toEntry(slug, titles.get(slug), zh);
      });
    return {
      label: group.label,
      translations: { 'en-US': group.en },
      collapsed: group.collapsed,
      items,
    };
  }).filter((group) => group.items.length > 0);

  const rest = [...titles.keys()].filter((slug) => !assigned.has(slug));
  if (rest.length > 0) {
    groups.push({
      label: '其他',
      translations: { 'en-US': 'Other' },
      collapsed: true,
      items: rest.map((slug) => toEntry(slug, titles.get(slug))),
    });
  }

  const [first, ...otherGroups] = groups;
  return [
    {
      ...first,
      items: [
        {
          slug: 'api',
          label: 'API 参考',
          translations: { 'en-US': 'API reference' },
        },
        ...first.items,
      ],
    },
    ...otherGroups,
  ];
};
