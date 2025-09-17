'use client'

import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Mic,
  Apple
} from 'lucide-react'

const mobileNavigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Family', href: '/family-members', icon: Users },
  { name: 'Symptoms', href: '/symptom-checker', icon: Stethoscope },
  { name: 'Voice', href: '/voice-diagnosis', icon: Mic },
  { name: 'Food', href: '/food-analysis', icon: Apple },
]

export function MobileBottomNav() {
  const pathname = usePathname()

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t">
      <div className="flex justify-around items-center py-2">
        {mobileNavigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors",
                isActive
                  ? "text-green-600"
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <Icon className={cn(
                "w-5 h-5",
                isActive && "text-green-600"
              )} />
              <span className={cn(
                "text-xs",
                isActive ? "font-medium" : "font-normal"
              )}>
                {item.name}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}