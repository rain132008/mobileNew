项目名称：基于微组件架构的移动端经营分析应用（Demo版）
1. 项目背景与目标
我们需要重构一个 Vue2 的移动端“巨石”应用，目标是将其拆解为 “瘦底座（Host） + 胖卡片（Remote Components）” 的架构。
本次任务目标：搭建 Vue 3 + Webpack 5 的高码底座 Demo，实现核心的“配置驱动渲染”流程。

核心功能范围：

全局初始化：App 启动时优先加载 Mock 权限数据。
核心布局：包含顶部 Header（用户信息/全局筛选）、底部 TabBar（菜单导航）。
动态页面：实现“经营”页面，该页面内部含有“专题（Tabs）”切换，这个页签在header下面。
配置引擎：根据 当前菜单 + 当前专题 + 用户权限，输出当前应该展示的卡片列表。
卡片渲染：模拟卡片加载器，渲染 Fake 卡片组件。
2. 技术栈
框架：Vue 3 (Script Setup, Composition API)
构建：Webpack 5
路由：Vue Router 4
状态管理：Pinia
CSS：Less 或 SCSS (移动端适配方案简略处理，CSS 即可)
3. 全局数据结构定义 (Mock Data)
请在 src/mocks 下创建以下数据，并在 Store 中使用。

3.1 用户权限数据 (auth.json)
<JSON>
{
  "userId": "u1001",
  "userName": "测试用户",
  "avatar": "https://via.placeholder.com/50",
  "permissions": [
    "MENU_HOME",        // 首页菜单权限
    "MENU_BUSINESS",    // 经营菜单权限
    "MENU_OPERATION",   // 运营菜单权限
    "TOPIC_OVERVIEW",   // 经营页-总览专题权限
    "TOPIC_FINANCE",    // 经营页-财务专题权限
    "CARD_TREND_CHART", // 趋势图卡片权限
    "CARD_KPI_PANEL"    // 核心指标卡片权限
    // 注意：缺少 "TOPIC_HISTORY" 权限，用于测试权限过滤
  ]
}
3.2 页面配置元数据 (page-config.json)
这是核心配置，定义了不同菜单和专题下应展示什么卡片。

<JSON>
{
  "business_page": {
    "tabs": [
      { "id": "overview", "name": "总览", "authCode": "TOPIC_OVERVIEW" },
      { "id": "finance", "name": "财务", "authCode": "TOPIC_FINANCE" },
      { "id": "history", "name": "历史", "authCode": "TOPIC_HISTORY" }
    ],
    "cards": {
      "overview": [
        { "id": "kpi-card-001", "type": "KpiStats", "authCode": "CARD_KPI_PANEL", "props": { "title": "核心经营指标" } },
        { "id": "trend-card-001", "type": "TrendChart", "authCode": "CARD_TREND_CHART", "props": { "title": "营收趋势" } }
      ],
      "finance": [
        { "id": "table-card-001", "type": "SimpleTable", "authCode": "CARD_KPI_PANEL", "props": { "api": "/api/finance" } }
      ]
    }
  }
}
4. 目录结构建议
<TEXT>
src/
├── api/             # 模拟 API 请求
├── assets/
├── components/
│   ├── layout/
│   │   ├── BaseHeader.vue    # 顶部状态栏、头像、全局筛选
│   │   └── BaseTabbar.vue    # 底部导航
│   ├── fake-cards/           # 模拟远程卡片，为了Demo先放本地
│   │   ├── KpiStats.vue
│   │   ├── TrendChart.vue
│   │   └── SimpleTable.vue
│   └── CardLoader.vue        # 核心：卡片动态渲染器
├── hooks/
│   └── useCardConfig.ts      # 核心逻辑：合并权限与配置
├── router/
├── store/
│   ├── auth.ts               # 权限状态
│   └── globalContext.ts      # 全局状态（选中的时间、组织）
├── views/
│   ├── Home.vue
│   └── Business.vue          # “经营”页面（复杂逻辑所在）
├── App.vue
└── main.ts
5. 功能开发详细步骤 (Step-by-Step)
请按照以下顺序编写代码：

第一步：状态管理基础设施
Pinia Setup:
创建 authStore：包含 init() action，模拟异步请求获取 auth.json。将 permissions 转化为一个 Set 或 Map 以便高效查找。提供 hasPermission(code) 方法。
创建 globalContextStore：包含 dateRange (如 '2023-10') 和 orgId。
第二步：应用骨架 (App Shell)
App.vue:
在 onBeforeMount 中调用 authStore.init()。
做一个简单的 Loading 状态，等权限加载完再渲染 <router-view>。
Layout 组件:
BaseHeader: 左侧显示 Mock 头像，右侧放两个下拉框（模拟）：选择 Mock 时间、选择 Mock 组织。选项改变时更新 globalContextStore。
BaseTabbar: 底部导航，根据 authStore 里的权限决定显示哪些菜单（首页、经营、运营等）。选中项跳转对应路由。
第三步：核心页面 - 经营页 (Business.vue)
此页面逻辑最复杂，是重构的关键点。

专题 Tabs 栏:
引入 page-config.json。
编写逻辑：遍历 business_page.tabs，调用 authStore.hasPermission(tab.authCode)。
渲染通过权限检查的 Tabs。
State: 记录 activeTab。
卡片区域:
创建一个 computed 属性 visibleCards：
监听 activeTab 变化。
从 page-config.json 中获取当前 Tab 对应的卡片列表。
关键过滤：再次遍历卡片列表，检查 card.authCode 是否拥有权限。
在模板中 v-for="card in visibleCards" 循环渲染 <CardLoader :config="card" />。
第四步：卡片加载器 (CardLoader.vue)
此组件接收 config 对象（包含 type, props 等）。
模拟远程加载：
使用 Vue 的 <component :is="...">。
建立一个简单的 Map 映射（ComponentMap），将 config 中的 type: "TrendChart" 映射到 import('@/components/fake-cards/TrendChart.vue')。
注：真实场景这里是 import远程模块，Demo中用异步 import 本地组件模拟即可。
Props 透传：
将 config.props 传给子组件。
重要：同时从 globalContextStore 获取 context (时间/组织)，一并传给子组件。
第五步：Fake 卡片组件
创建 TrendChart.vue 等组件。
在组件内部 watch props 中的 context 变化。
当 context 变化时，打印日志模拟请求："Cards initiating request with Date: [date] Org: [org]"。
简单画个 div 展示 prop title 表示渲染成功。
6. 验收标准
打开页面，控制台显示“权限加载完成”。
如果 json 中删掉 "MENU_BUSINESS"，底部菜单不显示经营。
进入经营页，顶部由 Mock 数据渲染出 Tabs（如总览、财务）。"历史" Tab 不应显示（因为无权限）。
切换到“总览”，看到“趋势图”卡片。
在顶部 Header 切换时间，控制台应看到卡片组件打印出新的时间参数（证明底座到卡片的参数流打通）。