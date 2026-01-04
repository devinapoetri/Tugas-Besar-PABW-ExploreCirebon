import { ReactNode } from 'react'


type InfoCardProps = {
  icon?: ReactNode
  label: string
  value: string
}

export default function InfoCard({ icon, label, value }: InfoCardProps) {
  return (
    <div className="mt-4 flex items-start gap-4 p-4 bg-[#2E346B]/50 rounded-xl border border-[#F5DEB3]/10 hover:border-[#F5DEB3]/30 transition-all duration-300">
      {icon && <div className="mt-1">{icon}</div>}
      <div className="flex-1">
        <p className="text-xs text-gray-400 mb-1">{label}</p>
        <p className="font-semibold text-lg">{value}</p>
      </div>
    </div>
  )
}