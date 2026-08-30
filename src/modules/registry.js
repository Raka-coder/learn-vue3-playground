// Auto-load all raw markdown files
const rawDocs = import.meta.glob('./**/*.md', { query: '?raw', import: 'default', eager: true })

// Registry seluruh modul kurikulum Vue 3 (6 Kategori Lengkap)
import ReactivityDemo from './01-essentials/01-reactivity/ReactivityDemo.vue'
import TemplateSyntaxDemo from './01-essentials/02-template-syntax/TemplateSyntaxDemo.vue'
import ComputedWatchDemo from './01-essentials/03-computed-watchers/ComputedWatchDemo.vue'
import ClassStyleDemo from './01-essentials/04-class-style-binding/ClassStyleDemo.vue'
import ConditionalListDemo from './01-essentials/05-conditional-list/ConditionalListDemo.vue'
import EventFormDemo from './01-essentials/06-event-form-handling/EventFormDemo.vue'

import PropsEmitsDemo from './02-components-in-depth/01-props-emits/PropsEmitsDemo.vue'
import VModelComponentDemo from './02-components-in-depth/02-v-model-component/VModelComponentDemo.vue'
import SlotsDemo from './02-components-in-depth/03-slots/SlotsDemo.vue'
import ProvideInjectDemo from './02-components-in-depth/04-provide-inject/ProvideInjectDemo.vue'
import DynamicComponentsDemo from './02-components-in-depth/05-dynamic-async-components/DynamicComponentsDemo.vue'

import TransitionDemo from './06-builtin-components/01-transition/TransitionDemo.vue'
import TransitionGroupDemo from './06-builtin-components/02-transition-group/TransitionGroupDemo.vue'
import KeepAliveDemo from './06-builtin-components/03-keep-alive/KeepAliveDemo.vue'
import TeleportDemo from './06-builtin-components/04-teleport/TeleportDemo.vue'
import SuspenseDemo from './06-builtin-components/05-suspense/SuspenseDemo.vue'

import ComposablesDemo from './03-advanced-reusability/01-composables/ComposablesDemo.vue'
import TemplateRefsDemo from './03-advanced-reusability/02-template-refs/TemplateRefsDemo.vue'
import LifecycleHooksDemo from './03-advanced-reusability/03-lifecycle-hooks/LifecycleHooksDemo.vue'
import CustomDirectivesDemo from './03-advanced-reusability/04-custom-directives/CustomDirectivesDemo.vue'

import StateManagementDemo from './04-scaling-up/01-state-management/StateManagementDemo.vue'
import RoutingDemo from './04-scaling-up/02-routing-spa/RoutingDemo.vue'
import ApiDataDemo from './04-scaling-up/03-api-data-fetching/ApiDataDemo.vue'
import AsyncSuspenseDemo from './04-scaling-up/04-async-suspense/AsyncSuspenseDemo.vue'

import PerformanceDemo from './05-best-practices/01-performance-optimization/PerformanceDemo.vue'
import ReactivityPitfallsDemo from './05-best-practices/02-reactivity-pitfalls/ReactivityPitfallsDemo.vue'
import SecurityDemo from './05-best-practices/03-security-xss/SecurityDemo.vue'
import ArchitectureDemo from './05-best-practices/04-architecture-clean-code/ArchitectureDemo.vue'

function getDocContent(path) {
  const key = `./${path}/README.md`
  return rawDocs[key] || '# Dokumentasi belum tersedia\n\nSilakan eksplorasi kode komponen interaktif.'
}

export const curriculumGroups = [
  {
    id: 'essentials',
    title: 'Essentials (Dasar)',
    icon: 'BookOpen',
    badgeColor: '#10b981',
    modules: [
      { id: 'e1', title: 'Reactivity (ref, reactive, toRefs)', component: ReactivityDemo, path: '01-essentials/01-reactivity', doc: getDocContent('01-essentials/01-reactivity') },
      { id: 'e2', title: 'Template Syntax & Expressions', component: TemplateSyntaxDemo, path: '01-essentials/02-template-syntax', doc: getDocContent('01-essentials/02-template-syntax') },
      { id: 'e3', title: 'Computed & Watchers', component: ComputedWatchDemo, path: '01-essentials/03-computed-watchers', doc: getDocContent('01-essentials/03-computed-watchers') },
      { id: 'e4', title: 'Class & Style Bindings', component: ClassStyleDemo, path: '01-essentials/04-class-style-binding', doc: getDocContent('01-essentials/04-class-style-binding') },
      { id: 'e5', title: 'Conditional & List Rendering', component: ConditionalListDemo, path: '01-essentials/05-conditional-list', doc: getDocContent('01-essentials/05-conditional-list') },
      { id: 'e6', title: 'Event & Form Handling', component: EventFormDemo, path: '01-essentials/06-event-form-handling', doc: getDocContent('01-essentials/06-event-form-handling') }
    ]
  },
  {
    id: 'components',
    title: 'Components In-Depth',
    icon: 'Component',
    badgeColor: '#8b5cf6',
    modules: [
      { id: 'c1', title: 'Props Validation & Custom Emits', component: PropsEmitsDemo, path: '02-components-in-depth/01-props-emits', doc: getDocContent('02-components-in-depth/01-props-emits') },
      { id: 'c2', title: 'Component v-model (defineModel)', component: VModelComponentDemo, path: '02-components-in-depth/02-v-model-component', doc: getDocContent('02-components-in-depth/02-v-model-component') },
      { id: 'c3', title: 'Slots (Default & Named Slots)', component: SlotsDemo, path: '02-components-in-depth/03-slots', doc: getDocContent('02-components-in-depth/03-slots') },
      { id: 'c4', title: 'Provide & Inject (Anti Prop-drilling)', component: ProvideInjectDemo, path: '02-components-in-depth/04-provide-inject', doc: getDocContent('02-components-in-depth/04-provide-inject') },
      { id: 'c5', title: 'Dynamic Components & KeepAlive', component: DynamicComponentsDemo, path: '02-components-in-depth/05-dynamic-async-components', doc: getDocContent('02-components-in-depth/05-dynamic-async-components') }
    ]
  },
  {
    id: 'builtin',
    title: 'Built-in Components',
    icon: 'Boxes',
    badgeColor: '#0ea5e9',
    modules: [
      { id: 'b_trans', title: 'Transition (Enter & Leave)', component: TransitionDemo, path: '06-builtin-components/01-transition', doc: getDocContent('06-builtin-components/01-transition') },
      { id: 'b_tgroup', title: 'TransitionGroup (List FLIP)', component: TransitionGroupDemo, path: '06-builtin-components/02-transition-group', doc: getDocContent('06-builtin-components/02-transition-group') },
      { id: 'b_keep', title: 'KeepAlive (State Caching)', component: KeepAliveDemo, path: '06-builtin-components/03-keep-alive', doc: getDocContent('06-builtin-components/03-keep-alive') },
      { id: 'b_tele', title: 'Teleport (DOM Modal Portal)', component: TeleportDemo, path: '06-builtin-components/04-teleport', doc: getDocContent('06-builtin-components/04-teleport') },
      { id: 'b_susp', title: 'Suspense (Async Fallback Slot)', component: SuspenseDemo, path: '06-builtin-components/05-suspense', doc: getDocContent('06-builtin-components/05-suspense') }
    ]
  },
  {
    id: 'advanced',
    title: 'Advanced & Reusability',
    icon: 'Zap',
    badgeColor: '#f59e0b',
    modules: [
      { id: 'a1', title: 'Custom Composables (Logic Reuse)', component: ComposablesDemo, path: '03-advanced-reusability/01-composables', doc: getDocContent('03-advanced-reusability/01-composables') },
      { id: 'a2', title: 'Template Refs (DOM Access)', component: TemplateRefsDemo, path: '03-advanced-reusability/02-template-refs', doc: getDocContent('03-advanced-reusability/02-template-refs') },
      { id: 'a3', title: 'Lifecycle Hooks', component: LifecycleHooksDemo, path: '03-advanced-reusability/03-lifecycle-hooks', doc: getDocContent('03-advanced-reusability/03-lifecycle-hooks') },
      { id: 'a4', title: 'Custom Directives (v-focus, v-highlight)', component: CustomDirectivesDemo, path: '03-advanced-reusability/04-custom-directives', doc: getDocContent('03-advanced-reusability/04-custom-directives') }
    ]
  },
  {
    id: 'scaling',
    title: 'Scaling Up (Skalabilitas)',
    icon: 'TrendingUp',
    badgeColor: '#6366f1',
    modules: [
      { id: 's1', title: 'Global State Management (Store)', component: StateManagementDemo, path: '04-scaling-up/01-state-management', doc: getDocContent('04-scaling-up/01-state-management') },
      { id: 's2', title: 'SPA Routing & Guards', component: RoutingDemo, path: '04-scaling-up/02-routing-spa', doc: getDocContent('04-scaling-up/02-routing-spa') },
      { id: 's3', title: 'API Data Fetching & Async States', component: ApiDataDemo, path: '04-scaling-up/03-api-data-fetching', doc: getDocContent('04-scaling-up/03-api-data-fetching') },
      { id: 's4', title: 'Async Components & Suspense', component: AsyncSuspenseDemo, path: '04-scaling-up/04-async-suspense', doc: getDocContent('04-scaling-up/04-async-suspense') }
    ]
  },
  {
    id: 'best-practices',
    title: 'Best Practices & Production',
    icon: 'ShieldCheck',
    badgeColor: '#ef4444',
    modules: [
      { id: 'bp1', title: 'Performance (shallowRef, v-memo)', component: PerformanceDemo, path: '05-best-practices/01-performance-optimization', doc: getDocContent('05-best-practices/01-performance-optimization') },
      { id: 'bp2', title: 'Reactivity Pitfalls & Anti-Patterns', component: ReactivityPitfallsDemo, path: '05-best-practices/02-reactivity-pitfalls', doc: getDocContent('05-best-practices/02-reactivity-pitfalls') },
      { id: 'bp3', title: 'Security & XSS Prevention', component: SecurityDemo, path: '05-best-practices/03-security-xss', doc: getDocContent('05-best-practices/03-security-xss') },
      { id: 'bp4', title: 'Enterprise Project Architecture', component: ArchitectureDemo, path: '05-best-practices/04-architecture-clean-code', doc: getDocContent('05-best-practices/04-architecture-clean-code') }
    ]
  }
]
