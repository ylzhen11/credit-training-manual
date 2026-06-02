import { BookOpen, TrendingUp, Shield, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1e3a5f] via-[#2a4a7f] to-[#1e3a5f] p-8 lg:p-12 mb-8">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-40 h-40 rounded-full bg-[#c5a55a] blur-3xl" />
        <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full bg-blue-400 blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-white/80 text-xs font-medium mb-4 backdrop-blur-sm">
          <BookOpen size={14} />
          信贷业务培训手册
        </div>
        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
          信贷业务专业术语
          <br />
          <span className="text-[#c5a55a]">与场景培训手册</span>
        </h1>
        <p className="text-white/70 text-base max-w-xl leading-relaxed mb-6">
          系统学习信贷领域核心术语，掌握专业概念在实际业务场景中的应用。
          涵盖基础信贷、贷款产品、风险控制、贷后管理、合规监管及金融科技六大领域。
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: BookOpen, label: '30+ 专业术语', desc: '全面覆盖' },
            { icon: TrendingUp, label: '60+ 场景示例', desc: '实战应用' },
            { icon: Shield, label: '6 大分类', desc: '系统体系' },
            { icon: Cpu, label: '实时搜索', desc: '快速定位' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2.5 bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                <item.icon size={16} className="text-[#c5a55a]" />
              </div>
              <div>
                <div className="text-white text-sm font-medium">{item.label}</div>
                <div className="text-white/50 text-xs">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
