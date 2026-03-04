import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Truck, 
  Thermometer, 
  CheckCircle2, 
  BarChart3, 
  Users, 
  Calendar, 
  Globe, 
  ChevronRight,
  ArrowRight,
  Building2,
  Leaf,
  PackageCheck,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Partner {
  name: string;
  role: string;
  leader: string;
  description: string;
}

interface Goal {
  title: string;
  description: string;
  icon: React.ReactNode;
}

// --- Constants ---
const PARTNERS: Partner[] = [
  {
    name: "인하대학교 산학협력단",
    role: "주관연구개발기관",
    leader: "김대진 교수",
    description: "콜드체인 물류 분야별 안전인증 법제도 및 세부지침 개발 총괄"
  },
  {
    name: "KCL (한국건설생활환경시험연구원)",
    role: "공동연구개발기관",
    leader: "김종경 수석연구원",
    description: "콜드체인 물류 안전관리 기준 가이드라인 개발 및 기술 표준(안) 제시"
  },
  {
    name: "세중해운",
    role: "공동연구개발기관",
    leader: "송학규 대표",
    description: "콜드체인 물류센터 실증 및 국외 신뢰성 검증 (바이오의약품, 신선식품)"
  },
  {
    name: "주식회사 윌로그",
    role: "공동연구개발기관",
    leader: "배성훈 대표",
    description: "인증수준 IoT·데이터 분석 기반 화물운송 안전관리 기술 실증"
  },
  {
    name: "한국통합물류협회 (KILA)",
    role: "공동연구개발기관",
    leader: "서원태 본부장",
    description: "콜드체인 물류 인증 훈련 프로그램 개발 및 인증 확산 기반 마련"
  }
];

const GOALS: Goal[] = [
  {
    title: "기업 경쟁력 강화",
    description: "인증 체계 도입을 통한 시장 접근성 확대 및 브랜드 가치 제고",
    icon: <BarChart3 className="w-6 h-6" />
  },
  {
    title: "물류 비용 절감",
    description: "효율적인 관리 체계 구축으로 불필요한 손실 및 운영 비용 감소",
    icon: <Truck className="w-6 h-6" />
  },
  {
    title: "전략산업 수출 촉진",
    description: "글로벌 기준에 부합하는 인증으로 K-푸드 및 바이오 수출 가속화",
    icon: <Globe className="w-6 h-6" />
  },
  {
    title: "국민 안전 확보",
    description: "신선식품 및 의약품의 품질 보증을 통한 사회적 안전망 구축",
    icon: <Shield className="w-6 h-6" />
  }
];

const EXPECTED_EFFECTS = [
  { label: "폐기/반품률", value: "5%", color: "bg-blue-500" },
  { label: "물류비용", value: "5%", color: "bg-emerald-500" },
  { label: "온실가스/미세먼지", value: "5%", color: "bg-cyan-500" }
];

// --- Components ---

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
        >
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
            <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronRight className="w-6 h-6 rotate-90" />
            </button>
          </div>
          <div className="p-8 overflow-y-auto custom-scrollbar">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const ProjectDetailsContent = () => (
  <div className="space-y-12">
    <section>
      <h4 className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-4">연구개발의 필요성</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          "신선식품, 바이오 의약품 외 다양한 콜드체인 유형(위험화물, 화훼, 전자 등) 대응 미흡",
          "콜드체인 물류에 대한 안전관리 기준 및 시험평가 기준 부재",
          "글로벌 신선물류시장 진입을 위한 체계적 인증 시스템 구축 절실",
          "신선화물 물류환경연구 및 시험평가기술 확보를 통한 품질 보증"
        ].map((text, i) => (
          <div key={i} className="flex gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <p className="text-sm text-slate-700 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </section>

    <section>
      <h4 className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-4">주요 연구 내용</h4>
      <div className="space-y-4">
        <div className="p-6 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
          <h5 className="font-bold text-slate-900 mb-2">1. 법제도 및 세부지침 개발</h5>
          <p className="text-sm text-slate-600">콜드체인 물류 분야별 안전인증 제도 설계 및 규제 영향 분석을 통한 제도적 기반 마련</p>
        </div>
        <div className="p-6 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
          <h5 className="font-bold text-slate-900 mb-2">2. 안전관리 기준 및 가이드라인</h5>
          <p className="text-sm text-slate-600">운송·보관 서비스 전반에 걸친 안전관리 표준 가이드라인 및 시험평가 기술 개발</p>
        </div>
        <div className="p-6 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
          <h5 className="font-bold text-slate-900 mb-2">3. 실증 및 신뢰성 검증</h5>
          <p className="text-sm text-slate-600">국내외(항공/해상) 수출입 전 구간에 걸친 IoT 기반 실시간 모니터링 및 데이터 분석 실증</p>
        </div>
      </div>
    </section>

    <section>
      <h4 className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-4">핵심 개발 성과물</h4>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "저작권/도서", value: "1건" },
          { label: "정책반영", value: "1건" },
          { label: "학술논문", value: "총 4건" },
          { label: "특허출원", value: "3건" }
        ].map((item, i) => (
          <div key={i} className="p-4 rounded-2xl bg-blue-50 text-center">
            <p className="text-[10px] font-bold text-blue-400 uppercase mb-1">{item.label}</p>
            <p className="text-lg font-bold text-blue-700">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const GuidelinesContent = () => (
  <div className="space-y-12">
    <section>
      <h4 className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-6">콜드체인 시험/평가/인증 테스트베드</h4>
      <div className="relative p-8 rounded-[2rem] bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {['포장', '차량', '창고', '모니터링'].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-white/10 border border-white/20 text-center backdrop-blur-md">
              <p className="font-bold text-blue-400 mb-1">{item}</p>
              <p className="text-[10px] text-slate-400">요소기술 분석</p>
            </div>
          ))}
        </div>
        <div className="mt-8 p-6 rounded-xl bg-blue-600/20 border border-blue-500/30">
          <p className="text-sm font-medium text-blue-100 flex items-center gap-2">
            <Thermometer className="w-4 h-4" /> 실시간 온도 매핑 및 데이터 정합성 검증 시스템 구축
          </p>
        </div>
      </div>
    </section>

    <section>
      <h4 className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-4">인증 프로세스 컨셉</h4>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex-1 p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">1</div>
          <p className="font-bold text-slate-900 mb-2">인증 신청</p>
          <p className="text-xs text-slate-500">협회/인증원 접수</p>
        </div>
        <ChevronRight className="hidden md:block text-slate-300" />
        <div className="flex-1 p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">2</div>
          <p className="font-bold text-slate-900 mb-2">시험/평가</p>
          <p className="text-xs text-slate-500">기술 검사 및 컨설팅</p>
        </div>
        <ChevronRight className="hidden md:block text-slate-300" />
        <div className="flex-1 p-6 rounded-2xl bg-blue-600 text-white text-center shadow-lg shadow-blue-200">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white mx-auto mb-4">3</div>
          <p className="font-bold mb-2">인증 부여</p>
          <p className="text-xs text-blue-100">K-콜드체인 마크 획득</p>
        </div>
      </div>
    </section>

    <section>
      <h4 className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-4">글로벌 표준 연계</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
          <Globe className="w-8 h-8 text-slate-300" />
          <div>
            <p className="font-bold text-slate-900">ISO 23412 대응</p>
            <p className="text-xs text-slate-500">국제 표준 기반의 인증 체계 수립</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
          <PackageCheck className="w-8 h-8 text-slate-300" />
          <div>
            <p className="font-bold text-slate-900">ISTA 7D 실증</p>
            <p className="text-xs text-slate-500">글로벌 패키징 테스트 기준 적용</p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Thermometer className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">K-Cold Chain</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#overview" className="hover:text-blue-600 transition-colors">과제개요</a>
          <a href="#goals" className="hover:text-blue-600 transition-colors">사업목표</a>
          <a href="#partners" className="hover:text-blue-600 transition-colors">참여기관</a>
          <a href="#roadmap" className="hover:text-blue-600 transition-colors">로드맵</a>
        </div>
        <a 
          href="mailto:hnhan@inha.ac.kr"
          className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-all"
        >
          문의하기
        </a>
      </div>
    </div>
  </nav>
);

const Hero = ({ onOpenDetails, onOpenGuidelines }: { onOpenDetails: () => void, onOpenGuidelines: () => void }) => (
  <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl animate-pulse delay-700" />
    </div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          국가 연구개발 과제 (’25-’27)
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
          프리미엄 고부가가치 <br />
          <span className="text-blue-600">K-콜드체인</span> 서비스 구현
        </h1>
        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
          콜드체인 물류 안전관리 인증 체계 구축 및 시험평가 기술 개발을 통해 
          국내 물류 산업의 글로벌 경쟁력을 강화하고 국민의 안전한 생활을 보장합니다.
        </p>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={onOpenDetails}
            className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
          >
            과제 상세 보기 <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={onOpenGuidelines}
            className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
          >
            인증 가이드라인
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Stats = () => (
  <section id="overview" className="py-12 bg-white border-y border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">연구기간</p>
            <p className="text-xl font-bold text-slate-900">'25. 09 ~ '27. 12</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50">
          <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">총 연구비</p>
            <p className="text-xl font-bold text-slate-900">5,724 백만원</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50">
          <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">참여기관</p>
            <p className="text-xl font-bold text-slate-900">5개 핵심 기관 컨소시엄</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Goals = () => (
  <section id="goals" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold text-sm uppercase tracking-[0.2em] mb-4">Vision & Goals</h2>
        <p className="text-4xl font-bold text-slate-900 mb-4">콜드체인 물류의 새로운 표준</p>
        <p className="text-slate-500 max-w-2xl mx-auto">
          국내외 여건과 글로벌 확장성을 고려한 인증체계 및 시험평가 기술을 개발하여 
          제도적 기반을 갖추고 실증을 통해 완성도를 높입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {GOALS.map((goal, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-xl hover:border-blue-100 transition-all"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
              {goal.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{goal.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{goal.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-10 rounded-[2.5rem] bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px]" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6">기대 효과 (5·5·5 목표)</h3>
            <p className="text-slate-400 mb-8">
              인증 체계 도입을 통해 물류 현장의 실질적인 변화를 이끌어내고 
              지속 가능한 물류 생태계를 구축합니다.
            </p>
            <div className="space-y-6">
              {EXPECTED_EFFECTS.map((effect, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span>{effect.label} 절감</span>
                    <span className="text-blue-400">{effect.value}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      transition={{ duration: 1, delay: idx * 0.2 }}
                      className={`h-full ${effect.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square rounded-3xl bg-slate-800 p-8 flex flex-col justify-center items-center text-center">
              <Leaf className="w-10 h-10 text-emerald-400 mb-4" />
              <p className="text-sm font-medium text-slate-400">친환경 물류</p>
            </div>
            <div className="aspect-square rounded-3xl bg-blue-600 p-8 flex flex-col justify-center items-center text-center">
              <PackageCheck className="w-10 h-10 text-white mb-4" />
              <p className="text-sm font-medium text-blue-100">품질 보증</p>
            </div>
            <div className="aspect-square rounded-3xl bg-slate-800 p-8 flex flex-col justify-center items-center text-center">
              <Search className="w-10 h-10 text-blue-400 mb-4" />
              <p className="text-sm font-medium text-slate-400">투명한 관리</p>
            </div>
            <div className="aspect-square rounded-3xl bg-slate-800 p-8 flex flex-col justify-center items-center text-center">
              <Building2 className="w-10 h-10 text-purple-400 mb-4" />
              <p className="text-sm font-medium text-slate-400">글로벌 표준</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Partners = () => (
  <section id="partners" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-blue-600 font-bold text-sm uppercase tracking-[0.2em] mb-4">Consortium</h2>
          <p className="text-4xl font-bold text-slate-900">최고의 전문가들이 함께합니다</p>
        </div>
        <p className="text-slate-500 max-w-md">
          학계, 연구소, 산업계가 협력하여 실효성 있는 콜드체인 안전관리 인증 체계를 구축합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PARTNERS.map((partner, idx) => (
          <div key={idx} className="group bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-500 transition-all shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <div className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider">
                {partner.role}
              </div>
              <Building2 className="w-6 h-6 text-slate-300 group-hover:text-blue-500 transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{partner.name}</h3>
            <p className="text-blue-600 text-sm font-bold mb-4">{partner.leader}</p>
            <p className="text-slate-500 text-sm leading-relaxed">
              {partner.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Roadmap = () => (
  <section id="roadmap" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold text-sm uppercase tracking-[0.2em] mb-4">Roadmap</h2>
        <p className="text-4xl font-bold text-slate-900">단계별 추진 전략</p>
      </div>

      <div className="relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 hidden lg:block" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
          {[
            { 
              year: "2025 (1차년도)", 
              title: "기반 구축", 
              items: ["법제도 동향 조사", "인증체계 기본 인프라 구축", "수출입 실증 계획 수립"],
              status: "진행중"
            },
            { 
              year: "2026 (2차년도)", 
              title: "기술 개발 및 실증", 
              items: ["안전관리 가이드라인 마련", "수출입 실증 수행 (3건 이상)", "인증체계 적합성 검증"],
              status: "예정"
            },
            { 
              year: "2027 (3차년도)", 
              title: "확산 및 고도화", 
              items: ["인증/제도 홍보 및 보급", "표준(안) 및 가이드라인 확정", "지식재산권 및 사업화 추진"],
              status: "예정"
            }
          ].map((step, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-6">
                <span className="text-blue-600 font-bold">{step.year}</span>
                <span className={`px-2 py-1 rounded text-[10px] font-bold ${step.status === '진행중' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                  {step.status}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">{step.title}</h3>
              <ul className="space-y-4">
                {step.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-900 text-white py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Thermometer className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">K-Cold Chain</span>
          </div>
          <p className="text-slate-400 max-w-sm mb-8">
            콜드체인 물류 안전관리 인증 체계 구축 및 시험평가 기술 개발을 통해 
            대한민국 물류의 미래를 설계합니다.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
              <Globe className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
              <Users className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">바로가기</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">과제개요</a></li>
            <li><a href="#" className="hover:text-white transition-colors">사업목표</a></li>
            <li><a href="#" className="hover:text-white transition-colors">참여기관</a></li>
            <li><a href="#" className="hover:text-white transition-colors">로드맵</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">문의처</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              인하대학교 산학협력단
            </li>
            <li className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              www.inha.ac.kr
            </li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
        <p>© 2026 K-Cold Chain Project. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
          <a href="#" className="hover:text-white transition-colors">이용약관</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero 
          onOpenDetails={() => setIsDetailsOpen(true)} 
          onOpenGuidelines={() => setIsGuidelinesOpen(true)} 
        />
        <Stats />
        <Goals />
        <Partners />
        <Roadmap />
        
        {/* CTA Section */}
        <section className="py-24 bg-blue-600 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">함께 만드는 안전한 콜드체인</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
              본 과제에 대한 더 자세한 정보나 협업 문의는 아래 버튼을 통해 연락 주시기 바랍니다.
            </p>
            <a 
              href="mailto:hnhan@inha.ac.kr"
              className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl shadow-blue-900/20 inline-block"
            >
              문의하기
            </a>
          </div>
        </section>
      </main>

      {/* Modals */}
      <Modal 
        isOpen={isDetailsOpen} 
        onClose={() => setIsDetailsOpen(false)} 
        title="과제 상세 정보"
      >
        <ProjectDetailsContent />
      </Modal>

      <Modal 
        isOpen={isGuidelinesOpen} 
        onClose={() => setIsGuidelinesOpen(false)} 
        title="인증 가이드라인"
      >
        <GuidelinesContent />
      </Modal>

      <Footer />
    </div>
  );
}
