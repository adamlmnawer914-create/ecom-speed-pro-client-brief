export const COLOR_PRESETS = [
  {
    id: 'mint-white',
    name: 'الأخضر النعناعي والأبيض',
    swatches: ['#10B981', '#FFFFFF'],
    hexText: '#10B981 / #FFFFFF',
  },
  {
    id: 'black-gold',
    name: 'الأسود والذهبي',
    swatches: ['#0F172A', '#D4AF37'],
    hexText: '#0F172A / #D4AF37',
  },
  {
    id: 'navy-white',
    name: 'الأزرق الداكن والأبيض',
    swatches: ['#1E3A8A', '#FFFFFF'],
    hexText: '#1E3A8A / #FFFFFF',
  },
  {
    id: 'red-black',
    name: 'الأحمر والأسود',
    swatches: ['#DC2626', '#111827'],
    hexText: '#DC2626 / #111827',
  },
  {
    id: 'purple-white',
    name: 'البنفسجي والأبيض',
    swatches: ['#7C3AED', '#FFFFFF'],
    hexText: '#7C3AED / #FFFFFF',
  },
  {
    id: 'forest-gold',
    name: 'الأخضر الداكن والذهبي',
    swatches: ['#064E3B', '#D4AF37'],
    hexText: '#064E3B / #D4AF37',
  },
  {
    id: 'beige-brown',
    name: 'البيج والبني',
    swatches: ['#E7D7C1', '#6B4423'],
    hexText: '#E7D7C1 / #6B4423',
  },
  {
    id: 'white-black',
    name: 'الأبيض والأسود',
    swatches: ['#FFFFFF', '#0F172A'],
    hexText: '#FFFFFF / #0F172A',
  },
  {
    id: 'sky-gray',
    name: 'الأزرق السماوي والرمادي',
    swatches: ['#38BDF8', '#64748B'],
    hexText: '#38BDF8 / #64748B',
  },
  {
    id: 'pink-white',
    name: 'الوردي والأبيض',
    swatches: ['#EC4899', '#FFFFFF'],
    hexText: '#EC4899 / #FFFFFF',
  },
]

export const ACTIVITY_TYPES = {
  products: {
    id: 'products',
    label: 'بيع المنتجات',
    desc: 'مناسب للمنتجات المادية والسلع التي تُعرض بسعر وصور وتوصيل اختياري.',
  },
  services: {
    id: 'services',
    label: 'تقديم الخدمات',
    desc: 'مناسب للخدمات المهنية، الاستشارات، الحجوزات، أو العمل الحر.',
  },
  both: {
    id: 'both',
    label: 'بيع المنتجات وتقديم الخدمات معاً',
    desc: 'مناسب للأنشطة التي تجمع بين بيع منتجات وتقديم خدمات مرافقة.',
  },
}

export const SERVICE_MODES = {
  online: 'عبر الإنترنت',
  in_person: 'حضورياً',
  both: 'بالطريقتين (عبر الإنترنت وحضورياً)',
}

export const PAYMENT_LABELS = {
  cod: 'الدفع عند الاستلام',
  bank: 'تحويل بنكي',
  card: 'بطاقة بنكية',
  paypal: 'PayPal',
  other: 'طريقة أخرى',
}

export const ORDER_STATUSES = {
  new: {
    id: 'new',
    label: 'جديد',
    bg: 'bg-[#ECFDF5]',
    text: 'text-[#059669]',
    border: 'border-[#10B981]/30',
    dot: 'bg-[#10B981]',
  },
  reviewing: {
    id: 'reviewing',
    label: 'قيد المراجعة',
    bg: 'bg-[#EFF6FF]',
    text: 'text-[#1D4ED8]',
    border: 'border-[#3B82F6]/30',
    dot: 'bg-[#2563EB]',
  },
  awaiting_info: {
    id: 'awaiting_info',
    label: 'في انتظار معلومات إضافية',
    bg: 'bg-[#FFFBEB]',
    text: 'text-[#B45309]',
    border: 'border-[#F59E0B]/30',
    dot: 'bg-[#F59E0B]',
  },
  in_progress: {
    id: 'in_progress',
    label: 'قيد التنفيذ',
    bg: 'bg-[#F0FDF4]',
    text: 'text-[#166534]',
    border: 'border-[#22C55E]/30',
    dot: 'bg-[#16A34A]',
  },
  completed: {
    id: 'completed',
    label: 'مكتمل',
    bg: 'bg-[#064E3B]',
    text: 'text-white',
    border: 'border-[#064E3B]',
    dot: 'bg-[#6EE7B7]',
  },
  rejected: {
    id: 'rejected',
    label: 'مرفوض',
    bg: 'bg-[#FEF2F2]',
    text: 'text-[#DC2626]',
    border: 'border-[#EF4444]/30',
    dot: 'bg-[#DC2626]',
  },
}
