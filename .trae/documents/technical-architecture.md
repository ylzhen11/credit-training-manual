# 信贷业务专业术语与场景培训手册 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph Frontend["前端层"]
        A["React 18 + TypeScript"]
        B["Tailwind CSS 样式"]
        C["Zustand 状态管理"]
        D["React Router 路由"]
    end
    subgraph Data["数据层"]
        E["本地术语数据 (JSON/TS)"]
        F["搜索索引"]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
```

## 2. 技术描述

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式方案**: Tailwind CSS 3
- **状态管理**: Zustand
- **路由**: React Router DOM
- **图标**: Lucide React
- **初始化工具**: vite-init

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页 - 欢迎区域与分类概览 |
| /category/:categoryId | 术语分类页 - 展示该分类下所有术语 |
| /term/:termId | 术语详情页 - 展示术语定义与应用场景 |
| /search | 搜索结果页 |

## 4. 数据模型

### 4.1 术语数据结构

```typescript
interface Term {
  id: string;
  name: string;
  pinyin: string;
  english: string;
  definition: string;
  categoryId: string;
  subCategoryId: string;
  scenarios: Scenario[];
  relatedTerms: string[];
}

interface Scenario {
  title: string;
  description: string;
  example: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  subCategories: SubCategory[];
}

interface SubCategory {
  id: string;
  name: string;
  termIds: string[];
}
```

### 4.2 数据存储

所有术语数据将以 TypeScript 常量形式存储在 `src/data/terms.ts` 文件中，无需后端服务。数据包含：

- 6 个一级分类
- 每个分类下 3-5 个子分类
- 每个子分类下 3-5 个术语
- 总计约 80-100 个专业术语
- 每个术语包含定义和 1-2 个应用场景示例

## 5. 组件架构

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.tsx        # 顶部导航栏
│   │   ├── Sidebar.tsx       # 左侧菜单
│   │   └── Breadcrumb.tsx    # 面包屑导航
│   ├── Home/
│   │   ├── Hero.tsx          # 欢迎区域
│   │   └── CategoryCard.tsx  # 分类卡片
│   ├── Term/
│   │   ├── TermDetail.tsx    # 术语详情
│   │   ├── ScenarioCard.tsx  # 场景卡片
│   │   └── RelatedTerms.tsx  # 相关术语
│   └── Search/
│       ├── SearchBar.tsx     # 搜索输入框
│       └── SearchResults.tsx # 搜索结果
├── data/
│   └── terms.ts              # 术语数据
├── hooks/
│   └── useSearch.ts          # 搜索逻辑
├── store/
│   └── useTermStore.ts       # 状态管理
├── pages/
│   ├── HomePage.tsx
│   ├── CategoryPage.tsx
│   └── TermPage.tsx
└── App.tsx
```

## 6. 关键交互

1. **菜单折叠/展开**: 点击一级分类展开/折叠子目录，带平滑动画
2. **术语切换**: 点击术语名称在右侧内容区即时展示详情，无需页面跳转
3. **搜索实时响应**: 输入关键词时实时过滤并展示匹配结果
4. **响应式菜单**: 移动端通过汉堡按钮展开侧边栏
